"""Clasificator video de bătăi: X3D-M antrenat pe RWF-2000 (MIT, 12 MB).
Sursă: huggingface.co/visionlab-ai/school-violence-detection-models, final/final_x3d_realtime.pt
(F1 0,93 pe RWF-2000 val, raportat). Greutăți: scripts/get_violence_model.py → models/violence_x3d_m.pt.

Arhitectura e reconstruită aici (aceleași nume de straturi ca pytorchvideo create_x3d, 16×224),
ca să nu depindem de pytorchvideo. Intrare: 16 cadre, redimensionate direct la 224×224, RGB,
normalizare mean 0,45 / std 0,225. Ieșire: softmax, clasa 1 = bătaie.
Rulează implicit pe GPU NVIDIA dacă există, altfel pe CPU (pe Mac GPU-ul e ocupat de YOLO); VIOLENCE_DEVICE=mps|cuda|cpu schimbă asta.
"""
from __future__ import annotations

import math
import os
import threading

import cv2
import numpy as np
import torch
from torch import nn

HERE = os.path.dirname(os.path.abspath(__file__))
WEIGHTS = os.path.join(HERE, "models", "violence_x3d_m.pt")
T, SIZE = 16, 224
MEAN, STD = 0.45, 0.225
# din eval/violence_eval.py: modelul a fost antrenat pe ~5 s; pe 4 s dă cel mai bine fără alarme pe mulțimi
# (AUC 0,965 pe RWF-2000 val; pe 3 s scade la 0,954). Peste 0,8: precizie 0,97 pe RWF, 0 secunde pe festival.
SPAN_S = 4.0
THRESHOLD = 0.8
# cap antrenat de noi peste trăsăturile X3D (scripts/train_violence.py): RWF-2000 train + festival + mosh pit
# + clipuri de telefon. Dacă fișierul există, el dă P(bătaie) și pragul; VIOLENCE_HEAD=0 revine la capul original.
HEAD = os.path.join(HERE, "models", "violence_head.npz")
_HEAD = None
if os.path.exists(HEAD) and os.environ.get("VIOLENCE_HEAD", "1") != "0":
    with np.load(HEAD) as _d:
        _HEAD = {k: _d[k].astype(np.float32) for k in _d.files}
    THRESHOLD = float(_HEAD["thr"])
_MODEL = None
_DEV = None
_LOCK = threading.Lock()


def available():
    return os.path.exists(WEIGHTS)


# ---------- X3D-M (aceleași chei ca în pytorchvideo, prefixul „backbone.” scos) ----------

