"""4seen — centru de comandă pentru siguranța mulțimii (HACKSTAGE 2026).

Rulare:  .venv\\Scripts\\python app.py --cam cam1=0:foh   (webcam în zona „Fața scenei Main”)
         .venv\\Scripts\\python app.py --cam cam1=0:foh --cam cam2=videos\\crowd.mp4:main
Deschide http://localhost:8765 (centru de comandă) și http://<ip-laptop>:8765/echipa/M1 pe telefon.
Mod live: camera telefonului la https://<ip-laptop>:8766/camera (certificat auto-semnat, în .certs/).
"""
from __future__ import annotations

import argparse
import asyncio
import csv
import gzip
import io
import ipaddress
import itertools
import json
import math
import os
import re
import shutil
import socket
import subprocess
import sys
import threading
import time
import uuid
from urllib.parse import quote, urlparse

if sys.platform == "darwin":
    # macOS: lightgbm și torch aduc fiecare propriul OpenMP; torch trebuie încărcat primul (altfel segfault)
    os.environ.setdefault("OMP_NUM_THREADS", "1")
    try:
        import torch  # noqa: F401
    except ImportError:
        pass

import uvicorn
from fastapi import FastAPI, Request, WebSocket, WebSocketDisconnect
from fastapi.responses import FileResponse, HTMLResponse, JSONResponse, PlainTextResponse, Response, StreamingResponse
from fastapi.staticfiles import StaticFiles

import evacuare
from risk import BASE_DENS, RiskModel, zone_features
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
    if p == "/" or p.startswith("/echipa") or p == "/camera" or p.endswith(".html"):
        resp.headers["Cache-Control"] = "no-store"
    return resp

ASSETS = os.path.join(HERE, "static", "app", "assets")
_GZ: dict[str, tuple[float, bytes]] = {}  # fișier -> (mtime, gzip): comprimat o singură dată
_ZIP_TYPES = {".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml",
              ".json": "application/json"}


def _gzip_asset(path):
    m = os.path.getmtime(path)
    hit = _GZ.get(path)
    if hit is None or hit[0] != m:
        with open(path, "rb") as fh:
            hit = _GZ[path] = (m, gzip.compress(fh.read(), 6))
    return hit[1]


@app.middleware("http")
async def assets(request, call_next):
    """Codul interfeței (static/app/assets, nume cu hash): comprimat (4x mai puțin de descărcat, mai ales prin tunel)
    și ținut în cache-ul browserului pentru totdeauna (un build nou are alte nume)."""
    p = request.url.path
    if not p.startswith("/static/app/assets/"):
        return await call_next(request)
    name = p[len("/static/app/assets/"):]
    path = os.path.join(ASSETS, name)
    if "/" in name or name.startswith(".") or not os.path.isfile(path):
        return await call_next(request)
    cache = {"Cache-Control": "public, max-age=31536000, immutable"}
    kind = _ZIP_TYPES.get(os.path.splitext(name)[1])
    if kind and "gzip" in request.headers.get("accept-encoding", ""):
        body = await asyncio.to_thread(_gzip_asset, path)
        return Response(body, media_type=kind, headers=cache | {"Content-Encoding": "gzip", "Vary": "Accept-Encoding"})
    resp = await call_next(request)
    resp.headers.update(cache)
    return resp


graph = SiteGraph()
risk_model = RiskModel()
LOOP: asyncio.AbstractEventLoop | None = None
CLIENTS: set[WebSocket] = set()
CAMERAS: dict = {}

# demo = clipurile din --cam; live = telefon, webcam, link. Fiecare mod își arată doar camerele lui.
MODE = "demo"
MAX_CAMS = 6  # câte camere încap în interfață, per mod (o sală: câte un telefon în fiecare colț, plus două)
PHONES: dict[str, WebSocket] = {}  # cid -> conexiunea telefonului care trimite cadre
HTTP_PHONES: dict[str, float] = {}  # cid -> ultimul cadru primit prin HTTP (iPhone, unde wss cu certificat propriu nu merge)
REMOVED: dict[str, float] = {}  # cid -> când a șters-o operatorul; cadrele întârziate nu o mai refac
PHONE_LIVE_S = 3.0  # fără cadre atâta timp, telefonul HTTP nu mai e conectat
VIEWERS: dict[str, set] = {}  # cid -> evenimentele clienților /ws/view care așteaptă un cadru nou
LIVE_SEQ = {"n": 0}
OPTS = {"model": "yolo11m-pose.pt", "down": 3.0, "blur": True}  # din linia de comandă, pt camerele noi
CROWD = {"on": False, "after": None}
HTTPS_PORT: int | None = None

# camera -> dreptunghiul din hartă pe care îl acoperă (metri)
CAM_RECT = {"foh": (300, 68, 400, 122), "main": (250, 140, 450, 215), "s2": (552, 150, 632, 228),
            "barw": (150, 155, 200, 200), "food": (255, 248, 420, 298), "entr": (300, 340, 410, 390)}
# unde e montată camera fiecărei zone (stâlp de lumini, turn de sunet, poartă); la fel ca în web/src/lib/sitemap.ts
CAM_MOUNT = {"foh": (486, 46), "main": (190, 128), "entr": (438, 406), "s2": (660, 244), "food": (236, 318),
             "barw": (134, 140), "bare": (574, 236), "toilw": (90, 252), "toile": (624, 290), "camp": (116, 150)}

# calibrare implicită
LIVE_AREA = 60.0  # m² de teren în cadru: telefon ținut spre mulțime (aprox. 10 m în față, ~65° lățime)
LIVE_FOV = 65.0  # grade, camera principală a unui telefon pe orizontal
DEMO_FOV = 44.0  # conul desenat pe hartă pentru camerele demo
COOLDOWN_S = 30.0  # același tip de alertă din aceeași cameră: cel mult o dată la 30 s
MAX_FRAME_BYTES = 4 << 20  # cadre mai mari de atât de la telefon se ignoră
CLOSED = ("rezolvat", "fals pozitiv", "anulat")  # incidente închise
LAST_ALERT: dict[tuple, float] = {}  # (cameră, tip) -> ultima alertă acceptată
CAM_SEEN: dict[str, str] = {}  # cameră live -> ultimul status văzut (pentru jurnal)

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
         "TURBULENȚĂ": ["steward", "sec"], "DENSITATE": ["steward", "sec"], "AJUTOR": ["sec", "steward"]}
SEV = {"CĂDERE": 3, "CONFLICT": 3, "TURBULENȚĂ": 2, "CONTRA-FLUX": 1, "DENSITATE": 2, "AJUTOR": 3}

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


LOG_SEQ = itertools.count(1)
JOURNAL = {"path": None}  # --jurnal: fiecare intrare se adaugă și într-un fișier JSONL


def audit(msg, kind="info", ref=None, actor="sistem", cat="sistem", cam=None):
    """Jurnalul evenimentului (în stilul SGSA): doar adăugare, cu oră, cine și ce. Nu se șterge nimic din el."""
    e = {"id": next(LOG_SEQ), "ts": time.time(), "clock": time.strftime("%H:%M:%S"), "msg": msg, "kind": kind,
         "ref": ref, "actor": actor, "cat": cat, "mode": MODE, "cam": cam}
    AUDIT.append(e)
    if JOURNAL["path"]:
        try:
            with open(JOURNAL["path"], "a", encoding="utf-8") as fh:
                fh.write(json.dumps(e, ensure_ascii=False) + "\n")
        except OSError as err:
            print("jurnal:", err)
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


# ---------------- camere & moduri ----------------
def visible(cam):
    """Camerele demo se văd (și contează) doar în modul demo; telefon / webcam / link doar în modul live."""
    return (cam.kind == "demo") == (MODE == "demo")


def mode_cams():
    return {k: c for k, c in list(CAMERAS.items()) if visible(c)}


def live_cams():
    return [c for c in list(CAMERAS.values()) if c.kind != "demo"]


def cam_density(c):
    """persoane/m²: detecțiile YOLO sau numărătoarea CLIP-EBC, dacă e mai mare (mulțime densă)"""
    d = c.density
    if c.crowd_count:
        d = max(d, min(c.crowd_count / max(c.view_area_m2, 1), 8.0))
    return d


def default_mount(zone):
    """Poziția și direcția estimate ale camerei unei zone: stâlpul din CAM_MOUNT, privind spre centrul zonei."""
    tx, ty = centroid(ZONES[zone]["poly"])
    mx, my = CAM_MOUNT.get(zone, (tx, ty - 40))
    return (float(mx), float(my)), round(math.degrees(math.atan2(ty - my, tx - mx)) % 360, 1)


def cam_geo(c):
    """(poziție, direcție în grade, câmp vizual în grade, setată de operator?)
    Mai multe camere live în aceeași zonă, neașezate de operator: le împărțim pe o elipsă în interiorul zonei,
    fiecare privind spre centru, ca telefoanele puse pe pereții unei săli: fiecare vede altă parte a zonei."""
    pos, head = default_mount(c.zone)
    fov = c.fov or (LIVE_FOV if c.kind != "demo" else 34.0 if c.zone == "camp" else DEMO_FOV)
    if c.pos is None and c.kind != "demo":
        sib = sorted(o.cam_id for o in list(CAMERAS.values())
                     if o.zone == c.zone and o.pos is None and o.kind != "demo")
        if len(sib) > 1 and c.cam_id in sib:
            poly = ZONES[c.zone]["poly"]
            tx, ty = centroid(poly)
            ax = 0.35 * (max(p[0] for p in poly) - min(p[0] for p in poly))
            ay = 0.35 * (max(p[1] for p in poly) - min(p[1] for p in poly))
            th = math.atan2(pos[1] - ty, pos[0] - tx) + 2 * math.pi * sib.index(c.cam_id) / len(sib)
            pos = (tx + ax * math.cos(th), ty + ay * math.sin(th))
            head = round(math.degrees(math.atan2(ty - pos[1], tx - pos[0])) % 360, 1)
    if c.pos is not None:
        pos = c.pos
    if c.heading is not None:
        head = c.heading
    return pos, head, fov, c.pos is not None


def cam_info(c):
    pos, head, fov, placed = cam_geo(c)
    now = time.time()
    return {"zone": c.zone, "fps": round(float(c.fps), 1), "persons": int(c.persons), "status": c.status,
            "turb": round(float(c.turb_index), 2), "direction": c.direction, "count": int(c.crowd_count),
            "kind": c.kind, "label": c.label, "density": round(float(cam_density(c)), 2), "flow": c.flow(),
            "view_fps": round(float(c.view_fps), 1),
            "pos": [round(pos[0], 1), round(pos[1], 1)], "heading": head, "fov": fov,
            "view_area_m2": float(c.view_area_m2), "placed": placed,
            "warming": now < c.warm_until,
            "signal_age": round(now - c.last_rx, 1) if c.last_rx else None,
            "connected": phone_connected(c.cam_id) if c.kind == "phone" else None,
            "bad_frames": int(c.bad_frames)}


