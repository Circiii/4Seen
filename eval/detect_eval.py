"""Evaluare offline a detecției (căderi, conflict, turbulență, contra-flux) pe clipuri etichetate.

Pas 1, `cache`: rulează YOLO-pose + ByteTrack o singură dată pe fiecare clip, la ritmul inferenței live (10 cadre/s),
și salvează detecțiile + fluxul optic. Pas 2, `score`: rejoacă logica din cv.Camera pe detecțiile salvate, cu ceas
simulat (rezultat determinist, independent de cât de ocupată e placa video), și calculează:
  - recall: intervale „persoană la sol” (≥ 4 s) cu alertă CĂDERE în interval;
  - întârzierea până la alertă (de la începutul intervalului);
  - alarme false: alerte în afara intervalelor etichetate, pe minut de clip.

  .venv/bin/python eval/detect_eval.py cache [--sets urfd,gmd,crowd,demo] [--imgsz 640] [--model yolo11m-pose.pt]
  .venv/bin/python eval/detect_eval.py score [--sets ...] [--down 3] [--show]

Datele (nu sunt în repo): EVAL_DATA (implicit videos/eval_data) cu urfd/ (UR Fall, cam0) și gmd/ (GMDCSA24);
vezi scripts/get_eval_data.sh.
"""
from __future__ import annotations

import argparse
import csv
import glob
import json
import os
import pickle
import sys
import time

import cv2
import numpy as np

HERE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, HERE)
DATA = os.environ.get("EVAL_DATA", os.path.join(HERE, "videos", "eval_data"))
CACHE = os.environ.get("EVAL_CACHE", os.path.join(DATA, "cache"))
SIM_FPS = 10.0
T0 = 1000.0  # inferența live: ~10–15 cadre/s pe cameră
HOLD = 6.0  # clipurile de cădere se termină cu persoana la sol: ultimul cadru mai stă 6 s
MIN_LY = 4.0  # intervalele „la sol” mai scurte de atât nu se cer detectate (down_secs = 3)


# ---------------- clipurile ----------------
def runs(labels, fps, val=1):
    """Intervalele (start, end) în secunde în care eticheta e `val` (cadrele numărate de la 0)."""
    out, s = [], None
    for i, v in enumerate(labels + [None]):
        if v == val and s is None:
            s = i
        elif v != val and s is not None:
            out.append([s / fps, i / fps])
            s = None
    return out


def urfd():
    d = os.path.join(DATA, "urfd")
    lab = {}
    for f in ("urfall-cam0-falls.csv", "urfall-cam0-adls.csv"):
        p = os.path.join(d, f)
        if not os.path.exists(p):
            continue
        for r in csv.reader(open(p)):
            lab.setdefault(r[0], []).append(int(r[2]))
    out = []
    for name, v in sorted(lab.items()):
        path = os.path.join(d, f"{name}-cam0.mp4")
        if not os.path.exists(path):
            continue
        ly = runs(v, 30.0)
        hold = HOLD if v[-1] == 1 else 0.0
        if hold and ly:
            ly[-1][1] += hold
        fall = name.startswith("fall")
        # la activitățile zilnice „la sol” e culcat intenționat: nu cerem alertă, dar nici nu e alarmă falsă
        out.append({"name": f"urfd/{name}", "path": path, "crop": (320, 0, 320, 240), "hold": hold,
                    "lying": ly if fall else [], "dontcare": [] if fall else ly,
                    "kind": "fall" if fall else "adl"})
    return out


