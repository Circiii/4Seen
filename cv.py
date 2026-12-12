"""Detecție pe cameră: YOLO11-pose + ByteTrack (GPU) + flux optic.

Evenimente: CĂDERE (persoană căzută care nu se ridică), CONFLICT (lovituri între două persoane),
CONTRA-FLUX (mers împotriva sensului mulțimii), TURBULENȚĂ (Helbing: presiune = densitate × varianța vitezei).
Confidențialitate: capul fiecărei persoane e pixelat în toate imaginile (stream + clipuri), ID-uri anonime
pe sesiune, nimic nu se salvează în afară de clipul de 10 s atașat unei alerte.
"""
from __future__ import annotations

import collections
import math
import os
import threading
import time

import cv2
import numpy as np

SK = [(5, 7), (7, 9), (6, 8), (8, 10), (5, 6), (5, 11), (6, 12), (11, 12), (11, 13), (13, 15), (12, 14), (14, 16)]
DIRS = {"right": (1, 0), "left": (-1, 0), "up": (0, -1), "down": (0, 1)}
COL = {"ok": (110, 235, 110), "CĂDERE": (58, 69, 255), "CONFLICT": (58, 69, 255),
       "CONTRA-FLUX": (10, 159, 255), "warn": (10, 159, 255)}


def pick_device():
    """cuda dacă există, altfel mps (Apple Silicon), altfel cpu."""
    import torch
    if torch.cuda.is_available():
        return 0
    if torch.backends.mps.is_available():
        return "mps"
    return "cpu"


# mps/cpu nu suportă mai multe camere care încarcă / rulează modelul în paralel (segfault):
# acolo trecem pe rând prin model. Pe CUDA lacătul nu se folosește.
_MODEL_LOCK = threading.Lock()


def put_text(img, text, org, scale=0.55, color=(255, 255, 255), thick=1, bg=None):
    """cv2 nu desenează diacritice; le înlocuim pe overlay (UI-ul web le are)."""
    t = (text.replace("Ă", "A").replace("ă", "a").replace("Î", "I").replace("î", "i").replace("Ș", "S")
         .replace("ș", "s").replace("Ț", "T").replace("ț", "t").replace("Â", "A").replace("â", "a"))
    if bg is not None:
        (w, h), _ = cv2.getTextSize(t, cv2.FONT_HERSHEY_SIMPLEX, scale, thick)
        cv2.rectangle(img, (org[0] - 3, org[1] - h - 4), (org[0] + w + 3, org[1] + 4), bg, -1)
    cv2.putText(img, t, org, cv2.FONT_HERSHEY_SIMPLEX, scale, color, thick, cv2.LINE_AA)


class Track:
    def __init__(self, tid):
        self.id = tid
        self.h_ref = None
        self.last_upright_t = 0.0
        self.fallen_since = None
        self.fall_alerted = False
        self.lying_hist = collections.deque(maxlen=12)
        self.upright_hist = collections.deque(maxlen=12)
        self.cent = collections.deque(maxlen=60)  # (t, cx, cy)
        self.wrists = collections.deque(maxlen=20)  # (t, [(x,y,c)x4]) încheieturi + glezne
        self.cf_score = 0.0
        self.cf_alert_t = 0.0
        self.last_seen = 0.0
        self.box = None
        self.kp = None
        self.state = "ok"
        self.label = ""


