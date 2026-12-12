"""Test manual: descrie cadre din clipuri și măsoară latența.  python scripts/test_caption.py video.mp4[:sec] ..."""
import os
import sys
import time

import cv2

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
import caption  # noqa: E402

TIP = os.environ.get("TIP", "CĂDERE")
ZONA = os.environ.get("ZONA", "Fața scenei Main")

caption.preload()
for spec in sys.argv[1:]:
    path, _, sec = spec.partition("@")
    cap = cv2.VideoCapture(path)
    cap.set(cv2.CAP_PROP_POS_MSEC, float(sec or 0) * 1000)
    ok, fr = cap.read()
    if not ok:
        print(spec, "— nu pot citi cadrul")
        continue
    if fr.shape[1] > 1280:
        fr = cv2.resize(fr, None, fx=1280 / fr.shape[1], fy=1280 / fr.shape[1])
    jpg = cv2.imencode(".jpg", fr, [cv2.IMWRITE_JPEG_QUALITY, 78])[1].tobytes()
    for k in range(2):  # a doua rulare = latența fără încălzire
        t0 = time.time()
        txt = caption.describe(jpg, TIP, ZONA)
        print(f"{spec} #{k + 1}  {time.time() - t0:.2f}s  ->  {txt!r}")
