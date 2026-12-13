"""Experimente pentru TURBULENȚĂ și CONTRA-FLUX: alarme false pe clipurile de mulțime vs. clipuri pozitive (mosh).

  .venv/bin/python eval/turb_eval.py cache        # detecții + flux pentru clipurile pozitive (videos/eval_data/turb_pos)
  .venv/bin/python eval/turb_eval.py score --variants base,final [--extra turb_sens=2] [--show]
  .venv/bin/python eval/turb_eval.py trace --clip OneStep --variants base,final   # indicele pe secunde
  .venv/bin/python eval/turb_eval.py cfpos --variants base,final                  # contra-flux sintetic

Clipurile de mulțime (detect_eval crowd) nu au incidente: orice TURBULENȚĂ / CONTRA-FLUX acolo e alarmă falsă.
Clipurile pozitive (Wikimedia Commons, în videos/eval_data/turb_pos, nu sunt în repo): One-Step-Closer-Live-in-Philadelphia
(CC BY-SA 4.0), Moshing.ogv și Wall_of_Death_BTW.ogv (CC BY-SA 3.0), 2025_Belgrade_stampede_CCTV_1.
"""
from __future__ import annotations

import argparse
import collections
import glob
import math
import os
import pickle
import sys
import types

import cv2
import numpy as np

HERE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, HERE)
sys.path.insert(0, os.path.join(HERE, "eval"))
import detect_eval as de  # noqa: E402

TAG = "yolo11m-pose_640"
T0 = 1000.0


def turb_pos():
    """Clipuri cu mosh / „wall of death”: turbulența trebuie să pornească."""
    vids = sorted(glob.glob(os.path.join(de.DATA, "turb_pos", "*.*")))
    return [{"name": "turbpos/" + os.path.basename(v), "path": v, "crop": None, "hold": 0.0, "lying": [],
             "kind": "turbpos", "max_s": 120.0} for v in vids]


de.SETS["turbpos"] = turb_pos


def load(sets):
    out = []
    for c in de.clips(sets):
        p = de.cache_path(c, TAG)
        if not os.path.exists(p):
            continue
        try:
            d = pickle.load(open(p, "rb"))
        except Exception:  # fișier încă în scriere
            continue
        d["clip"] = c
        # ceasul simulat pornește de la T0: altfel pauzele dintre alerte (45 s, 20 s) blochează începutul clipului
        d["frames"] = [(t + T0, *r) for t, *r in d["frames"]]
        out.append(d)
    return out


# ---------------- varianta propusă ----------------
NEW = dict(norm=True, ref=2.0, cap=1.0, base_s=120.0, base_q=0.3, gate=True, big_h=1.1, cluster=3,
           g_thr=0.6, g_frac=1.0, shake=99.0, hot_s=3.0, cf_fdeg=True, cf_with=3, cf_sp=0.3)


def _people_grid(xyxy, W, H, gh, gw, big_h=1.1):
    """Celulele acoperite de persoane (fără cele foarte aproape de cameră) și numărul de picioare per celulă."""
    occ = np.zeros((gh, gw), np.float32)
    feet = np.zeros((gh, gw), np.float32)
    for x1, y1, x2, y2 in xyxy:
        if y2 - y1 > big_h * H:
            continue
        c1, c2 = int(max(x1, 0) / W * gw), int(min(x2, W - 1) / W * gw)
        r1, r2 = int(max(y1, 0) / H * gh), int(min(y2, H - 1) / H * gh)
        occ[r1:r2 + 1, c1:c2 + 1] = 1
        cx, cy = int((x1 + x2) / 2 / W * gw), int(min(y2, H - 1) / H * gh)
        if 0 <= cx < gw and 0 <= cy < gh:
            feet[cy, cx] += 1
    return occ, feet