def set_mode(mode):
    global MODE
    changed = mode != MODE
    MODE = mode
    for c in list(CAMERAS.values()):
        if c.kind == "demo":  # în modul live clipurile demo stau pe loc și nu mai folosesc GPU-ul
            c.paused = mode == "live"
            if c.paused:
                c.status = "pauză"
    if changed:
        audit("Mod live: doar camerele voastre, fără date simulate" if mode == "live"
              else "Mod demo: clipuri înregistrate și scenariul serii", "info", actor="operator", cat="mod")
        if mode == "live":  # incidentele demo nu au echipe reale pe teren: le închidem și eliberăm echipele
            n = 0
            for inc in list(INCIDENTS.values()):
                if inc.get("mode", "demo") == "demo" and inc["status"] not in CLOSED:
                    close_incident(inc, "anulat", "trecere în modul live")
                    n += 1
            if n:
                audit(f"{n} incidente demo închise (anulat), echipele lor sunt libere", "info", cat="mod")
        compute_risk()
        broadcast({"t": "risk", **RISK})
        broadcast_incidents()
    broadcast(state_msg())


def broadcast_incidents():
    """Lista completă a incidentelor modului curent (după schimbarea modului sau reset)."""
    broadcast({"t": "incidents", "mode": MODE, "list": [public_inc(i) for i in mode_incidents()]})


def mode_incidents():
    return [i for i in list(INCIDENTS.values()) if i.get("mode", "demo") == MODE]


# ---------------- calibrarea camerelor ----------------
DIR_NAMES = ("right", "left", "up", "down", "auto", "off")


def _num(v, lo, hi, what):
    try:
        x = float(v)
    except (TypeError, ValueError):
        raise ValueError(f"{what}: trebuie să fie un număr.")
    if not math.isfinite(x) or not lo <= x <= hi:
        raise ValueError(f"{what}: între {lo:g} și {hi:g}.")
    return x


def parse_calib(body):
    """Câmpurile de calibrare dintr-un corp JSON sau din parametrii URL. -> dict cu valori validate.
    ValueError cu mesaj pentru operator dacă ceva nu e valid (atunci nu se aplică nimic)."""
    out = {}
    if "pos" in body:
        p = body["pos"]
        if p is None or p == "":
            out["pos"] = None
        else:
            if isinstance(p, str):
                p = p.split(",")
            if not isinstance(p, (list, tuple)) or len(p) != 2:
                raise ValueError("pos: [x, y] în metri pe hartă.")
            out["pos"] = (_num(p[0], -500, 1500, "pos x"), _num(p[1], -500, 1500, "pos y"))
    if "heading" in body:
        h = body["heading"]
        out["heading"] = None if h is None or h == "" else round(_num(h, -3600, 3600, "heading") % 360, 1)
    if "fov" in body:
        out["fov"] = None if body["fov"] is None else _num(body["fov"], 10, 170, "fov (grade)")
    for k in ("view_area_m2", "area"):
        if k in body and body[k] is not None:
            out["view_area_m2"] = _num(body[k], 1, 5000, "suprafața cadrului (m²)")
    if body.get("zone") is not None:
        if body["zone"] not in ZONES:
            raise ValueError(f"Zonă necunoscută: {body['zone']}.")
        out["zone"] = body["zone"]
    if body.get("label") is not None:
        lab = str(body["label"]).strip()[:40]
        if lab:
            out["label"] = lab
    for k in ("direction", "dir"):
        if body.get(k) is not None:
            if body[k] not in DIR_NAMES:
                raise ValueError("Sens necunoscut: right, left, up, down, auto sau off.")
            out["direction"] = body[k]
    if body.get("turb_sens") is not None:
        out["turb_sens"] = _num(body["turb_sens"], 1, 8, "sensibilitate turbulență")
    if body.get("down_secs") is not None:
        out["down_secs"] = _num(body["down_secs"], 0.5, 30, "secunde la sol")
    return out


def apply_calib(cam, vals, by_operator):
    """Aplică valorile validate; ce schimbă operatorul nu mai e suprascris la reconectarea telefonului."""
    for k, v in vals.items():
        if not by_operator and k in cam.patched:
            continue
        setattr(cam, k, v)
        if by_operator:
            cam.patched.add(k)


def calib_text(vals):
    parts = []
    if "zone" in vals:
        parts.append(f"zona {ZONES[vals['zone']]['name']}")
    if "pos" in vals:
        parts.append("poziție estimată din zonă" if vals["pos"] is None
                     else f"poziție ({vals['pos'][0]:.0f}, {vals['pos'][1]:.0f})")
    if "heading" in vals:
        parts.append("direcție estimată" if vals["heading"] is None else f"direcție {vals['heading']:.0f}°")
    if vals.get("fov") is not None:
        parts.append(f"câmp vizual {vals['fov']:.0f}°")
    if "view_area_m2" in vals:
        parts.append(f"suprafață {vals['view_area_m2']:.0f} m²")
    if "label" in vals:
        parts.append(f"nume „{vals['label']}”")
    if "direction" in vals:
        parts.append(f"sens contra-flux {vals['direction']}")
    if "turb_sens" in vals:
        parts.append(f"prag turbulență ×{vals['turb_sens']:g}")
    if "down_secs" in vals:
        parts.append(f"cădere după {vals['down_secs']:g} s la sol")
    return ", ".join(parts)


def add_live_cam(cid, source, zone, kind, label, calib=None):
    from cv import Camera
    calib = dict(calib or {})
    # contra-flux oprit implicit: pe imagini reale, cu oameni în ambele sensuri, „auto” dă multe alarme false
    cam = Camera(cid, source, zone, on_cv_event, model_path=OPTS["model"], direction=calib.pop("direction", "off"),
                 view_area_m2=calib.pop("view_area_m2", LIVE_AREA),
                 down_secs=OPTS["down"], blur=OPTS["blur"], realtime=False, kind=kind, label=label)
    calib.pop("zone", None)
    calib.pop("label", None)
    apply_calib(cam, calib, by_operator=False)
    CAMERAS[cid] = cam
    cam.on_view = lambda: view_ready(cid)
    cam.start()
    if CROWD["on"]:
        import crowd
        crowd.start([cam], hz=0.33, after=CROWD["after"])  # o numărare la 3 s: mulțimea se schimbă lent, iar detectorul are nevoie de placa video
    return cam


YT_FORMAT = "best[height<=720]/best"


def resolve_youtube(url):
    """Linkul direct al fluxului YouTube (≤720p): modulul yt_dlp dacă există, altfel comanda yt-dlp."""
    found = False
    try:
        import yt_dlp
        found = True
        opts = {"format": YT_FORMAT, "quiet": True, "no_warnings": True, "noplaylist": True}
        with yt_dlp.YoutubeDL(opts) as ydl:
            info = ydl.extract_info(url, download=False)
        direct = info.get("url") or next((f["url"] for f in info.get("requested_formats") or [] if f.get("url")), None)
        if direct:
            return direct
    except ImportError:
        pass
    except Exception as e:
        print("yt_dlp:", str(e)[:200])
    exe = shutil.which("yt-dlp")
    if exe:
        found = True
        try:
            r = subprocess.run([exe, "-g", "-f", YT_FORMAT, "--no-playlist", "--", url],
                               capture_output=True, text=True, timeout=45)
            lines = [x for x in r.stdout.splitlines() if x.startswith("http")]
            if r.returncode == 0 and lines:
                return lines[0]
            print("yt-dlp:", r.stderr.strip()[-200:])
        except (OSError, subprocess.TimeoutExpired) as e:
            print("yt-dlp:", e)
    if not found:
        raise RuntimeError("Pentru linkuri YouTube e nevoie de yt-dlp (pip install yt-dlp).")
    raise RuntimeError("Nu pot citi linkul YouTube (video privat, șters sau yt-dlp prea vechi).")


# ---------------- densitate & risc ----------------
def live_zone_features():
    t = SCENARIO["t_min"]
    feats = {}
    now = time.time()
    for zid in ZONES:
        live = {}
        n_alerts = zone_alerts(zid, now)
        if n_alerts:
            live["alerte_cv_15min"] = float(n_alerts)
        for cam in list(CAMERAS.values()):
            if cam.zone == zid and cam.status == "live" and visible(cam):  # pauză / fără semnal / ascunsă: nu contează
                live["turbulenta"] = max(zone_features(zid, t, SCENARIO["day"])["turbulenta"],
                                         0.2 * max(0.0, cam.turb_index - 1))
                if cam.crowd_count:  # numărătoarea CLIP-EBC / suprafața aproximativă a cadrului (rough)
                    d = min(cam.crowd_count / max(cam.view_area_m2, 1), 8.0)
                    if d > cam.density:
                        live["densitate"] = max(live.get("densitate", 0.0), d)
        feats[zid] = zone_features(zid, t, SCENARIO["day"], live)
    return feats


def zone_obs():
    """Ce măsoară acum camerele modului curent, pe zone (doar camerele cu imagine: status „live”)."""
    obs = {}
    for c in mode_cams().values():
        o = obs.setdefault(c.zone, {"cams": [], "live": [], "density": 0.0, "people": 0, "turb": 0.0})
        o["cams"].append(c.cam_id)
        if c.status != "live":
            continue
        o["live"].append(c.cam_id)
        o["density"] = max(o["density"], float(cam_density(c)))
        o["people"] = max(o["people"], int(max(c.persons, c.crowd_count)))
        if c.persons >= 5:  # cu puțini oameni indicele de turbulență nu spune nimic
            o["turb"] = max(o["turb"], float(c.turb_index) / max(float(c.turb_sens), 1e-3))
    for o in obs.values():  # mai multe camere cu imagine în zonă: le adunăm, fără să numărăm de două ori
        cams = [CAMERAS[i] for i in o["live"] if i in CAMERAS]
        if len(cams) > 1:
            w = share_weights(cams)
            o["people"] = max(o["people"], int(round(sum(max(c.persons, c.crowd_count) * w[c.cam_id] for c in cams))))
    return obs


def in_view(cam, geo, x, y):
    """Punctul (x, y) de pe hartă e în conul camerei? Același con ca în project(): unghiul câmpului vizual,
    de la 20% din adâncime până la adâncimea dedusă din suprafață."""
    (px, py), head, fov, _ = geo
    half = math.radians(fov) / 2
    depth = math.sqrt(float(cam.view_area_m2) / max(math.tan(half), 0.05))
    dx, dy = x - px, y - py
    r = math.hypot(dx, dy)
    if r < 0.2 * depth - 1e-6 or r > depth + 1e-6:
        return False
    a = (math.atan2(dy, dx) - math.radians(head) + math.pi) % (2 * math.pi) - math.pi
    return abs(a) <= half + 1e-6


