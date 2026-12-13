"""Cap nou pentru modelul video de bătăi: X3D-M înghețat + regresie logistică pe trăsăturile lui (2048).

De ce: X3D-M (violence.py) a învățat pe camere CCTV de școală. Pe telefon, de aproape, și pe festival nu știm cât
greșește. Corpul rețelei rămâne cum e; antrenăm doar ultimul strat, pe ferestre de 4 s luate exact ca în cv.py
(8 cadre/s la 320 px, 16 cadre cu linspace), din:
  rwf_train  RWF-2000 train (800 Fight + 800 NonFight), etichetă pe clip
  crowd      festival / concert / intrare (videos/real, raw_demo, demo): toate negative
  rlvs       Real Life Violence Situations (HF Baivab001/Real_Time_Violence): 1000 + 1000, stradă, telefon
  airtlab    AIRTLab (github airtlab): 230 bătăi jucate + 120 negative grele, o cameră e telefon
  bp         Beach, Please! (camerele festivalului): negative, ținta demo-ului
  mosh       mosh pit și turbulență (videos/eval_data/turb_pos): negative grele
  own        clipurile noastre de telefon, videos/own/, etichete în videos/own/labels.json:
             {"bataie1.mp4": "fight", "normal1.mp4": "normal", "mix1.mp4": [[5, 12]]}  (intervale de bătaie, s)
RWF-2000 val (400) nu intră niciodată la antrenare: e testul. crowd/mosh/own se evaluează pe fold-uri pe clip.

    .venv/bin/python scripts/train_violence.py feats [--sets rwf_train,rwf_val,crowd,mosh,own] [--workers 6]
    .venv/bin/python scripts/train_violence.py eval     # comparație model vechi / cap nou, fără să salveze
    .venv/bin/python scripts/train_violence.py fit      # antrenează pe tot și scrie models/violence_head.npz

Trăsăturile se salvează în videos/eval_data/vfeat/<set>.npz (ignorat de git).
"""
from __future__ import annotations

import argparse
import glob
import json
import os
import sys

import numpy as np

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, ROOT)
sys.path.insert(0, os.path.join(ROOT, "eval"))

DATA = os.path.join(ROOT, "videos", "eval_data")
FEAT = os.path.join(DATA, "vfeat")
OWN = os.path.join(ROOT, "videos", "own")
HEAD = os.path.join(ROOT, "models", "violence_head.npz")
FPS, SPAN = 8.0, 4.0  # ca în cv.py: RAW_FPS și violence.SPAN_S


def clips(name):
    """[(cale, etichetă)]; eticheta e 0/1 pe tot clipul sau o listă de intervale de bătaie."""
    if name in ("rwf_train", "rwf_val"):
        d = os.path.join(DATA, "rwf", "raw", name[4:])
        return [(p, 1) for p in sorted(glob.glob(os.path.join(d, "Fight", "*.avi")))] + \
               [(p, 0) for p in sorted(glob.glob(os.path.join(d, "NonFight", "*.avi")))]
    if name == "crowd":
        ps = sorted([p for p in glob.glob(os.path.join(ROOT, "videos", "real", "*.mp4"))
                     if not os.path.basename(p).startswith("bp_")] +
                    glob.glob(os.path.join(ROOT, "videos", "real", "raw", "*.mp4")) +
                    glob.glob(os.path.join(ROOT, "videos", "raw_demo", "*.mp4")) +
                    glob.glob(os.path.join(ROOT, "videos", "demo", "*.mp4")))
        return [(p, 0) for p in ps]
    if name == "rlvs":  # Real Life Violence Situations: bătăi de pe stradă (YouTube, multe filmate cu telefonul)
        d = os.path.join(DATA, "rlvs")
        return [(p, 1) for p in sorted(glob.glob(os.path.join(d, "Violence", "*.mp4")))] + \
               [(p, 0) for p in sorted(glob.glob(os.path.join(d, "NonViolence", "*.mp4")))]
    if name == "airtlab":  # bătăi jucate + negative grele (îmbrățișări, high five, aplauze); o cameră e un telefon
        d = os.path.join(DATA, "airtlab")
        v = sorted(glob.glob(os.path.join(d, "**", "*.mp4"), recursive=True) +
                   glob.glob(os.path.join(d, "**", "*.avi"), recursive=True))
        return [(p, 0 if "non" in os.path.relpath(p, d).lower() else 1) for p in v]
    if name == "alerte":  # clipurile de incident ale demo-ului (sesiunea footage): ce trebuie să iasă pe ecran
        return [(p, 1 if "bataie" in p else 0) for p in sorted(glob.glob(os.path.join(ROOT, "videos", "real", "alerta_*.mp4")))]
    if name == "bp":  # Beach, Please!: camerele oficiale (live-urile de pe YouTube), ținta demo-ului
        return [(p, 0) for p in sorted(glob.glob(os.path.join(ROOT, "videos", "real", "bp_*.mp4")))]
    if name == "mosh":
        return [(p, 0) for p in sorted(glob.glob(os.path.join(DATA, "turb_pos", "*")))
                if p.rsplit(".", 1)[-1] in ("mp4", "webm", "ogv", "mkv")]
    if name == "own":
        lab = os.path.join(OWN, "labels.json")
        if not os.path.exists(lab):
            return []
        out = []
        for f, v in json.load(open(lab)).items():
            p = os.path.join(OWN, f)
            if os.path.exists(p) and v != "skip":
                out.append((p, 1 if v == "fight" else 0 if v == "normal" else v))
        return out
    raise SystemExit(f"set necunoscut: {name}")