def flow_update_new(self, cells, now, xyxy, W, H):
    P = self.turb_p
    if cells is None:
        return
    if isinstance(cells, str):  # tăietură
        self.flow_hist.clear()
        self.turb_hot = 0.0
        self.cut_t = now
        self.flow_vec = np.zeros(2)
        return
    gh, gw = cells.shape[:2]
    med = np.median(cells.reshape(-1, 2), axis=0)
    cells = cells - med  # compensare panoramare
    # tremurul camerei / stroboscop: aproape tot cadrul „se mișcă” deodată -> cadrul nu intră în statistică
    frac = float((np.linalg.norm(cells, axis=-1) > P["g_thr"]).mean())
    if frac > P["g_frac"] or float(np.linalg.norm(med)) > P["shake"]:
        self.glitch_t = now
        self.turb_hot = max(0.0, self.turb_hot - 0.5 / max(self.fps, 5))
        return
    self.flow_hist.append(cells)
    if len(self.flow_hist) < 6:
        return
    stack = np.stack(self.flow_hist)
    mean_v = stack.mean(axis=0)
    var_v = stack.var(axis=0).sum(axis=-1)
    mag = np.linalg.norm(mean_v, axis=-1)
    occ, dens = _people_grid(xyxy, W, H, gh, gw, P["big_h"])
    act = (np.linalg.norm(stack, axis=-1).mean(axis=0) > 0.25).astype(np.float32)
    dens_proxy = np.maximum(dens, act * 0.5)
    if P["gate"]:  # doar unde sunt oameni (lumini, ecrane, steaguri nu contează)
        dens_proxy = dens_proxy * (cv2.dilate(occ, np.ones((3, 3), np.uint8)) if P.get("dil", 1) else occ)
    pressure = dens_proxy * var_v
    if P["norm"] and len(xyxy):
        # viteza în înălțimi de corp (nu pixeli): scara mediană a persoanelor, la lățimea de 320 px a fluxului
        hm = float(np.median([(b[3] - b[1]) for b in xyxy])) * 320 / W
        pressure = pressure / max(hm, 4.0) ** 2 * 1e3
    self.pressure_grid = pressure
    top = float(np.sort(pressure.ravel())[-8:].mean())
    # bază: nivelul absolut „mulțime normală” (ref); se poate ridica lent până la cap×ref într-o scenă mereu agitată
    h = self.turb_hist
    if self.persons >= 3 and self.turb_hot == 0:
        h.append((now, top))
    while h and now - h[0][0] > P["base_s"]:
        h.popleft()
    q = float(np.quantile([v for _, v in h], P["base_q"])) if len(h) >= 50 else 0.0
    self.turb_base = min(max(q, P["ref"]), P["cap"] * P["ref"])
    self.turb_index = top / self.turb_base
    # direcția dominantă (neschimbat)
    moving = mag > 0.3
    u = np.zeros(2)
    if moving.sum() >= 4:
        v = mean_v[moving].mean(axis=0)
        n = np.linalg.norm(v)
        if n > 0.2:
            self.dom_dir = (v[0] / n, v[1] / n)
            u = v / n * min(1.0, n / (0.5 * mag[moving].mean()))
    self.flow_vec = 0.85 * self.flow_vec + 0.15 * u
    if np.linalg.norm(self.flow_vec) > 0.45:
        self.flow_deg = int(round(math.degrees(math.atan2(self.flow_vec[1], self.flow_vec[0])))) % 360
    else:
        self.flow_deg = None
    self.flow_t = now
    # zonă fierbinte compactă: ≥ cluster celule vecine peste prag (nu celule răzlețe)
    hot = (pressure > self.turb_sens * self.turb_base).astype(np.uint8)
    big = 0
    if hot.any():
        n, _, st, _ = cv2.connectedComponentsWithStats(hot, connectivity=8)
        big = int(st[1:, cv2.CC_STAT_AREA].max()) if n > 1 else 0
    self._dbg = (top, self.turb_base, self.turb_index, big, frac)
    if self.turb_sens < 7.9 and self.turb_index > self.turb_sens and self.persons >= 5 \
            and big >= P["cluster"] and now - getattr(self, "cut_t", 0) > 4:
        self.turb_hot += 1 / max(self.fps, 5)
    else:
        self.turb_hot = max(0.0, self.turb_hot - 0.5 / max(self.fps, 5))
    if self.turb_hot > P["hot_s"] and now - self.turb_alert_t > 45 and self._armed(now):
        self.turb_alert_t = now
        iy, ix = np.unravel_index(np.argmax(pressure), pressure.shape)
        conf = min(1.0, self.turb_index / (2 * max(self.turb_sens, 1e-3)))
        self._emit("TURBULENȚĂ", "start", (ix + 0.5) / gw, (iy + 0.5) / gh,
                   f"mișcare haotică în mulțime (×{self.turb_index:.1f} față de normal)", [], conf)