def share_weights(cams, nx=12, ny=8):
    """Cât din ce vede fiecare cameră e doar al ei. Eșantionăm cadrul camerei pe hartă și numărăm câte conuri
    acoperă fiecare punct: un om văzut de k camere contează 1/k la fiecare. Conuri disjuncte: suma; același
    loc văzut de toate: media. -> {cid: pondere în (0, 1]}"""
    geos = {c.cam_id: cam_geo(c) for c in cams}
    out = {}
    for c in cams:
        tot = 0.0
        for i in range(nx):
            for j in range(ny):
                x, y = project(c, (i + 0.5) / nx, (j + 0.5) / ny)
                k = sum(1 for o in cams if in_view(o, geos[o.cam_id], x, y))
                tot += 1.0 / max(k, 1)
        out[c.cam_id] = tot / (nx * ny)
    return out


def zone_alerts(zid, now, window=900):
    """Alertele din zonă în ultimele 15 min, din modul curent; falsele pozitive și cele anulate nu contează."""
    return sum(1 for i in mode_incidents()
               if i["zone"] == zid and now - i["ts"] < window and i["status"] not in ("fals pozitiv", "anulat"))


def coverage():
    """Pe zone: acoperită de o cameră cu imagine acum? densitatea (p/m²) și de unde vine.
    Live: doar camerele voastre; zonă fără cameră = fără date (density None). Demo: scenariul serii."""
    obs = zone_obs()
    out = {}
    if MODE == "live":
        for zid in ZONES:
            o = obs.get(zid)
            cov = bool(o and o["live"])
            out[zid] = {"covered": cov, "density": round(o["density"], 2) if cov else None,
                        "people": o["people"] if cov else None, "cams": o["cams"] if o else [],
                        "source": "camera" if cov else None}
        return out
    feats = live_zone_features()
    for zid in ZONES:
        o = obs.get(zid)
        out[zid] = {"covered": bool(o and o["live"]), "density": round(feats[zid]["densitate"], 2),
                    "people": int(feats[zid]["oameni_in_zona"]), "cams": o["cams"] if o else [],
                    "source": "scenariu"}
    return out


def densities():
    """Densitatea folosită la rute. Live: măsurată acolo unde e cameră; în rest densitatea tipică a tipului de
    zonă (presupunere fixă din planul amplasamentului, nu o simulare)."""
    if MODE == "live":
        obs = zone_obs()
        return {zid: (obs[zid]["density"] if zid in obs and obs[zid]["live"] else BASE_DENS[z["type"]])
                for zid, z in ZONES.items()}
    return {zid: f["densitate"] for zid, f in live_zone_features().items()}


def live_risk():
    """Risc în modul live, doar din ce văd camerele: densitate (praguri Fruin), turbulență, alerte recente.
    Modelul ML nu rulează aici: ar avea nevoie de vreme, program și vânzări, pe care în live nu le avem."""
    obs = zone_obs()
    now = time.time()
    zones = {}
    for zid in ZONES:
        o = obs.get(zid)
        if not o or not o["live"]:
            zones[zid] = {"covered": False, "lam": None, "level": None, "top": [], "dens": None, "people": None,
                          "cams": o["cams"] if o else [], "source": None}
            continue
        d, tr, n = o["density"], o["turb"], zone_alerts(zid, now)
        lv_d = 0 if d < 2 else 1 if d < 3.5 else 2 if d < 5 else 3
        lv_t = 2 if tr >= 1 else 1 if tr >= 0.6 else 0
        lv_a = 2 if n >= 3 else 1 if n >= 1 else 0
        top = [{"f": "densitate (p/m²)", "v": float(lv_d), "val": round(d, 2)},
               {"f": "turbulență mulțime", "v": float(lv_t), "val": round(tr, 2)},
               {"f": "alerte camere 15 min", "v": float(lv_a), "val": float(n)}]
        zones[zid] = {"covered": True, "lam": None, "level": max(lv_d, lv_t, lv_a),
                      "top": sorted([t for t in top if t["v"] > 0], key=lambda t: -t["v"]),
                      "dens": round(d, 2), "people": o["people"], "cams": o["cams"], "source": "camera"}
    return zones


def compute_risk():
    if MODE == "live":  # fără prognoză și fără pre-poziționare: ambele depind de scenariul simulat
        RISK.update(zones=live_risk(), forecast={}, steps=[], recs=[], forecast_available=False, mode="live")
        RISK["egress"] = egress_plan()
        return
    feats = live_zone_features()
    obs = zone_obs()
    zids = list(feats)
    preds = risk_model.predict([feats[z] for z in zids])
    zones = {}
    for zid, p in zip(zids, preds):
        lam = p["lam"]
        level = 0 if lam < 0.5 else 1 if lam < 1.2 else 2 if lam < 2.5 else 3
        o = obs.get(zid)
        zones[zid] = {"lam": round(lam, 2), "level": level, "top": p["top"],
                      "dens": round(feats[zid]["densitate"], 2), "people": int(feats[zid]["oameni_in_zona"]),
                      "covered": bool(o and o["live"]), "cams": o["cams"] if o else [], "source": "scenariu"}
    # prognoză 60 min înainte (caracteristici viitoare cunoscute: program, vreme)
    fc = {}
    t0 = SCENARIO["t_min"]
    steps = list(range(0, 65, 5))
    for zid in zids:
        fl = [zone_features(zid, t0 + s, SCENARIO["day"]) for s in steps]
        fc[zid] = [round(x["lam"], 2) for x in risk_model.predict(fl)]
    RISK["zones"], RISK["forecast"], RISK["steps"] = zones, fc, steps
    RISK["recs"] = recommendations(zones, fc)
    RISK["forecast_available"], RISK["mode"] = True, "demo"
    RISK["egress"] = egress_plan()


# ---------------- trasee de siguranță: evacuare și rerutare ----------------
def incident_circles(exclude=None):
    """Razele de evitat: incidentele deschise ale modului curent (mai puțin cel spre care merge echipa)."""
    return [evacuare.danger_of(i) for i in mode_incidents() if i["status"] not in CLOSED and i["id"] != exclude]


def egress_plan():
    """Planul de evacuare pe zone cu densitatea de acum și incidentele deschise (evacuare.py)."""
    dens = densities()
    plan = evacuare.plan_evacuation(dens, incident_circles())
    if MODE == "live":
        obs = zone_obs()
        for zid, z in plan["zones"].items():
            z["measured"] = bool(zid in obs and obs[zid]["live"])
    else:
        for z in plan["zones"].values():
            z["measured"] = False
    plan["mode"] = MODE
    return plan


def update_egress():
    """După un incident nou sau închis: planul se reface imediat, nu la următorul ciclu de 2 s."""
    try:
        RISK["egress"] = egress_plan()
        broadcast({"t": "egress", "e": RISK["egress"]})
    except Exception as e:  # planul de evacuare nu are voie să oprească dispeceratul
        print("egress error", type(e).__name__, e)


def reroute_teams():
    """Echipele alocate sau în drum: dacă alt drum e clar mai bun acum (un incident nou pe traseu, o zonă
    aglomerată), ruta se schimbă, iar operatorul și echipa văd de ce și cât se câștigă."""
    dens = None
    for t in TEAMS.values():
        if t["status"] not in ("alocat", "în drum") or not t.get("route") or not t.get("incident"):
            continue
        inc = INCIDENTS.get(t["incident"])
        if not inc or inc["status"] in CLOSED or not inc.get("target_node"):
            continue
        if time.time() - (inc.get("reroutes") or [{"ts": 0}])[-1]["ts"] < 8:
            continue
        dens = dens if dens is not None else densities()
        moving = t["status"] == "în drum"
        new = graph.replan(t["route"], t["leg_i"] if moving else 0, t["leg_t"] if moving else 0.0,
                           inc["target_node"], dens, incident_circles(inc["id"]), committed=moving)
        if not new:
            continue
        last = math.hypot(inc["x"] - NODES[inc["target_node"]][0], inc["y"] - NODES[inc["target_node"]][1])
        old_rest = t["route"]["path"][(t["leg_i"] if moving else 0) + 1:]
        info = {"ts": time.time(), "why": new.pop("why"), "gain_s": round(new.pop("gain_s")),
                "reason": new.pop("reason"), "skip": new.pop("skip"), "old_path": old_rest}
        leg_t = new.pop("leg_t")
        new["secs"] += last
        new["meters"] += last
        t.update({"route": new, "leg_i": 0, "leg_t": leg_t})
        inc["route"], inc["eta"] = new, round(new["secs"])
        inc["reroutes"] = (inc.get("reroutes") or []) + [info]
        g = info["gain_s"]
        delta = f"câștigă {fmt_secs(g)}" if g > 0 else f"+{fmt_secs(-g)} pe drum, dar sigur" if g < 0 else "același timp"
        audit(f"{t['name']}: rută recalculată spre {inc['id']} — {info['why']}; {delta}", "dispatch", inc["id"],
              cat="dispecerat")
        broadcast({"t": "incident", "i": public_inc(inc)})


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


def project(cam, x, y):
    """Punctul din imagine (x, y în 0..1) pe hartă, pentru o cameră așezată de operator: direcția vine din
    unghiul camerei și câmpul vizual, distanța din înălțimea în cadru (jos = aproape, sus = departe).
    Adâncimea cadrului se deduce din suprafață: A = D² · tan(fov / 2)."""
    (px, py), head, fov, _ = cam_geo(cam)
    half = math.radians(fov) / 2
    depth = math.sqrt(float(cam.view_area_m2) / max(math.tan(half), 0.05))
    ang = math.radians(head) + (min(max(x, 0.0), 1.0) - 0.5) * 2 * half
    d = depth * (0.2 + 0.8 * (1 - min(max(y, 0.0), 1.0)))
    return px + d * math.cos(ang), py + d * math.sin(ang)


def on_cv_event(ev):
    """Apelat din firul camerei."""
    cam = CAMERAS.get(ev.get("camera"))
    if cam is not None and not visible(cam):  # camerele din celălalt mod nu deschid incidente
        return
    if ev["state"] != "start":
        if ev["type"] == "CĂDERE":
            for inc in list(INCIDENTS.values()):
                if inc["camera"] == ev["camera"] and inc["type"] == "CĂDERE" and inc["status"] not in CLOSED \
                        and set(inc.get("tracks", [])) & set(ev["tracks"]):
                    inc["note"] = "persoana s-a ridicat (de verificat de echipă)"
                    broadcast({"t": "incident", "i": public_inc(inc)})
        return
    if cam is not None and cam.pos is not None:  # cameră așezată pe hartă: locul exact din cadru
        ev["mx"], ev["my"] = project(cam, ev.get("x", 0.5), ev.get("y", 0.5))
    if LOOP:
        LOOP.call_soon_threadsafe(lambda: create_incident(ev))