def gmd():
    """GMDCSA24: Subject N/{Fall,ADL}/NN.mp4 + Fall.csv / ADL.csv (intervalele căderii)."""
    root = os.path.join(DATA, "gmd")
    out = []
    for sub in sorted(glob.glob(os.path.join(root, "Subject *"))):
        sname = os.path.basename(sub).replace(" ", "")
        for kind in ("Fall", "ADL"):
            ann = {}
            p = os.path.join(sub, f"{kind}.csv")
            if os.path.exists(p):
                for r in csv.DictReader(open(p, encoding="utf-8-sig")):
                    ann[r.get("File Name") or r.get("file_name") or list(r.values())[0]] = r
            for v in sorted(glob.glob(os.path.join(sub, kind, "*.mp4"))):
                fn = os.path.basename(v)
                r = ann.get(fn) or {}
                cls = gmd_classes(r)
                dur = duration(v)
                # „Sleeping” = culcat în pat: o alertă acolo nu e nici ratare, nici alarmă falsă
                dc = [iv for k, ivs in cls.items() if k.startswith("sleeping") or k.startswith("lying") for iv in ivs]
                ly = []
                if kind == "Fall":
                    # „Fall(ing) (..)[a to b]” ține până la finalul clipului; la sol ~0,5 s după început, apoi 6 s
                    st = [iv[0] for k, ivs in cls.items() if k.startswith("fall") for iv in ivs]
                    ly = [[min(st) + 0.5, dur + HOLD]] if st else []
                out.append({"name": f"gmd/{sname}/{kind}/{fn}", "path": v, "crop": None,
                            "hold": HOLD if kind == "Fall" else 0.0, "lying": ly, "dontcare": dc,
                            "kind": "fall" if kind == "Fall" else "adl",
                            "desc": (r.get("Description") or "").strip()})
    return out


def gmd_classes(r):
    """„Falling (SW)[3.4 to 6]; Sitting[0 to 3.4]” -> {"falling (sw)": [[3.4, 6.0]], "sitting": [[0, 3.4]]}"""
    import re
    txt = next((v for k, v in r.items() if k and k.strip() == "Classes"), "") or ""
    out = {}
    for name, body in re.findall(r"([^\[\];]+)\[([^\]]*)\]", txt):
        for a, b in re.findall(r"(\d+(?:\.\d+)?)\s*(?:to)?\s+(\d+(?:\.\d+)?)", body):
            out.setdefault(name.strip().lower(), []).append([float(a), float(b)])
    # „Falling (FW); Sitting[0 to 1.7]”: căderea fără interval începe după ultima activitate
    m = re.search(r"(?:^|;)\s*(fall[^\[\];]*)(?:;|$)", txt.strip(), re.I)
    if m and not any(k.startswith("fall") for k in out):
        ends = [iv[1] for ivs in out.values() for iv in ivs]
        out[m.group(1).strip().lower()] = [[max(ends) if ends else 0.0, 1e9]]
    return out


def crowd():
    """Clipuri de mulțime fără cădere: tot ce apare e alarmă falsă (max. 60 s din fiecare)."""
    vids = [os.path.join(HERE, "videos", "real", f) for f in ("scena.mp4", "multime.mp4", "intrare.mp4")]
    vids += [os.path.join(HERE, "videos", "raw_demo", f) for f in ("px26744649.mp4", "px37994383.mp4", "mk4188.mp4",
                                                                  "px9548487.mp4")]
    vids += sorted(glob.glob(os.path.join(HERE, "videos", "real", "raw", "*.mp4")))
    skip = ("1vjS07heb7M",)  # leșinul de la concert: e chiar o persoană la sol
    return [{"name": "crowd/" + os.path.basename(v), "path": v, "crop": None, "hold": 0.0, "lying": [],
             "kind": "crowd", "max_s": 60.0} for v in vids if os.path.exists(v) and not any(s in v for s in skip)]


def demo():
    """Clipurile demo: căderea curată (mixkit 48071, cade la ~2,5 s și rămâne jos) și leșinul de la concert."""
    out = []
    p = os.path.join(HERE, "videos", "raw_demo", "mk48071.mp4")
    if os.path.exists(p):
        out.append({"name": "demo/mk48071", "path": p, "crop": None, "hold": 0.0, "lying": [[3.0, duration(p)]],
                    "kind": "fall"})
    p = os.path.join(HERE, "videos", "demo", "cadere.mp4")
    if os.path.exists(p):
        out.append({"name": "demo/cadere", "path": p, "crop": None, "hold": 0.0, "lying": None, "kind": "info"})
    p = os.path.join(HERE, "videos", "real", "cadere.mp4")
    if os.path.exists(p):
        out.append({"name": "demo/real_cadere", "path": p, "crop": None, "hold": 0.0, "lying": None, "kind": "info"})
    return out