def counterflow_new(self, tr, now, W, H):
    """Contra-flux: în modul auto, direcția fluxului trebuie să fie stabilă (flow_deg) și urmată de alte persoane."""
    P = self.turb_p
    if self.direction == "auto":
        stable = self.flow_deg is not None and now - self.flow_t < 1.0
        d = self.dom_dir if (stable or not P["cf_fdeg"]) else None
    else:
        d = DIRS.get(self.direction)
    if d is None or tr.h_ref is None or len(tr.cent) < 8 or not getattr(tr, "full", False):
        tr.cf_score = max(0.0, tr.cf_score - 0.5 / max(self.fps, 5))
        return
    old = [c for c in tr.cent if now - c[0] <= 1.0]
    if len(old) < 5:
        return
    dt = old[-1][0] - old[0][0]
    if dt < 0.4:
        return
    vx, vy = (old[-1][1] - old[0][1]) / dt, (old[-1][2] - old[0][2]) / dt
    sp = math.hypot(vx, vy) / tr.h_ref
    cos = (vx * d[0] + vy * d[1]) / (math.hypot(vx, vy) + 1e-6)
    against = sp > 0.5 and cos < -0.6
    if against and self.direction == "auto" and P["cf_with"]:
        # în auto: cel puțin 3 alte persoane chiar merg în sensul fluxului (nu doar fluxul optic al luminilor)
        withf = 0
        for o in self.tracks.values():
            if o is tr or o.h_ref is None or now - o.last_seen > 0.3:
                continue
            oo = [c for c in o.cent if now - c[0] <= 1.0]
            if len(oo) < 5 or oo[-1][0] - oo[0][0] < 0.4:
                continue
            ox = (oo[-1][1] - oo[0][1]) / (oo[-1][0] - oo[0][0])
            oy = (oo[-1][2] - oo[0][2]) / (oo[-1][0] - oo[0][0])
            if math.hypot(ox, oy) / o.h_ref > P["cf_sp"] and (ox * d[0] + oy * d[1]) / (math.hypot(ox, oy) + 1e-6) > 0.6:
                withf += 1
        against = withf >= P["cf_with"]
    if against:
        tr.cf_score += 1 / max(self.fps, 5)
    else:
        tr.cf_score = max(0.0, tr.cf_score - 0.5 / max(self.fps, 5))
    if tr.cf_score > 0.6 and tr.state == "ok":
        tr.state, tr.label = "CONTRA-FLUX", "contrasens"
    if tr.cf_score <= 0.05 and tr.state == "CONTRA-FLUX":
        tr.state, tr.label = "ok", ""
    if tr.cf_score > 1.8 and now - tr.cf_alert_t > 20 and self._armed(now):
        tr.cf_alert_t = now
        cx, cy = old[-1][1], old[-1][2]
        conf = 0.75 * min(1.0, 0.5 + 0.5 * max(0.0, -cos)) * math.sqrt(max(tr.conf, 0.01))
        self._emit("CONTRA-FLUX", "start", cx / W, cy / H, "persoană în contrasens față de fluxul mulțimii",
                   [tr.id], conf)


from cv import DIRS  # noqa: E402


