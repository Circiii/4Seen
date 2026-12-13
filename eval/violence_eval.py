"""Evaluarea modelului video de bătăi (violence.py) față de modelul vechi 3D-ResNet-18.

Cadrele sunt luate exact ca în cv.py (Camera._violence): cadre de 320 px lățime la ritmul de procesare
al camerei (--fps, implicit 10), fereastră = ultimele 3 s, 16 cadre alese cu linspace, o evaluare pe secundă.

Date (nu intră în repo, videos/ e ignorat de git):
  RWF-2000 val: videos/eval_data/rwf/raw/val/{Fight,NonFight}/*.avi (doar cercetare, doar evaluare)
  mulțimi de festival / concert: videos/real, videos/raw_demo, videos/demo, videos/eval_data/turb_pos

    .venv/bin/python eval/violence_eval.py run --model x3d   [--device cpu] [--n 100]
    .venv/bin/python eval/violence_eval.py run --model r3d18 [--device mps]
    .venv/bin/python eval/violence_eval.py report [--thr 0.5]

Scorurile se salvează în videos/eval_data/violence_<model>.json; `report` doar citește și calculează.
Pe RWF: AUC pe ferestre de 3 s, AUC/recall/precizie pe clip cu regula „2 la rând” din cv.py
(scor clip = max peste perechi de ferestre consecutive din min(p_i, p_i+1)) și, ca referință,
AUC cu 16 cadre din tot clipul (cum a fost antrenat modelul). Pe mulțimi: P maxim, secunde peste prag,
câte alarme „2 la rând” ar fi pornit modelul singur (fără restul condițiilor din cv.py).
"""
from __future__ import annotations

import argparse
import glob
import json
import os
import sys
import time

import cv2
import numpy as np
import torch

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, ROOT)
import violence  # noqa: E402

RWF = os.path.join(ROOT, "videos", "eval_data", "rwf", "raw", "val")
CROWD_GLOBS = ["videos/real/*.mp4", "videos/raw_demo/*.mp4", "videos/demo/*.mp4",
               "videos/eval_data/turb_pos/*.webm", "videos/eval_data/turb_pos/*.ogv"]
OUT = os.path.join(ROOT, "videos", "eval_data")
SPAN, T = 3.0, 16


# ---------- modele ----------

class X3DModel:
    name = "x3d"

    def __init__(self, dev):
        self.dev = torch.device(dev)
        self.net = violence.X3D()
        self.net.load_state_dict(violence._state_dict(violence.WEIGHTS), strict=True)
        self.net.eval().to(self.dev)

    def prep(self, frames):
        return violence.preprocess(frames)

    @torch.inference_mode()
    def probs(self, batch):
        return self.net(batch.to(self.dev))[:, 1].float().cpu().numpy()


class R3D18Model:
    """Modelul vechi din violence.py: r3d_18, fc 512→2, normalizare ImageNet, 224×224 direct."""
    name = "r3d18"
    MEAN = np.array([0.485, 0.456, 0.406], np.float32)
    STD = np.array([0.229, 0.224, 0.225], np.float32)

    def __init__(self, dev):
        from torchvision.models.video import r3d_18
        self.dev = torch.device(dev)
        m = r3d_18(weights=None)
        m.fc = torch.nn.Linear(512, 2)
        ck = torch.load(os.path.join(ROOT, "models", "violence_r3d18_rwf.pth"), map_location="cpu", weights_only=True)
        m.load_state_dict(ck["model_state_dict"])
        self.net = m.eval().to(self.dev)

    def prep(self, frames):
        if len(frames) != T:
            frames = [frames[i] for i in np.linspace(0, len(frames) - 1, T).round().astype(int)]
        x = np.stack([cv2.resize(cv2.cvtColor(f, cv2.COLOR_BGR2RGB), (224, 224)) for f in frames]).astype(np.float32) / 255.0
        x = (x - self.MEAN) / self.STD
        return torch.from_numpy(x).permute(3, 0, 1, 2).unsqueeze(0).contiguous()

    @torch.inference_mode()
    def probs(self, batch):
        return torch.softmax(self.net(batch.to(self.dev)), 1)[:, 1].float().cpu().numpy()