def bp():
    """Beach, Please! (camerele oficiale ale festivalului, ținta demo-ului): fără căderi, orice alarmă e falsă."""
    vids = sorted(glob.glob(os.path.join(HERE, "videos", "real", "bp_*.mp4")))
    return [{"name": "bp/" + os.path.basename(v), "path": v, "crop": None, "hold": 0.0, "lying": [],
             "kind": "crowd", "max_s": 600.0} for v in vids]


SETS = {"urfd": urfd, "gmd": gmd, "crowd": crowd, "demo": demo, "bp": bp}


_DUR = {}


def duration(path):
    if path in _DUR:
        return _DUR[path]
    cap = cv2.VideoCapture(path)
    d = cap.get(cv2.CAP_PROP_FRAME_COUNT) / (cap.get(cv2.CAP_PROP_FPS) or 30)
    cap.release()
    _DUR[path] = d
    return d


def clips(sets):
    out = []
    for s in sets:
        out += SETS[s]()
    return out


def cache_path(c, tag):
    return os.path.join(CACHE, tag, c["name"].replace("/", "__") + ".pkl")


# ---------------- pas 1: detecții ----------------
def frames(c):
    """Cadrele clipului la SIM_FPS (decupate), apoi ultimul cadru ținut `hold` secunde."""
    cap = cv2.VideoCapture(c["path"])
    fps = cap.get(cv2.CAP_PROP_FPS) or 30
    max_s = c.get("max_s", 1e9)
    i, k, last = 0, 0, None
    while True:
        ok = cap.grab()
        if not ok:
            break
        t = i / fps
        i += 1
        if t + 1e-6 < k / SIM_FPS:
            continue
        if t > max_s:
            break
        ok, f = cap.retrieve()
        if not ok:
            break
        if c["crop"]:
            x, y, w, h = c["crop"]
            f = f[y:y + h, x:x + w]
        if f.shape[1] > 1280:  # ca în cv.Camera._frame
            s = 1280 / f.shape[1]
            f = cv2.resize(f, None, fx=s, fy=s)
        last = f
        yield k / SIM_FPS, f
        k += 1
    cap.release()
    if last is not None:
        t0 = k / SIM_FPS
        for j in range(int(c["hold"] * SIM_FPS)):
            yield t0 + j / SIM_FPS, last


def cmd_cache(a):
    from ultralytics import YOLO
    from cv import Camera, pick_device, unpack
    dev = pick_device()
    tag = f"{os.path.splitext(os.path.basename(a.model))[0]}_{a.imgsz}" + (f"_c{a.conf:g}" if a.conf != 0.25 else "") \
        + ("_shared" if a.shared else "")
    cs = [c for c in clips(a.sets) if not a.only or any(o in c["name"] for o in a.only)]
    sp = None
    if a.shared:  # calea din serverul live: modelul comun din infer.py (fp16, cadre micșorate, ByteTrack separat)
        import infer
        sp = infer.SharedPose(a.model, dev)
    done = 0
    for c in cs:
        out = cache_path(c, tag)
        if os.path.exists(out) and not a.force:
            continue
        os.makedirs(os.path.dirname(out), exist_ok=True)
        model = YOLO(a.model) if sp is None else None
        if sp is not None:
            sp.forget(c["name"])
        cam = Camera("e", None, "foh", lambda e: None)
        rec, ms = [], []
        W = H = 0
        for t, f in frames(c):
            H, W = f.shape[:2]
            t0 = time.perf_counter()
            if sp is not None:
                res = sp.track(c["name"], f, imgsz=a.imgsz)
            else:
                res = model.track(f, persist=True, tracker="bytetrack.yaml", conf=a.conf, iou=0.5, imgsz=a.imgsz,
                                  verbose=False, classes=[0], device=dev)[0]
            ms.append((time.perf_counter() - t0) * 1000)
            xyxy, ids, kps, confs = unpack(res)
            cells = cam._flow_cells(f)
            rec.append((t, xyxy.astype(np.float32), list(ids), kps.astype(np.float32), confs.astype(np.float32),
                        cells if cells is None or isinstance(cells, str) else cells.astype(np.float32)))
        pickle.dump({"clip": {k: v for k, v in c.items() if k != "ann"}, "W": W, "H": H, "frames": rec, "ms": ms},
                    open(out, "wb"))
        done += 1
        print(f"{c['name']}: {len(rec)} cadre, {np.median(ms) if ms else 0:.0f} ms/cadru", flush=True)
    print(f"gata: {done} clipuri noi în {CACHE}/{tag}")


