import sys, time, cv2
sys.stdout.reconfigure(encoding="utf-8")
from cv import Camera
clips = sys.argv[1:]
for c in clips:
    ev = []
    cap = cv2.VideoCapture(c); dur = cap.get(cv2.CAP_PROP_FRAME_COUNT) / (cap.get(cv2.CAP_PROP_FPS) or 30); cap.release()
    cam = Camera("t", c, "foh", ev.append, model_path="yolo11m-pose.pt", direction="right", down_secs=float(__import__("os").environ.get("DOWN","2"))); cam.prev=None
    cam.start(); time.sleep(2*dur + 6); cam.running = False
    print(f"{c} ({dur:.1f}s) fps={cam.fps:.1f}:", [(e['type'], e['state'], e['detail']) for e in ev])
