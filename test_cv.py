"""Teste pentru detecție.
  python test_cv.py              -> testele pe keypoints sintetice (rapide, fără model)
  python test_cv.py clip1.mp4 …  -> rulează camera pe clipuri și afișează alertele
  pytest test_cv.py              -> la fel ca primul"""
import sys, time, collections
import numpy as np
sys.stdout.reconfigure(encoding="utf-8")
from cv import arms_x, arms_up, arms_wave, sudden_drop, X_HOLD_S, WAVE_S

H = 1280  # cadru vertical de telefon (9:16)
BOX = (200, 300, 520, 1280)  # om aproape de cameră, tăiat jos de margine


def _mk(d):
    base = {0: (360, 380), 5: (440, 520), 6: (280, 520), 7: (470, 680), 8: (250, 680),
            9: (480, 830), 10: (240, 830), 11: (420, 860), 12: (300, 860)}
    base.update(d)
    kp = np.zeros((17, 3))
    for j, (x, y) in base.items():
        kp[j] = (x, y, 0.9)
    return kp


X_SUS = {7: (480, 420), 8: (240, 420), 9: (300, 250), 10: (420, 250)}   # X deasupra capului
X_FATA = {7: (470, 560), 8: (250, 560), 9: (310, 420), 10: (410, 420)}  # X în fața feței (încheieturi peste umeri)
X_PIEPT = {7: (470, 700), 8: (250, 700), 9: (320, 620), 10: (400, 620)}  # brațe încrucișate la piept: NU e semnal


def test_x_sus_si_in_fata_fetei():
    assert arms_x(_mk(X_SUS), BOX, H)
    assert arms_x(_mk(X_FATA), BOX, H)


def test_x_fara_nas_vizibil():
    kp = _mk(X_FATA)
    kp[0][2] = 0.1  # fața acoperită de brațe / pixelată
    assert arms_x(kp, BOX, H)


def test_bratele_la_piept_nu_e_ajutor():
    assert not arms_x(_mk(X_PIEPT), BOX, H)
    assert not arms_x(_mk({}), BOX, H)  # om în picioare, brațele jos


def test_brate_sus_neincrucisate_nu_e_x():
    up = {7: (480, 420), 8: (240, 420), 9: (500, 250), 10: (220, 250)}
    assert not arms_x(_mk(up), BOX, H)
    assert arms_up(_mk(up))


def _wave_hist(fps=12, secs=3.0, amp=90, period=0.8, up=True):
    h = []
    for i in range(int(fps * secs)):
        t = i / fps
        dx = amp * np.sin(2 * np.pi * t / period)
        h.append((t, up, 500 + dx, 220 + dx, 160.0))
    return h


def test_brate_fluturate():
    h = _wave_hist()
    assert arms_wave(h, h[-1][0])
    h = _wave_hist(fps=8)  # telefon cu fps mic
    assert arms_wave(h, h[-1][0])


def test_brate_tinute_sus_fara_fluturat_nu_e_ajutor():
    h = _wave_hist(amp=5)
    assert not arms_wave(h, h[-1][0])
    h = _wave_hist(up=False)
    assert not arms_wave(h, h[-1][0])
    h = _wave_hist(secs=1.2)  # prea scurt
    assert not arms_wave(h, h[-1][0])


def test_cadere_coborare_brusca():
    # telefon 10 fps: centrul coboară 300 px în 0.6 s
    cent = collections.deque([(i / 10, 360, 700 + (0 if i < 5 else min(300, (i - 5) * 60))) for i in range(15)])
    assert sudden_drop(cent, cent[-1][0], H)


def test_mers_normal_nu_e_cadere():
    cent = collections.deque([(i / 10, 300 + 10 * i, 700 + 8 * np.sin(i)) for i in range(15)])
    assert not sudden_drop(cent, cent[-1][0], H)
    cent = collections.deque([(i / 10, 360, 1000 - 20 * i) for i in range(15)])  # se ridică
    assert not sudden_drop(cent, cent[-1][0], H)


def _cam_fights(persons):
    """Camera fără model: doar logica de lovituri, cu doi oameni filmați de aproape (niciodată întregi în picioare)."""
    from cv import Camera, Track
    cam = Camera.__new__(Camera)
    cam.fps, cam.persons, cam.warm_until = 12.0, persons, 0.0
    cam.fight_pairs, cam.fight_alert_t, cam.tracks = {}, {}, {}
    ev = []
    cam._emit = lambda typ, *a, **k: ev.append(typ)
    a, b = Track(1), Track(2)
    a.box, b.box = (0, 780, 380, 1280), (330, 780, 720, 1280)  # tăiați jos de margine
    a.conf = b.conf = 0.8
    cam.tracks = {1: a, 2: b}
    for i in range(36):  # 3 s la 12 fps: își dau pumni pe rând, fiecare de două ori pe secundă
        t = 1000 + i / 12  # timp ca de ceas (time.time), nu de la 0
        x = 560 if i % 6 in (3, 4) else 150
        xb = 160 if i % 6 in (0, 1) else 580
        a.wrists.append((t, [(x, 1000, 0.9), (120, 1100, 0.9), (100, 1270, 0.2), (250, 1270, 0.2)]))
        b.wrists.append((t, [(xb, 1000, 0.9), (600, 1100, 0.9), (450, 1270, 0.2), (600, 1270, 0.2)]))
        cam._fights(t, 720, 1280, {1, 2})
    return ev


def test_bataie_de_aproape_la_telefon():
    assert "CONFLICT" in _cam_fights(persons=2)


def test_bataie_fallback_oprit_in_multime():
    assert "CONFLICT" not in _cam_fights(persons=12)  # în mulțime rămâne regula veche (cu înălțimea în picioare)


def run_clips(clips):
    import cv2, os
    from cv import Camera
    for c in clips:
        ev = []
        cap = cv2.VideoCapture(c); dur = cap.get(cv2.CAP_PROP_FRAME_COUNT) / (cap.get(cv2.CAP_PROP_FPS) or 30); cap.release()
        cam = Camera("t", c, "foh", ev.append, model_path="yolo11m-pose.pt", direction="right",
                     down_secs=float(os.environ.get("DOWN", "2"))); cam.prev = None
        cam.start()
        t0 = time.time()
        while cam.fps == 0 and time.time() - t0 < 90:  # modelul se încarcă (GPU ocupat de alte procese)
            time.sleep(0.5)
        time.sleep(2 * dur + 6); cam.running = False
        print(f"{c} ({dur:.1f}s) fps={cam.fps:.1f}:", [(e['type'], e['state'], e['detail']) for e in ev])


if __name__ == "__main__":
    if len(sys.argv) > 1:
        run_clips(sys.argv[1:])
    else:
        fails = 0
        for name, fn in list(globals().items()):
            if name.startswith("test_") and callable(fn):
                try:
                    fn(); print("OK  ", name)
                except AssertionError:
                    fails += 1; print("FAIL", name)
        sys.exit(1 if fails else 0)
