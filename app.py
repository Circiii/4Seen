"""4seen — centru de comandă pentru siguranța mulțimii (HACKSTAGE 2026).

Rulare:  .venv\\Scripts\\python app.py --cam cam1=0:foh   (webcam în zona „Fața scenei Main”)
         .venv\\Scripts\\python app.py --cam cam1=0:foh --cam cam2=videos\\crowd.mp4:main
Deschide http://localhost:8765 (centru de comandă) și http://<ip-laptop>:8765/echipa/M1 pe telefon.
"""
from __future__ import annotations

import argparse
import asyncio
import json
import math
import os
import socket
import sys
import threading
import time
import uuid

if sys.platform == "darwin":
    # macOS: lightgbm și torch aduc fiecare propriul OpenMP; torch trebuie încărcat primul (altfel segfault)
    os.environ.setdefault("OMP_NUM_THREADS", "1")
    try:
        import torch  # noqa: F401
    except ImportError:
        pass

import uvicorn
from fastapi import FastAPI, WebSocket, WebSocketDisconnect
from fastapi.responses import FileResponse, HTMLResponse, JSONResponse, Response, StreamingResponse
from fastapi.staticfiles import StaticFiles

from risk import RiskModel, zone_features
from sitegraph import NODES, ZONES, SiteGraph

HERE = os.path.dirname(os.path.abspath(__file__))
CLIPS = os.path.join(HERE, "static", "clips")
os.makedirs(CLIPS, exist_ok=True)

app = FastAPI()
app.mount("/static", StaticFiles(directory=os.path.join(HERE, "static")), name="static")


@app.middleware("http")
async def no_cache(request, call_next):
    # demo: pagina și fișierele statice mereu proaspete (fără versiuni vechi din cache)
    resp = await call_next(request)
    p = request.url.path
    if p == "/" or p.startswith("/echipa") or p.endswith(".html"):
        resp.headers["Cache-Control"] = "no-store"
    return resp

graph = SiteGraph()
risk_model = RiskModel()
LOOP: asyncio.AbstractEventLoop | None = None
CLIENTS: set[WebSocket] = set()
CAMERAS: dict = {}

# camera -> dreptunghiul din hartă pe care îl acoperă (metri)
CAM_RECT = {"foh": (300, 68, 400, 122), "main": (250, 140, 450, 215), "s2": (552, 150, 632, 228),
            "barw": (150, 155, 200, 200), "food": (255, 248, 420, 298), "entr": (300, 340, 410, 390)}

TEAM_TYPES = {"medic": "Echipaj medical", "sec": "Securitate", "steward": "Steward"}
TEAMS = {
    "M1": {"type": "medic", "node": "PM1", "name": "Medic M1"},
    "M2": {"type": "medic", "node": "PM2", "name": "Medic M2"},
    "M3": {"type": "medic", "node": "FC", "name": "Medic M3 (mobil)"},
    "S1": {"type": "sec", "node": "PITW", "name": "Securitate S1"},
    "S2": {"type": "sec", "node": "JE", "name": "Securitate S2"},
    "S3": {"type": "sec", "node": "PE", "name": "Securitate S3"},
    "W1": {"type": "steward", "node": "BW", "name": "Steward W1"},
    "W2": {"type": "steward", "node": "S2F", "name": "Steward W2"},
}
for tid, t in TEAMS.items():
    x, y, _ = NODES[t["node"]]
    t.update({"id": tid, "x": x, "y": y, "status": "liber", "incident": None, "route": None,
              "leg_i": 0, "leg_t": 0.0})

HOME = {tid: t["node"] for tid, t in TEAMS.items()}
NEEDS = {"CĂDERE": ["medic"], "CONFLICT": ["sec"], "CONTRA-FLUX": ["steward", "sec"],
         "TURBULENȚĂ": ["steward", "sec"], "DENSITATE": ["steward", "sec"]}