MODELS = {"x3d": X3DModel, "r3d18": R3D18Model}


def variant(model, span):
    return model if span == SPAN else f"{model}_s{span:g}"


# ---------- cadre ca în cv.py ----------

def read_video(path, fps_proc, native=False):
    """(t, cadru 320 px) la ritmul de procesare al camerei; cu native=True și toate cadrele originale."""
    cap = cv2.VideoCapture(path)
    fps = cap.get(cv2.CAP_PROP_FPS) or 30.0
    if not 1 <= fps <= 120:
        fps = 30.0
    out, full, i, next_t = [], [], 0, 0.0
    while True:
        ok, f = cap.read()
        if not ok:
            break
        t = i / fps
        i += 1
        if native:
            full.append(f)
        if t + 1e-6 >= next_t:
            next_t += 1.0 / fps_proc
            h, w = f.shape[:2]
            out.append((t, cv2.resize(f, (320, int(320 * h / w)))))
    cap.release()
    return out, full


def windows(frames, span=SPAN, step=1.0):
    """Ferestre de `span` s, una pe secundă, fiecare redusă la 16 cadre exact ca în cv.py."""
    if not frames:
        return []
    t0, t_end = frames[0][0], frames[-1][0]
    res, now = [], t0 + span
    while now <= t_end + 0.15:  # ultimul cadru poate fi cu un pas de procesare înainte de capăt
        clip = [f for t, f in frames if 0 <= now - t <= span]
        if len(clip) >= T:
            idx = np.linspace(0, len(clip) - 1, T).astype(int)
            res.append((round(now - t0, 2), [clip[i] for i in idx]))
        now += step
    return res


def score(model, clips, bs=4):
    out = []
    for i in range(0, len(clips), bs):
        x = torch.cat([model.prep(c) for c in clips[i:i + bs]])
        out.extend(model.probs(x).tolist())
    return out


# ---------- rulare ----------

def rwf_files(n):
    files = []
    for lab, cls in ((1, "Fight"), (0, "NonFight")):
        fs = sorted(glob.glob(os.path.join(RWF, cls, "*.avi")))
        if n and len(fs) > n:  # eșantion fix, răspândit uniform peste listă
            fs = [fs[i] for i in np.linspace(0, len(fs) - 1, n).round().astype(int)]
        files += [(f, lab) for f in fs]
    return files


def run(args):
    model = MODELS[args.model](args.device)
    path = os.path.join(OUT, f"violence_{variant(args.model, args.span)}.json")
    res = json.load(open(path)) if os.path.exists(path) else {"rwf": {}, "crowd": {}}
    res["fps_proc"], res["span"] = args.fps, args.span

    # viteza: o evaluare (lot de 1) pe o fereastră reală, ca în aplicație
    frames, _ = read_video(sorted(glob.glob(os.path.join(ROOT, "videos", "real", "*.mp4")))[0], args.fps)
    w = windows(frames, args.span)[0][1]
    score(model, [w])
    ts = []
    for _ in range(args.bench):
        t = time.perf_counter()
        score(model, [w])
        if model.dev.type == "mps":
            torch.mps.synchronize()
        ts.append((time.perf_counter() - t) * 1000)
    res["ms"] = {"device": args.device, "median": float(np.median(ts)), "p90": float(np.percentile(ts, 90)),
                 "threads": torch.get_num_threads(), "load": os.getloadavg()[0]}
    print(f"{args.model} pe {args.device}: {np.median(ts):.0f} ms/evaluare (median din {args.bench})", flush=True)

    crowd = sorted({p for g in CROWD_GLOBS for p in glob.glob(os.path.join(ROOT, g))})
    for p in crowd:
        key = os.path.relpath(p, ROOT)
        if key in res["crowd"]:
            continue
        frames, _ = read_video(p, args.fps)
        ws = windows(frames, args.span)
        res["crowd"][key] = {"t": [t for t, _ in ws], "p": score(model, [c for _, c in ws])}
        print(f"  {key}: {len(ws)} ferestre, P max {max(res['crowd'][key]['p'], default=0):.2f}", flush=True)
        json.dump(res, open(path, "w"))

    files = rwf_files(args.n)
    t0 = time.time()
    for k, (f, lab) in enumerate(files):
        key = os.path.relpath(f, RWF)
        if key in res["rwf"]:
            continue
        frames, native = read_video(f, args.fps, native=True)
        ws = windows(frames, args.span)
        full = [native[i] for i in np.linspace(0, len(native) - 1, T).astype(int)] if native else None
        ps = score(model, [c for _, c in ws] + ([full] if full else []))
        res["rwf"][key] = {"y": lab, "p": ps[:len(ws)], "full": ps[-1] if full else None}
        if k % 20 == 0:
            json.dump(res, open(path, "w"))
            print(f"  RWF {k + 1}/{len(files)} ({time.time() - t0:.0f} s)", flush=True)
    json.dump(res, open(path, "w"))
    print("gata:", path)


