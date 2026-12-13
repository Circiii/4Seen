"""Un singur model YOLO pose pentru toate camerele, cu inferență în loturi.

Înainte fiecare cameră își încărca modelul ei și, pe Apple Silicon (MPS), camerele treceau pe rând prin GPU:
fiecare cameră nouă primea o felie tot mai mică. Aici cadrele tuturor camerelor care așteaptă intră într-un
singur lot, în fp16. Măsurat pe M5 Pro, yolo11m-pose la 640 px, cadre 16:9: câte un cadru, fp32 ~23 cadre/s
în total; loturi de 4 în fp16 ~52-69 cadre/s în total. Urmărirea (ByteTrack) rămâne separată pe fiecare cameră,
cu aceeași configurație ca model.track(..., tracker="bytetrack.yaml").

Oprire: FOURSEEN_BATCH=0 -> fiecare cameră cu modelul ei, ca înainte.
"""
from __future__ import annotations

import os
import threading
import time

import cv2
import numpy as np

ENABLED = os.environ.get("FOURSEEN_BATCH", "1") != "0"
MAX_BATCH = 8
GATHER_S = 0.004  # după primul cadru din lot mai așteptăm puțin, cât să ajungă și cadrele celorlalte camere

_LOCK = threading.Lock()
_SHARED: dict[str, "SharedPose"] = {}


def get(path, device):
    """Modelul comun pentru `path` (încărcat o singură dată), sau None dacă lotul e oprit / pe CPU."""
    if not ENABLED or device == "cpu":
        return None
    with _LOCK:
        if path not in _SHARED:
            _SHARED[path] = SharedPose(path, device)
        return _SHARED[path]


class _Req:
    __slots__ = ("cam", "frame", "imgsz", "done", "res", "err")

    def __init__(self, cam, frame, imgsz):
        self.cam, self.frame, self.imgsz = cam, frame, imgsz
        self.done = threading.Event()
        self.res = None
        self.err = None


class SharedPose:
    def __init__(self, path, device, conf=0.25, iou=0.5):
        from ultralytics import YOLO
        from ultralytics.utils import YAML, IterableSimpleNamespace
        from ultralytics.utils.checks import check_yaml

        self.model = YOLO(path)
        self.device, self.conf, self.iou = device, conf, iou
        self.track_cfg = IterableSimpleNamespace(**YAML.load(check_yaml("bytetrack.yaml")))
        self.trackers = {}  # cameră -> ByteTrack-ul ei
        self.cond = threading.Condition()
        self.pending: dict[str, _Req] = {}  # cel mult un cadru pe cameră (firul camerei așteaptă răspunsul)
        self.stats = {"batches": 0, "frames": 0, "t": 0.0}
        # prima inferență pregătește modelul pe GPU (câteva secunde), la fel prima a fiecărei forme de cadru:
        # o facem acum, pe cadre goale orizontale și verticale, nu pe primul cadru al unei camere
        for shape in ((360, 640, 3), (640, 360, 3)):
            self.model.predict([np.zeros(shape, np.uint8)] * 2, imgsz=640, device=device, quantize=16, verbose=False)
        threading.Thread(target=self._loop, daemon=True, name="pose-batch").start()

    def forget(self, cam):
        """Camera pornește din nou (sau alt telefon primește același id): urmărirea începe de la zero."""
        self.trackers.pop(cam, None)

    def track(self, cam, frame, imgsz=640, timeout=60.0):
        """Ca model.track(frame, persist=True, ...)[0], dar în lot cu celelalte camere. Blochează firul camerei."""
        r = _Req(cam, frame, imgsz)
        with self.cond:
            old = self.pending.get(cam)
            self.pending[cam] = r
            self.cond.notify()
        if old is not None:  # nu ar trebui să se întâmple: firul camerei așteaptă fiecare cadru
            old.err = RuntimeError("cadru înlocuit")
            old.done.set()
        if not r.done.wait(timeout):
            raise TimeoutError("inferența în lot nu a răspuns")
        if r.err is not None:
            raise r.err
        return r.res

    def _loop(self):
        while True:
            with self.cond:
                while not self.pending:
                    self.cond.wait()
            time.sleep(GATHER_S)
            with self.cond:
                reqs = list(self.pending.values())[:MAX_BATCH]
                for r in reqs:
                    del self.pending[r.cam]
            try:
                self._run(reqs)
            except Exception as e:  # un lot ratat nu oprește nimic: camerele îl raportează ca un cadru eșuat
                for r in reqs:
                    if not r.done.is_set():
                        r.err = e
                        r.done.set()

    def _run(self, reqs):
        # aceleași dimensiuni pentru toate cadrele din lot (latura lungă = imgsz), ca YOLO să folosească
        # dreptunghiul minim (ex. 640x384 la 16:9), nu pătratul 640x640, care ar costa ~1,7x mai mult
        groups: dict[tuple, list] = {}
        for r in reqs:
            h, w = r.frame.shape[:2]
            s = min(1.0, r.imgsz / max(h, w))
            small = r.frame if s == 1.0 else cv2.resize(r.frame, (round(w * s), round(h * s)),
                                                         interpolation=cv2.INTER_AREA)
            groups.setdefault((small.shape, r.imgsz), []).append((r, small, s))
        t0 = time.perf_counter()
        for (_, imgsz), items in groups.items():
            dets = self.model.predict([x[1] for x in items], imgsz=imgsz, conf=self.conf, iou=self.iou,
                                      classes=[0], device=self.device, quantize=16, verbose=False)
            for (r, _, s), det in zip(items, dets):
                try:
                    r.res = self._tracked(r.cam, r.frame, det, s)
                except Exception as e:
                    r.err = e
                r.done.set()
        self.stats["batches"] += 1
        self.stats["frames"] += len(reqs)
        self.stats["t"] += time.perf_counter() - t0

    def _tracked(self, cam, frame, det, s):
        """Detecțiile unei camere -> urmele ei (ID-uri ByteTrack), în coordonatele cadrului original.
        Aceeași logică ca ultralytics.trackers.track.on_predict_postprocess_end."""
        import torch
        from ultralytics.engine.results import Results
        from ultralytics.trackers.byte_tracker import BYTETracker

        tr = self.trackers.get(cam)
        if tr is None:
            tr = self.trackers[cam] = BYTETracker(args=self.track_cfg)
        boxes = det.boxes.cpu().numpy()
        kps = det.keypoints.data.cpu().numpy() if det.keypoints is not None else np.zeros((len(boxes), 17, 3))
        tracks = tr.update(boxes, det.orig_img)
        inv = 1.0 / s
        if len(tracks) == 0:
            if any(not t.is_activated for t in tr.tracked_stracks):
                b, k = np.zeros((0, 6), np.float32), np.zeros((0, 17, 3), np.float32)
            else:  # ca la model.track: detecțiile rămân, fără ID-uri
                b, k = boxes.data.astype(np.float32).copy(), kps.astype(np.float32).copy()
        else:
            idx = tracks[:, -1].astype(int)
            b = tracks[:, :-1].astype(np.float32).copy()  # x1 y1 x2 y2 id scor clasă
            k = kps[idx].astype(np.float32).copy()
        b[:, :4] *= inv
        k[..., :2] *= inv
        H, W = frame.shape[:2]
        b[:, [0, 2]] = b[:, [0, 2]].clip(0, W)
        b[:, [1, 3]] = b[:, [1, 3]].clip(0, H)
        return Results(frame, path=cam, names=det.names, boxes=torch.from_numpy(b), keypoints=torch.from_numpy(k))
