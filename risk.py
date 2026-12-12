"""Model ML de risc pe zone: câte cazuri medicale vor apărea în următoarele 15 minute.

Antrenare pe date SINTETICE (nu avem încă datele BP), dar generatorul e calibrat pe cifre publice:
- ~359 cazuri / zi caniculară la BP 2026 (presă), 921 în 3 zile;
- rata de prezentare la festivaluri ~12–13,5 / 1.000 participanți (Austria, Glastonbury 2022);
- efecte cunoscute din literatură (Arbon 2001; Milsten 2002): căldura/indicele termic, densitatea,
  alcoolul, ora, oboseala, tipul de muzică/momentul headlinerului.
Model: LightGBM cu obiectiv Poisson. Explicații locale cu pred_contrib (SHAP pentru arbori).
Când BP dă date reale (fișele SAJ/ISU pe oră și zonă + vânzări cashless + camere), se reantrenează
același cod — doar sursa datelor se schimbă.
"""
from __future__ import annotations

import json
import math
import os

import numpy as np

from sitegraph import ZONES

HERE = os.path.dirname(os.path.abspath(__file__))
MODEL_PATH = os.path.join(HERE, "models", "risk_lgbm.txt")
META_PATH = os.path.join(HERE, "models", "risk_meta.json")

RATE_K = 8e-6  # calibrat: ~300 cazuri reale / zi medie (sumă ferestre 15 min la pas 5 min ≈ 3×)
ZTYPES = ["stage_front", "stage_crowd", "bar", "food", "entrance", "toilets", "camping"]
FEATURES = [
    "densitate", "turbulenta", "alerte_cv_15min", "temperatura", "umiditate", "ora",
    "min_pana_headliner", "headliner_activ", "ore_de_la_deschidere", "vanzari_alcool",
    "oameni_in_zona", "zt_stage_front", "zt_stage_crowd", "zt_bar", "zt_food", "zt_entrance",
    "zt_toilets", "zt_camping",
]
FEAT_RO = {
    "densitate": "densitate (p/m²)", "turbulenta": "turbulență mulțime", "alerte_cv_15min": "alerte camere 15 min",
    "temperatura": "temperatură", "umiditate": "umiditate", "ora": "ora", "min_pana_headliner": "minute până la headliner",
    "headliner_activ": "headliner pe scenă", "ore_de_la_deschidere": "ore de la deschidere (oboseală)",
    "vanzari_alcool": "vânzări alcool (cashless)", "oameni_in_zona": "oameni în zonă",
}

# densitate de bază pe tip de zonă (p/m²) — seara obișnuită
BASE_DENS = {"stage_front": 1.8, "stage_crowd": 1.1, "bar": 1.4, "food": 0.9, "entrance": 0.6,
             "toilets": 1.1, "camping": 0.08}
BASE_RATE = {"stage_front": 1.5, "stage_crowd": 1.0, "bar": 1.3, "food": 0.8, "entrance": 0.9,
             "toilets": 1.0, "camping": 1.6}