# ---------- persoane la capătul fiecărei ferestre (pentru condițiile din cv.py) ----------

def close_ratio(boxes):
    """Cea mai mică distanță între centrele a doi oameni, în înălțimi de corp (ca `close` din cv.py)."""
    best = None
    for a in range(len(boxes)):
        for b in range(a + 1, len(boxes)):
            (x1, y1, x2, y2), (u1, v1, u2, v2) = boxes[a], boxes[b]
            h = ((y2 - y1) + (v2 - v1)) / 2
            d = np.hypot((x1 + x2 - u1 - u2) / 2, (y1 + y2 - v1 - v2) / 2)
            if h > 0 and (best is None or d / h < best):
                best = d / h
    return best


def persons(args):
    """YOLO pose (ca în cv.py: conf 0,25, imgsz 640) pe cadrul de la capătul fiecărei ferestre deja evaluate."""
    from ultralytics import YOLO
    yolo = YOLO(os.path.join(ROOT, "yolo11m-pose.pt"))
    src = json.load(open(os.path.join(OUT, "violence_x3d.json")))
    path = os.path.join(OUT, "violence_persons.json")
    res = json.load(open(path)) if os.path.exists(path) else {"rwf": {}, "crowd": {}}
    jobs = [("crowd", k, os.path.join(ROOT, k), v["t"]) for k, v in src["crowd"].items()]
    jobs += [("rwf", k, os.path.join(RWF, k), [SPAN + i for i in range(len(v["p"]))]) for k, v in src["rwf"].items()]
    for n, (part, key, p, ts) in enumerate(jobs):
        if key in res[part]:
            continue
        cap = cv2.VideoCapture(p)
        fps = cap.get(cv2.CAP_PROP_FPS) or 30.0
        if not 1 <= fps <= 120:
            fps = 30.0
        idx = [max(0, int(t * fps + 1e-6)) for t in ts]  # ultimul cadru cu timpul ≤ capătul ferestrei
        seen, i, last = {}, 0, None

        def detect(frame):
            r = yolo.predict(frame, imgsz=640, conf=0.25, classes=[0], device=args.device, verbose=False)[0]
            bx = r.boxes.xyxy.cpu().numpy().tolist()
            return {"n": len(bx), "close": close_ratio(bx)}
        while i <= max(idx, default=-1):
            ok, f = cap.read()
            if not ok:
                break
            if i in idx:
                seen[i] = detect(f)
            last, i = f, i + 1
        cap.release()
        tail = detect(last) if last is not None and any(j not in seen for j in idx) else None
        res[part][key] = [seen.get(j, tail) for j in idx]
        if n % 25 == 0:
            json.dump(res, open(path, "w"))
            print(f"  persoane {n + 1}/{len(jobs)}", flush=True)
    json.dump(res, open(path, "w"))
    print("gata:", path)


# ---------- raport ----------

FESTIVAL = ("videos/real/", "videos/demo/", "videos/raw_demo/")  # restul: mosh / turbulență (turb_pos)