def create_incident(ev, simulated=False):
    now = time.time()
    cid = ev.get("camera")
    if cid and not simulated:  # pauză per cameră și tip: aceeași alertă nu se repetă mai des de COOLDOWN_S
        key = (cid, ev["type"])
        if now - LAST_ALERT.get(key, 0.0) < COOLDOWN_S:
            for inc in mode_incidents():
                if inc["camera"] == cid and inc["type"] == ev["type"] and inc["status"] not in CLOSED:
                    inc["hits"] = inc.get("hits", 1) + 1
                    inc["t_last"] = now
                    broadcast({"t": "incident", "i": public_inc(inc)})
            return None
        LAST_ALERT[key] = now
    for inc in mode_incidents():  # deduplicare: un singur incident deschis per tip și zonă
        if inc["type"] == ev["type"] and inc["zone"] == ev["zone"]:
            # aceeași cameră care redă aceeași scenă (ex. clip în buclă) nu redeschide imediat cazul
            hold = 60 if ev.get("camera") and ev.get("camera") == inc.get("camera") else 10
            if inc["status"] not in CLOSED:
                inc["hits"] = inc.get("hits", 1) + 1
                inc["t_last"] = now
                broadcast({"t": "incident", "i": public_inc(inc)})
                return inc
            if now - (inc.get("t_close") or inc["t_resolve"] or 0) < hold:
                return inc
    mx, my = (ev["mx"], ev["my"]) if "mx" in ev else map_point(ev["zone"], ev.get("x", 0.5), ev.get("y", 0.5))
    iid = uuid.uuid4().hex[:6].upper()
    inc = {"id": iid, "type": ev["type"], "zone": ev["zone"], "zone_name": ZONES[ev["zone"]]["name"],
           "camera": ev.get("camera"), "ts": now, "clock": time.strftime("%H:%M:%S"),
           "detail": ev.get("detail", ""), "x": mx, "y": my, "tracks": ev.get("tracks", []),
           "status": "nou", "team": None, "route": None, "clip": None, "sev": SEV.get(ev["type"], 1),
           "simulated": simulated, "t_detect": ev.get("ts", now), "t_assign": None, "t_accept": None,
           "t_arrive": None, "t_resolve": None, "excluded": [],
           "mode": MODE, "confidence": None if simulated else ev.get("conf"), "hits": 1, "t_last": now,
           "confirmed": False, "t_confirm": None, "t_close": None, "closed_by": None, "close_reason": None}
    INCIDENTS[iid] = inc
    cam = CAMERAS.get(ev.get("camera"))
    if cam is None and simulated:  # incident simulat într-o zonă cu cameră: atașăm imaginile reale ale camerei
        cam = next((c for c in list(CAMERAS.values()) if c.zone == ev["zone"] and c.status == "live" and visible(c)),
                   None)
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
    conf = f", scor {inc['confidence']:.2f}" if inc["confidence"] is not None else ""
    audit(f"{ev['type']} detectat — {inc['zone_name']} ({inc['detail']}{conf})" + (" [SIMULAT]" if simulated else ""),
          "alert", iid, actor="operator" if simulated else "sistem", cat="alerta", cam=inc["camera"])
    dispatch(inc)
    reroute_teams()  # incidentul nou poate sta în calea altor echipe
    update_egress()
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


def team_route(tid, inc, target, dens):
    """Ruta echipei până la incident (graf + ultimii metri până la punctul exact)."""
    r = graph.route(TEAMS[tid]["node"], target, dens, aware=True, avoid=incident_circles(inc["id"]))
    if not r:
        return None
    last = math.hypot(inc["x"] - NODES[target][0], inc["y"] - NODES[target][1])
    r["secs"] += last / 1.0
    r["meters"] += last
    return r


def dispatch(inc, actor="sistem"):
    dens = densities()
    target, _ = graph.nearest_node(inc["x"], inc["y"], allow_service=True)
    inc["target_node"] = target
    cands = []
    for typ in NEEDS.get(inc["type"], ["steward"]):
        for tid, t in TEAMS.items():
            if t["type"] != typ or t["status"] != "liber" or tid in inc["excluded"]:
                continue
            r = team_route(tid, inc, target, dens)
            if r:
                cands.append((tid, r))
        if cands:
            break
    if not cands:
        inc["status"] = "fără echipă liberă"
        audit(f"Nicio echipă liberă pentru {inc['id']} — escaladare la coordonator", "warn", inc["id"],
              cat="dispecerat")
        broadcast({"t": "incident", "i": public_inc(inc)})
        return
    cands.sort(key=lambda c: c[1]["secs"])
    tid, r = cands[0]
    # cea mai apropiată ca distanță nu e mereu cea mai rapidă: o arătăm când diferă
    near = min(cands, key=lambda c: (graph.route(TEAMS[c[0]]["node"], target, dens, aware=False) or {"meters": 1e9})["meters"])
    if near[0] != tid:
        nm = graph.route(TEAMS[near[0]]["node"], target, dens, aware=False)
        inc["nearest"] = {"team": near[0], "m": round(nm["meters"]), "eta": round(near[1]["secs"]),
                          "naive_eta": round(nm["secs"] + math.hypot(inc["x"] - NODES[target][0], inc["y"] - NODES[target][1]))}
    else:
        inc["nearest"] = None
    assign(inc, tid, r, dens, cands[1:4], actor)


def assign(inc, tid, r, dens, alts=(), actor="sistem"):
    target = inc["target_node"]
    naive = graph.route(TEAMS[tid]["node"], target, dens, aware=False)
    if naive:  # aceiași ultimi metri până la punctul exact ca la ruta aleasă, ca timpii să fie comparabili
        naive["secs"] += math.hypot(inc["x"] - NODES[target][0], inc["y"] - NODES[target][1])
    t = TEAMS[tid]
    t.update({"status": "alocat", "incident": inc["id"], "route": r, "leg_i": 0, "leg_t": 0.0})
    if inc["t_assign"] is None:  # KPI = prima alocare (realocările nu o mută)
        inc["t_assign"] = time.time()
    inc.update({"status": "alocat", "team": tid, "route": r,
                "eta": round(r["secs"]), "naive_eta": round(naive["secs"]) if naive else None,
                "naive_path": naive["path"] if naive else None,
                "alts": [{"team": c[0], "eta": round(c[1]["secs"])} for c in alts]})
    gain = ""
    if naive and naive["secs"] - r["secs"] > 10:
        gain = f"; prin mulțime ar fi durat {fmt_secs(naive['secs'])}"
    who = "Operator: " if actor == "operator" else ""
    audit(f"{who}{t['name']} alocat la {inc['id']} — ETA {fmt_secs(r['secs'])}, {int(r['meters'])} m{gain}",
          "dispatch", inc["id"], actor=actor, cat="dispecerat")
    broadcast({"t": "incident", "i": public_inc(inc)})

    async def escalate(iid=inc["id"], team=tid):
        await asyncio.sleep(45)
        i = INCIDENTS.get(iid)
        if i and i["team"] == team and i["status"] == "alocat":
            audit(f"{TEAMS[team]['name']} nu a confirmat în 45 s — realocare automată", "warn", iid, cat="dispecerat")
            TEAMS[team].update({"status": "liber", "incident": None, "route": None})
            i["excluded"].append(team)
            i["team"], i["route"] = None, None
            dispatch(i)
    asyncio.ensure_future(escalate())


def release_team(inc):
    """Echipa alocată se eliberează (rămâne unde a ajuns pe hartă)."""
    tid = inc.get("team")
    if tid and TEAMS[tid]["incident"] == inc["id"]:
        TEAMS[tid].update({"status": "liber", "incident": None, "route": None})
    return tid


def close_incident(inc, status, reason=None, actor="sistem"):
    """Închide un incident: rezolvat, fals pozitiv sau anulat. Rămâne în istoric; echipa e liberă."""
    now = time.time()
    tid = release_team(inc)
    inc.update({"status": status, "t_close": now, "closed_by": actor, "close_reason": reason})
    if status == "rezolvat":
        inc["t_resolve"] = now
    elif tid:  # telefonul echipei nu mai arată cazul; păstrăm cine fusese trimis
        inc["team_was"], inc["team"], inc["route"] = tid, None, None
    broadcast({"t": "incident", "i": public_inc(inc)})
    update_egress()


def public_inc(inc):
    return {k: v for k, v in inc.items() if k not in ("excluded",)}


def team_action(tid, action):
    t = TEAMS.get(tid)
    if not t:
        return {"ok": False}
    inc = INCIDENTS.get(t["incident"]) if t["incident"] else None
    if inc is not None and inc["status"] in CLOSED:  # închis între timp de operator
        inc = None
    now = time.time()
    if action == "preiau" and inc and t["status"] == "alocat":
        t["status"] = "în drum"
        inc["status"], inc["t_accept"] = "în drum", now
        audit(f"{t['name']} a preluat {inc['id']} — pleacă spre {inc['zone_name']}", "ok", inc["id"],
              actor=tid, cat="echipa")
    elif action == "ajuns" and inc:
        arrive(t, inc)
    elif action == "rezolvat" and inc:
        if inc["t_arrive"] is None:
            arrive(t, inc)
        inc.update({"status": "rezolvat", "t_resolve": now, "t_close": now, "closed_by": tid})
        t.update({"status": "liber", "incident": None, "route": None})
        audit(f"{inc['id']} rezolvat de {t['name']} — total {fmt_secs(now - inc['t_detect'])}", "ok", inc["id"],
              actor=tid, cat="echipa")
    elif action == "refuz" and inc:
        t.update({"status": "liber", "incident": None, "route": None})
        inc["excluded"].append(tid)
        inc["team"], inc["route"] = None, None
        audit(f"{t['name']} a refuzat {inc['id']} — realocare", "warn", inc["id"], actor=tid, cat="echipa")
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
          f" (animație ×{SPEEDUP['move']:.0f})", "ok", inc["id"], actor=t["id"], cat="echipa")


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
                audit(f"{t['name']} pre-poziționat la {NODES[t['node']][2]}", "ok", actor=t["id"], cat="echipa")
        else:
            leg = legs[t["leg_i"]]
            ax, ay, _ = NODES[leg["a"]]
            bx, by, _ = NODES[leg["b"]]
            f = t["leg_t"] / max(leg["secs"], 1e-6)
            t["x"], t["y"] = ax + (bx - ax) * f, ay + (by - ay) * f


