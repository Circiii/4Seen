"""Antrenează clasificatorul „persoană la sol” (LightGBM pe trăsăturile scheletului, cv.pose_feats).

Date: detecțiile salvate de eval/detect_eval.py cache (UR Fall cam0, GMDCSA24, clipuri de mulțime ca negative).
Etichete pe cadru: UR Fall (-1 / 0 / 1 din urfall-cam0-*.csv), GMDCSA24 (intervalele Falling / Sleeping),
mulțime = 0. Validare: antrenat pe un set, testat pe celălalt (alte camere, alte camere, alți oameni).

  .venv/bin/python scripts/train_fall.py            # validare încrucișată + modelul final în models/fall_lgbm.txt
  .venv/bin/python scripts/train_fall.py --cv-only
"""
from __future__ import annotations

import argparse
import csv
import zlib
import json
import os
import sys

import numpy as np

HERE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, HERE)
sys.path.insert(0, os.path.join(HERE, "eval"))
import detect_eval as de  # noqa: E402

PARAMS = dict(objective="binary", learning_rate=0.05, num_leaves=15, min_data_in_leaf=40, feature_fraction=0.7,
              bagging_fraction=0.8, bagging_freq=1, lambda_l2=1.0, verbose=-1, seed=1)
ROUNDS = 300


def urfd_frame_labels():
    lab = {}
    for f in ("urfall-cam0-falls.csv", "urfall-cam0-adls.csv"):
        p = os.path.join(de.DATA, "urfd", f)
        if os.path.exists(p):
            for r in csv.reader(open(p)):
                lab.setdefault(r[0], []).append(int(r[2]))
    return lab


def frame_label(c, t, urfd_lab):
    """1 = la sol, 0 = nu, None = nu folosim cadrul (tranziție sau cadru ținut artificial)."""
    if c["kind"] == "crowd":
        return 0
    if c["name"].startswith("urfd/"):
        v = urfd_lab[c["name"].split("/")[1]]
        i = int(round(t * 30))
        if i >= len(v):
            return None
        return {1: 1, -1: 0}.get(v[i])
    # GMDCSA24
    dur = de.duration(c["path"])
    if t > dur:
        return None
    ivs = c["lying"] + c.get("dontcare", [])
    if any(a <= t <= b for a, b in ivs):
        return 1
    if c["kind"] == "fall" and c["lying"] and t > c["lying"][0][0] - 1.5:
        return None  # căderea propriu-zisă
    if any(a - 1.0 <= t <= b + 1.0 for a, b in ivs):
        return None
    return 0


def build_one(job):
    """Trăsăturile fiecărei detecții dintr-un clip, calculate de cameră în timpul rejucării (deci și cele de context:
    înălțimea față de omul în picioare), cu eticheta cadrului. Rulează și într-un proces separat."""
    c, tag = job
    d = de.load1(c, tag)
    urfd_lab = urfd_frame_labels()
    g = c["name"].split("/")[0]
    if g == "crowd":
        g = "crowd_a" if zlib.crc32(c["name"].encode()) % 2 == 0 else "crowd_b"
    col = []

    def setup(cam):
        cam.collect = col
    de.replay(d, 3.0, setup=setup, mode="rules")
    step = 3 if c["kind"] == "crowd" else 1  # mulțimile au mii de detecții: luăm un cadru din 3
    X, y = [], []
    for k, (t, ids, F, confs) in enumerate(col):
        if k % step:
            continue
        lab = frame_label(c, t - de.T0, urfd_lab)  # camera rulează pe ceasul T0 + t
        if lab is None:
            continue
        best = int(np.argmax(confs))
        for i in range(len(ids)):
            li = lab if (i == best or c["kind"] == "crowd") else (0 if lab == 0 else None)
            if li is None:
                continue
            X.append(F[i])
            y.append(li)
    return X, y, [g] * len(y)


def build(cs, tag):
    X, y, grp = [], [], []
    for xi, yi, gi in de.pmap(build_one, [(c, tag) for c in cs]):
        X += xi
        y += yi
        grp += gi
    return np.array(X, np.float32), np.array(y), np.array(grp)


def train(X, y):
    import lightgbm as lgb
    w = np.where(y == 1, (y == 0).sum() / max((y == 1).sum(), 1), 1.0) ** 0.5  # clasele dezechilibrate
    return lgb.train(PARAMS, lgb.Dataset(X, y, weight=w), ROUNDS)


def frame_metrics(p, y, thr=0.5):
    from sklearn.metrics import roc_auc_score
    pr = p > thr
    tp, fp, fn = int((pr & (y == 1)).sum()), int((pr & (y == 0)).sum()), int((~pr & (y == 1)).sum())
    auc = roc_auc_score(y, p) if len(set(y)) == 2 else float("nan")
    return f"AUC {auc:.3f} | precizie {tp / max(tp + fp, 1):.2f} recall {tp / max(tp + fn, 1):.2f} " \
           f"(n={len(y)}, la sol={int(y.sum())})"


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("--tag", default="yolo11m-pose_640")
    ap.add_argument("--cv-only", action="store_true")
    ap.add_argument("--thr", default="0.5", type=lambda v: [float(x) for x in v.split(",")])
    ap.add_argument("--out", default=os.path.join(HERE, "models", "fall_lgbm.txt"))
    ap.add_argument("--mode", default="clf", help="clf / both: cum se combină modelul cu regulile la validare")
    a = ap.parse_args()
    cs = de.cached(["urfd", "gmd", "crowd"], a.tag)
    X, y, g = build(cs, a.tag)
    print(f"{len(y)} detecții, {int(y.sum())} la sol; seturi: " +
          ", ".join(f"{s}={int((g == s).sum())}" for s in sorted(set(g))))
    # validare: antrenat fără un set de căderi și fără o jumătate din mulțimi, testat pe ele
    for test in ("urfd", "gmd"):
        tr = (g != test) & (g != "crowd_b")
        m = train(X[tr], y[tr])
        te = g == test
        print(f"test {test:5s}: {frame_metrics(m.predict(X[te]), y[te])}")
        cb = g == "crowd_b"
        print(f"   mulțime nevăzută: detecții „la sol” {int((m.predict(X[cb]) > 0.5).sum())} din {int(cb.sum())}")
        # la nivel de alertă: logica completă a camerei pe clipurile nevăzute
        tmp = os.path.join(de.CACHE, f"fold_{test}.txt")
        m.save_model(tmp)
        held = [c for c in cs if c["name"].split("/")[0] == test or
                (c["kind"] == "crowd" and zlib.crc32(c["name"].encode()) % 2 == 1)]
        rows = de.pmap(de.score_job, [(c, a.tag, 3.0, "rules", tmp, None) for c in held])
        print("\n".join(de.summarize(rows, "   reguli       ")[0]))
        for thr in a.thr:
            rows = de.pmap(de.score_job, [(c, a.tag, 3.0, a.mode, tmp, thr) for c in held])
            print("\n".join(de.summarize(rows, f"   {a.mode} p>{thr:.2f} ")[0]))
    if not a.cv_only:
        m = train(X, y)
        m.save_model(a.out)
        json.dump({"thr": a.thr[0], "n": int(len(y)), "pos": int(y.sum()), "tag": a.tag},
                  open(os.path.splitext(a.out)[0] + ".json", "w"))
        print("salvat", a.out)
