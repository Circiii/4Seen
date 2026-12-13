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
import sys
import threading
import time

# un JPEG mic poate declara dimensiuni uriașe: limităm decodarea la ~33 Mpx (implicit OpenCV: 1 Gpx)
os.environ.setdefault("OPENCV_IO_MAX_IMAGE_PIXELS", str(1 << 25))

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

# afișare separată de inferență: fiecare cadru primit e compus cu ultimul overlay cunoscut
DISPLAY_FPS = int(os.environ.get("FOURSEEN_VIEW_FPS", 30))  # camera deschisă mare (clipurile au 30)
CARD_FPS = 15  # altfel (carduri, clipul alertei): fiecare al doilea cadru; mai des ar încetini analiza (GIL)
DISPLAY_QUALITY = 75
SMALL_W, SMALL_QUALITY = 640, 70  # varianta pentru cardurile mici, codată doar cât timp o cere cineva
TRACK_W = 640  # între inferențe capetele și scheletele urmează imaginea (flux optic LK) la lățimea asta
HEAD_GROW = 1.05  # doar fața, puțin mărită: o zonă mare acoperea brațele ridicate (semnalul X nu se mai vedea)
OVERLAY_MAX_AGE = 1.0  # fără inferență mai nouă de atât, nu mai afișăm (fețele n-ar mai fi acoperite sigur)
OVERLAY_TRACK_AGE = 3.0  # la fel, dar cu capetele urmărite cadru cu cadru (_follow): pozițiile rămân la zi

# camere live (telefon, webcam, link)
RAW_FPS = 8.0  # cadre/s păstrate pentru modelul video de bătaie (eșantionează 16 din ultimele 4 s)
RECOVER_S = 1.5  # atâtea secunde fără „la sol” = persoana s-a ridicat (chiar dacă nu se vede în picioare)
# fluxul optic doar între cadre analizate la cel mult atâtea secunde distanță: mai rar (sub ~3 cadre/s) mulțimea
# calmă de aproape arată haotic și dă turbulență falsă (măsurat pe clipurile BP: curat până la 0,33 s, fals de la 0,5 s)
FLOW_MAX_DT = 0.35
# CONFLICT doar într-un grup mic: în mosh pit modelul video vede „bătaie”, iar urmărirea live pierde oameni în
# mișcarea rapidă (4–5 persoane raportate dintr-un mosh de ~40). Numărătoarea mulțimii (crowd.py, la câteva secunde)
# nu depinde de urmărire: mosh-ul demo 37–55, bătaia demo 3–5.
CONFLICT_MAX_CROWD = 12
WARMUP_S = 2.5  # după conectare / revenirea semnalului: fără alerte (urmele și fluxul nu sunt încă stabile)
STALE_S = 3.0  # telefon: fără cadre valide atâta timp = „fără semnal”
MIN_SIDE = 32  # cadre mai mici de atât nu se analizează


def small_gray(gray):
    """Imaginea gri micșorată la TRACK_W, pentru fluxul optic al afișării."""
    H, W = gray.shape[:2]
    return cv2.resize(gray, (TRACK_W, max(1, round(H * TRACK_W / W))), interpolation=cv2.INTER_AREA)


def decode_frame(buf):
    """JPEG/PNG -> cadru BGR, sau None dacă e gol, stricat, prea mic sau prea mare. Nu aruncă excepții."""
    try:
        if not buf or len(buf) < 64:
            return None
        f = cv2.imdecode(np.frombuffer(buf, np.uint8), cv2.IMREAD_COLOR)
    except Exception:
        return None
    if f is None or f.ndim != 3 or f.shape[0] < MIN_SIDE or f.shape[1] < MIN_SIDE:
        return None
    return f


def put_text(img, text, org, scale=0.55, color=(255, 255, 255), thick=1, bg=None):
    """cv2 nu desenează diacritice; le înlocuim pe overlay (UI-ul web le are)."""
    t = (text.replace("Ă", "A").replace("ă", "a").replace("Î", "I").replace("î", "i").replace("Ș", "S")
         .replace("ș", "s").replace("Ț", "T").replace("ț", "t").replace("Â", "A").replace("â", "a"))
    if bg is not None:
        (w, h), _ = cv2.getTextSize(t, cv2.FONT_HERSHEY_SIMPLEX, scale, thick)
        cv2.rectangle(img, (org[0] - 3, org[1] - h - 4), (org[0] + w + 3, org[1] + 4), bg, -1)
    cv2.putText(img, t, org, cv2.FONT_HERSHEY_SIMPLEX, scale, color, thick, cv2.LINE_AA)


KP_MIN = 0.25  # încrederea minimă a unui keypoint folosit în trăsături


def pose_feats(box, kp, conf, W, H):
    """Trăsăturile unei detecții pentru clasificatorul „persoană la sol” (fără poziția absolută în cadru,
    ca să meargă și pe alte camere). NaN = lipsește (LightGBM le tratează nativ)."""
    x1, y1, x2, y2 = (float(v) for v in box)
    w, h = max(x2 - x1, 1.0), max(y2 - y1, 1.0)
    s = max(w, h)
    cx, cy = (x1 + x2) / 2, (y1 + y2) / 2
    vis = kp[:, 2] > KP_MIN
    nan = float("nan")

    def mid(idx):
        p = [kp[j, :2] for j in idx if vis[j]]
        return np.mean(p, axis=0) if p else None

    sh, hp, kn, an, hd = mid((5, 6)), mid((11, 12)), mid((13, 14)), mid((15, 16)), mid(range(5))
    ang = tl = tr = nan
    if sh is not None and hp is not None:
        d = sh - hp
        ang = math.degrees(math.atan2(abs(d[0]), abs(d[1]) + 1e-6))
        tl = math.hypot(*d) / s
        if vis[5] and vis[6]:
            tr = math.hypot(*d) / max(math.hypot(*(kp[5, :2] - kp[6, :2])), 1.0)
    dy = lambda a, b: (a[1] - b[1]) / s if a is not None and b is not None else nan
    dx = lambda a, b: abs(a[0] - b[0]) / s if a is not None and b is not None else nan
    pts = kp[vis, :2]
    ext = (np.ptp(pts[:, 0]) + 1) / (np.ptp(pts[:, 1]) + 1) if len(pts) >= 3 else nan
    rel = np.where(vis[:, None], (kp[:, :2] - (cx, cy)) / s, nan).ravel()
    f = [w / h, math.log(w / h), float(conf), float(x1 <= 2), float(y1 <= 2), float(x2 >= W - 2), float(y2 >= H - 2),
         ang, tl, tr, dy(hd, hp), dy(hd, an), dy(sh, kn), dx(hd, hp), dx(hd, an), ext, float(vis.sum()),
         float(kp[:, 2].mean())]
    return np.concatenate([np.array(f, np.float32), rel.astype(np.float32), kp[:, 2].astype(np.float32)])


class FallModel:
    """Clasificatorul LightGBM „persoană la sol” (models/fall_lgbm.txt, antrenat cu scripts/train_fall.py).
    Lipsă sau eroare: None, iar camera folosește regulile geometrice."""
    _inst, _tried = None, False
    _lock = threading.Lock()

    def __init__(self, path):
        import json
        import lightgbm as lgb
        self.b = lgb.Booster(model_file=path)
        meta = os.path.splitext(path)[0] + ".json"
        self.thr = json.load(open(meta)).get("thr", 0.5) if os.path.exists(meta) else 0.5

    @classmethod
    def get(cls):
        with cls._lock:
            if not cls._tried:
                cls._tried = True
                p = os.environ.get("FALL_MODEL", os.path.join(os.path.dirname(os.path.abspath(__file__)), "models",
                                                              "fall_lgbm.txt"))
                if os.path.exists(p) and os.environ.get("FALL_MODEL") != "off":
                    try:
                        cls._inst = cls(p)
                    except Exception as e:
                        print(f"cădere: clasificator dezactivat ({type(e).__name__}: {e})")
        return cls._inst

    def prob(self, X):
        X = np.asarray(X, np.float32)
        if not len(X):
            return np.zeros(0)
        if X.shape[1] != self.b.num_feature():  # model vechi, alte trăsături: mai bine regulile decât prostii
            if not getattr(self, "_warned", False):
                self._warned = True
                print(f"cădere: modelul are {self.b.num_feature()} trăsături, codul {X.shape[1]}; folosesc regulile")
            return None
        return self.b.predict(X)