SEV = {"CĂDERE": 3, "CONFLICT": 3, "TURBULENȚĂ": 2, "CONTRA-FLUX": 1, "DENSITATE": 2}

INCIDENTS: dict[str, dict] = {}
AUDIT: list[dict] = []
CAPTION = {"on": False}  # --caption: descriere text a alertei (caption.py)
SPEEDUP = {"move": 6.0}  # animația echipei pe hartă e accelerată ×6 (ETA afișat e cel real)

# scenariu: ziua 3, caniculă, headliner Main Stage la 23:00
SCENARIO = {"day": {"tmax": 33.0, "hum": 48.0, "headliner_min": 420}, "t_min": 375.0, "speed": 1.0,
            "running": True}
RISK = {"zones": {}, "forecast": {}, "recs": [], "meta": risk_model.meta}


def clock_str(t_min):
    m = int(16 * 60 + t_min) % (24 * 60)
    return f"{m // 60:02d}:{m % 60:02d}"


def audit(msg, kind="info", ref=None):
    e = {"ts": time.time(), "clock": time.strftime("%H:%M:%S"), "msg": msg, "kind": kind, "ref": ref}
    AUDIT.append(e)
    del AUDIT[:-200]
    broadcast({"t": "audit", "e": e})


def broadcast(msg):
    if LOOP is None:
        return
    data = json.dumps(msg, ensure_ascii=False, default=float)

    async def send():
        dead = []
        for ws in list(CLIENTS):
            try:
                await ws.send_text(data)
            except Exception:
                dead.append(ws)
        for ws in dead:
            CLIENTS.discard(ws)
    try:
        asyncio.run_coroutine_threadsafe(send(), LOOP)
    except RuntimeError:
        pass


# ---------------- densitate & risc ----------------
def live_zone_features():
    t = SCENARIO["t_min"]
    feats = {}
    now = time.time()
    for zid in ZONES:
        live = {}
        n_alerts = sum(1 for i in INCIDENTS.values() if i["zone"] == zid and now - i["ts"] < 900)
        if n_alerts:
            live["alerte_cv_15min"] = float(n_alerts)
        for cam in CAMERAS.values():
            if cam.zone == zid and cam.status == "live":
                live["turbulenta"] = max(zone_features(zid, t, SCENARIO["day"])["turbulenta"],
                                         0.2 * max(0.0, cam.turb_index - 1))
                if cam.crowd_count:  # numărătoarea CLIP-EBC / suprafața aproximativă a cadrului (rough)
                    d = min(cam.crowd_count / max(cam.view_area_m2, 1), 8.0)
                    if d > cam.density:
                        live["densitate"] = max(live.get("densitate", 0.0), d)
        feats[zid] = zone_features(zid, t, SCENARIO["day"], live)
    return feats


def densities():
    return {zid: f["densitate"] for zid, f in live_zone_features().items()}


def compute_risk():
    feats = live_zone_features()
    zids = list(feats)
    preds = risk_model.predict([feats[z] for z in zids])
    zones = {}
    for zid, p in zip(zids, preds):
        lam = p["lam"]
        level = 0 if lam < 0.5 else 1 if lam < 1.2 else 2 if lam < 2.5 else 3
        zones[zid] = {"lam": round(lam, 2), "level": level, "top": p["top"],
                      "dens": round(feats[zid]["densitate"], 2), "people": int(feats[zid]["oameni_in_zona"])}
    # prognoză 60 min înainte (caracteristici viitoare cunoscute: program, vreme)
    fc = {}
    t0 = SCENARIO["t_min"]
    steps = list(range(0, 65, 5))
    for zid in zids:
        fl = [zone_features(zid, t0 + s, SCENARIO["day"]) for s in steps]
        fc[zid] = [round(x["lam"], 2) for x in risk_model.predict(fl)]
    RISK["zones"], RISK["forecast"], RISK["steps"] = zones, fc, steps
    RISK["recs"] = recommendations(zones, fc)