# ---------------- forma finală, identică cu ce ar intra în cv.Camera ----------------
# atribute noi în Camera.__init__: turb_ref = 2.0, turb_cluster = 3, cf_with = 3
def flow_update_final(self, cells, now, xyxy, W, H):
    if cells is None:
        return
    if isinstance(cells, str):  # tăietură
        self.flow_hist.clear()
        self.turb_hot = 0.0
        self.cut_t = now
        self.flow_vec = np.zeros(2)
        return
    gh, gw = cells.shape[:2]
    # compensare mișcare cameră (panoramare / zoom lent): scădem mișcarea mediană a întregului cadru
    cells = cells - np.median(cells.reshape(-1, 2), axis=0)
    self.flow_hist.append(cells)
    if len(self.flow_hist) < 6:
        return
    stack = np.stack(self.flow_hist)  # T, gh, gw, 2
    mean_v = stack.mean(axis=0)
    var_v = stack.var(axis=0).sum(axis=-1)  # varianța vitezei în timp, per celulă
    mag = np.linalg.norm(mean_v, axis=-1)
    # densitate per celulă din detecții (proxy local) și celulele acoperite de persoane
    dens = np.zeros((gh, gw), np.float32)
    occ = np.zeros((gh, gw), np.uint8)
    for x1, y1, x2, y2 in xyxy:
        cx, cy = int((x1 + x2) / 2 / W * gw), int(min(y2, H - 1) / H * gh)
        if 0 <= cx < gw and 0 <= cy < gh:
            dens[cy, cx] += 1
        occ[int(max(y1, 0) / H * gh):int(min(y2, H - 1) / H * gh) + 1,
            int(max(x1, 0) / W * gw):int(min(x2, W - 1) / W * gw) + 1] = 1
    act = (np.linalg.norm(stack, axis=-1).mean(axis=0) > 0.25).astype(np.float32)
    # doar lângă oameni: ecranele LED, luminile și steagurile nu sunt mulțime
    dens_proxy = np.maximum(dens, act * 0.5) * cv2.dilate(occ, np.ones((3, 3), np.uint8))
    # viteza în înălțimi de corp, nu în pixeli (fluxul e calculat la 320 px lățime): cineva trecând chiar
    # prin fața camerei nu mai cântărește cât o mulțime întreagă, iar scena departe nu e subestimată
    hm = float(np.median([y2 - y1 for _, y1, _, y2 in xyxy])) if len(xyxy) else 0.25 * H
    pressure = dens_proxy * var_v / max(hm * 320 / W, 4.0) ** 2 * 1e3
    self.pressure_grid = pressure
    top = np.sort(pressure.ravel())[-8:].mean()
    # nivel de referință fix pentru o mulțime normală (nu calibrat pe primele cadre): o mulțime deja
    # haotică la pornirea camerei rămâne vizibilă, iar o scenă foarte calmă nu devine hipersensibilă
    self.turb_base = self.turb_ref
    self.turb_index = float(top / self.turb_ref)
    moving = mag > 0.3
    u = np.zeros(2)
    if moving.sum() >= 4:
        v = mean_v[moving].mean(axis=0)
        n = np.linalg.norm(v)
        if n > 0.2:
            self.dom_dir = (v[0] / n, v[1] / n)
            # cât de coerentă e mișcarea (1 = toți în aceeași direcție, 0 = agitație în toate direcțiile)
            u = v / n * min(1.0, n / (0.5 * mag[moving].mean()))
    # direcția pentru interfață: medie pe ~1 s; dacă nu e stabilă, None
    self.flow_vec = 0.85 * self.flow_vec + 0.15 * u
    if np.linalg.norm(self.flow_vec) > 0.45:
        self.flow_deg = int(round(math.degrees(math.atan2(self.flow_vec[1], self.flow_vec[0])))) % 360
    else:
        self.flow_deg = None
    self.flow_t = now
    # zonă fierbinte compactă: cel puțin turb_cluster celule vecine peste prag, nu celule răzlețe
    hot = (pressure > self.turb_sens * self.turb_ref).astype(np.uint8)
    big = 0
    if hot.any():
        n, _, st, _ = cv2.connectedComponentsWithStats(hot, connectivity=8)
        big = int(st[1:, cv2.CC_STAT_AREA].max()) if n > 1 else 0
    if self.turb_sens < 7.9 and self.turb_index > self.turb_sens and self.persons >= 5 \
            and big >= self.turb_cluster and now - getattr(self, 'cut_t', 0) > 4:
        self.turb_hot += 1 / max(self.fps, 5)
    else:
        self.turb_hot = max(0.0, self.turb_hot - 0.5 / max(self.fps, 5))
    if self.turb_hot > 3.0 and now - self.turb_alert_t > 45 and self._armed(now):
        self.turb_alert_t = now
        iy, ix = np.unravel_index(np.argmax(pressure), pressure.shape)
        # scor 0–1: de câte ori e peste prag (×2 prag = 1)
        conf = min(1.0, self.turb_index / (2 * max(self.turb_sens, 1e-3)))
        self._emit("TURBULENȚĂ", "start", (ix + 0.5) / gw, (iy + 0.5) / gh,
                   f"mișcare haotică în mulțime (×{self.turb_index:.1f} față de normal)", [], conf)