def _round_width(width, mult, min_width=8, divisor=8):
    width *= mult
    out = max(min_width, int(width + divisor / 2) // divisor * divisor)
    if out < 0.9 * width:
        out += divisor
    return int(out)


class _Swish(nn.Module):
    def forward(self, x):
        return x * torch.sigmoid(x)


class _SE(nn.Module):
    def __init__(self, ch, red):
        super().__init__()
        self.block = nn.Sequential(nn.Conv3d(ch, red, 1, bias=True), nn.ReLU(),
                                   nn.Conv3d(red, ch, 1, bias=True), nn.Sigmoid())

    def forward(self, x):
        return x * self.block(nn.functional.adaptive_avg_pool3d(x, 1))


class _Conv2plus1d(nn.Module):
    # în pytorchvideo „conv_t” e convoluția spațială 1×3×3 și „conv_xy” cea temporală 5×1×1
    def __init__(self, cin, cout):
        super().__init__()
        self.conv_t = nn.Conv3d(cin, cout, (1, 3, 3), (1, 2, 2), (0, 1, 1), bias=False)
        self.conv_xy = nn.Conv3d(cout, cout, (5, 1, 1), 1, (2, 0, 0), bias=False, groups=cout)

    def forward(self, x):
        return self.conv_xy(self.conv_t(x))


class _Stem(nn.Module):
    def __init__(self, cout):
        super().__init__()
        self.conv = _Conv2plus1d(3, cout)
        self.norm = nn.BatchNorm3d(cout)
        self.activation = nn.ReLU()

    def forward(self, x):
        return self.activation(self.norm(self.conv(x)))


class _Bottleneck(nn.Module):
    def __init__(self, cin, inner, cout, stride, se):
        super().__init__()
        self.conv_a = nn.Conv3d(cin, inner, 1, bias=False)
        self.norm_a = nn.BatchNorm3d(inner)
        self.act_a = nn.ReLU()
        self.conv_b = nn.Conv3d(inner, inner, 3, stride, 1, bias=False, groups=inner)
        self.norm_b = nn.Sequential(nn.BatchNorm3d(inner),
                                    _SE(inner, _round_width(inner, 0.0625)) if se else nn.Identity())
        self.act_b = _Swish()
        self.conv_c = nn.Conv3d(inner, cout, 1, bias=False)
        self.norm_c = nn.BatchNorm3d(cout)

    def forward(self, x):
        x = self.act_a(self.norm_a(self.conv_a(x)))
        x = self.act_b(self.norm_b(self.conv_b(x)))
        return self.norm_c(self.conv_c(x))


class _ResBlock(nn.Module):
    def __init__(self, cin, inner, cout, stride, se):
        super().__init__()
        strided = stride != (1, 1, 1)
        self.branch1_conv = nn.Conv3d(cin, cout, 1, stride, bias=False) if (cin != cout or strided) else None
        self.branch1_norm = nn.BatchNorm3d(cout) if cin != cout else None
        self.branch2 = _Bottleneck(cin, inner, cout, stride, se)
        self.activation = nn.ReLU()

    def forward(self, x):
        y = self.branch2(x)
        if self.branch1_conv is not None:
            x = self.branch1_conv(x)
            if self.branch1_norm is not None:
                x = self.branch1_norm(x)
        return self.activation(x + y)


class _Stage(nn.Module):
    def __init__(self, depth, cin, inner, cout):
        super().__init__()
        self.res_blocks = nn.ModuleList(
            _ResBlock(cin if i == 0 else cout, inner, cout, (1, 2, 2) if i == 0 else (1, 1, 1), se=(i + 1) % 2 == 1)
            for i in range(depth))

    def forward(self, x):
        for b in self.res_blocks:
            x = b(x)
        return x


class _Pool(nn.Module):
    def __init__(self, cin, inner, cout, kernel):
        super().__init__()
        self.pre_conv = nn.Conv3d(cin, inner, 1, bias=False)
        self.pre_norm = nn.BatchNorm3d(inner)
        self.pre_act = nn.ReLU()
        self.pool = nn.AvgPool3d(kernel, stride=1)
        self.post_conv = nn.Conv3d(inner, cout, 1, bias=False)
        self.post_act = nn.ReLU()

    def forward(self, x):
        x = self.pool(self.pre_act(self.pre_norm(self.pre_conv(x))))
        return self.post_act(self.post_conv(x))


class _Head(nn.Module):
    def __init__(self, cin, inner, kernel, n_cls=2):
        super().__init__()
        self.pool = _Pool(cin, inner, 2048, kernel)
        self.proj = nn.Sequential(nn.Dropout(0.3), nn.Linear(2048, n_cls))
    def forward(self, x):
        x = self.pool(x)  # B,2048,t,h,w (1×1×1 la 16×224)
        x = self.proj(x.flatten(2).transpose(1, 2))  # B,t·h·w,clase
        # softmax-ul e parte din cap, ca la antrenare, apoi media pe poziții
        return torch.softmax(x, dim=-1).mean(1)


class X3D(nn.Module):
    """X3D-M: lățime ×2, adâncime ×2,2, stagii [1,2,5,3] → [3,5,11,7] blocuri."""

    def __init__(self, clip_len=T, crop=SIZE, n_cls=2):
        super().__init__()
        stem = _round_width(12, 2.0)  # 24
        dims = [12, 24, 48, 96]
        blocks, cin = [_Stem(stem)], stem
        for d, depth in zip(dims, (1, 2, 5, 3)):
            cout = _round_width(d, 2.0)
            inner = int(2.25 * cout)
            blocks.append(_Stage(int(math.ceil(2.2 * depth)), cin, inner, cout))
            cin = cout
        kernel = (clip_len, int(math.ceil(crop / 32)), int(math.ceil(crop / 32)))
        blocks.append(_Head(cin, inner, kernel, n_cls))
        self.blocks = nn.ModuleList(blocks)

    def forward(self, x):
        for b in self.blocks:
            x = b(x)
        return x

    def features(self, x):
        """→ (trăsături 2048 mediate pe poziții, P(bătaie) a capului original), pentru capul antrenat de noi."""
        for b in self.blocks[:-1]:
            x = b(x)
        head = self.blocks[-1]
        z = head.pool(x)  # B,2048,t,h,w
        p = torch.softmax(head.proj(z.flatten(2).transpose(1, 2)), dim=-1).mean(1)[:, 1]
        return z.flatten(2).mean(2), p


# ---------- încărcare și inferență ----------

def _state_dict(path):
    # fișierul are metadate cu scalari numpy: îi permitem explicit, fără weights_only=False
    allowed = [np.dtype, np._core.multiarray.scalar, type(np.dtype("float64")), type(np.dtype("int64"))]
    with torch.serialization.safe_globals(allowed):
        ck = torch.load(path, map_location="cpu", weights_only=True)
    sd = ck.get("model", ck) if isinstance(ck, dict) else ck
    return {k.removeprefix("backbone."): v for k, v in sd.items()}


def _device():
    # pe NVIDIA e loc pe GPU lângă YOLO (11 ms vs ~96 ms pe CPU, aceleași probabilități); pe Mac rămâne CPU
    want = os.environ.get("VIOLENCE_DEVICE", "cuda" if torch.cuda.is_available() else "cpu").lower()
    if want == "cuda" and torch.cuda.is_available():
        return torch.device("cuda")
    if want == "mps" and torch.backends.mps.is_available():
        return torch.device("mps")
    return torch.device("cpu")


def _load():
    global _MODEL, _DEV
    if _MODEL is None:
        m = X3D()
        m.load_state_dict(_state_dict(WEIGHTS), strict=True)
        _DEV = _device()
        _MODEL = m.eval().to(_DEV)
    return _MODEL


def load_cpu():
    """O copie separată pe CPU (pentru extragerea de trăsături în procese paralele)."""
    m = X3D()
    m.load_state_dict(_state_dict(WEIGHTS), strict=True)
    return m.eval()


def preprocess(frames_bgr):
    """Listă de cadre BGR (orice mărime, orice număr) → tensor 1×3×16×224×224."""
    if len(frames_bgr) != T:  # modelul cere exact 16 cadre: eșantionare uniformă
        idx = np.linspace(0, len(frames_bgr) - 1, T).round().astype(int)
        frames_bgr = [frames_bgr[i] for i in idx]
    x = np.stack([cv2.resize(cv2.cvtColor(f, cv2.COLOR_BGR2RGB), (SIZE, SIZE), interpolation=cv2.INTER_LINEAR)
                  for f in frames_bgr]).astype(np.float32)
    x = (x / 255.0 - MEAN) / STD  # T,H,W,C
    return torch.from_numpy(x).permute(3, 0, 1, 2).unsqueeze(0).contiguous()


@torch.inference_mode()
def fight_prob(frames_bgr):
    """frames_bgr: 16 cadre BGR din ultimele ~3 s. Întoarce P(bătaie) în [0, 1]."""
    if not frames_bgr:
        return 0.0
    x = preprocess(frames_bgr)
    with _LOCK:
        m = _load()
        if _HEAD is None:
            return float(m(x.to(_DEV))[0, 1].item())
        f, _ = m.features(x.to(_DEV))
    z = ((f[0].float().cpu().numpy() - _HEAD["mu"]) / _HEAD["sd"]) @ _HEAD["w"] + _HEAD["b"]
    return float(1.0 / (1.0 + np.exp(-z)))