def unpack(res):
    """Rezultatul YOLO -> (casete xyxy, id-uri de urmă, keypoints (n,17,3), încrederi), în numpy."""
    boxes = res.boxes
    n = len(boxes)
    ids = boxes.id.int().cpu().tolist() if boxes.id is not None else []
    xyxy = boxes.xyxy.cpu().numpy() if n else np.zeros((0, 4))
    kps = res.keypoints.data.cpu().numpy() if res.keypoints is not None and n else np.zeros((0, 17, 3))
    confs = boxes.conf.cpu().numpy() if n and boxes.conf is not None else np.zeros(len(xyxy))
    return xyxy, ids, kps, confs


class FrameSlot:
    """Un singur loc pentru ultimul cadru: cel nou îl înlocuiește pe cel vechi (fără coadă, fără întârziere)."""

    def __init__(self):
        self.cond = threading.Condition()
        self.item = None

    def put(self, item):
        with self.cond:
            self.item = item
            self.cond.notify()

    def take(self, timeout):
        with self.cond:
            if self.item is None:
                self.cond.wait(timeout)
            item, self.item = self.item, None
            return item


def open_capture(src):
    """webcam (index): AVFoundation pe macOS, DirectShow pe Windows; link: FFmpeg cu timeout; altfel fișier."""
    if isinstance(src, int):
        api = cv2.CAP_AVFOUNDATION if sys.platform == "darwin" else cv2.CAP_DSHOW if sys.platform == "win32" \
            else cv2.CAP_ANY
        cap = cv2.VideoCapture(src, api)
        cap.set(cv2.CAP_PROP_FRAME_WIDTH, 1280)
        cap.set(cv2.CAP_PROP_FRAME_HEIGHT, 720)
        return cap
    if "://" in str(src):
        cap = cv2.VideoCapture(src, cv2.CAP_FFMPEG, [cv2.CAP_PROP_OPEN_TIMEOUT_MSEC, 10000,
                                                     cv2.CAP_PROP_READ_TIMEOUT_MSEC, 10000])
        if cap.isOpened():
            return cap
    return cv2.VideoCapture(src)


X_HOLD_S = 1.5  # brațele în X ținute atâtea secunde = semnal de ajutor
X_COOLDOWN_S = 30.0