def zone_features(zid, t_min, day, live=None):
    """Caracteristici pentru zona zid la minutul t_min de la 16:00 (0..720) în ziua `day`.
    day: dict(tmax, hum, headliner_min, rng?). live: suprascrieri din camere."""
    z = ZONES[zid]
    zt = z["type"]
    hour = (16 + t_min / 60.0) % 24
    temp = day["tmax"] - 0.9 * (t_min / 60.0)
    hum = min(95, day["hum"] + 2.5 * (t_min / 60.0))
    to_head = day["headliner_min"] - t_min
    head_on = 1.0 if -90 <= to_head <= 0 else 0.0
    # evoluția densității pe parcursul serii
    evening = 0.35 + 0.65 * (1 / (1 + math.exp(-(t_min - 240) / 60)))  # crește spre 20:00+
    late = 1.0 if t_min < 540 else max(0.35, 1 - (t_min - 540) / 240)
    dens = BASE_DENS[zt] * evening * late
    if zt == "stage_front" and zid == "foh":
        surge = math.exp(-((to_head + 15) / 35) ** 2)  # vârf ~15 min înainte și în timpul setului
        dens += 1.6 * surge + (0.5 * head_on)
    elif zt == "stage_crowd":
        dens += 1.4 * math.exp(-((to_head + 10) / 45) ** 2) + 0.8 * head_on
    elif zt == "bar":
        dens += 1.1 * math.exp(-((to_head - 45) / 25) ** 2) + 0.9 * math.exp(-((to_head + 110) / 30) ** 2)
    elif zt == "entrance":
        dens += 1.8 * math.exp(-((t_min - 200) / 70) ** 2)
    elif zid == "s2":
        dens += 1.5 * (0.5 + 0.5 * math.sin(t_min / 45.0)) * (1 - head_on * 0.6)
    turb = max(0.0, (dens - 2.5)) ** 1.6 * 0.35 + (0.4 * head_on if zt.startswith("stage") else 0)
    alcohol = (0.2 + 0.8 * (1 / (1 + math.exp(-(t_min - 330) / 70)))) * (1.3 if zt == "bar" else 1.0)
    hours_open = t_min / 60.0 + 2
    feats = {
        "densitate": dens, "turbulenta": turb, "alerte_cv_15min": 0.0, "temperatura": temp,
        "umiditate": hum, "ora": hour, "min_pana_headliner": float(np.clip(to_head, -180, 360)),
        "headliner_activ": head_on, "ore_de_la_deschidere": hours_open, "vanzari_alcool": alcohol,
    }
    if live:
        feats.update({k: v for k, v in live.items() if k in feats})
    feats["oameni_in_zona"] = feats["densitate"] * z["area"]
    for t in ZTYPES:
        feats["zt_" + t] = 1.0 if zt == t else 0.0
    return feats


def true_rate(f, zt):
    """Rata 'adevărată' (necunoscută modelului) a cazurilor în 15 min — folosită doar la generare."""
    people = f["oameni_in_zona"]
    heat = math.exp(0.11 * (f["temperatura"] - 24)) * (1 + 0.006 * max(0, f["umiditate"] - 50))
    crush = 1 + 0.9 * max(0.0, f["densitate"] - 3.0) ** 1.5 + 0.8 * f["turbulenta"]
    alc = 1 + 0.5 * f["vanzari_alcool"]
    fatigue = 1 + 0.06 * f["ore_de_la_deschidere"]
    head = 1 + 0.5 * f["headliner_activ"] * (1 if zt.startswith("stage") else 0)
    return people * RATE_K * BASE_RATE[zt] * heat * crush * alc * fatigue * head


def make_day(rng):
    return {"tmax": float(rng.uniform(25, 36)), "hum": float(rng.uniform(35, 70)),
            "headliner_min": int(rng.choice([390, 420, 450, 480]))}


def generate(n_days=40, seed=7):
    rng = np.random.default_rng(seed)
    X, y, groups, ztypes = [], [], [], []
    for d in range(n_days):
        day = make_day(rng)
        for t in range(0, 721, 5):
            for zid, z in ZONES.items():
                f = zone_features(zid, t, day)
                # zgomot realist în măsurători
                f["densitate"] *= rng.lognormal(0, 0.12)
                f["oameni_in_zona"] = f["densitate"] * z["area"]
                f["turbulenta"] = max(0, f["turbulenta"] * rng.lognormal(0, 0.25) + rng.normal(0, 0.03))
                lam = true_rate(f, z["type"])
                # alertele camerelor sunt un semnal precursor (căderi/conflicte văzute înainte de apel)
                f["alerte_cv_15min"] = float(rng.poisson(0.18 * lam))
                lam *= 1 + 0.25 * f["alerte_cv_15min"]
                X.append([f[k] for k in FEATURES])
                y.append(rng.poisson(lam))
                groups.append(d)
                ztypes.append(z["type"])
    return np.array(X, dtype=np.float32), np.array(y, dtype=np.float32), np.array(groups), ztypes