def kpis():
    incs = mode_incidents()  # doar modul curent: în live nu amestecăm cifrele demo
    done = [i for i in incs if i["t_assign"]]
    def avg(vals):
        vals = [v for v in vals if v is not None]
        return round(sum(vals) / len(vals), 1) if vals else None
    return {
        "incidente": len(incs),
        "active": sum(1 for i in incs if i["status"] not in CLOSED),
        "detect_to_assign": avg([i["t_assign"] - i["t_detect"] for i in done]),
        "assign_to_accept": avg([i["t_accept"] - i["t_assign"] for i in done if i["t_accept"]]),
        "eta_mediu": avg([i.get("eta") for i in done]),
        "castig_ruta": avg([(i["naive_eta"] - i["eta"]) for i in done if i.get("naive_eta")]),
        "fals_pozitive": sum(1 for i in incs if i["status"] == "fals pozitiv"),
        "confirmate": sum(1 for i in incs if i.get("confirmed")),
    }


def state_msg():
    live = MODE == "live"
    return {"t": "state", "clock": time.strftime("%H:%M") if live else clock_str(SCENARIO["t_min"]),
            "clock_src": "real" if live else "scenariu", "scenario": SCENARIO,
            "teams": {k: {kk: vv for kk, vv in v.items() if kk != "route"} | {"path": (v["route"] or {}).get("path")}
                      for k, v in TEAMS.items()},
            "team_pos": "simulat",  # echipele nu au GPS: poziția e animată pe ruta calculată
            "mode": MODE, "cams": {k: cam_info(c) for k, c in mode_cams().items()},
            "coverage": coverage(), "forecast_available": not live,
            "kpi": kpis()}


def watch_cams():
    """Jurnal pentru camerele live: primul cadru, semnal pierdut (peste 3 s fără cadre), semnal revenit."""
    for cid, c in list(CAMERAS.items()):
        if c.kind == "demo":
            continue
        prev, cur = CAM_SEEN.get(cid), c.status
        if prev == cur:
            continue
        CAM_SEEN[cid] = cur
        name = f"{c.label} ({cid}) — {ZONES[c.zone]['name']}"
        if cur == "fără semnal" and prev is not None:
            audit(f"Cameră fără semnal: {name}", "warn", actor=cid, cat="camera", cam=cid)
        elif cur == "live" and prev == "fără semnal":
            audit(f"Cameră din nou live: {name}", "ok", actor=cid, cat="camera", cam=cid)
        elif cur == "live":
            audit(f"Cameră live, primul cadru: {name}", "ok", actor=cid, cat="camera", cam=cid)
    for cid in list(CAM_SEEN):
        if cid not in CAMERAS:
            del CAM_SEEN[cid]


async def ticker():
    last = time.time()
    k = 0
    while True:
        await asyncio.sleep(0.25)
        now = time.time()
        dt = now - last
        last = now
        k += 1
        try:
            if SCENARIO["running"]:
                SCENARIO["t_min"] = min(720, SCENARIO["t_min"] + dt / 60 * SCENARIO["speed"])
            move_teams(dt)
            watch_cams()
            broadcast(state_msg())
        except Exception as e:  # ticker-ul nu are voie să se oprească
            print("ticker error", type(e).__name__, e)
        if k % 8 == 1:
            try:
                compute_risk()
                broadcast({"t": "risk", **RISK})
            except Exception as e:
                print("risk error", e)
            try:
                reroute_teams()
            except Exception as e:
                print("reroute error", type(e).__name__, e)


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


@app.get("/camera")
def camera_page():
    p = os.path.join(APP_DIR, "camera.html")
    if not os.path.exists(p):
        return PlainTextResponse("camera.html lipsește (static/app/camera.html)", 404)
    return FileResponse(p)


PUBLIC_FILE = os.path.join(HERE, ".public_url")
_PUBLIC = {"mtime": None, "url": None}


def public_url():
    """Adresa publică a serverului (tunel HTTPS, scrisă de public.sh în .public_url), dacă există.
    Cu ea codurile QR merg de oriunde, cu certificat adevărat; fără ea rămân pe IP-ul din rețeaua locală."""
    try:
        m = os.path.getmtime(PUBLIC_FILE)
    except OSError:
        _PUBLIC.update(mtime=None, url=None)
        return None
    if m != _PUBLIC["mtime"]:
        with open(PUBLIC_FILE) as fh:
            u = fh.read().strip().rstrip("/")
        _PUBLIC.update(mtime=m, url=u if re.fullmatch(r"https://[A-Za-z0-9.-]+", u) else None)
    return _PUBLIC["url"]


@app.get("/qr.svg")
def qr_svg(team: str = "M1", cam: str | None = None, area: str | None = None):
    import qrcode
    import qrcode.image.svg
    pub = public_url()
    if cam:  # pagina camerei pentru telefon, direct în zona dată (HTTPS: browserul cere asta pentru cameră)
        base = pub or (f"https://{lan_ip()}:{HTTPS_PORT}" if HTTPS_PORT else f"http://{lan_ip()}:{PORT}")
        try:
            a = _num(area, 1, 5000, "area") if area not in (None, "") else LIVE_AREA
        except ValueError:
            a = LIVE_AREA
        url = f"{base}/camera?zone={quote(cam)}&area={a:g}"
    else:
        url = f"{pub or f'http://{lan_ip()}:{PORT}'}/echipa/{team}"
    img = qrcode.make(url, image_factory=qrcode.image.svg.SvgPathImage, border=1)
    buf = io.BytesIO()
    img.save(buf)
    return Response(buf.getvalue(), media_type="image/svg+xml")


CFG = {"cooldown_s": COOLDOWN_S, "max_cams": MAX_CAMS, "live_area_m2": LIVE_AREA, "live_fov": LIVE_FOV}


@app.get("/api/init")
def api_init():
    from cv import STALE_S, WARMUP_S
    return {"graph": graph.export(), "teams": TEAMS, "team_types": TEAM_TYPES,
            "incidents": [public_inc(i) for i in mode_incidents()], "audit": AUDIT[-200:], "log_total": len(AUDIT),
            "risk": RISK, "cam_ids": list(mode_cams()), "cam_rect": CAM_RECT, "lan": lan_ip(), "port": PORT,
            "https_port": HTTPS_PORT, "public_url": public_url(),
            "cfg": CFG | {"warmup_s": WARMUP_S, "stale_s": STALE_S, "down_s": OPTS["down"]}, **state_msg()}


def fail(msg, code=400):
    return JSONResponse({"ok": False, "error": msg}, code)


async def read_body(request: Request) -> dict:
    """Corp JSON opțional: gol sau invalid = {} (butoanele pot trimite POST fără corp)."""
    try:
        b = await request.json()
    except Exception:
        return {}
    return b if isinstance(b, dict) else {}


LIMIT_MSG = f"Sunt deja {MAX_CAMS} camere live. Șterge una ca să adaugi alta."


@app.post("/api/mode")
async def api_mode(body: dict):
    mode = body.get("mode")
    if mode not in ("demo", "live"):
        return fail("Mod necunoscut: alege „demo” sau „live”.")
    set_mode(mode)
    return {"ok": True, "mode": MODE}


@app.post("/api/cams")
async def api_cams_add(body: dict):
    """Cameră live nouă: {"src": "webcam" | "webcam:1" | link rtsp/http/YouTube, "zone": ..., "label"?: ...,
    "view_area_m2"?: 60, "pos"?: [x, y], "heading"?: grade, "fov"?: grade, "direction"?: "off"}"""
    src = str(body.get("src") or "").strip()
    zone = body.get("zone") or "main"
    label = str(body.get("label") or "").strip()[:40]
    if zone not in ZONES:
        return fail(f"Zonă necunoscută: {zone}.")
    try:
        calib = parse_calib({k: v for k, v in body.items() if k not in ("zone", "label", "src")})
    except ValueError as e:
        return fail(str(e))
    if len(live_cams()) >= MAX_CAMS:
        return fail(LIMIT_MSG, 409)
    if src == "webcam" or src.startswith("webcam:"):
        idx = src.partition(":")[2] or "0"
        if not idx.isdigit():
            return fail("Webcam invalid: folosește „webcam” sau „webcam:1”.")
        source, kind = int(idx), "webcam"
        label = label or ("Camera laptopului" if source == 0 else f"Webcam {source}")
    elif re.match(r"^(rtsps?|rtmp|https?)://", src, re.I):
        kind, label = "link", label or "Stream"
        host = (urlparse(src).hostname or "").lower()
        if host == "youtu.be" or host == "youtube.com" or host.endswith(".youtube.com"):
            try:
                source = await asyncio.get_running_loop().run_in_executor(None, resolve_youtube, src)
            except RuntimeError as e:
                return fail(str(e))
        else:
            source = src
    else:
        return fail("Sursă necunoscută: „webcam”, „webcam:1” sau un link rtsp / http / YouTube.")
    if len(live_cams()) >= MAX_CAMS:  # între timp s-a mai conectat una
        return fail(LIMIT_MSG, 409)
    LIVE_SEQ["n"] += 1
    while f"live{LIVE_SEQ['n']}" in CAMERAS:
        LIVE_SEQ["n"] += 1
    cid = f"live{LIVE_SEQ['n']}"
    cam = add_live_cam(cid, source, zone, kind, label, calib)
    # așteptăm prima deschidere a sursei, ca să putem spune clar dacă nu merge
    await asyncio.get_running_loop().run_in_executor(None, cam.opened.wait, 15)
    if cam.open_ok is False:
        cam.stop()
        CAMERAS.pop(cid, None)
        if kind == "webcam":
            return fail("Nu pot deschide camera laptopului. Pe macOS permite accesul la cameră pentru aplicația din care "
                        "rulezi serverul (Setări › Confidențialitate și securitate › Cameră), apoi încearcă din nou.")
        return fail("Nu pot deschide linkul: verifică adresa și că transmisiunea e pornită.")
    extra = calib_text({k: v for k, v in calib.items()}) or f"suprafață {cam.view_area_m2:g} m²"
    audit(f"Cameră adăugată: {label} ({cid}) — {ZONES[zone]['name']}; {extra}", "info", actor="operator",
          cat="camera", cam=cid)
    broadcast(state_msg())
    return {"ok": True, "id": cid}