def win_label(lab, t_end):
    """Eticheta ferestrei [t_end-4, t_end]: 1 dacă ≥2 s de bătaie, 0 dacă deloc, None la mijloc (nu se folosește)."""
    if not isinstance(lab, list):
        return lab
    ov = sum(max(0.0, min(e, t_end) - max(s, t_end - SPAN)) for s, e in lab)
    return 1 if ov >= 2.0 else 0 if ov == 0 else None


_NET = None


def _net():
    global _NET
    if _NET is None:
        import torch
        import violence
        torch.set_num_threads(int(os.environ.get("VF_THREADS", 2)))
        _NET = violence.load_cpu()
    return _NET


def read(path, fps_proc, max_t):
    """(t, cadru 320 px) la fps_proc, doar primele max_t secunde (clipurile lungi nu se mai decodează până la capăt)."""
    import cv2
    cap = cv2.VideoCapture(path)
    fps = cap.get(cv2.CAP_PROP_FPS) or 30.0
    if not 1 <= fps <= 120:
        fps = 30.0
    out, i, next_t = [], 0, 0.0
    while True:
        t = i / fps
        if t > max_t or not cap.grab():
            break
        i += 1
        if t + 1e-6 >= next_t:
            next_t += 1.0 / fps_proc
            ok, f = cap.retrieve()
            if ok:
                h, w = f.shape[:2]
                out.append((t, cv2.resize(f, (320, int(320 * h / w)))))
    cap.release()
    return out


def feats_one(job):
    """Un clip → trăsături 2048 + P vechi pentru fiecare fereastră de 4 s (una pe secundă, max 90 s din clip)."""
    import torch
    import violence
    import violence_eval as ve
    path, lab = job
    import hashlib
    key = hashlib.md5(f"{os.path.relpath(path, ROOT)}|{os.path.getsize(path)}|{lab}".encode()).hexdigest()[:16]
    cache = os.path.join(FEAT, "clips", key + ".npz")
    if os.path.exists(cache):  # o întrerupere nu pierde clipurile deja calculate
        d = np.load(cache)
        return path, [(fv, float(pv), int(y), float(t)) for fv, pv, y, t in zip(d["X"], d["P"], d["Y"], d["T"])]
    frames = read(path, FPS, 94.0)
    rows = []
    wins = ve.windows(frames, span=SPAN, step=1.0)
    if not wins and len(frames) >= 8:  # clip mai scurt de 4 s: o fereastră cu tot, ca în aplicație (≥8 cadre)
        idx = np.linspace(0, len(frames) - 1, 16).astype(int)
        wins = [(round(frames[-1][0] - frames[0][0], 2), [frames[i][1] for i in idx])]
    net = _net()
    for i in range(0, len(wins), 4):
        chunk = wins[i:i + 4]
        x = torch.cat([violence.preprocess(c) for _, c in chunk])
        with torch.inference_mode():
            f, p = net.features(x)
        for (t, _), fv, pv in zip(chunk, f.numpy(), p.numpy()):
            y = win_label(lab, t)
            if y is not None:
                rows.append((fv.astype(np.float16), float(pv), y, t))
    os.makedirs(os.path.dirname(cache), exist_ok=True)
    np.savez(cache + ".tmp.npz", X=np.array([r[0] for r in rows], np.float16).reshape(-1, 2048),
             P=np.array([r[1] for r in rows], np.float32), Y=np.array([r[2] for r in rows], np.int8),
             T=np.array([r[3] for r in rows], np.float32))
    os.replace(cache + ".tmp.npz", cache)
    return path, rows