# ---------------- pas 2: rejucare + scor ----------------
def replay(d, down=3.0, setup=None, mode=None, model=None):
    """Rulează logica camerei pe detecțiile salvate; întoarce evenimentele (cu timpul simulat)."""
    from cv import Camera
    ev = []
    clock = {"t": 0.0}
    cam = Camera("e", None, "foh", lambda e: ev.append({**e, "t": clock["t"]}), direction="off", down_secs=down,
                 kind="demo")
    cam.fps = SIM_FPS
    if model is not None:
        cam.fall_model = model
    if mode:
        cam.fall_mode = mode if cam.fall_model is not None else "rules"
    if setup:
        setup(cam)
    for t, xyxy, ids, kps, confs, cells in d["frames"]:
        clock["t"] = t
        # ceasul camerei pornește de la T0, nu de la 0: altfel pauzele dintre alerte (20–45 s, numărate de la 0)
        # ar ascunde alertele din primele secunde ale clipului
        cam._analyze(d["W"], d["H"], xyxy, ids, kps, confs, T0 + t, cells)
    return ev


def score_clip(d, ev):
    c = d["clip"]
    starts = [e for e in ev if e["state"] == "start"]
    falls = [e for e in starts if e["type"] == "CĂDERE"]
    other = [e for e in starts if e["type"] != "CĂDERE"]
    dur = d["frames"][-1][0] + 1 / SIM_FPS if d["frames"] else 0.0
    r = {"name": c["name"], "kind": c["kind"], "dur": dur, "n_fall": len(falls), "other": [e["type"] for e in other],
         "fall_t": [round(e["t"], 1) for e in falls]}
    if c["lying"] is None:  # doar informativ
        return r
    pos = [iv for iv in c["lying"] if iv[1] - iv[0] >= MIN_LY]
    ok = lambda e, iv: iv[0] - 1.0 <= e["t"] <= iv[1] + 1.0
    r["pos"] = len(pos)
    r["hit"] = 0
    r["lat"] = []
    for iv in pos:
        hs = [e for e in falls if ok(e, iv)]
        if hs:
            r["hit"] += 1
            r["lat"].append(hs[0]["t"] - iv[0])
    allowed = c["lying"] + c.get("dontcare", [])
    r["fp"] = sum(1 for e in falls if not any(ok(e, iv) for iv in allowed)) + len(other)
    lying_s = sum(max(0.0, min(iv[1], dur) - iv[0]) for iv in allowed)
    r["neg_s"] = max(0.0, dur - lying_s)
    return r


def summarize(rows, label=""):
    by = {}
    for r in rows:
        by.setdefault(r["name"].split("/")[0], []).append(r)
    lines = []
    tot = {"pos": 0, "hit": 0, "fp": 0, "neg_s": 0.0, "lat": []}
    for s, rs in sorted(by.items()):
        rs = [r for r in rs if "pos" in r]
        if not rs:
            continue
        pos = sum(r["pos"] for r in rs)
        hit = sum(r["hit"] for r in rs)
        fp = sum(r["fp"] for r in rs)
        neg = sum(r["neg_s"] for r in rs) / 60
        lat = [x for r in rs for x in r["lat"]]
        fpc = sum(1 for r in rs if r["fp"])
        lines.append(f"{label}{s:6s} recall {hit}/{pos} = {hit / max(pos, 1):.2f} | alarme false {fp} "
                     f"({fpc}/{len(rs)} clipuri, {fp / max(neg, 1e-6):.2f}/min pe {neg:.1f} min) | "
                     f"întârziere med {np.median(lat) if lat else float('nan'):.1f}s")
        for k in ("pos", "hit", "fp"):
            tot[k] += locals()[k]
        tot["neg_s"] += neg * 60
        tot["lat"] += lat
    return lines, tot


def load(sets, tag):
    out = []
    for c in clips(sets):
        p = cache_path(c, tag)
        if os.path.exists(p):
            d = pickle.load(open(p, "rb"))
            d["clip"] = c  # etichetele curente, nu cele de la salvare
            out.append(d)
    return out