@app.patch("/api/cams/{cid}")
async def api_cams_patch(cid: str, body: dict):
    """Calibrare: {"pos"?: [x, y] | null, "heading"?: grade | null, "fov"?: grade, "view_area_m2"?: m²,
    "zone"?, "label"?, "direction"?, "turb_sens"?, "down_secs"?}. null la pos/heading = înapoi la estimarea din zonă."""
    cam = CAMERAS.get(cid)
    if cam is None:
        return fail("Camera nu există.", 404)
    try:
        vals = parse_calib(body)
    except ValueError as e:
        return fail(str(e))
    if not vals:
        return fail("Nimic de schimbat: pos, heading, fov, view_area_m2, zone, label, direction, turb_sens, down_secs.")
    apply_calib(cam, vals, by_operator=True)
    audit(f"Cameră calibrată: {cam.label} ({cid}) — {calib_text(vals)}", "info", actor="operator", cat="camera",
          cam=cid)
    broadcast(state_msg())
    return {"ok": True, "cam": cam_info(cam)}


@app.delete("/api/cams/{cid}")
async def api_cams_del(cid: str):
    cam = CAMERAS.get(cid)
    if cam is None:
        return fail("Camera nu există.", 404)
    if cam.kind == "demo":
        return fail("Camerele demo nu se șterg.")
    cam.stop()
    del CAMERAS[cid]
    REMOVED[cid] = time.time()
    HTTP_PHONES.pop(cid, None)
    ws = PHONES.pop(cid, None)
    if ws is not None:  # telefonul află că a fost oprit și nu se mai reconectează (cod 4000)
        try:
            await ws.close(code=4000, reason="camera ștearsă")
        except Exception:
            pass
    audit(f"Cameră ștearsă: {cam.label} ({cid}) — {ZONES[cam.zone]['name']}", "info", actor="operator",
          cat="camera", cam=cid)
    broadcast(state_msg())
    return {"ok": True}


@app.post("/api/team/{tid}/{action}")
async def api_team(tid: str, action: str):
    return team_action(tid, action)


# ---------------- operatorul și incidentele (om în buclă) ----------------
def get_open(iid):
    """-> (incident, eroare)"""
    inc = INCIDENTS.get(iid)
    if inc is None:
        return None, fail("Incidentul nu există.", 404)
    if inc["status"] in CLOSED:
        return None, fail(f"Incidentul e deja închis ({inc['status']}).", 409)
    return inc, None


@app.post("/api/incidents/{iid}/confirm")
async def api_inc_confirm(iid: str, request: Request):
    """Operatorul a văzut imaginile: alertă reală. Dacă nu era nicio echipă liberă, încearcă din nou alocarea."""
    inc, err = get_open(iid)
    if err:
        return err
    body = await read_body(request)
    note = str(body.get("note") or "").strip()[:200]
    if not inc["confirmed"]:
        inc["confirmed"], inc["t_confirm"] = True, time.time()
        audit(f"Operator: {inc['type']} {iid} confirmat, alertă reală" + (f" — {note}" if note else ""), "ok", iid,
              actor="operator", cat="incident", cam=inc["camera"])
    if inc["status"] == "fără echipă liberă":  # operatorul cere din nou o echipă: și cele care n-au răspuns
        inc["excluded"].clear()
        dispatch(inc, actor="operator")
    broadcast({"t": "incident", "i": public_inc(inc)})
    return {"ok": True, "incident": public_inc(inc)}


@app.post("/api/incidents/{iid}/dismiss")
async def api_inc_dismiss(iid: str, request: Request):
    """Fals pozitiv: incidentul se închide, rămâne în istoric, echipa e eliberată. {"reason"?: text}"""
    inc, err = get_open(iid)
    if err:
        return err
    body = await read_body(request)
    reason = str(body.get("reason") or "").strip()[:200] or None
    tid = inc.get("team")
    close_incident(inc, "fals pozitiv", reason, actor="operator")
    freed = f"; {TEAMS[tid]['name']} eliberat" if tid else ""
    audit(f"Operator: {inc['type']} {iid} marcat fals pozitiv" + (f" — {reason}" if reason else "") + freed,
          "warn", iid, actor="operator", cat="incident", cam=inc["camera"])
    return {"ok": True, "incident": public_inc(inc)}


@app.post("/api/incidents/{iid}/resolve")
async def api_inc_resolve(iid: str, request: Request):
    """Operatorul închide cazul ca rezolvat (ex. confirmat prin stație). {"note"?: text}"""
    inc, err = get_open(iid)
    if err:
        return err
    body = await read_body(request)
    note = str(body.get("note") or "").strip()[:200] or None
    close_incident(inc, "rezolvat", note, actor="operator")
    audit(f"Operator: {iid} închis ca rezolvat — total {fmt_secs(inc['t_close'] - inc['t_detect'])}"
          + (f" — {note}" if note else ""), "ok", iid, actor="operator", cat="incident", cam=inc["camera"])
    return {"ok": True, "incident": public_inc(inc)}


@app.post("/api/incidents/{iid}/reassign")
async def api_inc_reassign(iid: str, request: Request):
    """Altă echipă: {"team": "M2"} o anumită echipă liberă, sau {} = următoarea cea mai apropiată."""
    inc, err = get_open(iid)
    if err:
        return err
    body = await read_body(request)
    want = body.get("team")
    r = dens = None
    if want is not None:
        t = TEAMS.get(want)
        if t is None:
            return fail(f"Echipa {want} nu există.", 404)
        if t["status"] != "liber":
            return fail(f"{t['name']} nu e liberă ({t['status']}).", 409)
        dens = densities()
        target, _ = graph.nearest_node(inc["x"], inc["y"], allow_service=True)
        r = team_route(want, inc, target, dens)
        if r is None:
            return fail("Nu există drum până la incident pentru echipa aleasă.", 409)
        inc["target_node"] = target
    old = release_team(inc)
    if old:
        inc["excluded"].append(old)
    inc["team"], inc["route"], inc["t_arrive"] = None, None, None  # noua echipă trebuie să ajungă și ea
    prev = f" (în locul lui {TEAMS[old]['name']})" if old else ""
    audit(f"Operator: realocare {iid}{prev}", "dispatch", iid, actor="operator", cat="dispecerat")
    if want is None:
        dispatch(inc, actor="operator")
    else:
        if want in inc["excluded"]:
            inc["excluded"].remove(want)
        assign(inc, want, r, dens, (), actor="operator")
    return {"ok": True, "incident": public_inc(inc)}


@app.post("/api/log")
async def api_log_add(body: dict):
    """Intrare manuală în jurnal (ex. mesaj radio): {"msg": text, "ref"?: id incident}"""
    msg = str(body.get("msg") or "").strip()[:500]
    if not msg:
        return fail("Mesajul e gol.")
    ref = body.get("ref")
    if ref is not None and ref not in INCIDENTS:
        return fail("Incidentul nu există.", 404)
    audit(msg, "note", ref, actor="operator", cat="nota")
    return {"ok": True, "id": AUDIT[-1]["id"]}


@app.get("/api/log")
def api_log(since: int = 0, ref: str | None = None):
    """Jurnalul complet (sau doar intrările cu id > since / pentru un incident)."""
    rows = [e for e in AUDIT if e["id"] > since and (ref is None or e["ref"] == ref)]
    return {"total": len(AUDIT), "entries": rows}


@app.get("/api/log.csv")
def api_log_csv():
    buf = io.StringIO()
    w = csv.writer(buf)
    w.writerow(["id", "data", "ora", "mod", "categorie", "cine", "tip", "incident", "camera", "mesaj"])
    for e in AUDIT:
        w.writerow([e["id"], time.strftime("%Y-%m-%d", time.localtime(e["ts"])), e["clock"], e["mode"], e["cat"],
                    e["actor"], e["kind"], e["ref"] or "", e["cam"] or "", e["msg"]])
    name = time.strftime("jurnal-4seen-%Y%m%d-%H%M.csv")
    return Response("﻿" + buf.getvalue(), media_type="text/csv; charset=utf-8",
                    headers={"Content-Disposition": f'attachment; filename="{name}"'})


@app.post("/api/simulate")
async def api_simulate(body: dict):
    if MODE == "live":
        return fail("În modul live nu se creează incidente de test: alertele vin doar din camerele voastre.", 409)
    zid = body.get("zone", "foh")
    if zid not in ZONES:
        return fail(f"Zonă necunoscută: {zid}.")
    typ = body.get("type", "CĂDERE")
    typ = {"CADERE": "CĂDERE", "TURBULENTA": "TURBULENȚĂ"}.get(typ, typ)
    x1, y1, x2, y2 = CAM_RECT.get(zid) or (*centroid(ZONES[zid]["poly"]),) * 2
    import random
    # punctul exact (metri pe hartă) se poate da pentru scenarii reproductibile; altfel unul la întâmplare în zonă
    mx = float(body["mx"]) if "mx" in body else random.uniform(x1, x2)
    my = float(body["my"]) if "my" in body else random.uniform(y1, y2)
    ev = {"type": typ, "zone": zid, "mx": mx, "my": my,
          "detail": body.get("detail", "eveniment simulat pentru test"), "ts": time.time()}
    inc = create_incident(ev, simulated=True)
    return {"ok": True, "id": inc["id"]}


@app.post("/api/rec/{rid}")
async def api_rec(rid: str):
    for r in RISK["recs"]:
        if r["id"] == rid:
            t = TEAMS[r["team"]]
            if t["status"] != "liber":
                return {"ok": False}
            route = graph.route(t["node"], r["to"], densities())
            t.update({"status": "repoziționare", "route": route, "leg_i": 0, "leg_t": 0.0})
            audit(f"Operator: aprobat — {r['text']}", "dispatch", actor="operator", cat="dispecerat")
            RISK["recs"] = [x for x in RISK["recs"] if x["id"] != rid]
            return {"ok": True}
    return {"ok": False}


@app.post("/api/scenario")
async def api_scenario(body: dict):
    ch = []
    if "speed" in body:
        SCENARIO["speed"] = float(body["speed"])
        ch.append(f"viteză ×{SCENARIO['speed']:g}")
    if "t_min" in body:
        SCENARIO["t_min"] = float(body["t_min"])
        ch.append(f"ora {clock_str(SCENARIO['t_min'])}")
    if "tmax" in body:
        SCENARIO["day"]["tmax"] = float(body["tmax"])
        ch.append(f"temperatură max {SCENARIO['day']['tmax']:g}°C")
    if ch:
        audit("Scenariu demo: " + ", ".join(ch), "info", actor="operator", cat="sistem")
    compute_risk()
    broadcast({"t": "risk", **RISK})
    return {"ok": True}


@app.post("/api/cam/{cid}")
async def api_cam(cid: str, body: dict):
    """Varianta veche a PATCH /api/cams/{cid} (direction, turb_sens, down_secs)."""
    c = CAMERAS.get(cid)
    if not c:
        return {"ok": False}
    try:
        vals = parse_calib(body)
    except ValueError as e:
        return fail(str(e))
    if vals:
        apply_calib(c, vals, by_operator=True)
        audit(f"Cameră reglată: {c.label} ({cid}) — {calib_text(vals)}", "info", actor="operator", cat="camera",
              cam=cid)
    return {"ok": True}