class Camera(threading.Thread):
    def __init__(self, cam_id, source, zone, on_event, model_path="yolo11m-pose.pt", direction="right",
                 view_area_m2=20.0, down_secs=2.0, imgsz=640, blur=True, realtime=True, start_at=0.0):
        super().__init__(daemon=True)
        self.cam_id, self.source, self.zone = cam_id, source, zone
        self.on_event = on_event
        self.model_path = model_path
        self.direction = direction
        self.view_area_m2 = view_area_m2
        self.down_secs = down_secs
        self.imgsz = imgsz
        self.blur = blur
        self.realtime = realtime
        self.start_at = start_at
        self.tracks: dict[int, Track] = {}
        self.latest_jpeg = None
        self.jpeg_lock = threading.Lock()
        self.ring = collections.deque()  # (t, jpeg bytes 640w)
        self.ring_secs = 14
        self.fps = 0.0
        self.persons = 0
        self.crowd_count = 0  # numărătoarea CLIP-EBC (crowd.py, doar cu --crowd)
        self.crowd_map = None
        self.last_frame = None
        self.density = 0.0
        self.turb_index = 0.0
        self.turb_base = None
        self.turb_hot = 0.0
        self.turb_alert_t = 0.0
        self.turb_sens = 3.0
        self.fight_pairs: dict[tuple, float] = {}
        self.fight_alert_t: dict[tuple, float] = {}
        self.prev_gray = None
        self.flow_hist = collections.deque(maxlen=12)
        self.dom_dir = None
        self.running = True
        self.status = "pornire"
        self.active = {}  # tip -> ultimul moment activ (pt banner)
        self.raw = collections.deque(maxlen=150)  # (t, cadru 320 px) pentru clasificatorul video
        self.vp = 0.0  # P(bătaie) din modelul video RWF-2000
        self.vp_hits = 0
        self.vp_busy = False
        self.vp_last = 0.0
        self.vp_alert_t = 0.0

    # ---------- utilitare ----------
    def _emit(self, typ, state, x, y, detail, tids=(), conf=0.8):
        ev = {"type": typ, "state": state, "camera": self.cam_id, "zone": self.zone,
              "ts": time.time(), "x": float(x), "y": float(y), "detail": detail,
              "tracks": list(tids), "conf": conf}
        if state == "start":
            self.active[typ] = time.time()
        try:
            self.on_event(ev)
        except Exception as e:  # nu oprim camera pentru o eroare în server
            print("on_event error", e)

    def save_clip(self, path, t_event, pre=7.0, post=3.0):
        """Scrie clipul MP4 (H.264) din bufferul circular: pre secunde înainte, post după."""
        def work():
            while time.time() < t_event + post:
                time.sleep(0.1)
            frames = [(t, j) for t, j in list(self.ring) if t_event - pre <= t <= t_event + post]
            if len(frames) < 5:
                return
            import imageio_ffmpeg
            dur = max(0.5, frames[-1][0] - frames[0][0])
            fps = max(5, min(30, round(len(frames) / dur)))
            first = cv2.imdecode(np.frombuffer(frames[0][1], np.uint8), cv2.IMREAD_COLOR)
            h, w = first.shape[:2]
            w2, h2 = w - w % 2, h - h % 2
            tmp = path + ".tmp.mp4"
            gen = imageio_ffmpeg.write_frames(tmp, (w2, h2), fps=fps, codec="libx264", pix_fmt_out="yuv420p",
                                              quality=6, macro_block_size=2,
                                              output_params=["-movflags", "+faststart"])
            gen.send(None)
            for _, j in frames:
                f = cv2.imdecode(np.frombuffer(j, np.uint8), cv2.IMREAD_COLOR)[:h2, :w2]
                gen.send(cv2.cvtColor(f, cv2.COLOR_BGR2RGB).tobytes())
            gen.close()
            os.replace(tmp, path)
        threading.Thread(target=work, daemon=True).start()

    def snapshot(self):
        with self.jpeg_lock:
            return self.latest_jpeg

    # ---------- bucla principală ----------
    def run(self):
        from ultralytics import YOLO
        with _MODEL_LOCK:
            model = YOLO(self.model_path)
            dev = pick_device()
        serial = dev != 0
        src = int(self.source) if str(self.source).isdigit() else self.source
        is_file = not isinstance(src, int)
        cap = cv2.VideoCapture(src, cv2.CAP_DSHOW) if not is_file else cv2.VideoCapture(src)
        if not is_file:
            cap.set(cv2.CAP_PROP_FRAME_WIDTH, 1280)
            cap.set(cv2.CAP_PROP_FRAME_HEIGHT, 720)
        if is_file and self.start_at:
            cap.set(cv2.CAP_PROP_POS_MSEC, self.start_at * 1000)
        vid_fps = cap.get(cv2.CAP_PROP_FPS) or 25
        self.status = "live"
        t_last = time.time()
        t_video0, f_idx = time.time(), 0
        while self.running:
            ok, frame = cap.read()
            if not ok:
                if is_file:
                    cap.set(cv2.CAP_PROP_POS_MSEC, self.start_at * 1000)
                    self.tracks.clear()
                    t_video0, f_idx = time.time(), 0
                    continue
                self.status = "fără semnal"
                time.sleep(0.2)
                continue
            if is_file and self.realtime:
                # redăm în timp real (timpii de cădere sunt în secunde reale)
                f_idx += 1
                target = t_video0 + f_idx / vid_fps
                dt = target - time.time()
                if dt > 0:
                    time.sleep(dt)
                elif dt < -0.25:  # rămânem în urmă: sărim cadre
                    skip = int(-dt * vid_fps)
                    for _ in range(min(skip, 5)):
                        cap.grab()
                        f_idx += 1
            if frame.shape[1] > 1280:
                s = 1280 / frame.shape[1]
                frame = cv2.resize(frame, None, fx=s, fy=s)
            self.last_frame = frame
            now = time.time()
            if serial:
                with _MODEL_LOCK:
                    res = model.track(frame, persist=True, tracker="bytetrack.yaml", conf=0.25, iou=0.5,
                                      imgsz=self.imgsz, verbose=False, classes=[0], device=dev)[0]
            else:
                res = model.track(frame, persist=True, tracker="bytetrack.yaml", conf=0.25, iou=0.5,
                                  imgsz=self.imgsz, verbose=False, classes=[0], device=dev)[0]
            self._process(frame, res, now)
            self.raw.append((now, cv2.resize(frame, (320, int(320 * frame.shape[0] / frame.shape[1])))))
            self._violence(now)
            out = self._draw(frame, res, now)
            ok2, jpg = cv2.imencode(".jpg", out, [cv2.IMWRITE_JPEG_QUALITY, 78])
            if ok2:
                with self.jpeg_lock:
                    self.latest_jpeg = jpg.tobytes()
                small = cv2.resize(out, (640, int(out.shape[0] * 640 / out.shape[1])))
                ok3, sj = cv2.imencode(".jpg", small, [cv2.IMWRITE_JPEG_QUALITY, 80])
                self.ring.append((now, sj.tobytes()))
                while self.ring and now - self.ring[0][0] > self.ring_secs:
                    self.ring.popleft()
            dt = now - t_last
            t_last = now
            self.fps = 0.9 * self.fps + 0.1 * (1 / max(dt, 1e-3))
        cap.release()

    # ---------- logica de detecție ----------
    def _process(self, frame, res, now):
        H, W = frame.shape[:2]
        self.frame_wh = (W, H)
        boxes = res.boxes
        ids = boxes.id.int().cpu().tolist() if boxes.id is not None else []
        xyxy = boxes.xyxy.cpu().numpy() if len(boxes) else np.zeros((0, 4))
        kps = res.keypoints.data.cpu().numpy() if res.keypoints is not None and len(boxes) else np.zeros((0, 17, 3))
        self.persons = len(xyxy)
        self.last_xyxy = [tuple(map(float, b)) for b in xyxy]
        self.density = self.persons / max(self.view_area_m2, 1)
        seen = set()
        for i, tid in enumerate(ids):
            tr = self.tracks.get(tid) or Track(tid)
            self.tracks[tid] = tr
            seen.add(tid)
            x1, y1, x2, y2 = xyxy[i]
            kp = kps[i]
            tr.box, tr.kp, tr.last_seen = (x1, y1, x2, y2), kp, now
            w, h = x2 - x1, y2 - y1
            cx, cy = (x1 + x2) / 2, (y1 + y2) / 2
            tr.cent.append((now, cx, cy))
            tr.wrists.append((now, [tuple(kp[j]) for j in (9, 10, 15, 16)]))
            # unghiul trunchiului față de verticală
            ang = None
            sh = [kp[j] for j in (5, 6) if kp[j][2] > 0.35]
            hp = [kp[j] for j in (11, 12) if kp[j][2] > 0.35]
            if sh and hp:
                sx, sy = np.mean([p[0] for p in sh]), np.mean([p[1] for p in sh])
                hx, hy = np.mean([p[0] for p in hp]), np.mean([p[1] for p in hp])
                ang = math.degrees(math.atan2(abs(sx - hx), abs(sy - hy) + 1e-6))
            aspect = w / max(h, 1)
            # corp întreg vizibil? (evită alarmele pe cineva foarte aproape de cameră / tăiat de cadru)
            legs = any(kp[j][2] > 0.35 for j in (13, 14, 15, 16))
            hips = any(kp[j][2] > 0.35 for j in (11, 12))
            cut = (y1 < 3 and y2 > H - 3) or h > 0.9 * H or w > 0.8 * W
            full_body = legs and hips and not cut
            tr.full = full_body
            upright = (ang is not None and ang < 35 and aspect < 0.95) or (ang is None and aspect < 0.6)
            # culcat = trunchi aproape orizontal. Trunchi vertical (șezut pe scaun, ghemuit) NU e cădere.
            if ang is not None:
                lying = full_body and ang > 60 and aspect > 0.8
            else:
                lying = full_body and aspect > 1.5
            if lying and sh and hp:
                # capul trebuie să fie aproape de nivelul șoldului (nu deasupra lui, ca la cineva aplecat)
                head = [kp[j] for j in range(5) if kp[j][2] > 0.35]
                if head:
                    hy_head = np.mean([p[1] for p in head])
                    if hy - hy_head > 0.45 * max(h, w):
                        lying = False
            if os.environ.get("CVDEBUG"):
                print(f"tid={tid} ang={None if ang is None else round(ang)} asp={aspect:.2f} full={full_body} lying={lying} cut={cut}")
            tr.lying_hist.append(1 if lying else 0)
            tr.upright_hist.append(1 if upright else 0)
            if upright:
                tr.h_ref = h if tr.h_ref is None else 0.9 * tr.h_ref + 0.1 * max(h, tr.h_ref * 0.8)
                tr.last_upright_t = now
            lying_s = sum(tr.lying_hist) >= max(3, int(0.6 * len(tr.lying_hist)))
            upright_s = sum(list(tr.upright_hist)[-8:]) >= 6
            if lying_s:
                if tr.fallen_since is None:
                    tr.fallen_since = now
                    tr.sudden = (now - tr.last_upright_t) < 2.5
                down = now - tr.fallen_since
                tr.state = "CĂDERE" if down >= 0.6 else tr.state
                tr.label = f"la sol {down:.0f} s"
                if down >= self.down_secs and not tr.fall_alerted:
                    tr.fall_alerted = True
                    kind = "cădere bruscă, nu se ridică" if getattr(tr, "sudden", False) else "persoană la sol, nu se ridică"
                    self._emit("CĂDERE", "start", cx / W, cy / H, f"{kind} ({down:.0f}s)", [tid], 0.85)
            elif upright_s:
                if tr.fall_alerted:
                    self._emit("CĂDERE", "end", cx / W, cy / H, "s-a ridicat", [tid])
                tr.fallen_since, tr.fall_alerted = None, False
                if tr.state == "CĂDERE":
                    tr.state, tr.label = "ok", ""
            # contra-flux pe traiectorie
            self._counterflow(tr, now, W, H)
        # păstrăm 3 s urmele pierdute (o persoană la sol e adesea pierdută de detector)
        for tid in list(self.tracks):
            if tid not in seen and now - self.tracks[tid].last_seen > 3.0:
                del self.tracks[tid]
        self._fights(now, W, H, seen)
        self._flow(frame, now, xyxy, W, H)

    def _counterflow(self, tr, now, W, H):
        if self.direction == "auto":
            d = self.dom_dir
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
        if sp > 0.5 and cos < -0.6:
            tr.cf_score += 1 / max(self.fps, 5)
        else:
            tr.cf_score = max(0.0, tr.cf_score - 0.5 / max(self.fps, 5))
        if tr.cf_score > 0.6 and tr.state == "ok":
            tr.state, tr.label = "CONTRA-FLUX", "contrasens"
        if tr.cf_score <= 0.05 and tr.state == "CONTRA-FLUX":
            tr.state, tr.label = "ok", ""
        if tr.cf_score > 1.8 and now - tr.cf_alert_t > 20:
            tr.cf_alert_t = now
            cx, cy = old[-1][1], old[-1][2]
            self._emit("CONTRA-FLUX", "start", cx / W, cy / H, "persoană în contrasens față de fluxul mulțimii",
                       [tr.id], 0.7)

    def _limb_speed(self, tr, now):
        """viteza maximă a încheieturilor/gleznelor în ultimele 0.4 s, în înălțimi de corp/s"""
        if tr.h_ref is None or len(tr.wrists) < 3:
            return 0.0, []
        pts = [w for w in tr.wrists if now - w[0] <= 0.4]
        if len(pts) < 2:
            return 0.0, []
        best = 0.0
        for j in range(4):
            a, b = pts[0], pts[-1]
            if a[1][j][2] > 0.3 and b[1][j][2] > 0.3:
                dt = max(b[0] - a[0], 1e-3)
                v = math.hypot(b[1][j][0] - a[1][j][0], b[1][j][1] - a[1][j][1]) / dt / tr.h_ref
                best = max(best, v)
        return best, [p for p in pts[-1][1] if p[2] > 0.3]

    def _fights(self, now, W, H, seen):
        live = [self.tracks[t] for t in seen if self.tracks[t].box is not None]
        dtf = 1 / max(self.fps, 5)
        active_pairs = set()
        for i in range(len(live)):
            for j in range(i + 1, len(live)):
                a, b = live[i], live[j]
                if a.h_ref is None or b.h_ref is None:
                    continue
                hav = (a.h_ref + b.h_ref) / 2
                ca = ((a.box[0] + a.box[2]) / 2, (a.box[1] + a.box[3]) / 2)
                cb = ((b.box[0] + b.box[2]) / 2, (b.box[1] + b.box[3]) / 2)
                dist = math.hypot(ca[0] - cb[0], ca[1] - cb[1])
                if dist > 0.95 * hav:
                    continue
                key = (min(a.id, b.id), max(a.id, b.id))
                active_pairs.add(key)
                self.pair_xy = (((ca[0] + cb[0]) / 2) / W, ((ca[1] + cb[1]) / 2) / H)
                va, wa = self._limb_speed(a, now)
                vb, wb = self._limb_speed(b, now)

                def reaches(ws, box):
                    x1, y1, x2, y2 = box
                    mx, my = 0.08 * (x2 - x1), 0.05 * (y2 - y1)
                    return any(x1 - mx <= p[0] <= x2 + mx and y1 - my <= p[1] <= y2 + my for p in ws)
                strike = (va > 2.2 and reaches(wa, b.box)) or (vb > 2.2 and reaches(wb, a.box))
                both = va > 1.8 and vb > 1.8 and strike
                s = self.fight_pairs.get(key, 0.0)
                s = s + dtf * (1.5 if strike else 0.8 if both else 0) - (0 if (strike or both) else 0.6 * dtf)
                s = max(0.0, min(s, 3.0))
                self.fight_pairs[key] = s
                if s > 0.35:
                    for t in (a, b):
                        if t.state in ("ok", "CONFLICT"):
                            t.state, t.label = "CONFLICT", "conflict?"
                if s > 1.4 and now - self.fight_alert_t.get(key, 0) > 20:
                    self.fight_alert_t[key] = now
                    mx, my = (ca[0] + cb[0]) / 2, (ca[1] + cb[1]) / 2
                    self._emit("CONFLICT", "start", mx / W, my / H, "două persoane: lovituri repetate, contact fizic",
                               [a.id, b.id], 0.75)
        for key in list(self.fight_pairs):
            if key not in active_pairs:
                self.fight_pairs[key] = max(0.0, self.fight_pairs[key] - 2 * dtf)
                if self.fight_pairs[key] == 0:
                    del self.fight_pairs[key]
        for t in live:
            if t.state == "CONFLICT" and not any(t.id in k and v > 0.2 for k, v in self.fight_pairs.items()):
                t.state, t.label = "ok", ""

    def _violence(self, now):
        """Model video (3D-ResNet-18 RWF-2000) pe ultimele ~3 s, o dată pe secundă, doar dacă sunt ≥2 persoane."""
        if self.vp_busy or now - self.vp_last < 1.0 or self.persons < 2:
            if self.persons < 2:
                self.vp = 0.9 * self.vp
            return
        try:
            import violence
            if not violence.available():
                return
        except Exception:
            return
        clip = [f for t, f in self.raw if now - t <= 3.0]
        if len(clip) < 16:
            return
        idx = np.linspace(0, len(clip) - 1, 16).astype(int)
        frames = [clip[i] for i in idx]
        self.vp_busy, self.vp_last = True, now

        def work():
            try:
                p = violence.fight_prob(frames)
                self.vp = 0.5 * self.vp + 0.5 * p
                self.vp_hits = self.vp_hits + 1 if p > 0.8 else 0
                # doi oameni foarte apropiați (centrele la < 1,2 înălțimi de corp) și puțini în cadru:
                # într-un public dens modelul vede „bătaie” și la dans, deci acolo nu alertăm
                bx, close = getattr(self, "last_xyxy", []), None
                for a in range(len(bx)):
                    for b in range(a + 1, len(bx)):
                        (x1, y1, x2, y2), (u1, v1, u2, v2) = bx[a], bx[b]
                        h = ((y2 - y1) + (v2 - v1)) / 2
                        d = math.hypot((x1 + x2 - u1 - u2) / 2, (y1 + y2 - v1 - v2) / 2)
                        if h > 0 and d < 1.2 * h and (close is None or d / h < close[0]):
                            close = (d / h, (x1 + x2 + u1 + u2) / 4, (y1 + y2 + v1 + v2) / 4)
                few = self.persons <= 6
                # și o lovitură văzută pe schelet: fără ea, săriturile din fața scenei arată ca o bătaie
                strike = any(v > 0.15 for v in self.fight_pairs.values())
                if self.vp_hits >= 2 and close and few and strike and time.time() - self.vp_alert_t > 20:
                    self.vp_alert_t = time.time()
                    W, H = self.frame_wh if hasattr(self, "frame_wh") else (1, 1)
                    mx, my = close[1] / max(W, 1), close[2] / max(H, 1)
                    self._emit("CONFLICT", "start", mx, my,
                               f"model video RWF-2000: P(bătaie)={p:.2f}, două persoane în contact", [], round(p, 2))
            except Exception as e:
                print("violence error", e)
            finally:
                self.vp_busy = False
        threading.Thread(target=work, daemon=True).start()

    def _flow(self, frame, now, xyxy, W, H):
        small = cv2.resize(frame, (320, int(320 * H / W)))
        gray = cv2.cvtColor(small, cv2.COLOR_BGR2GRAY)
        if self.prev_gray is None or self.prev_gray.shape != gray.shape:
            self.prev_gray = gray
            return
        # tăietură de montaj / reluarea clipului: scena se schimbă brusc → nu e mișcare a mulțimii
        if cv2.absdiff(self.prev_gray, gray).mean() > 38:
            self.prev_gray = gray
            self.flow_hist.clear()
            self.turb_hot = 0.0
            self.cut_t = now
            return
        flow = cv2.calcOpticalFlowFarneback(self.prev_gray, gray, None, 0.5, 3, 15, 3, 5, 1.2, 0)
        self.prev_gray = gray
        gh, gw = 9, 16
        hh, ww = gray.shape
        cells = flow[: hh - hh % gh, : ww - ww % gw].reshape(gh, hh // gh, gw, ww // gw, 2).mean(axis=(1, 3))
        # compensare mișcare cameră (panoramare / zoom lent): scădem mișcarea mediană a întregului cadru
        cells = cells - np.median(cells.reshape(-1, 2), axis=0)
        self.flow_hist.append(cells)
        if len(self.flow_hist) < 6:
            return
        stack = np.stack(self.flow_hist)  # T, gh, gw, 2
        mean_v = stack.mean(axis=0)
        var_v = stack.var(axis=0).sum(axis=-1)  # varianța vitezei în timp, per celulă
        mag = np.linalg.norm(mean_v, axis=-1)
        # densitate per celulă din detecții (proxy local)
        dens = np.zeros((gh, gw), np.float32)
        for x1, y1, x2, y2 in xyxy:
            cx, cy = int((x1 + x2) / 2 / W * gw), int(min(y2, H - 1) / H * gh)
            if 0 <= cx < gw and 0 <= cy < gh:
                dens[cy, cx] += 1
        act = (np.linalg.norm(stack, axis=-1).mean(axis=0) > 0.25).astype(np.float32)
        dens_proxy = np.maximum(dens, act * 0.5)
        pressure = dens_proxy * var_v
        self.pressure_grid = pressure
        top = np.sort(pressure.ravel())[-8:].mean()
        if self.turb_base is None:
            self.turb_base = max(top, 0.02)
        else:
            # bază care se adaptează lent (calibrare automată pe scena normală)
            self.turb_base = 0.995 * self.turb_base + 0.005 * min(top, self.turb_base * 2)
        self.turb_index = top / max(self.turb_base, 1e-3)
        moving = mag > 0.3
        if moving.sum() >= 4:
            v = mean_v[moving].mean(axis=0)
            n = np.linalg.norm(v)
            if n > 0.2:
                self.dom_dir = (v[0] / n, v[1] / n)
        if self.turb_sens < 7.9 and self.turb_index > self.turb_sens and self.persons >= 5 \
                and now - getattr(self, 'cut_t', 0) > 4:
            self.turb_hot += 1 / max(self.fps, 5)
        else:
            self.turb_hot = max(0.0, self.turb_hot - 0.5 / max(self.fps, 5))
        if self.turb_hot > 3.0 and now - self.turb_alert_t > 45:
            self.turb_alert_t = now
            iy, ix = np.unravel_index(np.argmax(pressure), pressure.shape)
            self._emit("TURBULENȚĂ", "start", (ix + 0.5) / gw, (iy + 0.5) / gh,
                       f"mișcare haotică în mulțime (×{self.turb_index:.1f} față de normal)", [], 0.6)

    # ---------- desen ----------
    def _draw(self, frame, res, now):
        out = frame.copy()
        H, W = out.shape[:2]
        # pixelare cap (fără fețe) — pe TOATE detecțiile din cadrul curent, nu doar pe urmele confirmate
        if self.blur and res is not None and len(res.boxes):
            bx = res.boxes.xyxy.cpu().numpy()
            kk = res.keypoints.data.cpu().numpy() if res.keypoints is not None else [None] * len(bx)
            for (x1, y1, x2, y2), kp in zip(bx, kk):
                bw, bh = x2 - x1, y2 - y1
                head = [p for p in kp[:5] if p[2] > 0.25] if kp is not None else []
                if head:
                    hx, hy = np.mean([p[0] for p in head]), np.mean([p[1] for p in head])
                    r = 0.13 * max(bw, bh)
                    ears = [kp[j] for j in (3, 4) if kp[j][2] > 0.25]
                    if len(ears) == 2:
                        r = max(r, 1.0 * abs(ears[0][0] - ears[1][0]))
                    eyes = [kp[j] for j in (1, 2) if kp[j][2] > 0.25]
                    if len(eyes) == 2:
                        r = max(r, 2.2 * abs(eyes[0][0] - eyes[1][0]))
                    shs = [kp[j] for j in (5, 6) if kp[j][2] > 0.25]
                    if len(shs) == 2:
                        r = max(r, 0.45 * abs(shs[0][0] - shs[1][0]))
                    r = max(r, 10)
                else:
                    hx, hy, r = (x1 + x2) / 2, y1 + 0.12 * bh, max(10, 0.16 * max(bw, bh))
                a, b = int(max(0, hx - r)), int(max(0, hy - 1.2 * r))
                c2, d = int(min(W, hx + r)), int(min(H, hy + 1.1 * r))
                if c2 - a > 4 and d - b > 4:
                    roi = out[b:d, a:c2]
                    k = max(3, (c2 - a) // 10)
                    roi = cv2.resize(cv2.resize(roi, (k, max(3, k * (d - b) // max(1, c2 - a))), interpolation=cv2.INTER_AREA),
                                     (c2 - a, d - b), interpolation=cv2.INTER_NEAREST)
                    out[b:d, a:c2] = roi
        # aspect de cameră de supraveghere: imaginea aproape alb-negru, doar detecțiile rămân colorate
        g = cv2.cvtColor(out, cv2.COLOR_BGR2GRAY)
        out = cv2.addWeighted(cv2.cvtColor(g, cv2.COLOR_GRAY2BGR), 0.88, out, 0.12, -6)
        # turbulență
        pg = getattr(self, "pressure_grid", None)
        if pg is not None and self.turb_base:
            norm = pg / (self.turb_base * self.turb_sens)
            gh, gw = pg.shape
            ov = out.copy()
            for iy in range(gh):
                for ix in range(gw):
                    v = norm[iy, ix]
                    if v > 1.0 and self.persons >= 4:
                        x1, y1 = int(ix * W / gw), int(iy * H / gh)
                        x2, y2 = int((ix + 1) * W / gw), int((iy + 1) * H / gh)
                        col = (0, 200, 255) if v < 1.6 else (0, 0, 255)
                        cv2.rectangle(ov, (x1, y1), (x2, y2), col, -1)
            out = cv2.addWeighted(ov, 0.18, out, 0.82, 0)
        # imagine curată: oamenii normali = schelet subțire, fără casete; doar alertele primesc casetă + etichetă
        sc = max(1, round(W / 640))
        for tr in self.tracks.values():
            if tr.box is None or now - tr.last_seen > 0.3:
                continue
            alert = tr.state != "ok"
            col = COL.get(tr.state, COL["ok"])
            kp = tr.kp
            for a, b in SK:
                if kp[a][2] > 0.3 and kp[b][2] > 0.3:
                    cv2.line(out, (int(kp[a][0]), int(kp[a][1])), (int(kp[b][0]), int(kp[b][1])), col,
                             2 * sc if alert else sc, cv2.LINE_AA)
            if alert:
                x1, y1, x2, y2 = map(int, tr.box)
                cv2.rectangle(out, (x1, y1), (x2, y2), col, 2 * sc, cv2.LINE_AA)
                if tr.label:
                    put_text(out, tr.label, (x1 + 4, max(18 * sc, y1 - 8)), 0.55 * sc, (255, 255, 255), sc, bg=col)
        return out