def recommendations(zones, fc):
    """Pre-poziționare (acoperire maximă, greedy): zonele cu vârf prognozat mare trebuie să aibă un
    echipaj medical la ≤ 120 s. Dacă nu, propunem mutarea celui mai apropiat echipaj liber —
    omul aprobă (human-in-the-loop)."""
    dens = densities()
    recs = []
    used = set()
    ranked = sorted(zones, key=lambda z: -max(fc[z]))
    for zid in ranked[:4]:
        peak = max(fc[zid])
        if peak < 1.2:
            continue
        k = fc[zid].index(peak)
        cx, cy = centroid(ZONES[zid]["poly"])
        target, _ = graph.nearest_node(cx, cy, allow_service=True)
        if zid == "foh":
            target = "PITW"  # pre-poziționare în pit: acces fără să traversezi mulțimea
        best = None
        for tid, t in TEAMS.items():
            if t["type"] != "medic" or t["status"] != "liber":
                continue
            r = graph.route(t["node"], target, dens)
            if r and (best is None or r["secs"] < best[1]["secs"]):
                best = (tid, r)
        if best is None:
            continue
        if best[1]["secs"] <= 120 or best[0] in used:
            continue
        used.add(best[0])
        recs.append({"id": f"rec-{zid}-{best[0]}", "team": best[0], "to": target, "zone": zid,
                     "peak": peak, "in_min": RISK.get("steps", [0] * 20)[k] if RISK.get("steps") else k * 5,
                     "eta_now": round(best[1]["secs"]),
                     "text": f"Mută {TEAMS[best[0]]['name']} la {NODES[target][2]}: vârf prognozat în "
                             f"{ZONES[zid]['name']} ({peak:.1f} cazuri/15 min) peste ~{k * 5} min; acum ar ajunge în "
                             f"{fmt_secs(best[1]['secs'])}."})
    return recs


def centroid(poly):
    return sum(p[0] for p in poly) / len(poly), sum(p[1] for p in poly) / len(poly)


def fmt_secs(s):
    s = int(round(s))
    return f"{s // 60}:{s % 60:02d} min"


# ---------------- incidente & dispecerat ----------------
def map_point(cam_zone, x, y):
    x1, y1, x2, y2 = CAM_RECT.get(cam_zone) or (*centroid(ZONES[cam_zone]["poly"]),) * 2
    return x1 + x * (x2 - x1), y1 + y * (y2 - y1)


def on_cv_event(ev):
    """Apelat din firul camerei."""
    if ev["state"] != "start":
        if ev["type"] == "CĂDERE":
            for inc in INCIDENTS.values():
                if inc["camera"] == ev["camera"] and inc["type"] == "CĂDERE" and inc["status"] != "rezolvat" \
                        and set(inc.get("tracks", [])) & set(ev["tracks"]):
                    inc["note"] = "persoana s-a ridicat (de verificat de echipă)"
                    broadcast({"t": "incident", "i": public_inc(inc)})
        return
    if LOOP:
        LOOP.call_soon_threadsafe(lambda: create_incident(ev))


