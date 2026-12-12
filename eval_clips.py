"""Evaluare clipuri de test prin cv.Camera (nu modifică nimic din aplicație).

  .venv/Scripts/python eval_clips.py run [--shard k/n] [--workers 3] [--only substr]
  .venv/Scripts/python eval_clips.py report

Fiecare clip rulează în timp real, în buclă, 2 x durata + 6 s (logica din cv.py folosește secunde reale).
Rezultate: videos/eval/results_<k>.json, apoi `report` scrie videos/eval/RESULTS.md.
"""
from __future__ import annotations

import glob
import json
import os
import sys
import time
from concurrent.futures import ThreadPoolExecutor

import cv2

sys.stdout.reconfigure(encoding="utf-8")
HERE = os.path.dirname(os.path.abspath(__file__))
EVAL = os.path.join(HERE, "videos", "eval")
DOWN = float(os.environ.get("DOWN", "3"))


def clips():
    out = []
    for cat in ("fall", "fight", "crowd"):
        for p in sorted(glob.glob(os.path.join(EVAL, cat, "*.mp4"))):
            name = os.path.basename(p)
            if cat == "fall":
                exp = "CĂDERE"
            elif cat == "fight":
                exp = "-" if "_non_" in name else "CONFLICT"
            else:
                exp = "-"
            out.append({"file": f"{cat}/{name}", "path": p, "cat": cat, "expected": exp})
    return out


def duration(path):
    cap = cv2.VideoCapture(path)
    d = cap.get(cv2.CAP_PROP_FRAME_COUNT) / (cap.get(cv2.CAP_PROP_FPS) or 30)
    cap.release()
    return d


def run_one(c):
    from cv import Camera
    dur = duration(c["path"])
    ev = []
    cam = Camera("t", c["path"], "foh", ev.append, model_path=os.path.join(HERE, "yolo11m-pose.pt"),
                 direction=os.environ.get("CROWD_DIR", "auto") if c["cat"] == "crowd" else "off", down_secs=DOWN)
    cam.start()
    t_wait = time.time()
    while cam.status != "live" and time.time() - t_wait < 60:
        time.sleep(0.02)
    t0 = time.time()
    total = 2 * dur + 6
    fps, vpmax, pmax = [], 0.0, 0
    while time.time() - t0 < total:
        time.sleep(0.25)
        vpmax = max(vpmax, cam.vp)
        pmax = max(pmax, cam.persons)
        if time.time() - t0 > 3:
            fps.append(cam.fps)
    cam.running = False
    cam.join(timeout=5)
    events = [{"type": e["type"], "state": e["state"], "t": round(e["ts"] - t0, 1),
               "pos": round((e["ts"] - t0) % dur, 1), "detail": e["detail"]} for e in ev]
    r = {**c, "dur": round(dur, 1), "ran": round(total, 1), "fps": round(sum(fps) / max(len(fps), 1), 1),
         "vp_max": round(vpmax, 2), "persons_max": pmax, "events": events}
    del r["path"]
    print(f"{c['file']} ({dur:.1f}s) fps={r['fps']} vp={r['vp_max']}:",
          [(e['type'], e['state'], e['t'], e['detail']) for e in events], flush=True)
    return r


def cmd_run(argv):
    k, n, workers, only = 0, 1, 3, None
    if "--shard" in argv:
        k, n = map(int, argv[argv.index("--shard") + 1].split("/"))
    if "--workers" in argv:
        workers = int(argv[argv.index("--workers") + 1])
    if "--only" in argv:
        only = argv[argv.index("--only") + 1]
    cs = [c for c in clips() if only is None or any(o in c["file"] for o in only.split(","))]
    cs.sort(key=lambda c: -duration(c["path"]))
    cs = cs[k::n]
    os.chdir(HERE)
    with ThreadPoolExecutor(workers) as ex:
        res = list(ex.map(run_one, cs))
    tag = f"{k}" if only is None else "only_" + "".join(ch if ch.isalnum() else "_" for ch in only)[:40] + f"_{k}"
    with open(os.path.join(EVAL, f"results_{tag}.json"), "w", encoding="utf-8") as f:
        json.dump(res, f, ensure_ascii=False, indent=1)


