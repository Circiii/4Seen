"""Simulează telefonul-cameră din modul Live: trimite un clip ca JPEG-uri pe /ws/cam/<id> și urmărește alertele.

Pornește întâi un server de test pe alt port (nu pe cel al demo-ului), de ex.:
  .venv/bin/python app.py --port 8797 --https-port 0 --live
apoi:
  .venv/bin/python scripts/phone_sim.py videos/raw_demo/mk48071.mp4 --port 8797 --fps 12 --hold 8

Afișează ce raportează serverul telefonului o dată pe secundă și fiecare incident nou (tip, după câte secunde).
"""
from __future__ import annotations

import argparse
import asyncio
import json
import time
import urllib.request

import cv2


def incidents(port):
    with urllib.request.urlopen(f"http://127.0.0.1:{port}/api/init", timeout=5) as r:
        return json.loads(r.read())["incidents"]


async def main(a):
    import websockets
    cap = cv2.VideoCapture(a.video)
    src_fps = cap.get(cv2.CAP_PROP_FPS) or 30
    frames = []
    i = 0
    while True:
        ok = cap.grab()
        if not ok:
            break
        if i % max(1, round(src_fps / a.fps)) == 0:
            ok, f = cap.retrieve()
            if a.crop:
                x, y, w, h = map(int, a.crop.split(","))
                f = f[y:y + h, x:x + w]
            if f.shape[1] > a.width:
                f = cv2.resize(f, (a.width, round(f.shape[0] * a.width / f.shape[1])))
            frames.append(cv2.imencode(".jpg", f, [cv2.IMWRITE_JPEG_QUALITY, 70])[1].tobytes())
        i += 1
    frames = frames * max(1, a.loop)  # clipuri scurte (RWF-2000 are 5 s): de mai multe ori la rând
    frames += [frames[-1]] * int(a.hold * a.fps)  # persoana rămâne la sol
    before = {x["id"] for x in incidents(a.port)}
    url = f"ws://127.0.0.1:{a.port}/ws/cam/{a.cid}?zone={a.zone}&area={a.area}&label=sim"
    async with websockets.connect(url, max_size=None) as ws:
        async def reader():
            async for m in ws:
                if isinstance(m, str):
                    d = json.loads(m)
                    if "error" in d:
                        print("refuzat:", d["error"])
                    elif a.verbose:
                        print(f"  t={time.time() - t0:5.1f}s server: {d}")
        t0 = time.time()
        rd = asyncio.ensure_future(reader())
        seen = set(before)
        for k, j in enumerate(frames):
            await ws.send(j)
            if k % a.fps == 0:
                for inc in incidents(a.port):
                    if inc["id"] not in seen:
                        seen.add(inc["id"])
                        print(f"INCIDENT t={time.time() - t0:5.1f}s (cadrul {k / a.fps:4.1f}s din clip): "
                              f"{inc.get('type')} — {inc.get('detail', '')} conf={inc.get('conf')}")
            await asyncio.sleep(max(0.0, t0 + (k + 1) / a.fps - time.time()))
        rd.cancel()
    print(f"gata: {len(frames)} cadre în {time.time() - t0:.1f}s; incidente noi: {len(seen - before)}")


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("video")
    ap.add_argument("--port", type=int, default=8797)
    ap.add_argument("--cid", default="sim1")
    ap.add_argument("--zone", default="main")
    ap.add_argument("--area", default="40")
    ap.add_argument("--fps", type=int, default=12)
    ap.add_argument("--width", type=int, default=960)
    ap.add_argument("--hold", type=float, default=8.0)
    ap.add_argument("--crop", default=None, help="x,y,w,h (ex. UR Fall: 320,0,320,240)")
    ap.add_argument("--loop", type=int, default=1, help="de câte ori se trimite clipul la rând")
    ap.add_argument("-v", "--verbose", action="store_true")
    asyncio.run(main(ap.parse_args()))