def create_incident(ev, simulated=False):
    now = time.time()
    for inc in INCIDENTS.values():  # deduplicare: un singur incident deschis per tip și zonă
        if inc["type"] == ev["type"] and inc["zone"] == ev["zone"]:
            # aceeași cameră care redă aceeași scenă (ex. clip în buclă) nu redeschide imediat cazul
            hold = 60 if ev.get("camera") and ev.get("camera") == inc.get("camera") else 10
            if inc["status"] != "rezolvat" or now - (inc["t_resolve"] or 0) < hold:
                return inc
    mx, my = (ev["mx"], ev["my"]) if "mx" in ev else map_point(ev["zone"], ev.get("x", 0.5), ev.get("y", 0.5))
    iid = uuid.uuid4().hex[:6].upper()
    inc = {"id": iid, "type": ev["type"], "zone": ev["zone"], "zone_name": ZONES[ev["zone"]]["name"],
           "camera": ev.get("camera"), "ts": now, "clock": time.strftime("%H:%M:%S"),
           "detail": ev.get("detail", ""), "x": mx, "y": my, "tracks": ev.get("tracks", []),
           "status": "nou", "team": None, "route": None, "clip": None, "sev": SEV.get(ev["type"], 1),
           "simulated": simulated, "t_detect": ev.get("ts", now), "t_assign": None, "t_accept": None,
           "t_arrive": None, "t_resolve": None, "excluded": []}
    INCIDENTS[iid] = inc
    cam = CAMERAS.get(ev.get("camera"))
    if cam is None and simulated:  # incident simulat într-o zonă cu cameră: atașăm imaginile reale ale camerei
        cam = next((c for c in CAMERAS.values() if c.zone == ev["zone"] and c.status == "live"), None)
        if cam is not None:
            inc["camera"] = cam.cam_id
    if cam is None:
        inc["clip_note"] = "fără cameră în această zonă"
    if cam is not None:
        clip_path = os.path.join(CLIPS, f"{iid}.mp4")
        cam.save_clip(clip_path, ev.get("ts", now))
        snap = cam.snapshot()
        if snap:
            with open(os.path.join(CLIPS, f"{iid}.jpg"), "wb") as fh:
                fh.write(snap)
            inc["thumb"] = f"/static/clips/{iid}.jpg"
            if CAPTION["on"]:
                asyncio.ensure_future(add_caption(inc, snap))

        async def wait_clip():
            for _ in range(80):
                await asyncio.sleep(0.25)
                if os.path.exists(clip_path):
                    inc["clip"] = f"/static/clips/{iid}.mp4"
                    broadcast({"t": "incident", "i": public_inc(inc)})
                    return
        asyncio.ensure_future(wait_clip())
    audit(f"{ev['type']} detectat — {inc['zone_name']} ({inc['detail']})" + (" [SIMULAT]" if simulated else ""),
          "alert", iid)
    dispatch(inc)
    return inc


async def add_caption(inc, jpeg):
    """Descrierea vine după alocare; dispecerizarea nu o așteaptă."""
    try:
        import caption
        txt = await asyncio.get_running_loop().run_in_executor(
            None, caption.describe, jpeg, inc["type"], inc["zone_name"])
    except Exception as e:
        print("caption error", e)
        return
    if txt:
        inc["caption"] = txt
        broadcast({"t": "incident", "i": public_inc(inc)})