def cmd_report():
    res = {}
    for p in sorted(glob.glob(os.path.join(EVAL, "results_*.json")), key=os.path.getmtime):
        for r in json.load(open(p, encoding="utf-8")):
            res[r["file"]] = r  # ultima rulare câștigă
    rows = sorted(res.values(), key=lambda r: r["file"])
    starts = lambda r, typ: [e for e in r["events"] if e["type"] == typ and e["state"] == "start"]
    L = ["# Rezultate evaluare clipuri (eval_clips.py)", "",
         f"Setări: YOLO11m-pose + ByteTrack, down_secs={DOWN:g}, direction=off (fall/fight) / auto (crowd); "
         "fiecare clip rulat în timp real, în buclă, 2 x durata + 6 s. `t` = secunde reale de la pornirea clipului; "
         "`poz` = poziția aproximativă în clip (t mod durată). `vp` = P(bătaie) maxim din 3D-ResNet RWF-2000.", "",
         "| Clip | Durată | Așteptat | Detectat (tip @t / poz) | OK | FPS | vp max | pers. max |",
         "|---|---:|---|---|:-:|---:|---:|---:|"]
    for r in rows:
        det = "; ".join(f"{e['type']} @{e['t']}s (poz {e['pos']}s) {e['detail']}" for e in r["events"] if e["state"] == "start") or "nimic"
        if r["expected"] == "-":
            bad = [e for e in r["events"] if e["state"] == "start" and not (e["type"] == "TURBULENȚĂ" and "moshing" in r["file"])]
            ok = "da" if not bad else "FALS"
        else:
            ok = "da" if starts(r, r["expected"]) else "RATAT"
        L.append(f"| {r['file']} | {r['dur']} | {r['expected']} | {det} | {ok} | {r['fps']} | {r['vp_max']} | {r['persons_max']} |")
    falls = [r for r in rows if r["cat"] == "fall"]
    fights = [r for r in rows if r["cat"] == "fight" and r["expected"] == "CONFLICT"]
    nonf = [r for r in rows if r["cat"] == "fight" and r["expected"] == "-"]
    crowd = [r for r in rows if r["cat"] == "crowd"]
    nonfall = fights + nonf + crowd
    nonfight = falls + nonf + crowd
    cnt = lambda rs, typ: sum(len(starts(r, typ)) for r in rs)
    hit = lambda rs, typ: sum(1 for r in rs if starts(r, typ))
    crowd_min = sum(r["ran"] for r in crowd) / 60
    crowd_fa = sum(len([e for e in r["events"] if e["state"] == "start" and not (e["type"] == "TURBULENȚĂ" and "moshing" in r["file"])]) for r in crowd)
    L += ["", "## Totaluri", "", "| Metrică | Valoare |", "|---|---|",
          f"| Căderi detectate / clipuri cu cădere | {hit(falls, 'CĂDERE')} / {len(falls)} |",
          f"| CĂDERE false pe clipuri fără cădere | {cnt(nonfall, 'CĂDERE')} alarme în {hit(nonfall, 'CĂDERE')} / {len(nonfall)} clipuri |",
          f"| Bătăi detectate / clipuri cu bătaie | {hit(fights, 'CONFLICT')} / {len(fights)} |",
          f"| CONFLICT fals pe clipuri fără bătaie | {cnt(nonfight, 'CONFLICT')} alarme în {hit(nonfight, 'CONFLICT')} / {len(nonfight)} clipuri |",
          f"| din care pe RWF NonFight | {hit(nonf, 'CONFLICT')} / {len(nonf)} clipuri |",
          f"| Alarme false / minut pe clipuri de mulțime | {crowd_fa} în {crowd_min:.1f} min = {crowd_fa / max(crowd_min, 1e-6):.2f}/min |",
          f"| CONTRA-FLUX pe clipuri de mulțime | {cnt(crowd, 'CONTRA-FLUX')} |",
          f"| TURBULENȚĂ pe clipuri de mulțime | {cnt(crowd, 'TURBULENȚĂ')} (pe moshing e așteptată, nu e numărată ca falsă) |",
          f"| vp max mediu: bătaie / non-bătaie RWF | {sum(r['vp_max'] for r in fights) / max(len(fights), 1):.2f} / {sum(r['vp_max'] for r in nonf) / max(len(nonf), 1):.2f} |",
          ""]
    open(os.path.join(EVAL, "RESULTS.md"), "w", encoding="utf-8").write("\n".join(L))
    print("\n".join(L))


if __name__ == "__main__":
    if len(sys.argv) > 1 and sys.argv[1] == "report":
        cmd_report()
    else:
        cmd_run(sys.argv[2:])