def _seg_cross(p1, p2, q1, q2):
    """Segmentele p1-p2 și q1-q2 se intersectează (puncte (x, y))."""
    def side(a, b, c):
        return (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
    return side(p1, p2, q1) * side(p1, p2, q2) < 0 and side(q1, q2, p1) * side(q1, q2, p2) < 0


def arms_x(kp, box, H, c_min=0.4):
    """Brațele încrucișate în X deasupra capului sau în fața feței (semnalul de ajutor / „stop” de la concerte):
    ambele încheieturi peste linia umerilor, antebrațele (cot → încheietură) se intersectează, coatele rămân fiecare
    pe partea lui. Brațele încrucișate la piept (poza obișnuită de așteptare) rămân sub umeri și NU contează.
    Nasul nu e obligatoriu: la telefon, aproape de cameră, fața e des acoperită chiar de brațe.
    Doar persoane destul de mari în cadru și cu fața spre cameră (umeri depărtați): departe, punctele sunt zgomot."""
    if kp is None or len(kp) < 11 or box is None:
        return False
    if any(kp[j][2] < c_min for j in (5, 6, 7, 8, 9, 10)):
        return False
    x1, y1, x2, y2 = box
    bh = y2 - y1
    if bh < 0.12 * H:
        return False
    ls, rs, le, re, lw, rw = (kp[j][:2] for j in (5, 6, 7, 8, 9, 10))
    sw = ls[0] - rs[0]  # pozitiv când persoana e cu fața spre cameră
    if abs(sw) < 0.08 * bh:
        return False
    top = min(ls[1], rs[1])  # linia umerilor (y mai mic = mai sus)
    if kp[0][2] >= c_min:
        top = min(top, kp[0][1] + 0.5 * (max(ls[1], rs[1]) - kp[0][1]))  # cel puțin la jumătatea gâtului
    if not (lw[1] < top and rw[1] < top):
        return False
    s = 1.0 if sw > 0 else -1.0
    if (le[0] - re[0]) * s <= 0:  # coatele inversate: nu e X, e altă poză / punctele încurcate
        return False
    return (lw[0] - rw[0]) * s < 0 and _seg_cross(le, lw, re, rw)


WAVE_S = 2.5  # ambele brațe fluturate deasupra capului atâtea secunde = cerere de ajutor
WAVE_MAX_PERSONS = 3  # doar cu puțini oameni în cadru (telefonul): la concert mulțimea flutură mâinile oricum


def arms_up(kp, c_min=0.4):
    """Ambele încheieturi deasupra capului (peste nas, sau peste umeri cu o jumătate de lățime de umeri)."""
    if kp is None or len(kp) < 11 or any(kp[j][2] < c_min for j in (5, 6, 9, 10)):
        return False
    ls, rs, lw, rw = (kp[j][:2] for j in (5, 6, 9, 10))
    sw = abs(ls[0] - rs[0])
    top = kp[0][1] if kp[0][2] >= c_min else min(ls[1], rs[1]) - 0.5 * sw
    return lw[1] < top and rw[1] < top


def arms_wave(hist, now, win=WAVE_S):
    """hist: (t, sus?, x încheietură stg, x încheietură dr, lățimea umerilor). Flutură = brațele sus aproape tot
    timpul ferestrei ȘI fiecare încheietură schimbă sensul pe orizontală de cel puțin 2 ori, cu amplitudine
    de cel puțin o treime din lățimea umerilor (ținute nemișcate sus nu e fluturat)."""
    h = [r for r in hist if now - r[0] <= win]
    if len(h) < 6 or h[-1][0] - h[0][0] < 0.8 * win:
        return False
    if sum(1 for r in h if r[1]) < 0.8 * len(h):
        return False
    up = [r for r in h if r[1]]
    sw = float(np.median([r[4] for r in up])) or 1.0
    for k in (2, 3):
        xs = [r[k] for r in up]
        if max(xs) - min(xs) < 0.33 * sw:
            return False
        turns, d0, ref = 0, 0, xs[0]
        for x in xs[1:]:
            if abs(x - ref) < 0.12 * sw:
                continue
            d = 1 if x > ref else -1
            if d0 and d != d0:
                turns += 1
            d0, ref = d, x
        if turns < 2:
            return False
    return True


def sudden_drop(cent, now, H, win=1.5, frac=0.12):
    """Centrul corpului a coborât brusc (cel puțin frac din înălțimea cadrului în ultimele win secunde).
    Fallback pentru cădere când omul e prea aproape de telefon ca să i se vadă tot corpul."""
    c = [(t, cy) for t, cx, cy in cent if now - t <= win]
    if len(c) < 3:
        return False
    i = int(np.argmin([cy for t, cy in c]))  # cel mai sus punct din fereastră, apoi coborâre
    return c[-1][1] - c[i][1] >= frac * H and i < len(c) - 1


class Track:
    def __init__(self, tid):
        self.id = tid
        self.h_ref = None
        self.last_upright_t = 0.0
        self.fallen_since = None
        self.fall_alerted = False
        self.last_lying_t = 0.0  # ultimul cadru „la sol”
        self.lying_hist = collections.deque(maxlen=12)
        self.upright_hist = collections.deque(maxlen=12)
        self.cent = collections.deque(maxlen=60)  # (t, cx, cy)
        self.wrists = collections.deque(maxlen=20)  # (t, [(x,y,c)x4]) încheieturi + glezne
        self.sh_rel = collections.deque(maxlen=40)  # (t, înălțimea umerilor deasupra marginii de jos / lungimea corpului)
        self.cf_score = 0.0
        self.cf_alert_t = 0.0
        self.last_seen = 0.0
        self.box = None
        self.kp = None
        self.conf = 0.0  # încrederea detectorului în persoană (medie în timp)
        self.state = "ok"
        self.label = ""
        self.x_since = None  # de când ține brațele în X
        self.x_last = 0.0
        self.wave_hist = collections.deque(maxlen=60)  # (t, brațe sus?, x stg, x dr, lățime umeri)


class Camera(threading.Thread):
    def __init__(self, cam_id, source, zone, on_event, model_path="yolo11m-pose.pt", direction="right",
                 view_area_m2=20.0, down_secs=2.0, imgsz=640, blur=True, realtime=True, start_at=0.0,
                 kind="demo", label=None):
        super().__init__(daemon=True)
        self.cam_id, self.source, self.zone = cam_id, source, zone
        # demo = clip din --cam; phone = cadre trimise de telefon; webcam / link = citite într-un fir separat
        self.kind = kind
        self.label = label or cam_id
        self.slot = FrameSlot() if kind == "phone" else None  # cadrele JPEG primite de la telefon
        self.infer = FrameSlot()  # cel mai nou cadru pentru inferență: (cadru, generație)
        self.opened = threading.Event()  # webcam / link: prima încercare de deschidere s-a terminat
        self.open_ok = None
        self.paused = False
        self.flow_vec = np.zeros(2)  # direcția dominantă a mișcării, mediată în timp
        self.flow_deg = None  # aceeași, în grade, cu momentul ultimei măsurări
        self.flow_t = 0.0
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
        self.ring = collections.deque()  # (t, JPEG) cadrele de afișat, pentru clipul alertei
        self.ring_secs = 14
        self.fps = 0.0
        self.persons = 0
        self.persons_hist = collections.deque(maxlen=200)  # (t, persoane) pe cadrele analizate, pentru vârful pe 4 s
        self.crowd_count = 0  # numărătoarea CLIP-EBC (crowd.py, doar cu --crowd)
        self.crowd_map = None
        self.last_frame = None
        self.density = 0.0
        self.turb_index = 0.0
        self.turb_base = None
        self.turb_hot = 0.0
        self.turb_alert_t = 0.0
        self.x_alert_t = 0.0  # ultimul semnal de ajutor (brațe în X)
        self.turb_seen_t = 0.0  # ultima clipă cu mulțimea agitată (turb_hot > 1 s), chiar fără alertă
        self.turb_sens = 3.0
        self.turb_ref = 2.0  # nivel absolut „mulțime normală” (presiune normalizată la înălțimea persoanelor)
        self.turb_cluster = 3  # celule vecine fierbinți minime pentru alertă
        self.cf_with = 3  # contra-flux auto: câte persoane trebuie să meargă chiar în sensul fluxului
        # la sol dar cu umerii urcând și coborând (flotări, cineva care se ridică): amânăm alerta cât timp se mișcă,
        # cel mult still_max secunde; abaterea standard pe 2 s, în lungimi de corp
        self.still_std = float(os.environ.get("FALL_STILL_STD", 0.03))
        self.still_max = float(os.environ.get("FALL_STILL_MAX", 10.0))
        self.fight_pairs: dict[tuple, float] = {}
        self.fight_alert_t: dict[tuple, float] = {}
        self.prev_gray = None
        self.prev_gray_t = 0.0
        self.flow_hist = collections.deque(maxlen=12)
        self.dom_dir = None
        self.running = True
        self.status = "pornire"
        self.active = {}  # tip -> ultimul moment activ (pt banner)
        self.raw = collections.deque(maxlen=150)  # (t, cadru 320 px) pentru clasificatorul video
        self._raw_t = 0.0
        self._flow_raw_t = 0.0  # ultimul cadru brut pe care s-a măsurat fluxul
        self.vp = 0.0  # P(bătaie) din modelul video X3D (RWF-2000)
        self.vp_hits = 0
        self.vp_busy = False
        self.vp_last = 0.0
        self.vp_alert_t = 0.0
        # afișare: generația scenei crește la tăieturi, pauze, semnal pierdut, reluarea clipului;
        # un overlay e folosit doar pe cadre din aceeași generație (altfel capetele ar fi în alt loc)
        self.gen = 0
        self.gap_n = 0  # pauză / semnal pierdut: inferența o ia de la zero
        self.loop_n = 0  # clipul demo a reluat de la început
        self.overlay = None
        self.view_seq = 0
        self.view_fps = 0.0
        self.latest_small = None
        self.viewers = 0  # clienți /ws/view ai camerei (îi numără app.py); doar vederea mare primește DISPLAY_FPS
        self.small_viewers = 0  # dintre ei, cei care vor varianta mică (cardurile)
        self._dv = None  # overlay-ul urmărit între inferențe (doar firul sursei)
        self.on_view = None  # apelat după fiecare cadru de afișat nou (app.py trimite cadrul la /ws/view)
        self._view_due = 0.0
        self._view_last = 0.0
        self._view_dt = 1.0 / DISPLAY_FPS
        self._prev_small = None
        # robustețe și calitatea alertelor pe imagini reale
        self.warm_until = 0.0  # până atunci nu emitem alerte (camera abia s-a conectat)
        self.last_rx = 0.0  # ultimul cadru valid primit
        self.bad_frames = 0  # cadre stricate sau prea mari, ignorate
        self.errors = 0  # cadre la care analiza a dat eroare (camera merge mai departe)
        # unde e camera pe hartă (setat de app.py; None = estimat din zonă)
        self.pos = None
        self.heading = None
        self.fov = None
        self.patched = set()  # câmpurile setate de operator (reconectarea telefonului nu le suprascrie)
        # „la sol”: clasificatorul învățat dacă există (models/fall_lgbm.txt), altfel regulile geometrice
        self.fall_model = FallModel.get()
        self.fall_mode = "both" if self.fall_model else "rules"  # reguli SAU clasificator; validat la fel de precis
        self.collect = None  # listă: trăsăturile fiecărui cadru (pentru antrenare, scripts/train_fall.py)
        self.fall_starts = collections.deque(maxlen=20)  # (t, x, y) ale alertelor de cădere trimise
        self.h_samples = collections.deque(maxlen=400)  # (y jos, înălțime) ale oamenilor în picioare, normate
        self._h_fit, self._h_fit_n = None, 0

    # ---------- utilitare ----------
    def _armed(self, now):
        """Alertele sunt permise (nu suntem în primele secunde după conectare)."""
        return now >= self.warm_until

    def _emit(self, typ, state, x, y, detail, tids=(), conf=0.8):
        ev = {"type": typ, "state": state, "camera": self.cam_id, "zone": self.zone,
              "ts": time.time(), "x": float(x), "y": float(y), "detail": detail,
              "tracks": list(tids), "conf": round(float(min(max(conf, 0.0), 1.0)), 2)}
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
            with self.jpeg_lock:
                frames = [(t, j) for t, j in self.ring if t_event - pre <= t <= t_event + post]
            if len(frames) < 5:
                return
            import imageio_ffmpeg
            dur = max(0.5, frames[-1][0] - frames[0][0])
            fps = max(5, min(30, round(len(frames) / dur)))
            first = cv2.imdecode(np.frombuffer(frames[0][1], np.uint8), cv2.IMREAD_COLOR)
            h, w = first.shape[:2]
            s = min(1.0, 640 / w)  # bufferul are cadrele de afișare (până la 1280 px); clipul rămâne la 640
            w, h = round(w * s), round(h * s)
            w2, h2 = w - w % 2, h - h % 2
            tmp = path + ".tmp.mp4"
            gen = imageio_ffmpeg.write_frames(tmp, (w2, h2), fps=fps, codec="libx264", pix_fmt_out="yuv420p",
                                              quality=6, macro_block_size=2,
                                              output_params=["-movflags", "+faststart"])
            gen.send(None)
            for _, j in frames:
                f = cv2.imdecode(np.frombuffer(j, np.uint8), cv2.IMREAD_COLOR)
                if s < 1.0:
                    f = cv2.resize(f, (w, h), interpolation=cv2.INTER_AREA)
                f = f[:h2, :w2]
                gen.send(cv2.cvtColor(f, cv2.COLOR_BGR2RGB).tobytes())
            gen.close()
            os.replace(tmp, path)
        threading.Thread(target=work, daemon=True).start()

    def snapshot(self):
        with self.jpeg_lock:
            return self.latest_jpeg

    def view(self, small=False):
        """(număr de ordine, JPEG) pentru ultimul cadru de afișat; small: varianta de SMALL_W, dacă există."""
        with self.jpeg_lock:
            return self.view_seq, (small and self.latest_small) or self.latest_jpeg

    def push(self, jpeg):
        """Cadru JPEG de la telefon; dacă cel anterior n-a fost preluat încă, e înlocuit."""
        self.slot.put(bytes(jpeg))

    def stop(self):
        self.running = False

    def flow(self):
        """Direcția dominantă a mulțimii în grade (0 = spre dreapta, 90 = în jos, în imagine) sau None."""
        if self.status != "live" or self.flow_deg is None or time.time() - self.flow_t > 1.5:
            return None
        return self.flow_deg

    def _reset_scene(self):
        """După pauză sau semnal pierdut: cadrele noi nu se leagă de cele vechi (urme, flux, conflicte)."""
        self.tracks.clear()
        self.fall_starts.clear()
        self.flow_hist.clear()
        self.persons_hist.clear()
        self.prev_gray = None
        self.prev_gray_t = 0.0
        self.turb_hot = 0.0
        self.fight_pairs.clear()
        self.flow_vec = np.zeros(2)
        self.flow_deg = None
        if self.kind != "demo":  # telefonul poate fi îndreptat acum spre altă scenă: recalibrăm turbulența
            self.turb_base = None
            self.h_samples.clear()  # și înălțimea oamenilor în picioare pe fiecare rând al imaginii
            self._h_fit, self._h_fit_n = None, 0

    # ---------- sursa de cadre (fir separat): afișare la fiecare cadru, inferența ia doar cel mai nou ----------
    def _source(self):
        while self.running:
            try:
                if self.kind == "phone":
                    self._push_source()
                else:
                    self._cap_source()
                return
            except Exception as e:  # nu lăsăm camera fără sursă: semnal pierdut, apoi o luăm de la capăt
                print(f"{self.cam_id}: sursa a dat eroare ({type(e).__name__}: {e}); repornesc")
                self._lost()
                time.sleep(1.0)

    def _lost(self):
        if self.status != "fără semnal":
            self.status, self.fps, self.view_fps = "fără semnal", 0.0, 0.0
            self.gen += 1
            self.gap_n += 1
            self._prev_small = None

    def _cap_source(self):
        """clip / webcam (--cam), webcam sau link: citire continuă; clipurile în timp real, la viteza lor."""
        src = self.source
        if self.kind == "demo" and str(src).isdigit():
            src = int(src)
        is_file = self.kind == "demo" and not isinstance(src, int)
        while self.running:
            cap = open_capture(src)
            ok = cap.isOpened()
            if not self.opened.is_set():
                self.open_ok = ok
                self.opened.set()
            if not ok:
                cap.release()
                self._lost()
                time.sleep(2.0)
                continue
            if is_file and self.start_at:
                cap.set(cv2.CAP_PROP_POS_MSEC, self.start_at * 1000)
            fps = cap.get(cv2.CAP_PROP_FPS)
            fps = fps if 1 <= fps <= 120 else 25
            # timp real: clipurile demo (timpii de cădere sunt în secunde reale) și video-urile înregistrate
            # dintr-un link (au durată, ex. YouTube); webcam și transmisiunile live vin oricum în ritmul lor
            paced = (is_file and self.realtime) or (self.kind == "link" and cap.get(cv2.CAP_PROP_FRAME_COUNT) > 0)
            t0, k = time.time(), 0
            while self.running:
                if self.paused:  # mod live: clipurile demo stau pe loc și nu mai folosesc GPU-ul
                    if self.status != "pauză":
                        self.status, self.view_fps = "pauză", 0.0
                        self.gen += 1
                        self.gap_n += 1
                    time.sleep(0.2)
                    t0, k = time.time(), 0
                    continue
                ok, frame = cap.read()
                if not ok:
                    if is_file:  # clipul s-a terminat: de la capăt, ca scenă nouă
                        cap.set(cv2.CAP_PROP_POS_MSEC, self.start_at * 1000)
                        self.gen += 1
                        self.loop_n += 1
                        t0, k = time.time(), 0
                        continue
                    break
                if paced:
                    k += 1
                    dt = t0 + k / fps - time.time()
                    if dt > 0:
                        time.sleep(dt)
                    elif dt < -0.25:  # rămânem în urmă: sărim cadre
                        for _ in range(min(int(-dt * fps), 5)):
                            cap.grab()
                            k += 1
                if frame is None or frame.ndim != 3 or min(frame.shape[:2]) < MIN_SIDE:
                    self.bad_frames += 1
                    continue
                try:
                    self._frame(frame)
                except Exception as e:
                    self.errors += 1
                    if self.errors <= 3:
                        print(f"{self.cam_id}: cadru ignorat ({type(e).__name__}: {e})")
            cap.release()
            if self.running:
                self._lost()
                time.sleep(1.0)  # reconectare

    def _push_source(self):
        """Telefon: cel mai nou JPEG primit; peste STALE_S fără cadre valide = „fără semnal”.
        Cadrele stricate se numără și se ignoră; o eroare pe un cadru nu oprește camera."""
        last = time.time()
        while self.running:
            item = self.slot.take(0.5)
            if not self.running:
                break
            now = time.time()
            if item is None:
                if now - last > STALE_S:
                    self._lost()
                continue
            frame = decode_frame(item)
            if frame is None:
                self.bad_frames += 1
                if now - last > STALE_S:
                    self._lost()
                continue
            last = now
            try:
                self._frame(frame)
            except Exception as e:
                self.errors += 1
                if self.errors <= 3:
                    print(f"{self.cam_id}: cadru ignorat ({type(e).__name__}: {e})")

    def _frame(self, frame):
        """Cadru nou: îl dăm inferenței (doar cel mai nou contează) și îl compunem pentru afișare."""
        if frame.shape[1] > 1280:
            s = 1280 / frame.shape[1]
            frame = cv2.resize(frame, None, fx=s, fy=s)
        # tăietură de montaj / mișcare bruscă: capetele știute nu mai sunt valabile până la următoarea inferență
        small = cv2.cvtColor(cv2.resize(frame, (80, 45), interpolation=cv2.INTER_AREA), cv2.COLOR_BGR2GRAY)
        if self._prev_small is not None and cv2.absdiff(self._prev_small, small).mean() > 38:
            self.gen += 1
        self._prev_small = small
        self.last_rx = time.time()
        # cadrele modelului video se iau la primire, nu după YOLO: cu mai multe telefoane YOLO apucă 1–3 cadre/s
        # pe cameră, iar modelul de bătaie cere ≥16 cadre în 4 s, deci nu rula deloc
        if self.last_rx - self._raw_t >= 1.0 / RAW_FPS:
            self._raw_t = self.last_rx
            self.raw.append((self.last_rx, cv2.resize(frame, (320, int(320 * frame.shape[0] / frame.shape[1])))))
        if self.status != "live":
            self.status = "live"
        self.infer.put((frame, self.gen))
        self._show(frame, self.gen)

    # ---------- bucla de inferență ----------
    def run(self):
        if self.kind != "demo":  # webcam / link: aflăm repede dacă sursa se deschide
            threading.Thread(target=self._source, daemon=True).start()
        from ultralytics import YOLO
        import infer
        with _MODEL_LOCK:
            dev = pick_device()
            # un singur model pentru toate camerele, cu inferență în loturi (infer.py); FOURSEEN_BATCH=0: ca înainte
            shared = infer.get(self.model_path, dev)
            model = None if shared is not None else YOLO(self.model_path)
        if shared is not None:
            shared.forget(self.cam_id)
        serial = dev != 0
        if self.kind == "demo":  # clipul pornește când modelul e gata
            threading.Thread(target=self._source, daemon=True).start()
        seen_gap, seen_loop = self.gap_n, self.loop_n
        t_last = None
        first = True
        while self.running:
            item = self.infer.take(1.0)
            if item is None:
                continue
            frame, gen = item
            fresh = self.gap_n != seen_gap
            if fresh:
                self._reset_scene()
            elif self.loop_n != seen_loop:
                self.tracks.clear()
                self.fall_starts.clear()  # clipul demo o ia de la capăt: căderea lui se anunță din nou
            seen_gap, seen_loop = self.gap_n, self.loop_n
            self.last_frame = frame
            now = time.time()
            if (fresh or first) and self.kind != "demo":  # conectare sau semnal revenit: câteva secunde fără alerte
                self.warm_until = now + WARMUP_S
            first = False
            try:
                if shared is not None:
                    res = shared.track(self.cam_id, frame, imgsz=self.imgsz)
                elif serial:
                    with _MODEL_LOCK:
                        res = model.track(frame, persist=True, tracker="bytetrack.yaml", conf=0.25, iou=0.5,
                                          imgsz=self.imgsz, verbose=False, classes=[0], device=dev)[0]
                else:
                    res = model.track(frame, persist=True, tracker="bytetrack.yaml", conf=0.25, iou=0.5,
                                      imgsz=self.imgsz, verbose=False, classes=[0], device=dev)[0]
                self._process(frame, res, now)
                self._violence(now)
                self.overlay = self._overlay(frame, res, now, gen)
            except Exception as e:  # un cadru ciudat nu oprește analiza camerei
                self.errors += 1
                if self.errors <= 3:
                    print(f"{self.cam_id}: analiză eșuată pe un cadru ({type(e).__name__}: {e})")
                continue
            if not fresh and t_last is not None:  # după o pauză intervalul nu spune nimic despre fps
                self.fps = 0.9 * self.fps + 0.1 * (1 / max(now - t_last, 1e-3))
            t_last = now

    # ---------- logica de detecție ----------
    def _process(self, frame, res, now):
        H, W = frame.shape[:2]
        self._analyze(W, H, *unpack(res), now, self._flow_raw())

    def _analyze(self, W, H, xyxy, ids, kps, confs, now, flow):
        """Logica pe detecțiile unui cadru (separată de model, ca s-o putem rula și pe detecții salvate)."""
        self.frame_wh = (W, H)
        self.persons = len(xyxy)
        self.persons_hist.append((now, self.persons))
        self.last_xyxy = [tuple(map(float, b)) for b in xyxy]
        self.density = self.persons / max(self.view_area_m2, 1)
        fm = self.fall_model if self.fall_mode != "rules" else None
        # urme noi: dacă apar lângă o urmă pierdută adineauri (ByteTrack schimbă des ID-ul exact la cădere),
        # moștenesc istoricul ei (înălțimea în picioare, de cât timp e la sol, alerta deja trimisă)
        lost = [t for k, t in self.tracks.items() if k not in ids]
        for i, tid in enumerate(ids):
            if tid not in self.tracks:
                tr = Track(tid)
                prev = self._inherit(xyxy[i], lost, now)
                if prev is not None:
                    lost.remove(prev)
                    del self.tracks[prev.id]
                    for k in ("h_ref", "last_upright_t", "fallen_since", "fall_alerted", "lying_hist",
                              "upright_hist", "conf", "sudden", "sh_rel", "last_lying_t"):
                        if hasattr(prev, k):
                            setattr(tr, k, getattr(prev, k))
                self.tracks[tid] = tr
        P = []
        if (fm is not None or self.collect is not None) and ids:
            F = np.stack([np.concatenate([pose_feats(xyxy[i], kps[i], confs[i], W, H),
                                          self._ctx_feats(self.tracks[tid], xyxy[i], H)])
                          for i, tid in enumerate(ids)])
            if fm is not None:
                P = fm.prob(F)
                P = [] if P is None else P
            if self.collect is not None:
                self.collect.append((now, list(ids), F, np.asarray(confs)))
        seen = set()
        for i, tid in enumerate(ids):
            tr = self.tracks[tid]
            seen.add(tid)
            x1, y1, x2, y2 = xyxy[i]
            kp = kps[i]
            tr.box, tr.kp, tr.last_seen = (x1, y1, x2, y2), kp, now
            c = float(confs[i]) if i < len(confs) else 0.5
            tr.conf = c if tr.conf == 0 else 0.8 * tr.conf + 0.2 * c
            w, h = x2 - x1, y2 - y1
            cx, cy = (x1 + x2) / 2, (y1 + y2) / 2
            tr.cent.append((now, cx, cy))
            tr.wrists.append((now, [tuple(kp[j]) for j in (9, 10, 15, 16)]))
            self._help_sign(tr, kp, (x1, y1, x2, y2), W, H, now)
            if kp[5][2] > 0.35 or kp[6][2] > 0.35:
                shy = np.mean([kp[j][1] for j in (5, 6) if kp[j][2] > 0.35])
                tr.sh_rel.append((now, (y2 - shy) / max(x2 - x1, y2 - y1, 1.0)))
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
            if not lying and not full_body and ang is not None and ang > 65 and hips and \
                    (kp[5][2] > 0.35 and kp[6][2] > 0.35):
                # telefon aproape: picioarele ies din cadru / corpul atinge marginea, deci „corp întreg” nu se vede.
                # Acceptăm „la sol” doar după o coborâre bruscă a centrului (sau dacă era deja la sol)
                if tr.fallen_since is not None or (now - tr.last_upright_t < 3.0 and sudden_drop(tr.cent, now, H)):
                    lying = True
            if lying and sh and hp:
                # capul trebuie să fie aproape de nivelul șoldului (nu deasupra lui, ca la cineva aplecat)
                head = [kp[j] for j in range(5) if kp[j][2] > 0.35]
                if head:
                    hy_head = np.mean([p[1] for p in head])
                    if hy - hy_head > 0.45 * max(h, w):
                        lying = False
            if len(P):
                # clasificatorul învățat pe căderi reale; regulile rămân doar în modul „both”
                tr.p_ground = float(P[i])
                clf = tr.p_ground > fm.thr
                lying = (lying or clf) if self.fall_mode == "both" else clf
            if os.environ.get("CVDEBUG"):
                print(f"tid={tid} ang={None if ang is None else round(ang)} asp={aspect:.2f} full={full_body} "
                      f"lying={lying} cut={cut} p={getattr(tr, 'p_ground', None)}")
            tr.lying_hist.append(1 if lying else 0)
            tr.upright_hist.append(1 if upright else 0)
            if upright:
                tr.h_ref = h if tr.h_ref is None else 0.9 * tr.h_ref + 0.1 * max(h, tr.h_ref * 0.8)
                tr.last_upright_t = now
                if full_body and c > 0.5:  # cât de înalt e un om în picioare pe rândul ăsta din imagine
                    self.h_samples.append((y2 / H, h / H))
            if lying:
                tr.last_lying_t = now
            lying_s = sum(tr.lying_hist) >= max(3, int(0.6 * len(tr.lying_hist)))
            upright_s = sum(list(tr.upright_hist)[-8:]) >= 6
            # s-a ridicat = în picioare, SAU de cel puțin RECOVER_S deloc la sol: aproape de telefon picioarele ies
            # din cadru și „în picioare” nu se mai vede niciodată; fără asta omul rămânea „CĂDERE” până dispărea
            # din cadru, iar o urmă în CĂDERE nu mai putea primi CONFLICT / CONTRA-FLUX
            up = upright_s or (not any(list(tr.lying_hist)[-6:]) and now - tr.last_lying_t >= RECOVER_S)
            if lying_s:
                if tr.fallen_since is None:
                    tr.fallen_since = now
                    tr.sudden = (now - tr.last_upright_t) < 2.5
                down = now - tr.fallen_since
                tr.state = "CĂDERE" if down >= 0.6 else tr.state
                tr.label = f"la sol {down:.0f} s"
                if down >= self.down_secs and not tr.fall_alerted and self._armed(now) and \
                        (down >= self.still_max or self._still(tr, now)):
                    tr.fall_alerted = True
                    kind = "cădere bruscă, nu se ridică" if getattr(tr, "sudden", False) else "persoană la sol, nu se ridică"
                    # scor 0–1: persoană sigură × cât de constant a stat culcată × cât de bine se văd umerii și șoldurile
                    torso = float(np.mean([kp[j][2] for j in (5, 6, 11, 12)]))
                    lying_frac = sum(tr.lying_hist) / max(len(tr.lying_hist), 1)
                    conf = (max(tr.conf, 0.01) * max(lying_frac, 0.01) * max(torso, 0.01)) ** (1 / 3)
                    # ByteTrack dă uneori același om sub două ID-uri chiar la cădere: o singură alertă pe loc
                    dup = any(now - t0 < 15 and math.hypot(cx / W - x0, cy / H - y0) < 0.35
                              for t0, x0, y0 in self.fall_starts)
                    self.fall_starts.append((now, cx / W, cy / H))
                    if not dup:
                        self._emit("CĂDERE", "start", cx / W, cy / H, f"{kind} ({down:.0f}s)", [tid], conf)
            elif up:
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
        self._flow_update(flow, now, xyxy, W, H)

    def _still(self, tr, now, win=2.0):
        """Persoana la sol stă (aproape) nemișcată? Flotările / ridicatul mișcă umerii în sus și în jos."""
        v = [r for t, r in tr.sh_rel if now - t <= win]
        return len(v) < 6 or float(np.std(v)) < self.still_std

    def _inherit(self, box, lost, now):
        """Urma pierdută (≤3 s) cea mai apropiată de caseta nouă, dacă e destul de aproape."""
        cx, cy = (box[0] + box[2]) / 2, (box[1] + box[3]) / 2
        best, bd = None, 1e9
        for t in lost:
            if t.box is None or now - t.last_seen > 3.0:
                continue
            x1, y1, x2, y2 = t.box
            d = math.hypot((x1 + x2) / 2 - cx, (y1 + y2) / 2 - cy) / max(x2 - x1, y2 - y1, 1.0)
            if d < 0.75 and d < bd:
                best, bd = t, d
        return best

    def _h_expect(self, y2n):
        """Înălțimea (fracție din cadru) a unui om în picioare cu picioarele la rândul y2n, din oamenii văzuți
        în picioare pe această cameră (dreaptă h = a + b·y, sau mediana dacă sunt prea puțini / pe același rând)."""
        n = len(self.h_samples)
        if n < 8:
            return None
        if n != self._h_fit_n and (n < 50 or n % 10 == 0):
            s = np.array(self.h_samples)
            fit = (float(np.median(s[:, 1])), 0.0)
            if n >= 20 and s[:, 0].std() > 0.04:
                b, a = np.polyfit(s[:, 0], s[:, 1], 1)
                if b > 0:  # mai jos în imagine = mai aproape = mai înalt
                    fit = (float(a), float(b))
            self._h_fit, self._h_fit_n = fit, n
        if self._h_fit is None:
            return None
        a, b = self._h_fit
        return max(a + b * y2n, 0.02)

    def _ctx_feats(self, tr, box, H):
        """Înălțimea / lățimea casetei raportate la omul în picioare: al acestei urme și cel tipic pe acest rând."""
        x1, y1, x2, y2 = (float(v) for v in box)
        w, h = x2 - x1, y2 - y1
        nan = float("nan")
        hr = tr.h_ref if tr is not None and tr.h_ref else None
        he = self._h_expect(y2 / H)
        he = he * H if he else None
        return np.array([h / hr if hr else nan, w / hr if hr else nan, h / he if he else nan, w / he if he else nan],
                        np.float32)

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

    def _counterflow(self, tr, now, W, H):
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
            against = self._with_flow(tr, now, d) >= self.cf_with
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

    def _limb_speed(self, tr, now):
        """viteza maximă a încheieturilor/gleznelor în ultimele 0.4 s, în înălțimi de corp/s"""
        href = tr.h_ref
        if href is None and self.persons <= WAVE_MAX_PERSONS and tr.box is not None:
            href = tr.box[3] - tr.box[1]  # telefon, om aproape: nu l-am văzut niciodată întreg în picioare
        if href is None or len(tr.wrists) < 3:
            return 0.0, []
        pts = [w for w in tr.wrists if now - w[0] <= 0.4]
        if len(pts) < 2:
            return 0.0, []
        best = 0.0
        for j in range(4):
            a, b = pts[0], pts[-1]
            if a[1][j][2] > 0.3 and b[1][j][2] > 0.3:
                dt = max(b[0] - a[0], 1e-3)
                v = math.hypot(b[1][j][0] - a[1][j][0], b[1][j][1] - a[1][j][1]) / dt / href
                best = max(best, v)
        return best, [p for p in pts[-1][1] if p[2] > 0.3]

    def _fights(self, now, W, H, seen):
        live = [self.tracks[t] for t in seen if self.tracks[t].box is not None]
        dtf = 1 / max(self.fps, 5)
        active_pairs = set()
        for i in range(len(live)):
            for j in range(i + 1, len(live)):
                a, b = live[i], live[j]
                ha, hb = a.h_ref, b.h_ref
                if self.persons <= WAVE_MAX_PERSONS:  # telefon: oameni aproape, tăiați de margine
                    ha = ha or (a.box[3] - a.box[1])
                    hb = hb or (b.box[3] - b.box[1])
                if ha is None or hb is None:
                    continue
                hav = (ha + hb) / 2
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
                if s > 1.4 and now - self.fight_alert_t.get(key, 0) > 20 and self._armed(now):
                    self.fight_alert_t[key] = now
                    mx, my = (ca[0] + cb[0]) / 2, (ca[1] + cb[1]) / 2
                    # scor 0–1: câte lovituri s-au adunat (max 3) × persoane sigure; plafonat, euristica e slabă
                    conf = 0.8 * min(1.0, s / 3.0) * math.sqrt(max(min(a.conf, b.conf), 0.01))
                    self._emit("CONFLICT", "start", mx / W, my / H, "două persoane: lovituri repetate, contact fizic",
                               [a.id, b.id], conf)
        for key in list(self.fight_pairs):
            if key not in active_pairs:
                self.fight_pairs[key] = max(0.0, self.fight_pairs[key] - 2 * dtf)
                if self.fight_pairs[key] == 0:
                    del self.fight_pairs[key]
        for t in live:
            if t.state == "CONFLICT" and not any(t.id in k and v > 0.2 for k, v in self.fight_pairs.items()):
                t.state, t.label = "ok", ""

    def _violence(self, now):
        """Model video (X3D-M, RWF-2000) pe ultimele ~4 s, o dată pe secundă, doar dacă sunt ≥2 persoane."""
        if self.vp_busy or now - self.vp_last < 1.0 or self.persons < 2:
            if self.persons < 2:
                self.vp = 0.9 * self.vp
                self.vp_hits = 0  # „la rând” înseamnă secunde consecutive cu oameni în cadru
            return
        try:
            import violence
            if not violence.available():
                return
        except Exception:
            return
        clip = [f for t, f in list(self.raw) if now - t <= violence.SPAN_S]  # 4 s: modelul a fost antrenat pe ~5 s
        if len(clip) < 8:  # telefon lent (sub 2 cadre/s): prea puțină mișcare ca să judecăm
            return
        idx = np.linspace(0, len(clip) - 1, 16).astype(int)  # sub 16 cadre: unele se repetă
        frames = [clip[i] for i in idx]
        # câte persoane au fost în cadru la vârf, în aceleași ~4 s pe care le vede modelul
        peak = max([n for t, n in self.persons_hist if now - t <= violence.SPAN_S] or [self.persons])
        crowd = int(self.crowd_count)  # 0 = încă nenumărat sau fără --crowd: rămâne doar regula de mai sus
        self.vp_busy, self.vp_last = True, now

        def work():
            try:
                p = violence.fight_prob(frames)
                self.vp = 0.5 * self.vp + 0.5 * p
                # o secundă contează doar cu puțini oameni în cadru: în mosh pit modelul vede „bătaie”, dar acolo
                # vârful pe 4 s e mereu ≥ 8 persoane (bătăile din clipurile demo: ≤ 6). Numărul de pe un singur cadru
                # nu ajungea: în mosh coboară uneori la 4–6 și dădea CONFLICT fals înainte să apară turbulența.
                few = max(peak, self.persons) <= 6 and crowd <= CONFLICT_MAX_CROWD
                self.vp_hits = self.vp_hits + 1 if (p > violence.THRESHOLD and few) else 0
                # doi oameni apropiați (centrele la < 1,5 înălțimi de corp)
                bx, close = getattr(self, "last_xyxy", []), None
                for a in range(len(bx)):
                    for b in range(a + 1, len(bx)):
                        (x1, y1, x2, y2), (u1, v1, u2, v2) = bx[a], bx[b]
                        h = ((y2 - y1) + (v2 - v1)) / 2
                        d = math.hypot((x1 + x2 - u1 - u2) / 2, (y1 + y2 - v1 - v2) / 2)
                        if h > 0 and d < 1.5 * h and (close is None or d / h < close[0]):
                            close = (d / h, (x1 + x2 + u1 + u2) / 4, (y1 + y2 + v1 + v2) / 4)
                # fără lovitura pe schelet ca și condiție: X3D nu trece de prag la dansul din fața scenei,
                # iar lovitura pe schelet rata majoritatea bătăilor (eval/violence_eval.py).
                # În mosh pit modelul vede „bătaie”: cât timp mulțimea e agitată (sau tocmai am semnalat turbulență),
                # turbulența acoperă incidentul. Doar „30 s după alertă” nu ajungea: turbulența se repetă abia după 45 s,
                # iar clipul demo de mosh pit (27 s, în buclă) dădea CONFLICT fals în pauza dintre ele.
                if self.vp_hits >= 2 and close and time.time() - self.vp_alert_t > 20 \
                        and now - self.turb_alert_t > 30 and now - self.turb_seen_t > 15 and self._armed(time.time()):
                    self.vp_alert_t = time.time()
                    W, H = self.frame_wh if hasattr(self, "frame_wh") else (1, 1)
                    mx, my = close[1] / max(W, 1), close[2] / max(H, 1)
                    self._emit("CONFLICT", "start", mx, my,
                               f"model video X3D: P(bătaie)={p:.2f}, două persoane apropiate", [], round(p, 2))
            except Exception as e:
                print("violence error", e)
            finally:
                self.vp_busy = False
        threading.Thread(target=work, daemon=True).start()

    def _help_sign(self, tr, kp, box, W, H, now):
        """Semnal de ajutor: brațe în X (deasupra capului / în fața feței) ținute X_HOLD_S, sau ambele brațe
        fluturate deasupra capului WAVE_S. O pauză scurtă (cadre pierdute la telefon, 10–15 fps) e iertată."""
        x1, y1, x2, y2 = box
        if arms_x(kp, box, H):
            tr.x_last = now
            if tr.x_since is None:
                tr.x_since = now
            elif now - tr.x_since >= X_HOLD_S and now - self.x_alert_t > X_COOLDOWN_S and self._armed(now):
                self.x_alert_t = now
                self._emit("AJUTOR", "start", (x1 + x2) / 2 / W, (y1 + y2) / 2 / H,
                           "brațe în X deasupra capului (semnal de ajutor)", [tr.id], 0.9)
        elif tr.x_since is not None and now - tr.x_last > 0.7:
            tr.x_since = None
        # ambele brațe fluturate deasupra capului: doar cu puțini oameni și omul mare în cadru (telefonul)
        if kp is not None and len(kp) >= 11 and (y2 - y1) >= 0.25 * H and self.persons <= WAVE_MAX_PERSONS:
            tr.wave_hist.append((now, arms_up(kp), float(kp[9][0]), float(kp[10][0]),
                                 abs(float(kp[5][0]) - float(kp[6][0]))))
            if arms_wave(tr.wave_hist, now) and now - self.x_alert_t > X_COOLDOWN_S and self._armed(now):
                self.x_alert_t = now
                tr.wave_hist.clear()
                self._emit("AJUTOR", "start", (x1 + x2) / 2 / W, (y1 + y2) / 2 / H,
                           "flutură ambele brațe deasupra capului (cere ajutor)", [tr.id], 0.8)
        else:
            tr.wave_hist.clear()

    def _flow_raw(self):
        """Fluxul între ultimele două cadre brute (luate la primire, la ~1/RAW_FPS s unul de altul), nu între două
        cadre analizate: cu inferența în lot pe mai multe camere, pauzele dintre cadrele analizate variază (0,1–0,5 s)
        și fie exagerau mișcarea, fie (peste FLOW_MAX_DT) lăsau turbulența înghețată. Așa măsura are mereu același
        interval, apropiat de cel pe care au fost reglate pragurile (10 cadre/s)."""
        r = list(self.raw)[-2:]
        if len(r) < 2 or r[1][0] == self._flow_raw_t:
            return None  # niciun cadru brut nou de la ultima măsurare
        (t0, a), (t1, b) = r
        self._flow_raw_t = t1
        if t1 - t0 > FLOW_MAX_DT:  # semnal întrerupt sau telefon foarte lent
            return None
        self.prev_gray = cv2.cvtColor(a, cv2.COLOR_BGR2GRAY)
        return self._flow_cells(b)

    def _flow_cells(self, frame, now=None):
        """Fluxul optic față de cadrul anterior, mediat pe o grilă 9×16: (9, 16, 2), „cut” sau None."""
        H, W = frame.shape[:2]
        small = cv2.resize(frame, (320, int(320 * H / W)))
        gray = cv2.cvtColor(small, cv2.COLOR_BGR2GRAY)
        gap = now is not None and now - self.prev_gray_t > FLOW_MAX_DT
        if now is not None:
            self.prev_gray_t = now
        if self.prev_gray is None or self.prev_gray.shape != gray.shape or gap:
            self.prev_gray = gray
            return None
        # tăietură de montaj / reluarea clipului: scena se schimbă brusc → nu e mișcare a mulțimii
        if cv2.absdiff(self.prev_gray, gray).mean() > 38:
            self.prev_gray = gray
            return "cut"
        flow = cv2.calcOpticalFlowFarneback(self.prev_gray, gray, None, 0.5, 3, 15, 3, 5, 1.2, 0)
        self.prev_gray = gray
        gh, gw = 9, 16
        hh, ww = gray.shape
        return flow[: hh - hh % gh, : ww - ww % gw].reshape(gh, hh // gh, gw, ww // gw, 2).mean(axis=(1, 3))

    def _flow_update(self, cells, now, xyxy, W, H):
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
        if self.turb_hot > 1.0:
            self.turb_seen_t = now
        if self.turb_hot > 3.0 and now - self.turb_alert_t > 45 and self._armed(now):
            self.turb_alert_t = now
            iy, ix = np.unravel_index(np.argmax(pressure), pressure.shape)
            # scor 0–1: de câte ori e peste prag (×2 prag = 1)
            conf = min(1.0, self.turb_index / (2 * max(self.turb_sens, 1e-3)))
            self._emit("TURBULENȚĂ", "start", (ix + 0.5) / gw, (iy + 0.5) / gh,
                       f"mișcare haotică în mulțime (×{self.turb_index:.1f} față de normal)", [], conf)

    # ---------- afișare ----------
    def _overlay(self, frame, res, now, gen):
        """Ce desenăm peste cadrele următoare, până la inferența următoare (copie, firul sursei doar o citește)."""
        H, W = frame.shape[:2]
        heads = []
        # capetele TUTUROR detecțiilor din cadru (nu doar urmele confirmate), pentru pixelare
        if self.blur and res is not None and len(res.boxes):
            bx = res.boxes.xyxy.cpu().numpy()
            kk = res.keypoints.data.cpu().numpy() if res.keypoints is not None else [None] * len(bx)
            for (x1, y1, x2, y2), kp in zip(bx, kk):
                bw, bh = x2 - x1, y2 - y1
                head = [p for p in kp[:5] if p[2] > 0.25] if kp is not None else []
                if head:
                    hx, hy = np.mean([p[0] for p in head]), np.mean([p[1] for p in head])
                    r = 0.07 * max(bw, bh)
                    ears = [kp[j] for j in (3, 4) if kp[j][2] > 0.25]
                    if len(ears) == 2:
                        r = max(r, 0.6 * abs(ears[0][0] - ears[1][0]))
                    eyes = [kp[j] for j in (1, 2) if kp[j][2] > 0.25]
                    if len(eyes) == 2:
                        r = max(r, 1.4 * abs(eyes[0][0] - eyes[1][0]))
                    shs = [kp[j] for j in (5, 6) if kp[j][2] > 0.25]
                    if len(shs) == 2:
                        r = max(r, 0.25 * abs(shs[0][0] - shs[1][0]))
                    r = max(r, 8)
                else:
                    hx, hy, r = (x1 + x2) / 2, y1 + 0.1 * bh, max(8, 0.09 * max(bw, bh))
                heads.append((float(hx - r), float(hy - 1.1 * r), float(hx + r), float(hy + 1.0 * r)))
        turb = []
        pg = getattr(self, "pressure_grid", None)
        if pg is not None and self.turb_base and self.persons >= 4:
            norm = pg / (self.turb_base * self.turb_sens)
            gh, gw = pg.shape
            for iy, ix in zip(*np.nonzero(norm > 1.0)):
                col = (0, 200, 255) if norm[iy, ix] < 1.6 else (0, 0, 255)
                turb.append((ix / gw, iy / gh, (ix + 1) / gw, (iy + 1) / gh, col))
        people = [(tr.kp, tr.box, tr.state, tr.label) for tr in list(self.tracks.values())
                  if tr.box is not None and now - tr.last_seen <= 0.3]
        g = small_gray(cv2.cvtColor(frame, cv2.COLOR_BGR2GRAY))  # de aici pornește urmărirea pe cadrele următoare
        return {"gen": gen, "t": now, "wh": (W, H), "heads": heads, "turb": turb, "people": people, "g": g}

    def _show(self, frame, gen):
        """Cadrul de afișat (max DISPLAY_FPS): cadrul brut + ultimul overlay al inferenței, JPEG."""
        now = time.time()
        period = 1.0 / (DISPLAY_FPS if self.viewers > self.small_viewers else min(CARD_FPS, DISPLAY_FPS))
        if now < self._view_due - 0.25 * period:
            return
        ov = self.overlay
        # fără inferență pe scena asta (încă) sau prea veche: nu arătăm nimic, fețele n-ar fi acoperite
        if ov is None or ov["gen"] != gen or now - ov["t"] > OVERLAY_TRACK_AGE:
            self._dv = None
            return
        gray = cv2.cvtColor(frame, cv2.COLOR_BGR2GRAY)
        try:
            ov = self._follow(ov, gray)
        except Exception:  # urmărirea e doar pentru fluiditate: fără ea desenăm overlay-ul cum a venit
            self._dv = None
        if "lost" not in ov and now - ov["t"] > OVERLAY_MAX_AGE:  # neurmărit: limita de dinainte
            return
        self._view_due = max(self._view_due + period, now)
        out = self._compose(frame, gray, ov, now)
        ok, j = cv2.imencode(".jpg", out, [cv2.IMWRITE_JPEG_QUALITY, DISPLAY_QUALITY])
        if not ok:
            return
        j, js = j.tobytes(), None
        if self.small_viewers > 0:
            if out.shape[1] > 1.2 * SMALL_W:
                small = cv2.resize(out, (SMALL_W, round(out.shape[0] * SMALL_W / out.shape[1])),
                                   interpolation=cv2.INTER_AREA)
                ok, js = cv2.imencode(".jpg", small, [cv2.IMWRITE_JPEG_QUALITY, SMALL_QUALITY])
                js = js.tobytes() if ok else None
            else:
                js = j
        with self.jpeg_lock:
            self.latest_jpeg = j
            self.latest_small = js
            self.view_seq += 1
            self.ring.append((now, j))
            while self.ring and now - self.ring[0][0] > self.ring_secs:
                self.ring.popleft()
        if self._view_last and now - self._view_last < 1.0:  # media intervalului (media lui 1/dt umflă valoarea)
            self._view_dt = 0.9 * self._view_dt + 0.1 * (now - self._view_last)
            self.view_fps = 1 / max(self._view_dt, 1e-3)
        self._view_last = now
        if self.on_view is not None:
            self.on_view()

    def _follow(self, ov, gray):
        """Între două inferențe, capetele și scheletele ultimei inferențe urmează imaginea (flux optic LK de la
        cadrul analizat la cel afișat), ca să nu sară o dată la câteva cadre. Fiecare schelet se mută cu mediana
        punctelor lui urmărite; un cap pierdut rămâne pe loc și se pixelează mai larg (_compose)."""
        g = small_gray(gray)
        dv = self._dv
        if dv is None or dv["src"] is not ov:
            if ov.get("g") is None or ov["g"].shape != g.shape:
                self._dv = None
                return ov
            dv = {"src": ov, "g": ov["g"], "heads": [list(h) for h in ov["heads"]], "lost": [False] * len(ov["heads"]),
                  "people": [(np.array(kp, np.float32), np.array(box, np.float32), st, lb)
                             for kp, box, st, lb in ov["people"]]}
        s = g.shape[1] / ov["wh"][0]  # coordonatele overlay-ului -> imaginea mică
        pts, owner = [], []
        for i, (a, b, c, d) in enumerate(dv["heads"]):
            pts.append(((a + c) / 2 * s, (b + d) / 2 * s))
            owner.append(-1 - i)
        for j, (kp, _, _, _) in enumerate(dv["people"]):
            for p in kp:
                if p[2] > 0.3:
                    pts.append((p[0] * s, p[1] * s))
                    owner.append(j)
        if pts:
            p0 = np.array(pts, np.float32).reshape(-1, 1, 2)
            p1, st, _ = cv2.calcOpticalFlowPyrLK(dv["g"], g, p0, None, winSize=(21, 21), maxLevel=3,
                                                 criteria=(cv2.TERM_CRITERIA_EPS | cv2.TERM_CRITERIA_COUNT, 15, 0.03))
            dd = (p1 - p0).reshape(-1, 2) / s
            good = st.reshape(-1).astype(bool) & (np.abs(dd).max(axis=1) < 0.12 * ov["wh"][0])
            per = {}
            for k, o in enumerate(owner):
                if o < 0:
                    if good[k]:
                        h = dv["heads"][-1 - o]
                        h[0] += dd[k, 0]; h[2] += dd[k, 0]; h[1] += dd[k, 1]; h[3] += dd[k, 1]
                    else:
                        dv["lost"][-1 - o] = True
                elif good[k]:
                    per.setdefault(o, []).append(dd[k])
            for j, ds in per.items():
                dx, dy = np.median(np.array(ds), axis=0)
                kp, box = dv["people"][j][:2]
                kp[:, 0] += dx
                kp[:, 1] += dy
                box += (dx, dy, dx, dy)
        dv["g"] = g
        self._dv = dv
        return dict(ov, heads=dv["heads"], people=dv["people"], lost=dv["lost"])

    def _compose(self, frame, g, ov, now):
        H, W = frame.shape[:2]
        sx, sy = W / ov["wh"][0], H / ov["wh"][1]
        # aspect de cameră de supraveghere: imaginea aproape alb-negru, doar detecțiile rămân colorate
        out = cv2.addWeighted(cv2.cvtColor(g, cv2.COLOR_GRAY2BGR), 0.88, frame, 0.12, -6)
        # pixelare cap (fără fețe) pe ultimele capete știute, mărite; cu cât overlay-ul e mai vechi, cu atât mai mult.
        # Capetele urmărite (_follow) cresc mai încet; cele pierdute sau neurmărite, ca înainte de urmărire.
        age = now - ov["t"]
        lost = ov.get("lost")
        for i, (a, b, c, d) in enumerate(ov["heads"]):
            tracked = lost is not None and i < len(lost) and not lost[i]
            grow = HEAD_GROW + (0.15 * min(1.0, age) if tracked else 0.25 * min(2.0, age))
            cx, cy = (a + c) / 2 * sx, (b + d) / 2 * sy
            hw, hh = (c - a) / 2 * sx * grow, (d - b) / 2 * sy * grow
            x1, y1, x2, y2 = int(max(0, cx - hw)), int(max(0, cy - hh)), int(min(W, cx + hw)), int(min(H, cy + hh))
            if x2 - x1 > 4 and y2 - y1 > 4:
                roi = out[y1:y2, x1:x2]
                k = max(4, (x2 - x1) // 7)  # blocuri mai mici: fața tot nu se recunoaște
                roi = cv2.resize(cv2.resize(roi, (k, max(3, k * (y2 - y1) // max(1, x2 - x1))),
                                            interpolation=cv2.INTER_AREA),
                                 (x2 - x1, y2 - y1), interpolation=cv2.INTER_NEAREST)
                out[y1:y2, x1:x2] = roi
        # turbulență
        for u1, v1, u2, v2, col in ov["turb"]:
            x1, y1, x2, y2 = int(u1 * W), int(v1 * H), int(u2 * W), int(v2 * H)
            roi = out[y1:y2, x1:x2]
            out[y1:y2, x1:x2] = cv2.addWeighted(roi, 0.82, np.full_like(roi, col), 0.18, 0)
        # imagine curată: oamenii normali = schelet subțire, fără casete; doar alertele primesc casetă + etichetă
        sc = max(1, round(W / 640))
        for kp, box, state, label in ov["people"]:
            alert = state != "ok"
            col = COL.get(state, COL["ok"])
            for a, b in SK:
                if kp[a][2] > 0.3 and kp[b][2] > 0.3:
                    cv2.line(out, (int(kp[a][0] * sx), int(kp[a][1] * sy)), (int(kp[b][0] * sx), int(kp[b][1] * sy)),
                             col, 2 * sc if alert else sc, cv2.LINE_AA)
            if alert:
                x1, y1, x2, y2 = int(box[0] * sx), int(box[1] * sy), int(box[2] * sx), int(box[3] * sy)
                cv2.rectangle(out, (x1, y1), (x2, y2), col, 2 * sc, cv2.LINE_AA)
                if label:
                    put_text(out, label, (x1 + 4, max(18 * sc, y1 - 8)), 0.55 * sc, (255, 255, 255), sc, bg=col)
        return out