def _with_flow(self, tr, now, d):
    """Câte alte persoane urmărite merg chiar în direcția fluxului (≥ 0,3 înălțimi de corp/s)."""
    k = 0
    for o in self.tracks.values():
        if o is tr or o.h_ref is None or now - o.last_seen > 0.3:
            continue
        oo = [c for c in o.cent if now - c[0] <= 1.0]
        if len(oo) < 5 or oo[-1][0] - oo[0][0] < 0.4:
            continue
        dt = oo[-1][0] - oo[0][0]
        vx, vy = (oo[-1][1] - oo[0][1]) / dt, (oo[-1][2] - oo[0][2]) / dt
        sp = math.hypot(vx, vy)
        if sp / o.h_ref > 0.3 and (vx * d[0] + vy * d[1]) / (sp + 1e-6) > 0.6:
            k += 1
    return k


def counterflow_final(self, tr, now, W, H):
    if self.direction == "auto":
        # direcția învățată contează doar cât e stabilă (aceeași condiție ca săgeata din interfață)
        d = self.dom_dir if self.flow_deg is not None and now - self.flow_t < 1.0 else None
    else:
        d = DIRS.get(self.direction)
    if d is None or tr.h_ref is None or len(tr.cent) < 8 or not getattr(tr, "full", False):
        tr.cf_score = max(0.0, tr.cf_score - 0.5 / max(self.fps, 5))
        return
    old = [c for c in tr.cent if now - c[0] <= 1.0]
    if len(old) < 5:
        return
    dt = old[-1][0] - old[0][0]
    if dt < 0.4:
        return
    vx, vy = (old[-1][1] - old[0][1]) / dt, (old[-1][2] - old[0][2]) / dt
    sp = math.hypot(vx, vy) / tr.h_ref  # înălțimi de corp / s
    cos = (vx * d[0] + vy * d[1]) / (math.hypot(vx, vy) + 1e-6)
    against = sp > 0.5 and cos < -0.6
    if against and self.direction == "auto":
        # în auto, „fluxul” trebuie să fie oameni care chiar merg așa, nu doar flux optic (lumini, brațe, cameră)
        against = _with_flow(self, tr, now, d) >= self.cf_with
    if against:
        tr.cf_score += 1 / max(self.fps, 5)
    else:
        tr.cf_score = max(0.0, tr.cf_score - 0.5 / max(self.fps, 5))
    if tr.cf_score > 0.6 and tr.state == "ok":
        tr.state, tr.label = "CONTRA-FLUX", "contrasens"
    if tr.cf_score <= 0.05 and tr.state == "CONTRA-FLUX":
        tr.state, tr.label = "ok", ""
    if tr.cf_score > 1.8 and now - tr.cf_alert_t > 20 and self._armed(now):
        tr.cf_alert_t = now
        cx, cy = old[-1][1], old[-1][2]
        # scor 0–1: cât de opus fluxului merge × persoană sigură; plafonat (euristica are multe alarme false)
        conf = 0.75 * min(1.0, 0.5 + 0.5 * max(0.0, -cos)) * math.sqrt(max(tr.conf, 0.01))
        self._emit("CONTRA-FLUX", "start", cx / W, cy / H, "persoană în contrasens față de fluxul mulțimii",
                   [tr.id], conf)


def setup_for(variant, direction="auto", **over):
    def fn(cam):
        cam.direction = direction
        for k, v in over.items():  # atribute ale camerei (ex. turb_sens)
            if k not in NEW:
                setattr(cam, k, v)
        if variant == "base":
            return
        if variant == "final":
            cam.turb_ref, cam.turb_cluster, cam.cf_with = 2.0, 3, 3
            cam._flow_update = types.MethodType(flow_update_final, cam)
            cam._counterflow = types.MethodType(counterflow_final, cam)
            return
        cam.turb_p = {**NEW, **{k: v for k, v in over.items() if k in NEW}}
        cam.turb_hist = collections.deque()
        cam.glitch_t = 0.0
        cam._flow_update = types.MethodType(flow_update_new, cam)
        cam._counterflow = types.MethodType(counterflow_new, cam)
    return fn