def dispatch(inc):
    dens = densities()
    target, _ = graph.nearest_node(inc["x"], inc["y"], allow_service=True)
    inc["target_node"] = target
    best = None
    cands = []
    for typ in NEEDS.get(inc["type"], ["steward"]):
        for tid, t in TEAMS.items():
            if t["type"] != typ or t["status"] != "liber" or tid in inc["excluded"]:
                continue
            r = graph.route(t["node"], target, dens, aware=True)
            if not r:
                continue
            last = math.hypot(inc["x"] - NODES[target][0], inc["y"] - NODES[target][1])
            r["secs"] += last / 1.0
            r["meters"] += last
            cands.append((tid, r))
        if cands:
            break
    if not cands:
        inc["status"] = "fără echipă liberă"
        audit(f"Nicio echipă liberă pentru {inc['id']} — escaladare la coordonator", "warn", inc["id"])
        broadcast({"t": "incident", "i": public_inc(inc)})
        return
    cands.sort(key=lambda c: c[1]["secs"])
    tid, r = cands[0]
    naive = graph.route(TEAMS[tid]["node"], target, dens, aware=False)
    t = TEAMS[tid]
    t.update({"status": "alocat", "incident": inc["id"], "route": r, "leg_i": 0, "leg_t": 0.0})
    if inc["t_assign"] is None:  # KPI = prima alocare (realocările nu o mută)
        inc["t_assign"] = time.time()
    inc.update({"status": "alocat", "team": tid, "route": r,
                "eta": round(r["secs"]), "naive_eta": round(naive["secs"]) if naive else None,
                "naive_path": naive["path"] if naive else None,
                "alts": [{"team": c[0], "eta": round(c[1]["secs"])} for c in cands[1:4]]})
    gain = ""
    if naive and naive["secs"] - r["secs"] > 10:
        gain = f"; prin mulțime ar fi durat {fmt_secs(naive['secs'])}"
    audit(f"{t['name']} alocat la {inc['id']} — ETA {fmt_secs(r['secs'])}, {int(r['meters'])} m{gain}",
          "dispatch", inc["id"])
    broadcast({"t": "incident", "i": public_inc(inc)})

    async def escalate(iid=inc["id"], team=tid):
        await asyncio.sleep(45)
        i = INCIDENTS.get(iid)
        if i and i["team"] == team and i["status"] == "alocat":
            audit(f"{TEAMS[team]['name']} nu a confirmat în 45 s — realocare automată", "warn", iid)
            TEAMS[team].update({"status": "liber", "incident": None, "route": None})
            i["excluded"].append(team)
            i["team"], i["route"] = None, None
            dispatch(i)
    asyncio.ensure_future(escalate())


def public_inc(inc):
    return {k: v for k, v in inc.items() if k not in ("excluded",)}


def team_action(tid, action):
    t = TEAMS.get(tid)
    if not t:
        return {"ok": False}
    inc = INCIDENTS.get(t["incident"]) if t["incident"] else None
    now = time.time()
    if action == "preiau" and inc and t["status"] == "alocat":
        t["status"] = "în drum"
        inc["status"], inc["t_accept"] = "în drum", now
        audit(f"{t['name']} a preluat {inc['id']} — pleacă spre {inc['zone_name']}", "ok", inc["id"])
    elif action == "ajuns" and inc:
        arrive(t, inc)
    elif action == "rezolvat" and inc:
        if inc["t_arrive"] is None:
            arrive(t, inc)
        inc["status"], inc["t_resolve"] = "rezolvat", now
        t.update({"status": "liber", "incident": None, "route": None})
        audit(f"{inc['id']} rezolvat de {t['name']} — total {fmt_secs(now - inc['t_detect'])}", "ok", inc["id"])
    elif action == "refuz" and inc:
        t.update({"status": "liber", "incident": None, "route": None})
        inc["excluded"].append(tid)
        inc["team"], inc["route"] = None, None
        audit(f"{t['name']} a refuzat {inc['id']} — realocare", "warn", inc["id"])
        dispatch(inc)
    if inc:
        broadcast({"t": "incident", "i": public_inc(inc)})
    return {"ok": True}


def arrive(t, inc):
    if inc["t_arrive"]:
        return
    inc["t_arrive"] = time.time()
    inc["status"] = "la fața locului"
    t["status"] = "la fața locului"
    t["x"], t["y"] = inc["x"], inc["y"]
    if inc.get("target_node"):
        t["node"] = inc["target_node"]
    audit(f"{t['name']} a ajuns la {inc['id']} — detecție→sosire {fmt_secs(inc['t_arrive'] - inc['t_detect'])}"
          f" (animație ×{SPEEDUP['move']:.0f})", "ok", inc["id"])


