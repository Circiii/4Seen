"""Evaluare numărare oameni (densitatea pers/m² = număr / suprafața cadrului).

Seturi cu număr real:
  A    ShanghaiTech A, mulțimi dense (182 imagini de test)
  B    ShanghaiTech B, stradă (316 imagini de test)
  room un cadru din fiecare clip GMDCSA24: o persoană filmată de aproape într-o cameră (ca telefonul din demo)
  coco COCO val2017: 1–30 persoane de aproape (mediana înălțimii casetelor ≥ 20% din cadru), 193 imagini
Metode: YOLO-pose (cât vede detectorul), modelele de densitate din crowd.py (CLIP-EBC, ZIP) și combinațiile:
max (vechi), switch (crowd.fuse, în aplicație), region (încercare respinsă).

  .venv/bin/python eval/count_eval.py cache --methods yolo,ebc,zip-t-nwpu  # rulează modelele (GPU), scrie cache
  .venv/bin/python eval/count_eval.py report                                # tabel + reglajul combinației (CPU)
  .venv/bin/python eval/count_eval.py bench                                 # ms/cadru pe un cadru 1280×720
  .venv/bin/python eval/count_eval.py clips                                 # numărătorile pe clipurile demo
  .venv/bin/python eval/count_eval.py video                                 # netezirea în timp (clipuri GMDCSA24)

Combinația se reglează cu validare încrucișată în 2 (indici pari / impari): parametrii aleși pe o jumătate
sunt raportați pe cealaltă („cv”); rândul „app” = parametrii din crowd.py, aleși pe toate imaginile.
Imaginile: videos/eval_data/sht/{A,B}/*.jpg + counts.csv, videos/eval_data/coco/*.jpg + counts.csv
(nume, număr de persoane, mediana înălțimii casetelor), videos/eval_data/gmd/.
"""
from __future__ import annotations

import argparse
import csv
import glob
import itertools
import os
import sys
import time

import cv2
import numpy as np

HERE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, HERE)
DATA = os.environ.get("EVAL_DATA", os.path.join(HERE, "videos", "eval_data"))
CACHE = os.path.join(DATA, "cache", "count")
SETS = ["A", "B", "room", "coco"]
CLIPS = ["scena", "multime", "intrare"]


