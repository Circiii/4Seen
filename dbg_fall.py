import sys, math, cv2, numpy as np
sys.stdout.reconfigure(encoding="utf-8")
from ultralytics import YOLO
m = YOLO("yolo11m-pose.pt")
cap = cv2.VideoCapture(sys.argv[1]); i = 0
while True:
    ok, f = cap.read()
    if not ok: break
    i += 1
    if i % 5: continue
    r = m(f, verbose=False, classes=[0])[0]
    H, W = f.shape[:2]
    for b, k in zip(r.boxes.xyxy.cpu().numpy(), r.keypoints.data.cpu().numpy()):
        x1,y1,x2,y2=b; w,h=x2-x1,y2-y1
        sh=[k[j] for j in (5,6) if k[j][2]>.35]; hp=[k[j] for j in (11,12) if k[j][2]>.35]
        ang=None
        if sh and hp:
            ang=math.degrees(math.atan2(abs(np.mean([p[0] for p in sh])-np.mean([p[0] for p in hp])),abs(np.mean([p[1] for p in sh])-np.mean([p[1] for p in hp]))+1e-6))
        legs=any(k[j][2]>.35 for j in (13,14,15,16)); hd=[k[j][1] for j in range(5) if k[j][2]>.35]; dh=(np.mean([p[1] for p in hp])-np.mean(hd))/max(w,h) if hd and hp else None
        print(i, f"{W}x{H}", f"box={int(w)}x{int(h)} asp={w/h:.2f} ang={None if ang is None else round(ang)} legs={legs} hips={bool(hp)} dh={None if dh is None else round(dh,2)}")