@app.post("/api/reset")
async def api_reset(request: Request):
    """Demo: golește incidentele demo, echipele acasă, scenariul de la început.
    Live: șterge incidentele live din listă doar cu {"force": true} (jurnalul le păstrează)."""
    body = await read_body(request)
    if MODE == "live" and body.get("force") is not True:
        return fail("În modul live resetul cere confirmare: trimite {\"force\": true}. Jurnalul rămâne.", 409)
    gone = [iid for iid, i in INCIDENTS.items() if i.get("mode", "demo") == MODE]
    busy = {i["team"] for i in INCIDENTS.values() if i["id"] not in gone and i["status"] not in CLOSED and i["team"]}
    for iid in gone:
        del INCIDENTS[iid]
    for tid, t in TEAMS.items():
        if tid in busy:  # echipă pe un caz din celălalt mod: rămâne pe el
            continue
        n = HOME[tid]
        t.update({"status": "liber", "incident": None, "route": None, "node": n, "x": NODES[n][0],
                  "y": NODES[n][1], "leg_i": 0, "leg_t": 0.0})
    if MODE == "demo":
        SCENARIO["t_min"], SCENARIO["speed"] = 375.0, 1.0
        # pauzele dintre alerte ale camerelor demo pornesc de la zero: prima alertă după reset vine imediat
        demo_cams = {cid for cid, c in CAMERAS.items() if c.kind == "demo"}
        for key in [k for k in LAST_ALERT if k[0] in demo_cams]:
            del LAST_ALERT[key]
        for cid in demo_cams:
            CAMERAS[cid].turb_alert_t = 0.0
        audit("Reset demo", "info", actor="operator", cat="sistem")
    else:
        audit(f"Reset live: {len(gone)} incidente scoase din listă (rămân în jurnal)", "warn", actor="operator",
              cat="sistem")
    broadcast_incidents()
    return {"ok": True, "removed": len(gone)}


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


def phone_connected(cid):
    return cid in PHONES or time.time() - HTTP_PHONES.get(cid, 0.0) < PHONE_LIVE_S


def phone_stats(cam):
    """Ce vede serverul în cadrele telefonului; telefonul îl arată pe ecran."""
    return {"persons": int(cam.persons), "count": int(cam.crowd_count),
            "fps": round(float(cam.fps), 1), "view_fps": round(float(cam.view_fps), 1),
            "status": cam.status, "density": round(float(cam_density(cam)), 2),
            "area": float(cam.view_area_m2), "warming": time.time() < cam.warm_until,
            "bad_frames": int(cam.bad_frames), "id": cam.cam_id}


def phone_join(cid, zone, label, q, dev):
    """Un telefon începe (sau reia) trimiterea de cadre: verificări, camera nouă sau revenirea celei vechi.
    `dev` e cheia aleatoare a telefonului: două telefoane cu același id nu se mai dau afară unul pe altul.
    -> (cameră, None) sau (None, (cod, mesaj)); 4001 = id ocupat, telefonul își alege altul; 4000 = refuz."""
    try:
        calib = parse_calib(q)
    except ValueError as e:
        return None, (4000, str(e))
    if not re.fullmatch(r"[A-Za-z0-9_-]{1,32}", cid):
        return None, (4000, "Id de cameră invalid.")
    if zone not in ZONES:
        return None, (4000, f"Zonă necunoscută: {zone}.")
    dev = (dev or "")[:64]
    cam = CAMERAS.get(cid)
    if cam is not None and cam.kind != "phone":
        return None, (4001, f"Id-ul {cid} e deja folosit de altă cameră.")
    if cam is not None and dev and getattr(cam, "device", "") not in ("", dev):
        return None, (4001, f"Id-ul {cid} e folosit de alt telefon.")
    if cam is None and time.time() - REMOVED.get(cid, 0.0) < 30:
        return None, (4000, "Camera a fost scoasă din centrul de comandă.")
    if cam is None and len(live_cams()) >= MAX_CAMS and not drop_idle_phone():
        return None, (4000, LIMIT_MSG)
    label = label.strip()[:40]
    if cam is None:
        cam = add_live_cam(cid, "push", zone, "phone", label or "Telefon", calib)
        cam.device = dev
        cam.joined = time.time()
        audit(f"Cameră adăugată: {cam.label} ({cid}) — {ZONES[zone]['name']}; suprafață {cam.view_area_m2:g} m²",
              "info", actor=cid, cat="camera", cam=cid)
    else:  # același telefon revine (rețea instabilă, pagină reîncărcată)
        cam.joined = time.time()
        if dev and not getattr(cam, "device", ""):
            cam.device = dev
        apply_calib(cam, {"zone": zone, **({"label": label} if label else {}), **calib}, by_operator=False)
    return cam, None


def drop_idle_phone(idle_s=60.0):
    """Toate locurile ocupate: telefonul tăcut de cel mai mult timp (peste idle_s) face loc celui nou.
    Un telefon plecat din sală nu mai blochează camera altuia. -> a eliberat un loc?"""
    now = time.time()
    seen = lambda c: max(c.last_rx or 0.0, getattr(c, "joined", 0.0))  # ultimul semn de viață
    idle = [c for c in live_cams() if c.kind == "phone" and not phone_connected(c.cam_id) and now - seen(c) > idle_s]
    if not idle:
        return False
    old = min(idle, key=seen)
    old.stop()
    CAMERAS.pop(old.cam_id, None)
    HTTP_PHONES.pop(old.cam_id, None)
    audit(f"Cameră scoasă automat: {old.label} ({old.cam_id}), fără semnal de peste {int(idle_s)} s; "
          f"locul ei l-a luat un telefon nou", "info", actor="sistem", cat="camera", cam=old.cam_id)
    return True


def calib_query(area, pos, heading, fov, dir):
    return {k: v for k, v in (("area", area), ("pos", pos), ("heading", heading), ("fov", fov), ("dir", dir))
            if v not in (None, "")}


@app.post("/api/phone/{cid}/frame")
async def phone_frame(cid: str, request: Request, zone: str = "main", label: str = "", dev: str = "",
                      area: str | None = None, pos: str | None = None, heading: str | None = None,
                      fov: str | None = None, dir: str | None = None):
    """Același lucru ca /ws/cam, prin HTTP: un cadru JPEG pe cerere, răspunsul e starea camerei.
    Pentru iPhone: Safari nu deschide wss către un certificat propriu, chiar dacă pagina a fost acceptată,
    dar cererile obișnuite pe aceeași pagină merg. Refuz: 409 (id ocupat, alege altul) sau 410 (oprit)."""
    now = time.time()
    cam = CAMERAS.get(cid)
    fresh = (cam is None or cam.kind != "phone" or now - HTTP_PHONES.get(cid, 0.0) > PHONE_LIVE_S
             or (dev and getattr(cam, "device", "") not in ("", dev)))
    if fresh:
        cam, err = phone_join(cid, zone, label, calib_query(area, pos, heading, fov, dir), dev)
        if err:
            return JSONResponse({"error": err[1], "code": err[0]}, status_code=409 if err[0] == 4001 else 410)
    body = await request.body()
    if len(body) > MAX_FRAME_BYTES:
        cam.bad_frames += 1
    elif body:
        cam.push(body)
    first = now - HTTP_PHONES.get(cid, 0.0) > PHONE_LIVE_S
    HTTP_PHONES[cid] = now
    if first:
        broadcast(state_msg())
    return phone_stats(cam)


@app.websocket("/ws/cam/{cid}")
async def ws_cam(ws: WebSocket, cid: str, zone: str = "main", label: str = "", area: str | None = None,
                 pos: str | None = None, heading: str | None = None, fov: str | None = None,
                 dir: str | None = None, dev: str = ""):
    """Camera telefonului: primește cadre JPEG (binar) și răspunde o dată pe secundă cu ce vede serverul.
    Calibrare opțională din URL: area (m², implicit 60), pos=x,y, heading, fov, dir (sens contra-flux).
    La reconectare nu suprascrie ce a schimbat operatorul între timp.
    Refuzurile vin ca {"error": ...} urmat de închidere: 4000 = nu are rost reconectarea,
    4001 = id ocupat de alt telefon, telefonul își alege alt id și reîncearcă."""
    await ws.accept()
    cam, err = phone_join(cid, zone, label, calib_query(area, pos, heading, fov, dir), dev)
    if err:
        await ws.send_json({"error": err[1], "code": err[0]})
        await ws.close(code=err[0], reason="id ocupat" if err[0] == 4001 else "refuzat")
        return
    old = PHONES.get(cid)
    PHONES[cid] = ws
    if old is not None:  # o conexiune mai veche cu același id (alt tab): o închidem
        try:
            await old.close(code=4000, reason="conexiune nouă")
        except Exception:
            pass
    broadcast(state_msg())

    async def report():
        try:
            while True:
                await asyncio.sleep(1.0)
                await ws.send_json(phone_stats(cam))
        except Exception:  # conexiunea s-a închis
            pass

    task = asyncio.ensure_future(report())
    try:
        while True:
            msg = await ws.receive()
            if msg["type"] == "websocket.disconnect":
                break
            b = msg.get("bytes")
            if b:
                if len(b) > MAX_FRAME_BYTES:  # cadru uriaș: îl ignorăm, nu închidem conexiunea
                    cam.bad_frames += 1
                    continue
                cam.push(b)
            # mesajele text se ignoră
    except Exception:
        pass
    finally:
        task.cancel()
        if PHONES.get(cid) is ws:
            del PHONES[cid]
            if CAMERAS.get(cid) is cam:  # păstrăm camera: telefonul se poate reconecta
                cam.slot.put(None)  # un cadru rămas în așteptare nu mai contează
                cam._lost()
                broadcast(state_msg())


def view_ready(cid):
    """Din firul camerei, după fiecare cadru de afișat nou: trezim clienții /ws/view ai camerei."""
    if LOOP is not None and VIEWERS.get(cid):
        try:
            LOOP.call_soon_threadsafe(_wake_viewers, cid)
        except RuntimeError:
            pass


def _wake_viewers(cid):
    for ev in list(VIEWERS.get(cid, ())):
        ev.set()