def two_in_row(p):
    """Scorul regulii din cv.py: cel mai bun min(p_i, p_i+1) peste ferestre consecutive."""
    return max((min(a, b) for a, b in zip(p, p[1:])), default=max(p, default=0.0))


def runs_above(p, thr):
    """(alarme „2 la rând”, secunde peste prag)."""
    alarms, run, above = 0, 0, 0
    for v in p:
        run = run + 1 if v > thr else 0
        above += v > thr
        alarms += run == 2
    return alarms, above


def simulate(p, info, thr, rule, k=2):
    """Câte alarme ar da cv.py pe un șir de ferestre (fără lovitura pe schelet, care nu e simulată).
    vechi (cv.py acum): hit = p > prag; sub 2 persoane fereastra se sare și hiturile rămân;
            alarmă la ≥2 hituri dacă atunci 2–6 persoane și doi oameni la < 1,2 înălțimi de corp.
    propus: hit = p > prag ȘI 2–6 persoane în aceeași secundă; sub 2 persoane seria se rupe;
            alarmă la ≥k hituri la rând dacă doi oameni sunt la < 1,5 înălțimi de corp.
    Pauză de 20 s după o alarmă, ca în cv.py."""
    hits, alarms, cool = 0, 0, -99
    for i, (v, d) in enumerate(zip(p, info)):
        if d is None or d["n"] < 2:
            if rule != "vechi":
                hits = 0
            continue
        if rule == "vechi":
            hits = hits + 1 if v > thr else 0
            fire = hits >= 2 and d["n"] <= 6 and d["close"] is not None and d["close"] < 1.2
        else:
            hits = hits + 1 if (v > thr and d["n"] <= 6) else 0
            fire = hits >= k and d["close"] is not None and d["close"] < 1.5
        if fire and i - cool >= 20:
            alarms, cool = alarms + 1, i
    return alarms


def pr(y, s, thr):
    y, s = np.asarray(y), np.asarray(s)
    tp = int(((s > thr) & (y == 1)).sum())
    fp = int(((s > thr) & (y == 0)).sum())
    fn = int(((s <= thr) & (y == 1)).sum())
    return tp / max(tp + fn, 1), (tp / (tp + fp) if tp + fp else float("nan")), fp