def run(ds, setup):
    rows = []
    for d in ds:
        ev = de.replay(d, setup=setup)
        dur = d["frames"][-1][0] - T0 + 1 / de.SIM_FPS if d["frames"] else 0.0
        st = [e for e in ev if e["state"] == "start"]
        rows.append({"name": d["clip"]["name"], "kind": d["clip"]["kind"], "dur": dur,
                     "turb": [round(e["t"] - T0, 1) for e in st if e["type"] == "TURBULENȚĂ"],
                     "cf": [round(e["t"] - T0, 1) for e in st if e["type"] == "CONTRA-FLUX"]})
    return rows


def report(rows, label):
    neg = [r for r in rows if r["kind"] == "crowd"]
    pos = [r for r in rows if r["kind"] == "turbpos"]
    mins = sum(r["dur"] for r in neg) / 60
    nt = sum(len(r["turb"]) for r in neg)
    nc = sum(len(r["cf"]) for r in neg)
    ct = sum(1 for r in neg if r["turb"])
    cc = sum(1 for r in neg if r["cf"])
    p = " ".join(f"{r['name'].split('/')[-1][:12]}:{r['turb'][:3] or 'NU'}" for r in pos)
    print(f"{label:28s} crowd {len(neg)} clipuri {mins:.1f} min | TURB {nt} ({ct} clipuri) {nt / max(mins, 1e-6):.2f}/min"
          f" | CF {nc} ({cc} clipuri) {nc / max(mins, 1e-6):.2f}/min | poz: {p}")
    return nt, nc, mins


def cmd_score(a):
    ds = load(["crowd", "turbpos"])
    for v in a.variants:
        name, *kv = v.split(":")
        over = {}
        for x in kv:
            k, val = x.split("=")
            over[k] = type(NEW[k])(eval(val)) if k in NEW else eval(val)
        for k, val in (x.split("=") for x in a.extra if x):
            over.setdefault(k, eval(val))
        rows = run(ds, setup_for(name, **over))
        report(rows, v)
        if a.show:
            for r in rows:
                if r["turb"] or r["cf"] or r["kind"] == "turbpos":
                    print(f"    {r['name']} ({r['dur']:.0f}s): turb@{r['turb']} cf@{r['cf']}")


def cmd_trace(a):
    """Indicele pe secunde pentru un clip (diagnostic)."""
    ds = [d for d in load(["crowd", "turbpos"]) if a.clip in d["clip"]["name"]]
    for d in ds:
        for v in a.variants:
            name, *kv = v.split(":")
            over = {x.split("=")[0]: eval(x.split("=")[1]) for x in kv}
            rec = []

            def hook(cam, name=name, over=over):
                setup_for(name, **over)(cam)
                f = cam._flow_update

                def g(cells, now, *r):
                    f(cells, now, *r)
                    rec.append((now, cam.persons, cam.turb_index, cam.turb_base or 0, cam.turb_hot,
                                getattr(cam, "_dbg", (0, 0, 0, 0, 0))[3], getattr(cam, "_dbg", (0, 0, 0, 0, 0))[4]))
                cam._flow_update = g
            ev = de.replay(d, setup=hook)
            print(d["clip"]["name"], v, [(e["type"], round(e["t"] - T0, 1)) for e in ev if e["state"] == "start"])
            for s in range(0, int(rec[-1][0] - T0) + 1, a.step):
                rs = [r for r in rec if s <= r[0] - T0 < s + a.step]
                if rs:
                    m = np.array(rs)
                    print(f"  t={s:3d} pers={m[:, 1].mean():4.1f} idx={m[:, 2].mean():5.2f}/{m[:, 2].max():5.2f} "
                          f"base={m[:, 3].mean():.3f} hot={m[:, 4].max():.1f} clus={m[:, 5].max():.0f} glob={m[:, 6].mean():.2f}")