# ---------------- date ----------------
def from_csv(d, limit):
    rows = list(csv.reader(open(os.path.join(d, "counts.csv"))))[1:]
    rows = rows[::max(1, len(rows) // limit)][:limit] if limit else rows
    for r in rows:
        yield r[0], cv2.imread(os.path.join(d, r[0])), float(r[1])


def room(limit):
    vids = sorted(glob.glob(os.path.join(DATA, "gmd", "Subject *", "*", "*.mp4")))
    vids = vids[::max(1, len(vids) // limit)][:limit] if limit else vids
    for v in vids:
        cap = cv2.VideoCapture(v)
        cap.set(cv2.CAP_PROP_POS_FRAMES, int(cap.get(cv2.CAP_PROP_FRAME_COUNT) * 0.3))
        ok, f = cap.read()
        cap.release()
        if ok:
            yield os.path.relpath(v, DATA), f, 1.0


def images(s, limit=0):
    if s == "room":
        return room(limit)
    return from_csv(os.path.join(DATA, "coco") if s == "coco" else os.path.join(DATA, "sht", s), limit)


# ---------------- modele ----------------
def load(method):
    if method == "yolo":
        from ultralytics import YOLO
        from cv import pick_device
        m, dev = YOLO(os.path.join(HERE, "yolo11m-pose.pt")), pick_device()

        def run(img):  # aceiași parametri ca în cv.py
            r = m(img, verbose=False, classes=[0], conf=0.25, iou=0.5, imgsz=640, device=dev)[0]
            return np.c_[r.boxes.xyxy.cpu().numpy(), r.boxes.conf.cpu().numpy()]
        return run
    import crowd
    c = crowd.Counter() if method == "ebc" else crowd.ZipCounter(method)
    return c.count


def cache_path(s, method):
    return os.path.join(CACHE, f"{s}__{method}.npz")


def do_cache(a):
    os.makedirs(CACHE, exist_ok=True)
    for method in a.methods:
        run = load(method)
        for s in a.sets:
            p = cache_path(s, method)
            if os.path.exists(p) and not a.force:
                continue
            names, gts, outs, ms, shapes = [], [], [], [], []
            for name, img, gt in images(s, a.limit):
                if img is None:
                    continue
                t0 = time.perf_counter()
                o = run(img)
                ms.append(1000 * (time.perf_counter() - t0))
                names.append(name), gts.append(gt), shapes.append(img.shape[:2])
                outs.append(o if method == "yolo" else o[1].astype(np.float16))
            arr = np.empty(len(outs), object)
            arr[:] = outs
            np.savez_compressed(p, names=np.array(names), gt=np.array(gts), out=arr, ms=np.array(ms),
                                hw=np.array(shapes))
            print(f"{s} {method}: {len(names)} imagini, {np.median(ms):.0f} ms mediana")


def read(s, method):
    z = np.load(cache_path(s, method), allow_pickle=True)  # fișiere scrise de noi, nu descărcate
    return {k: z[k] for k in z.files}


# ---------------- combinații ----------------
def box_mask(shape, boxes, W, H, grow=1.0):
    """Blocurile hărții (shape) acoperite de casete (în pixelii cadrului W×H)."""
    mh, mw = shape
    sy, sx = mh / H, mw / W
    m = np.zeros(shape, bool)
    for x1, y1, x2, y2 in boxes:
        cx, cy, rx, ry = (x1 + x2) / 2, (y1 + y2) / 2, (x2 - x1) / 2 * grow, (y2 - y1) / 2 * grow
        m[max(0, int((cy - ry) * sy)):int(np.ceil((cy + ry) * sy)),
          max(0, int((cx - rx) * sx)):int(np.ceil((cx + rx) * sx))] = True
    return m


def region(dm, boxes, W, H, h_big, grow, thr, slack, inbox):
    """Încercare respinsă: YOLO în casetele mari (≥ h_big din înălțime), harta în rest (blocuri ≥ thr, minus slack);
    cu inbox, în casete contează și harta dacă numără mai mult."""
    big = boxes[(boxes[:, 3] - boxes[:, 1]) >= h_big * H]
    inside = box_mask(dm.shape, big, W, H, grow)
    n_in = max(float(len(big)), float(dm[inside].sum())) if inbox else float(len(big))
    return n_in + max(0.0, float(dm[~inside & (dm >= thr)].sum()) - slack)


def fuse_eval(dm, boxes, H, W, rule, p):
    """Numărul din harta de densitate dm (H/k, W/k) și casetele YOLO [x1,y1,x2,y2,conf] ale cadrului H×W."""
    import crowd
    n_d = float(dm.sum())
    if rule == "dens":
        return n_d
    if rule == "yolo":
        return float(len(boxes))
    if rule == "max":
        return max(n_d, float(len(boxes)))
    if rule == "region":
        return region(dm, boxes[:, :4], W, H, **p)
    return crowd.fuse(dm, boxes, W, H, **p)  # regula din aplicație


GRID = {
    "region": [dict(h_big=h, grow=g, thr=t, slack=k, inbox=i) for h, g, t, k, i in itertools.product(
        (0.0, 0.1, 0.2, 9.0), (1.0, 1.2), (0.0, 0.05, 0.1), (0.0, 1.0, 2.0, 4.0), (True, False))],
    "switch": [dict(a=a, b=b) for a, b in itertools.product((0.8, 1.0, 1.2, 1.5, 2.0, 3.0),
                                                            (0.0, 2.0, 3.0, 5.0, 8.0, 12.0, 20.0))],
}


def score(pred, gt):
    pred, gt = np.asarray(pred, float), np.asarray(gt, float)
    return np.abs(pred - gt).mean(), np.mean(np.abs(pred - gt) / np.maximum(gt, 1))


def do_report(a):
    dens = [m for m in a.methods if m != "yolo"]
    data = {s: {m: read(s, m) for m in ["yolo"] + dens if os.path.exists(cache_path(s, m))} for s in a.sets}
    sets = [s for s in a.sets if "yolo" in data[s]]

    def preds(s, m, rule, p, idx):
        Y, D = data[s]["yolo"], data[s][m]
        return [fuse_eval(D["out"][i].astype(np.float32), Y["out"][i], *Y["hw"][i], rule, p) for i in idx]

    rows = []
    for s in sets:
        n = len(data[s]["yolo"]["gt"])
        gt = data[s]["yolo"]["gt"]
        mae, rel = score([len(b) for b in data[s]["yolo"]["out"]], gt)
        rows.append((s, "yolo", "-", mae, rel, np.median(data[s]["yolo"]["ms"])))
        for m in dens:
            if m not in data[s]:
                continue
            for rule, p in (("dens", None), ("max", None), ("app", {})):
                mae, rel = score(preds(s, m, "switch" if rule == "app" else rule, p, range(n)), gt)
                rows.append((s, m, rule, mae, rel, np.median(data[s][m]["ms"])))
    # reglaj cu validare încrucișată: aceiași parametri pe toate seturile; obiectiv = media pe seturi a erorii
    # relative împărțite la a celei mai bune metode simple pe acel set (YOLO sau densitatea), ca un regim
    # să nu fie sacrificat pentru celălalt
    for m in dens:
        if not all(m in data[s] for s in sets):
            continue
        for rule, grid in GRID.items():
            oof = {s: np.zeros(len(data[s]["yolo"]["gt"])) for s in sets}
            chosen = []
            for fold in (0, 1):
                tr = {s: [i for i in range(len(oof[s])) if i % 2 == fold] for s in sets}
                te = {s: [i for i in range(len(oof[s])) if i % 2 != fold] for s in sets}
                ref = {s: max(1e-3, min(score(preds(s, m, r, None, tr[s]), data[s]["yolo"]["gt"][tr[s]])[1]
                                        for r in ("yolo", "dens"))) for s in sets}
                best = min(grid, key=lambda p: np.mean([score(preds(s, m, rule, p, tr[s]),
                                                              data[s]["yolo"]["gt"][tr[s]])[1] / ref[s] for s in sets]))
                chosen.append(best)
                for s in sets:
                    oof[s][te[s]] = preds(s, m, rule, best, te[s])
            for s in sets:
                mae, rel = score(oof[s], data[s]["yolo"]["gt"])
                rows.append((s, m, f"{rule} cv", mae, rel, np.median(data[s][m]["ms"])))
            print(f"{m} {rule}: parametri aleși pe fiecare jumătate {chosen}")
    print(f"\n{'set':5s} {'model':11s} {'regulă':10s} {'MAE':>8s} {'rel':>6s} {'ms':>5s}")
    for s, m, rule, mae, rel, ms in rows:
        print(f"{s:5s} {m:11s} {rule:10s} {mae:8.2f} {100 * rel:5.1f}% {ms:5.0f}")
    if a.dump:
        with open(a.dump, "w") as f:
            csv.writer(f).writerows([("set", "model", "rule", "mae", "rel", "ms")] + rows)


def do_bench(a):
    cap = cv2.VideoCapture(os.path.join(HERE, "videos", "real", "scena.mp4"))
    ok, img = cap.read()
    img = cv2.resize(img, (1280, 720))
    for m in a.methods:
        run = load(m)
        for _ in range(3):
            run(img)
        ts = []
        for _ in range(15):
            t0 = time.perf_counter()
            run(img)
            ts.append(1000 * (time.perf_counter() - t0))
        print(f"{m:11s} {np.median(ts):6.0f} ms/cadru 1280×720 (min {min(ts):.0f})")


def frames(path, every):
    """Un cadru la `every` secunde din clip."""
    cap = cv2.VideoCapture(path)
    step = max(1, int(round((cap.get(cv2.CAP_PROP_FPS) or 30) * every)))
    i = 0
    while True:
        ok, f = cap.read()
        if not ok:
            break
        if i % step == 0:
            yield f
        i += 1


def counts_on(path, runs, m, every):
    """(YOLO, densitate, combinația veche, combinația nouă) pe fiecare cadru eșantionat."""
    import crowd
    out = []
    for f in frames(path, every):
        H, W = f.shape[:2]
        boxes = runs["yolo"](f)
        n, dm = runs[m](f)
        out.append((len(boxes), n, max(n, len(boxes)), crowd.fuse(dm, boxes, W, H)))
    return np.array(out, float).reshape(-1, 4)


SMOOTH = {"brut": dict(k=1), "mediana 3": dict(k=3), "mediana 5": dict(k=5), "ema 0.5": dict(ema=0.5)}


def smooth(seq, k=1, ema=None):
    import crowd
    s = crowd.Smoother(k=k, ema=ema)
    return np.array([s(x) for x in seq])


def do_clips(a):
    """Numărătorile pe clipurile demo (un cadru la --every s) și cât sar de la un cadru la altul."""
    runs = {m: load(m) for m in a.methods}
    for c in CLIPS:
        for m in a.methods:
            if m == "yolo":
                continue
            r = counts_on(os.path.join(HERE, "videos", "real", f"{c}.mp4"), runs, m, a.every)
            print(f"{c:8s} {m:11s} YOLO {r[:, 0].mean():5.0f} | densitate {r[:, 1].mean():5.0f} ±{r[:, 1].std():3.0f} | "
                  f"max(vechi) {r[:, 2].mean():5.0f} | nou {r[:, 3].mean():5.0f} ±{r[:, 3].std():3.0f}")
            for k, p in SMOOTH.items():
                v = smooth(r[:, 3], **p)
                print(f"           netezire {k:10s} salt mediu între cadre {np.abs(np.diff(v)).mean():5.1f}")


def do_video(a):
    """Netezirea în timp pe clipurile GMDCSA24 (o persoană tot timpul): eroarea pe fiecare cadru eșantionat."""
    runs = {m: load(m) for m in a.methods}
    vids = sorted(glob.glob(os.path.join(DATA, "gmd", "Subject *", "*", "*.mp4")))
    vids = vids[::max(1, len(vids) // a.limit)][:a.limit] if a.limit else vids
    for m in a.methods:
        if m == "yolo":
            continue
        rs = [counts_on(v, runs, m, a.every) for v in vids]
        for i, name in enumerate(("YOLO", "densitate", "max(vechi)", "nou")):
            print(f"{m} {name:11s} MAE pe cadru {np.mean(np.concatenate([np.abs(r[:, i] - 1) for r in rs])):.3f}")
        for k, p in SMOOTH.items():
            e = np.concatenate([np.abs(np.round(smooth(r[:, 3], **p)) - 1) for r in rs])
            print(f"{m} nou + {k:10s} MAE (rotunjit, ca în aplicație) {e.mean():.3f}, cadre greșite {100 * (e > 0).mean():.1f}%")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("cmd", choices=["cache", "report", "bench", "clips", "video"])
    ap.add_argument("--sets", default=",".join(SETS), type=lambda s: s.split(","))
    ap.add_argument("--methods", default="yolo,ebc,zip-t-nwpu", type=lambda s: s.split(","))
    ap.add_argument("--limit", type=int, default=0)
    ap.add_argument("--force", action="store_true")
    ap.add_argument("--every", type=float, default=1.0, help="secunde între cadrele eșantionate din clipuri")
    ap.add_argument("--dump", default=None, help="CSV cu tabelul")
    a = ap.parse_args()
    {"cache": do_cache, "report": do_report, "bench": do_bench, "clips": do_clips, "video": do_video}[a.cmd](a)


if __name__ == "__main__":
    main()