@app.websocket("/ws/view/{cid}")
async def ws_view(ws: WebSocket, cid: str, ack: int = 0, w: int = 0):
    """Imaginea camerei: fiecare cadru nou de afișat (JPEG) ca mesaj binar, imediat ce există; după o
    așteptare trimitem direct cel mai nou cadru, nu pe cele sărite. Cameră necunoscută sau ștearsă: cod 4004.
    Cu ?ack=N (recomandat 1–2): cel mult N cadre trimise și neconfirmate; clientul confirmă fiecare cadru primit
    cu un mesaj („gata”), deci un client lent nu adună cadre nici în rețea, nici în browser. Prin tunel, 2 cadre
    pe drum ascund timpul dus-întors. Cu ?w=640 (sau mai puțin): varianta mică, pentru cardurile mici."""
    await ws.accept()
    cam = CAMERAS.get(cid)
    if cam is None:
        await ws.close(code=4004, reason="camera necunoscută")
        return
    credits = max(1, min(int(ack), 4)) if ack else 0
    small = 0 < w <= 960
    ev = asyncio.Event()
    VIEWERS.setdefault(cid, set()).add(ev)
    cam.viewers += 1
    if small:
        cam.small_viewers += 1
    sent = {"n": 0}  # cadre trimise și încă neconfirmate

    async def listen():  # orice mesaj de la client = un cadru confirmat
        while (await ws.receive())["type"] != "websocket.disconnect":
            sent["n"] = max(0, sent["n"] - 1)
            ev.set()

    closed = asyncio.ensure_future(listen())
    last = 0
    try:
        while not closed.done() and CAMERAS.get(cid) is cam:
            seq, jpg = cam.view(small)
            if seq != last and jpg is not None and (not credits or sent["n"] < credits):
                last = seq
                sent["n"] += 1
                await ws.send_bytes(jpg)  # așteaptă dacă bufferul de trimitere e plin, apoi luăm cel mai nou
                continue
            ev.clear()
            woke = asyncio.ensure_future(ev.wait())
            await asyncio.wait({woke, closed}, timeout=1.0, return_when=asyncio.FIRST_COMPLETED)
            woke.cancel()
        if not closed.done():  # camera a fost ștearsă
            await ws.close(code=4004, reason="camera ștearsă")
    except Exception:
        pass
    finally:
        closed.cancel()
        VIEWERS.get(cid, set()).discard(ev)
        cam.viewers = max(0, cam.viewers - 1)
        if small:
            cam.small_viewers = max(0, cam.small_viewers - 1)


def lan_ip():
    try:
        s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
        s.connect(("8.8.8.8", 80))
        ip = s.getsockname()[0]
        s.close()
        return ip
    except Exception:
        return "127.0.0.1"


CERTS = os.path.join(HERE, ".certs")


def ensure_cert(lan):
    """Certificat auto-semnat pentru HTTPS (browserul telefonului dă acces la cameră doar pe HTTPS).
    Se refolosește din .certs/; se reface dacă s-a schimbat IP-ul din rețea. -> (cert, cheie) sau None."""
    crt, key, tag = (os.path.join(CERTS, n) for n in ("cert.pem", "key.pem", "san.txt"))
    ips = list(dict.fromkeys(["127.0.0.1", lan]))
    san = ",".join(["DNS:localhost"] + [f"IP:{ip}" for ip in ips])
    try:
        with open(tag, encoding="utf-8") as fh:
            if fh.read().strip() == san and os.path.exists(crt) and os.path.exists(key):
                return crt, key
    except OSError:
        pass
    os.makedirs(CERTS, exist_ok=True)
    try:
        _cert_cryptography(crt, key, ips)
    except Exception as e1:
        try:
            _cert_openssl(crt, key, san)
        except Exception as e2:
            print(f"HTTPS dezactivat: nu pot genera certificatul (cryptography: {type(e1).__name__}; "
                  f"openssl: {str(e2)[:80]})", flush=True)
            return None
    with open(tag, "w", encoding="utf-8") as fh:
        fh.write(san)
    return crt, key


def _cert_cryptography(crt, key, ips):
    import datetime
    from cryptography import x509
    from cryptography.hazmat.primitives import hashes, serialization
    from cryptography.hazmat.primitives.asymmetric import ec
    from cryptography.x509.oid import ExtendedKeyUsageOID, NameOID
    k = ec.generate_private_key(ec.SECP256R1())
    name = x509.Name([x509.NameAttribute(NameOID.COMMON_NAME, "4seen")])
    now = datetime.datetime.now(datetime.timezone.utc)
    alt = [x509.DNSName("localhost")] + [x509.IPAddress(ipaddress.ip_address(ip)) for ip in ips]
    cert = (x509.CertificateBuilder().subject_name(name).issuer_name(name).public_key(k.public_key())
            .serial_number(x509.random_serial_number())
            .not_valid_before(now - datetime.timedelta(days=1)).not_valid_after(now + datetime.timedelta(days=397))
            .add_extension(x509.SubjectAlternativeName(alt), critical=False)
            .add_extension(x509.BasicConstraints(ca=False, path_length=None), critical=True)
            .add_extension(x509.ExtendedKeyUsage([ExtendedKeyUsageOID.SERVER_AUTH]), critical=False)
            .sign(k, hashes.SHA256()))
    with open(crt, "wb") as fh:
        fh.write(cert.public_bytes(serialization.Encoding.PEM))
    fd = os.open(key, os.O_WRONLY | os.O_CREAT | os.O_TRUNC, 0o600)
    with os.fdopen(fd, "wb") as fh:
        fh.write(k.private_bytes(serialization.Encoding.PEM, serialization.PrivateFormat.TraditionalOpenSSL,
                                 serialization.NoEncryption()))


def _cert_openssl(crt, key, san):
    exe = shutil.which("openssl")
    if not exe:
        raise RuntimeError("lipsește")
    r = subprocess.run([exe, "req", "-x509", "-newkey", "rsa:2048", "-nodes", "-keyout", key, "-out", crt,
                        "-days", "397", "-subj", "/CN=4seen", "-addext", f"subjectAltName={san}",
                        "-addext", "extendedKeyUsage=serverAuth"], capture_output=True, text=True, timeout=60)
    if r.returncode != 0:
        raise RuntimeError(r.stderr.strip()[-120:])
    os.chmod(key, 0o600)


async def serve(http, https):
    """HTTP și HTTPS în aceeași buclă; doar HTTP rulează pornirea aplicației (ticker-ul), HTTPS are lifespan="off"."""
    task = None
    if https is not None:
        async def run_https():
            global HTTPS_PORT
            try:
                await https.serve()
            except SystemExit:  # port ocupat: rămânem doar pe HTTP
                print(f"HTTPS dezactivat: portul {HTTPS_PORT} e ocupat", flush=True)
                HTTPS_PORT = None
        task = asyncio.ensure_future(run_https())
    try:
        await http.serve()
    finally:
        if task is not None:
            https.should_exit = True
            await task


PORT = 8765

if __name__ == "__main__":
    import sys
    sys.stdout.reconfigure(encoding="utf-8")
    ap = argparse.ArgumentParser()
    ap.add_argument("--cam", action="append", default=[],
                    help="id=sursă:zonă[:sens[:start_sec]]  ex. cam1=0:foh:right  sau cam2=videos/x.mp4:main:auto")
    ap.add_argument("--area", action="append", default=[],
                    help="id=m²: suprafața văzută de o cameră demo, pentru densitate (ex. cam2=400)")
    ap.add_argument("--model", default="yolo11m-pose.pt")
    ap.add_argument("--port", type=int, default=8765)
    ap.add_argument("--down", type=float, default=3.0, help="secunde la sol până la alertă")
    ap.add_argument("--no-blur", action="store_true")
    ap.add_argument("--crowd", action="store_true", help="numărare mulțime densă (CLIP-EBC, opțional)")
    ap.add_argument("--caption", action="store_true", help="descriere text a alertei (Qwen3-VL-2B, opțional)")
    ap.add_argument("--https-port", type=int, default=None,
                    help="HTTPS pentru camera telefonului (implicit port+1, 0 = fără HTTPS)")
    ap.add_argument("--live", action="store_true", help="pornește direct în modul live (doar camerele voastre)")
    ap.add_argument("--jurnal", default=None, help="fișier JSONL în care se adaugă și jurnalul evenimentului")
    a = ap.parse_args()
    PORT = a.port
    OPTS.update(model=a.model, down=a.down, blur=not a.no_blur)
    if a.caption:
        CAPTION["on"] = True
    from cv import Camera
    areas = {}
    for spec in a.area:
        k, _, v = spec.partition("=")
        areas[k] = min(max(float(v), 1.0), 5000.0)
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
        label = ("Camera laptopului" if src == "0" else f"Webcam {src}") if src.isdigit() \
            else os.path.splitext(os.path.basename(src))[0]
        cam = Camera(cid, src, zone, on_cv_event, model_path=a.model, direction=d, down_secs=a.down,
                     blur=not a.no_blur, start_at=st, kind="demo", label=label)
        if cid in areas:
            cam.view_area_m2 = areas[cid]
        CAMERAS[cid] = cam
        cam.on_view = lambda c=cid: view_ready(c)
        cam.start()
    if a.crowd:
        import crowd
        after = None
        if CAPTION["on"]:
            import caption
            after = caption.loaded
        CROWD.update(on=True, after=after)  # și pentru camerele live adăugate mai târziu
        if CAMERAS:
            crowd.start(list(CAMERAS.values()), hz=0.25, after=after)  # mulțimea se schimbă lent; o numărare la 4 s per cameră
    if CAPTION["on"]:
        def preload_caption():  # după ce camerele au primul cadru: încărcări simultane de modele pot bloca procesul
            import caption
            t0 = time.time()
            while time.time() - t0 < 120 and any(c.fps == 0 for c in CAMERAS.values()):
                time.sleep(1)
            caption.preload()
        threading.Thread(target=preload_caption, daemon=True).start()
    if a.jurnal:
        JOURNAL["path"] = os.path.abspath(a.jurnal)
    if a.live:
        set_mode("live")
    lan = lan_ip()
    hp = PORT + 1 if a.https_port is None else a.https_port
    cert = ensure_cert(lan) if hp else None
    HTTPS_PORT = hp if cert else None
    print(f"4seen: http://localhost:{PORT}  |  telefon: http://{lan}:{PORT}/echipa/M1")
    if HTTPS_PORT:
        print(f"camera telefonului: https://{lan}:{HTTPS_PORT}/camera")
    http_cfg = uvicorn.Config(app, host="0.0.0.0", port=PORT, log_level="warning")
    https_srv = uvicorn.Server(uvicorn.Config(app, host="0.0.0.0", port=HTTPS_PORT, log_level="warning", lifespan="off",
                                              ssl_certfile=cert[0], ssl_keyfile=cert[1])) if HTTPS_PORT else None
    main = serve(uvicorn.Server(http_cfg), https_srv)
    try:
        if sys.version_info >= (3, 12):
            asyncio.run(main, loop_factory=http_cfg.get_loop_factory())
        else:
            asyncio.run(main)
    except KeyboardInterrupt:
        pass