def cmd_cache(a):
    ns = types.SimpleNamespace(sets=["turbpos"], model=os.path.join(HERE, "yolo11m-pose.pt"), imgsz=640, force=False)
    de.cmd_cache(ns)


def cmd_cfpos(a):
    """Contra-flux sintetic: într-un clip cu flux coerent inserăm o persoană (schelet copiat) care merge 4 s în
    sens opus fluxului, ~1 înălțime de corp/s. Ambele variante ar trebui să o semnaleze."""
    ds = [d for d in load(["crowd"]) if d["W"]]
    for d in ds:
        rec = []

        def probe(cam):
            setup_for("new")(cam)
            f = cam._flow_update

            def g(cells, now, *r):
                f(cells, now, *r)
                rec.append((now, cam.flow_deg, cam.dom_dir))
            cam._flow_update = g
        de.replay(d, setup=probe)
        # prima fereastră de 5 s cu direcție stabilă
        t0 = None
        for i, (t, deg, dd) in enumerate(rec):
            win = [r for r in rec if t <= r[0] < t + 5]
            if win and win[-1][0] - t > 4.5 and all(r[1] is not None for r in win):
                t0, dd = t, dd
                break
        if t0 is None:
            continue
        # un schelet întreg, în picioare, din clip
        tpl = None
        for _, xyxy, ids, kps, confs, _ in d["frames"]:
            for b, k in zip(xyxy, kps):
                if all(k[j][2] > 0.5 for j in (5, 6, 11, 12, 13, 14, 15, 16)) and (b[3] - b[1]) > 1.8 * (b[2] - b[0]):
                    tpl = (b.copy(), k.copy())
                    break
            if tpl:
                break
        if tpl is None:
            continue
        b0, k0 = tpl
        h = b0[3] - b0[1]
        W, H = d["W"], d["H"]
        sx, sy = W / 2 - (b0[0] + b0[2]) / 2, H * 0.6 - (b0[1] + b0[3]) / 2
        fr = []
        for t, xyxy, ids, kps, confs, cells in d["frames"]:
            if t0 <= t < t0 + 4.5:
                dt = t - t0
                ox, oy = sx - dd[0] * h * dt, sy - dd[1] * h * dt
                nb = b0 + np.array([ox, oy, ox, oy], np.float32)
                nk = k0.copy()
                nk[:, 0] += ox
                nk[:, 1] += oy
                xyxy = np.vstack([xyxy, nb[None]]) if len(xyxy) else nb[None]
                kps = np.concatenate([kps, nk[None]]) if len(kps) else nk[None]
                confs = np.append(confs, 0.9).astype(np.float32)
                ids = list(ids) + [99999]
            fr.append((t, xyxy, ids, kps, confs, cells))
        d2 = {**d, "frames": fr}
        out = []
        for v in a.variants:
            name, *kv = v.split(":")
            ev = de.replay(d2, setup=setup_for(name, **{x.split("=")[0]: eval(x.split("=")[1]) for x in kv}))
            hit = [round(e["t"] - T0, 1) for e in ev if e["type"] == "CONTRA-FLUX" and 99999 in e["tracks"]]
            other = [round(e["t"] - T0, 1) for e in ev if e["type"] == "CONTRA-FLUX" and 99999 not in e["tracks"]]
            out.append(f"{v}: sintetic@{hit or 'NU'} altele@{other}")
        print(f"{d['clip']['name']:34s} inserat la {t0 - T0:.1f}s dir=({dd[0]:+.2f},{dd[1]:+.2f}) | " + " | ".join(out))


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("cmd", choices=["cache", "score", "trace", "cfpos"])
    ap.add_argument("--variants", default="base,new", type=lambda s: s.split(","))
    ap.add_argument("--show", action="store_true")
    ap.add_argument("--extra", default="", type=lambda s: s.split(","), help="ex. turb_sens=2 pentru toate variantele")
    ap.add_argument("--clip", default="Belgrade")
    ap.add_argument("--step", type=int, default=2)
    a = ap.parse_args()
    {"cache": cmd_cache, "score": cmd_score, "trace": cmd_trace, "cfpos": cmd_cfpos}[a.cmd](a)