def report(args):
    from sklearn.metrics import roc_auc_score
    ppath = os.path.join(OUT, "violence_persons.json")
    pers = json.load(open(ppath)) if os.path.exists(ppath) else {"rwf": {}, "crowd": {}}
    names = sorted(os.path.basename(f)[9:-5] for f in glob.glob(os.path.join(OUT, "violence_*.json")))
    res = {n: json.load(open(os.path.join(OUT, f"violence_{n}.json"))) for n in names if n != "persons"}
    common = set.intersection(*[{k for k, v in r["rwf"].items() if v["p"]} for r in res.values()])  # aceleași clipuri
    for name, r in res.items():
        thr = 0.8 if name == "r3d18" else args.thr
        span = r.get("span", SPAN)
        off = int(round(span - SPAN))  # persoanele sunt pe secunde de la 3 s; fereastra i se termină la span + i
        keys = sorted(common)
        rw = [r["rwf"][k] for k in keys]
        y = [v["y"] for v in rw]
        win_y = [v["y"] for v in rw for _ in v["p"]]
        win_p = [p for v in rw for p in v["p"]]
        clip_s = [two_in_row(v["p"]) for v in rw]
        full_s = [v["full"] for v in rw]
        nf, nn = sum(y), len(y) - sum(y)
        fest = {k: v["p"] for k, v in r["crowd"].items() if k.startswith(FESTIVAL)}
        mosh = {k: v["p"] for k, v in r["crowd"].items() if not k.startswith(FESTIVAL)}
        print(f"\n## {name}  ({nf} Fight + {nn} NonFight RWF val, {r['fps_proc']:g} fps procesare, "
              f"{r['ms']['median']:.0f} ms/evaluare pe {r['ms']['device']}, load {r['ms']['load']:.1f})")
        print(f"AUC fereastră {span:g} s: {roc_auc_score(win_y, win_p):.3f} | AUC clip „2 la rând”: {roc_auc_score(y, clip_s):.3f}"
              f" | AUC clip întreg (16 cadre din 5 s): {roc_auc_score(y, full_s):.3f}")
        pmax = lambda d: max((max(p, default=0) for p in d.values()), default=0)  # noqa: E731
        print(f"P max: festival {pmax(fest):.2f} ({len(fest)} clipuri), mosh/turbulență {pmax(mosh):.2f} ({len(mosh)} clipuri)")
        print("\nDoar modelul, regula „2 la rând”:")
        print("prag | recall | precizie | FP NonFight | recall fereastră | alarme festival | sec. peste prag festival | alarme mosh")
        for t in sorted({0.5, 0.7, 0.8, 0.9, 0.95, 0.98, thr}):
            rc, pc, fp = pr(y, clip_s, t)
            rcw = pr(win_y, win_p, t)[0]
            af = sum(runs_above(p, t)[0] for p in fest.values())
            sf = sum(runs_above(p, t)[1] for p in fest.values())
            am = sum(runs_above(p, t)[0] for p in mosh.values())
            print(f"{t:.2f} | {rc:.2f} | {pc:.2f} | {fp}/{nn} | {rcw:.2f} | {af} | {sf}/{sum(map(len, fest.values()))} | {am}")
        if pers["rwf"] or pers["crowd"]:
            have = [i for i, k in enumerate(keys) if k in pers["rwf"]]
            print(f"\nCu condițiile din cv.py (persoane din YOLO pose, {len(have)} clipuri RWF; fără lovitura pe schelet):")
            print("regulă | prag | recall RWF | FP NonFight | alarme festival | alarme mosh/turbulență")
            rules = [("vechi", 0.8, 2)] if name == "r3d18" else [("vechi", 0.8, 2)]
            if name.startswith("x3d"):
                rules += [("propus", t, 2) for t in (0.5, 0.8, 0.9)]
            for rule, t, k in rules:
                a = [simulate(rw[i]["p"], pers["rwf"][keys[i]][off:], t, rule, k) > 0 for i in have]
                yy = [y[i] for i in have]
                tp = sum(1 for z, l in zip(a, yy) if z and l == 1)
                fp = sum(1 for z, l in zip(a, yy) if z and l == 0)
                af = sum(simulate(p, pers["crowd"].get(c, [])[off:], t, rule, k) for c, p in fest.items())
                am = sum(simulate(p, pers["crowd"].get(c, [])[off:], t, rule, k) for c, p in mosh.items())
                lab = rule if rule == "vechi" else f"{rule}, {k} la rând"
                print(f"{lab} | {t:.2f} | {tp / max(sum(yy), 1):.2f} | {fp}/{len(yy) - sum(yy)} | {af} | {am}")
        print(f"\nmulțime | ferestre | P max | sec. peste {thr:g} | alarme „2 la rând” (doar model)")
        for k, p in sorted(r["crowd"].items()):
            al, ab = runs_above(p["p"], thr)
            print(f"{k} | {len(p['p'])} | {max(p['p'], default=0):.2f} | {ab} | {al}")


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    sub = ap.add_subparsers(dest="cmd", required=True)
    a = sub.add_parser("run")
    a.add_argument("--model", choices=list(MODELS), default="x3d")
    a.add_argument("--device", default="cpu")
    a.add_argument("--n", type=int, default=100, help="clipuri pe clasă din RWF val (0 = toate)")
    a.add_argument("--fps", type=float, default=10.0, help="ritmul de procesare al camerei în cv.py")
    a.add_argument("--bench", type=int, default=10)
    a.add_argument("--span", type=float, default=SPAN, help="lungimea ferestrei în secunde (cv.py: 3)")
    c = sub.add_parser("persons")
    c.add_argument("--device", default="cpu")
    b = sub.add_parser("report")
    b.add_argument("--thr", type=float, default=0.9)
    args = ap.parse_args()
    {"run": run, "persons": persons, "report": report}[args.cmd](args)