def cmd_feats(a):
    import detect_eval as de
    os.makedirs(FEAT, exist_ok=True)
    for name in a.sets.split(","):
        cs = clips(name)
        if a.limit:
            cs = cs[:a.limit // 2] + cs[-a.limit // 2:]
        if not cs:
            print(name, "fără clipuri")
            continue
        res = de.pmap(feats_one, cs, a.workers)
        X, P, Y, C, T = [], [], [], [], []
        for path, rows in res:
            rel = os.path.relpath(path, ROOT)
            for fv, pv, y, t in rows:
                X.append(fv), P.append(pv), Y.append(y), C.append(rel), T.append(t)
        np.savez_compressed(os.path.join(FEAT, f"{name}.npz"), X=np.array(X, np.float16), P=np.array(P, np.float32),
                            Y=np.array(Y, np.int8), C=np.array(C), T=np.array(T, np.float32))
        print(f"{name}: {len(cs)} clipuri, {len(Y)} ferestre, {int(np.sum(Y))} cu bătaie")


def load(name):
    p = os.path.join(FEAT, f"{name}.npz")
    if not os.path.exists(p):
        return None
    d = np.load(p)
    return {k: d[k] for k in d.files}


class Head:
    """Standardizare + regresie logistică (sklearn), salvată ca numpy simplu ca violence.py să n-aibă nevoie de sklearn."""

    def __init__(self, C=0.05):
        self.C = C

    def fit(self, X, y, w=None):
        from sklearn.linear_model import LogisticRegression
        X = X.astype(np.float32)
        self.mu, self.sd = X.mean(0), X.std(0) + 1e-6
        m = LogisticRegression(C=self.C, max_iter=3000, class_weight="balanced")
        m.fit((X - self.mu) / self.sd, y, sample_weight=w)
        self.w, self.b = m.coef_[0].astype(np.float32), float(m.intercept_[0])
        return self

    def __call__(self, X):
        z = ((X.astype(np.float32) - self.mu) / self.sd) @ self.w + self.b
        return 1.0 / (1.0 + np.exp(-z))


def clip_alarm(d, score, thr):
    """Regula din cv.py: alarmă dacă 2 ferestre consecutive (pas 1 s) trec pragul. → {clip: (y_max, alarmă, t)}."""
    out = {}
    for c in np.unique(d["C"]):
        m = d["C"] == c
        s, t, y = score[m], d["T"][m], d["Y"][m]
        o = np.argsort(t)
        s, t, y = s[o], t[o], y[o]
        hit = [i for i in range(1, len(s)) if s[i] > thr and s[i - 1] > thr and t[i] - t[i - 1] < 1.5]
        out[c] = (int(y.max()), bool(hit), float(t[hit[0]]) if hit else None, len(s))
    return out


def summary(tag, d, score, thr):
    from sklearn.metrics import roc_auc_score
    ca = clip_alarm(d, score, thr)
    pos = [v for v in ca.values() if v[0] == 1]
    neg = [v for v in ca.values() if v[0] == 0]
    auc = roc_auc_score(d["Y"], score) if 0 < d["Y"].sum() < len(d["Y"]) else float("nan")
    secs_over = int(np.sum((score > thr) & (d["Y"] == 0)))
    rec = f"{sum(v[1] for v in pos)}/{len(pos)}" if pos else "-"
    return (f"{tag:22s} AUC fereastră {auc:5.3f} | bătăi prinse {rec:>8s} | alarme false {sum(v[1] for v in neg)}/{len(neg)} "
            f"clipuri | ferestre normale peste prag {secs_over}/{int((d['Y'] == 0).sum())} | P max normal "
            f"{score[d['Y'] == 0].max() if (d['Y'] == 0).any() else 0:.2f}")


def folds(d, k=5):
    """Fold-uri pe clip (ferestrele aceluiași clip stau împreună)."""
    cs = np.unique(d["C"])
    rng = np.random.default_rng(0)
    rng.shuffle(cs)
    return [np.isin(d["C"], cs[i::k]) for i in range(k)]


def cat(ds):
    ds = [d for d in ds if d is not None and len(d["Y"])]
    return {k: np.concatenate([d[k] for d in ds]) for k in ds[0]} if ds else None


# greutatea fiecărui set la antrenare: puține clipuri din domeniul nostru (telefon, festival) contează mai mult
WEIGHTS = {"rwf_train": 1.0, "rlvs": 1.0, "airtlab": 2.0, "crowd": 3.0, "bp": 3.0, "mosh": 3.0, "own": 5.0}
EXTRA = ("rlvs", "airtlab", "crowd", "bp", "mosh", "own")


def tagged(names, use):
    """Seturile cerute, cu greutatea pe fiecare fereastră și numele setului."""
    out = []
    for n in names:
        d = load(n)
        if d is None or not len(d["Y"]) or n not in use:
            continue
        d["Wt"] = np.full(len(d["Y"]), WEIGHTS[n], np.float32)
        d["S"] = np.full(len(d["Y"]), n)
        out.append(d)
    return cat(out)


def oof(fixed, extra, C):
    """Scor out-of-fold pe `extra` (antrenat pe `fixed` + celelalte fold-uri din extra, pe clip)."""
    s = np.zeros(len(extra["Y"]), np.float32)
    for m in folds(extra):
        tr = cat([fixed, {k: v[~m] for k, v in extra.items()}])
        s[m] = Head(C).fit(tr["X"], tr["Y"], tr["Wt"])(extra["X"][m])
    return s


def cmd_eval(a):
    use = set(a.use.split(","))
    tr, va = tagged(["rwf_train"], {"rwf_train"}), load("rwf_val")
    extra = tagged(EXTRA, use)
    names = [n for n in EXTRA if extra is not None and n in set(extra["S"])]
    print(f"antrenare: rwf_train {len(tr['Y'])} ferestre + {names} {0 if extra is None else len(extra['Y'])}; "
          f"test: rwf_val {len(va['Y'])} + out-of-fold pe celelalte")
    for C in [float(c) for c in a.C.split(",")]:
        full = cat([tr, extra])
        s_va = Head(C).fit(full["X"], full["Y"], full["Wt"])(va["X"])
        s_ex = oof(tr, extra, C) if extra is not None else None
        for thr in [float(t) for t in a.thr.split(",")]:
            print(f"\n--- cap nou C={C} prag {thr}")
            print(summary("rwf_val (test)", va, s_va, thr))
            for n in names:
                m = extra["S"] == n
                print(summary(f"{n} (oof)", {k: v[m] for k, v in extra.items()}, s_ex[m], thr))
    print("\n--- model vechi (cap original), prag 0.8")
    print(summary("rwf_val (test)", va, va["P"], 0.8))
    for n in EXTRA:
        d = load(n)
        if d is not None and len(d["Y"]):
            print(summary(n, d, d["P"], 0.8))
    if a.show and extra is not None and "own" in names:
        m = extra["S"] == "own"
        own = {k: v[m] for k, v in extra.items()}
        for c in np.unique(own["C"]):
            k = own["C"] == c
            print(c, "y", own["Y"][k].max(), "vechi", np.round(own["P"][k], 2).tolist(), "nou",
                  np.round(s_ex[m][k], 2).tolist())


def cmd_fit(a):
    full = cat([tagged(["rwf_train"], {"rwf_train"}), tagged(EXTRA, set(a.use.split(",")))])
    h = Head(a.C).fit(full["X"], full["Y"], full["Wt"])
    np.savez(HEAD, mu=h.mu, sd=h.sd, w=h.w, b=np.float32(h.b), thr=np.float32(a.thr))
    print(f"scris {HEAD}: {len(full['Y'])} ferestre din {sorted(set(full['S']))}, C={a.C}, prag {a.thr}")


def main():
    ap = argparse.ArgumentParser()
    sub = ap.add_subparsers(dest="cmd", required=True)
    f = sub.add_parser("feats")
    f.add_argument("--sets", default="rwf_train,rwf_val,rlvs,airtlab,crowd,bp,mosh,own")
    f.add_argument("--workers", type=int, default=6)
    f.add_argument("--limit", type=int, default=0)
    for name in ("eval", "fit"):
        e = sub.add_parser(name)
        e.add_argument("--C", default="0.05" if name == "eval" else 0.05, type=str if name == "eval" else float)
        e.add_argument("--thr", default="0.5,0.7,0.8" if name == "eval" else 0.7, type=str if name == "eval" else float)
        e.add_argument("--use", default=",".join(EXTRA), help="seturile în plus la antrenare")
        e.add_argument("--show", action="store_true")
    a = ap.parse_args()
    {"feats": cmd_feats, "eval": cmd_eval, "fit": cmd_fit}[a.cmd](a)


if __name__ == "__main__":
    main()