def train(save=True):
    import lightgbm as lgb
    from sklearn.metrics import mean_poisson_deviance, roc_auc_score

    X, y, g, zt = generate()
    test = g >= 32
    params = dict(objective="poisson", learning_rate=0.05, num_leaves=31, min_data_in_leaf=40,
                  feature_fraction=0.9, bagging_fraction=0.9, bagging_freq=1, verbose=-1)
    ds = lgb.Dataset(X[~test], y[~test], feature_name=FEATURES)
    model = lgb.train(params, ds, num_boost_round=400)
    p = model.predict(X[test])
    # baseline: media istorică pe (tip zonă, oră) — ce ar face un plan clasic
    hour_i = FEATURES.index("ora")
    zt_arr = np.array(zt)
    key_tr = [f"{a}|{int(h)}" for a, h in zip(zt_arr[~test], X[~test, hour_i])]
    means = {}
    for k, v in zip(key_tr, y[~test]):
        means.setdefault(k, []).append(v)
    means = {k: float(np.mean(v)) for k, v in means.items()}
    base = np.array([means.get(f"{a}|{int(h)}", float(y[~test].mean()))
                     for a, h in zip(zt_arr[test], X[test, hour_i])]) + 1e-6
    yt = y[test]
    dev_m = mean_poisson_deviance(yt, p + 1e-6)
    dev_b = mean_poisson_deviance(yt, base)
    # AUC pentru „cel puțin 3 cazuri în 15 min” (eveniment de supraîncărcare locală)
    lab = (yt >= 3).astype(int)
    auc_m = roc_auc_score(lab, p)
    auc_b = roc_auc_score(lab, base)
    # zile per zi: câte cazuri ar fi fost
    per_day = np.bincount(g, weights=y)
    meta = {
        "n_train": int((~test).sum()), "n_test": int(test.sum()), "zile_test": 8,
        "deviance_model": round(float(dev_m), 4), "deviance_baseline": round(float(dev_b), 4),
        "deviance_castig_pct": round(100 * (1 - dev_m / dev_b), 1),
        "auc_model": round(float(auc_m), 3), "auc_baseline": round(float(auc_b), 3),
        "cazuri_pe_zi_medie": round(float(per_day.mean()), 1),
        "cazuri_pe_zi_max": round(float(per_day.max()), 1),
    }
    if save:
        os.makedirs(os.path.dirname(MODEL_PATH), exist_ok=True)
        model.save_model(MODEL_PATH)
        with open(META_PATH, "w", encoding="utf-8") as fh:
            json.dump(meta, fh, ensure_ascii=False, indent=2)
    return model, meta


class RiskModel:
    def __init__(self):
        import lightgbm as lgb
        if not os.path.exists(MODEL_PATH):
            train()
        self.model = lgb.Booster(model_file=MODEL_PATH)
        with open(META_PATH, encoding="utf-8") as fh:
            self.meta = json.load(fh)

    def predict(self, feats_list):
        X = np.array([[f[k] for k in FEATURES] for f in feats_list], dtype=np.float32)
        lam = self.model.predict(X)
        contrib = self.model.predict(X, pred_contrib=True)
        out = []
        for i, f in enumerate(feats_list):
            c = contrib[i][:-1]
            # factorii care împing riscul în sus (log-scală Poisson)
            pairs = []
            for k, v in zip(FEATURES, c):
                if k.startswith("zt_"):
                    continue
                pairs.append((k, float(v)))
            pairs.sort(key=lambda kv: -kv[1])
            top = [{"f": FEAT_RO.get(k, k), "v": round(v, 2), "val": round(float(f[k]), 2)}
                   for k, v in pairs[:3] if v > 0.02]
            out.append({"lam": float(lam[i]), "top": top})
        return out


if __name__ == "__main__":
    import sys
    sys.stdout.reconfigure(encoding="utf-8")
    m, meta = train()
    print(json.dumps(meta, ensure_ascii=False, indent=2))