def cached(sets, tag):
    """Clipurile care au detecțiile salvate (fără să le încarce)."""
    return [c for c in clips(sets) if os.path.exists(cache_path(c, tag))]


def load1(c, tag):
    d = pickle.load(open(cache_path(c, tag), "rb"))
    d["clip"] = c
    return d


_FM = {}


def fall_model(path, thr=None):
    """FallModel încărcat o dată pe proces; path None = modelul implicit al camerei."""
    if not path:
        return None
    from cv import FallModel
    if path not in _FM:
        _FM[path] = FallModel(path)
    m = _FM[path]
    if thr is not None:
        m.thr = thr
    return m


def score_job(job):
    """(clip, tag, down, mode, cale model, prag) -> rândul de scor; rulează și într-un proces separat."""
    c, tag, down, mode, mpath, thr = job
    d = load1(c, tag)
    r = score_clip(d, replay(d, down, mode=mode, model=fall_model(mpath, thr)))
    r["ms"] = list(d["ms"])
    return r


def pmap(fn, jobs, workers=None):
    """Rejucarea e doar CPU (un nucleu pe clip): o împărțim pe nuclee. EVAL_WORKERS=1 = secvențial."""
    jobs = list(jobs)
    workers = workers or int(os.environ.get("EVAL_WORKERS", max(1, (os.cpu_count() or 2) - 3)))
    if workers <= 1 or len(jobs) <= 1:
        return [fn(j) for j in jobs]
    import concurrent.futures as cf
    import multiprocessing as mp
    with cf.ProcessPoolExecutor(min(workers, len(jobs)), mp_context=mp.get_context("spawn")) as ex:
        return list(ex.map(fn, jobs))


def cmd_score(a):
    tag = f"{os.path.splitext(os.path.basename(a.model))[0]}_{a.imgsz}" + (f"_c{a.conf:g}" if a.conf != 0.25 else "") \
        + ("_shared" if a.shared else "")
    cs = [c for c in cached(a.sets, tag) if not a.only or any(o in c["name"] for o in a.only)]
    rows = pmap(score_job, [(c, tag, a.down, a.mode, a.fall_model, None) for c in cs])
    if a.show:
        lying = {c["name"]: c["lying"] for c in cs}
        for r in rows:
            bad = ("pos" in r and r["hit"] < r["pos"]) or r.get("fp") or r["kind"] == "info"
            if bad or a.show_all:
                print(f"  {r['name']}: pos={r.get('pos')} hit={r.get('hit')} fp={r.get('fp')} "
                      f"căderi@{r['fall_t']} alte={r['other']} lying={lying[r['name']]}")
    lines, tot = summarize(rows)
    print("\n".join(lines))
    ms = [m for r in rows for m in r.pop("ms")]
    if ms:
        print(f"inferență YOLO: mediană {np.median(ms):.0f} ms/cadru (~{1000 / np.median(ms):.0f} cadre/s pe un flux)")
    if a.json:
        json.dump(rows, open(a.json, "w"), ensure_ascii=False, indent=1)


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("cmd", choices=["cache", "score"])
    ap.add_argument("--sets", default="urfd,gmd,demo,crowd", type=lambda s: s.split(","))
    ap.add_argument("--model", default=os.path.join(HERE, "yolo11m-pose.pt"))
    ap.add_argument("--imgsz", type=int, default=640)
    ap.add_argument("--conf", type=float, default=0.25, help="pragul detecțiilor date lui ByteTrack")
    ap.add_argument("--down", type=float, default=3.0)
    ap.add_argument("--force", action="store_true")
    ap.add_argument("--show", action="store_true")
    ap.add_argument("--show-all", action="store_true")
    ap.add_argument("--json", default=None)
    ap.add_argument("--mode", default=None, help="rules / clf / both (implicit: clf dacă există modelul)")
    ap.add_argument("--fall-model", default=None)
    ap.add_argument("--shared", action="store_true", help="inferența ca în server: infer.SharedPose (fp16, în lot)")
    ap.add_argument("--only", default=None, type=lambda s: s.split(","), help="doar clipurile care conțin unul din texte")
    a = ap.parse_args()
    cmd_cache(a) if a.cmd == "cache" else cmd_score(a)