def move_teams(dt):
    for t in TEAMS.values():
        r = t.get("route")
        if t["status"] not in ("în drum", "repoziționare") or not r:
            continue
        legs = r["legs"]
        adv = dt * SPEEDUP["move"]
        while adv > 0 and t["leg_i"] < len(legs):
            leg = legs[t["leg_i"]]
            rem = leg["secs"] - t["leg_t"]
            if adv >= rem:
                adv -= rem
                t["leg_i"] += 1
                t["leg_t"] = 0.0
                t["node"] = leg["b"]
            else:
                t["leg_t"] += adv
                adv = 0
        if t["leg_i"] >= len(legs):
            t["x"], t["y"] = NODES[t["node"]][0], NODES[t["node"]][1]
            if t["status"] == "în drum":
                inc = INCIDENTS.get(t["incident"])
                if inc:
                    t["x"], t["y"] = inc["x"], inc["y"]
                    arrive(t, inc)
                    broadcast({"t": "incident", "i": public_inc(inc)})
            else:
                t["status"], t["route"] = "liber", None
                audit(f"{t['name']} pre-poziționat la {NODES[t['node']][2]}", "ok")
        else:
            leg = legs[t["leg_i"]]
            ax, ay, _ = NODES[leg["a"]]
            bx, by, _ = NODES[leg["b"]]
            f = t["leg_t"] / max(leg["secs"], 1e-6)
            t["x"], t["y"] = ax + (bx - ax) * f, ay + (by - ay) * f


def kpis():
    done = [i for i in INCIDENTS.values() if i["t_assign"]]
    def avg(vals):
        vals = [v for v in vals if v is not None]
        return round(sum(vals) / len(vals), 1) if vals else None
    return {
        "incidente": len(INCIDENTS),
        "active": sum(1 for i in INCIDENTS.values() if i["status"] != "rezolvat"),
        "detect_to_assign": avg([i["t_assign"] - i["t_detect"] for i in done]),
        "assign_to_accept": avg([i["t_accept"] - i["t_assign"] for i in done if i["t_accept"]]),
        "eta_mediu": avg([i.get("eta") for i in done]),
        "castig_ruta": avg([(i["naive_eta"] - i["eta"]) for i in done if i.get("naive_eta")]),
    }


def state_msg():
    return {"t": "state", "clock": clock_str(SCENARIO["t_min"]), "scenario": SCENARIO,
            "teams": {k: {kk: vv for kk, vv in v.items() if kk != "route"} | {"path": (v["route"] or {}).get("path")}
                      for k, v in TEAMS.items()},
            "cams": {k: {"zone": c.zone, "fps": round(float(c.fps), 1), "persons": int(c.persons), "status": c.status,
                         "turb": round(float(c.turb_index), 2), "direction": c.direction,
                         "count": int(c.crowd_count)} for k, c in CAMERAS.items()},
            "kpi": kpis()}


async def ticker():
    last = time.time()
    k = 0
    while True:
        await asyncio.sleep(0.25)
        now = time.time()
        dt = now - last
        last = now
        if SCENARIO["running"]:
            SCENARIO["t_min"] = min(720, SCENARIO["t_min"] + dt / 60 * SCENARIO["speed"])
        move_teams(dt)
        k += 1
        broadcast(state_msg())
        if k % 8 == 1:
            try:
                compute_risk()
                broadcast({"t": "risk", **RISK})
            except Exception as e:
                print("risk error", e)


# ---------------- HTTP ----------------
@app.on_event("startup")
async def startup():
    global LOOP
    LOOP = asyncio.get_running_loop()
    compute_risk()
    asyncio.ensure_future(ticker())


APP_DIR = os.path.join(HERE, "static", "app")  # interfața (React), construită din web/


@app.get("/")
def index():
    return FileResponse(os.path.join(APP_DIR, "index.html"))


@app.get("/echipa/{tid}")
def team_page(tid: str):
    return FileResponse(os.path.join(APP_DIR, "team.html"))


@app.get("/qr.svg")
def qr_svg(team: str = "M1"):
    import io
    import qrcode
    import qrcode.image.svg
    from fastapi.responses import Response
    img = qrcode.make(f"http://{lan_ip()}:{PORT}/echipa/{team}", image_factory=qrcode.image.svg.SvgPathImage, border=1)
    buf = io.BytesIO()
    img.save(buf)
    return Response(buf.getvalue(), media_type="image/svg+xml")


