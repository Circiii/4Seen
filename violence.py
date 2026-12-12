"""Clasificator video de violență: 3D-ResNet-18 fine-tuned pe RWF-2000 (MIT).
Sursă: huggingface.co/Abdullahtahir11/rwf2000-violence-detection-3dresnet — acc. 90,0%, ROC-AUC 0,965 (raportat).
Intrare: 16 cadre eșantionate uniform, 224×224, normalizare ImageNet. Clasa 1 = Fight.
Rulează pe GPU într-un fir separat, ~1 evaluare/s pe cameră.
"""
from __future__ import annotations

import os
import threading

import cv2
import numpy as np
import torch

HERE = os.path.dirname(os.path.abspath(__file__))
WEIGHTS = os.path.join(HERE, "models", "rwf2000_r3d18.pth")
_MODEL = None
_LOCK = threading.Lock()
MEAN = np.array([0.485, 0.456, 0.406], np.float32)
STD = np.array([0.229, 0.224, 0.225], np.float32)


def available():
    return os.path.exists(WEIGHTS)


def _load():
    global _MODEL
    if _MODEL is None:
        from torchvision.models.video import r3d_18
        m = r3d_18(weights=None)
        m.fc = torch.nn.Linear(512, 2)
        sd = torch.load(WEIGHTS, map_location="cpu", weights_only=False)["model_state_dict"]
        m.load_state_dict(sd)
        _MODEL = m.eval().cuda() if torch.cuda.is_available() else m.eval()
    return _MODEL


@torch.inference_mode()
def fight_prob(frames_bgr):
    """frames_bgr: listă de 16 cadre BGR (orice mărime). Întoarce P(bătaie)."""
    with _LOCK:
        m = _load()
        x = np.stack([cv2.resize(cv2.cvtColor(f, cv2.COLOR_BGR2RGB), (224, 224)) for f in frames_bgr]).astype(np.float32) / 255.0
        x = (x - MEAN) / STD  # T,H,W,C
        t = torch.from_numpy(x).permute(3, 0, 1, 2).unsqueeze(0)  # 1,C,T,H,W
        if torch.cuda.is_available():
            t = t.cuda()
        p = torch.softmax(m(t), dim=1)[0, 1].item()
        return float(p)