@app.get("/api/init")
def api_init():
    return {"graph": graph.export(), "teams": TEAMS, "team_types": TEAM_TYPES,
            "incidents": [public_inc(i) for i in INCIDENTS.values()], "audit": AUDIT[-60:],
            "risk": RISK, "cam_ids": list(CAMERAS), "cam_rect": CAM_RECT, "lan": lan_ip(), "port": PORT,
            **state_msg()}


@app.post("/api/team/{tid}/{action}")
def api_team(tid: str, action: str):
    return team_action(tid, action)


@app.post("/api/simulate")
async def api_simulate(body: dict):
    zid = body.get("zone", "foh")
    typ = body.get("type", "CĂDERE")
    typ = {"CADERE": "CĂDERE", "TURBULENTA": "TURBULENȚĂ"}.get(typ, typ)
    x1, y1, x2, y2 = CAM_RECT.get(zid) or (*centroid(ZONES[zid]["poly"]),) * 2
    import random
    ev = {"type": typ, "zone": zid, "mx": random.uniform(x1, x2), "my": random.uniform(y1, y2),
          "detail": body.get("detail", "eveniment simulat pentru test"), "ts": time.time()}
    inc = create_incident(ev, simulated=True)
    return {"ok": True, "id": inc["id"]}


@app.post("/api/rec/{rid}")
def api_rec(rid: str):
    for r in RISK["recs"]:
        if r["id"] == rid:
            t = TEAMS[r["team"]]
            if t["status"] != "liber":
                return {"ok": False}
            route = graph.route(t["node"], r["to"], densities())
            t.update({"status": "repoziționare", "route": route, "leg_i": 0, "leg_t": 0.0})
            audit(f"Aprobat: {r['text']}", "dispatch")
            RISK["recs"] = [x for x in RISK["recs"] if x["id"] != rid]
            return {"ok": True}
    return {"ok": False}


@app.post("/api/scenario")
def api_scenario(body: dict):
    if "speed" in body:
        SCENARIO["speed"] = float(body["speed"])
    if "t_min" in body:
        SCENARIO["t_min"] = float(body["t_min"])
    if "tmax" in body:
        SCENARIO["day"]["tmax"] = float(body["tmax"])
    compute_risk()
    broadcast({"t": "risk", **RISK})
    return {"ok": True}


@app.post("/api/cam/{cid}")
def api_cam(cid: str, body: dict):
    c = CAMERAS.get(cid)
    if not c:
        return {"ok": False}
    if "direction" in body:
        c.direction = body["direction"]
    if "turb_sens" in body:
        c.turb_sens = float(body["turb_sens"])
    if "down_secs" in body:
        c.down_secs = float(body["down_secs"])
    return {"ok": True}


@app.post("/api/reset")
def api_reset():
    INCIDENTS.clear()
    for tid, t in TEAMS.items():
        n = HOME[tid]
        t.update({"status": "liber", "incident": None, "route": None, "node": n, "x": NODES[n][0],
                  "y": NODES[n][1], "leg_i": 0, "leg_t": 0.0})
    SCENARIO["t_min"], SCENARIO["speed"] = 375.0, 1.0
    audit("Reset demo", "info")
    return {"ok": True}


@app.get("/snap/{cid}")
def snap(cid: str):
    # un singur cadru; interfața le cere pe rând (fluxurile MJPEG lungi ocupă conexiunile browserului)
    cam = CAMERAS.get(cid)
    j = cam.snapshot() if cam else None
    if j is None:
        return Response(status_code=204)
    return Response(j, media_type="image/jpeg", headers={"Cache-Control": "no-store"})


@app.get("/stream/{cid}")
async def stream(cid: str):
    cam = CAMERAS.get(cid)
    if not cam:
        return JSONResponse({"error": "no cam"}, 404)

    async def gen():
        last = None
        while True:
            j = cam.snapshot()
            if j is not None and j is not last:
                last = j
                yield b"--frame\r\nContent-Type: image/jpeg\r\nContent-Length: " + str(len(j)).encode() + b"\r\n\r\n" + j + b"\r\n"
            await asyncio.sleep(0.04)
    return StreamingResponse(gen(), media_type="multipart/x-mixed-replace; boundary=frame")


@app.websocket("/ws")
async def ws_ep(ws: WebSocket):
    await ws.accept()
    CLIENTS.add(ws)
    try:
        while True:
            await ws.receive_text()
    except WebSocketDisconnect:
        CLIENTS.discard(ws)
    except Exception:
        CLIENTS.discard(ws)


def lan_ip():
    try:
        s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
        s.connect(("8.8.8.8", 80))
        ip = s.getsockname()[0]
        s.close()
        return ip
    except Exception:
        return "127.0.0.1"


PORT = 8765

if __name__ == "__main__":
    import sys
    sys.stdout.reconfigure(encoding="utf-8")
    ap = argparse.ArgumentParser()
    ap.add_argument("--cam", action="append", default=[],
                    help="id=sursă:zonă[:sens[:start_sec]]  ex. cam1=0:foh:right  sau cam2=videos/x.mp4:main:auto")
    ap.add_argument("--model", default="yolo11m-pose.pt")
    ap.add_argument("--port", type=int, default=8765)
    ap.add_argument("--down", type=float, default=3.0, help="secunde la sol până la alertă")
    ap.add_argument("--no-blur", action="store_true")
    ap.add_argument("--crowd", action="store_true", help="numărare mulțime densă (CLIP-EBC, opțional)")
    ap.add_argument("--caption", action="store_true", help="descriere text a alertei (Qwen3-VL-2B, opțional)")
    a = ap.parse_args()
    PORT = a.port
    if a.caption:
        CAPTION["on"] = True
    from cv import Camera
    for spec in a.cam:
        cid, rest = spec.split("=", 1)
        # sursa poate conține ':' (C:\...) — despărțim de la dreapta
        parts = rest.rsplit(":", 3)
        # acceptăm src:zone, src:zone:dir, src:zone:dir:start
        zones = set(ZONES)
        if len(parts) >= 2 and parts[-1] in zones:
            src, zone, d, st = ":".join(parts[:-1]), parts[-1], "right", 0.0
        elif len(parts) >= 3 and parts[-2] in zones:
            src, zone, d, st = ":".join(parts[:-2]), parts[-2], parts[-1], 0.0
        else:
            src, zone, d, st = ":".join(parts[:-3]), parts[-3], parts[-2], float(parts[-1])
        cam = Camera(cid, src, zone, on_cv_event, model_path=a.model, direction=d, down_secs=a.down,
                     blur=not a.no_blur, start_at=st)
        CAMERAS[cid] = cam
        cam.start()
    if a.crowd and CAMERAS:
        import crowd
        after = None
        if CAPTION["on"]:
            import caption
            after = caption.loaded
        crowd.start(list(CAMERAS.values()), hz=0.25, after=after)  # mulțimea se schimbă lent; o numărare la 4 s per cameră
    if CAPTION["on"]:
        def preload_caption():  # după ce camerele au primul cadru: încărcări simultane de modele pot bloca procesul
            import caption
            t0 = time.time()
            while time.time() - t0 < 120 and any(c.fps == 0 for c in CAMERAS.values()):
                time.sleep(1)
            caption.preload()
        threading.Thread(target=preload_caption, daemon=True).start()
    print(f"4seen: http://localhost:{PORT}  |  telefon: http://{lan_ip()}:{PORT}/echipa/M1")
    uvicorn.run(app, host="0.0.0.0", port=PORT, log_level="warning")
