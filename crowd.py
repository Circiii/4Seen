"""Numărare mulțime densă cu CLIP-EBC (ViT-B/16, NWPU) — opțional, pornit cu --crowd.

Model: Yiming Ma, „CLIP-EBC: CLIP Can Count Accurately through Enhanced Blockwise Classification”
(https://github.com/Yiming-M/CLIP-EBC, https://huggingface.co/Yiming-M/CLIP-EBC), licență MIT:

    MIT License — Copyright (c) 2024 Yiming Ma
    Permission is hereby granted, free of charge, to any person obtaining a copy of this software and
    associated documentation files (the "Software"), to deal in the Software without restriction,
    including without limitation the rights to use, copy, modify, merge, publish, distribute,
    sublicense, and/or sell copies of the Software ... The above copyright notice and this permission
    notice shall be included in all copies or substantial portions of the Software.
    THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND.

Aici e doar calea de inferență (encoder ViT + prompturi vizuale + decoder + clasificare pe blocuri 8×8 px),
rescrisă în PyTorch curent. Trăsăturile textului pentru cele 5 clase (0,1,2,3,≥4 persoane/bloc) sunt
precalculate în models/clip_ebc_text.npy; greutățile se descarcă la prima rulare în models/hf.
Dacă ceva lipsește sau eșuează, camera rămâne cu numărătoarea YOLO.
"""
from __future__ import annotations

import os
import threading
import time
from collections import OrderedDict

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
CACHE = os.path.join(HERE, "models", "hf")
TEXT = os.path.join(HERE, "models", "clip_ebc_text.npy")
REPO = "Yiming-M/CLIP-EBC"
WEIGHTS = "nwpu_weights/CLIP_EBC_ViT_B_16/model.safetensors"
ANCHORS = (0.0, 1.0, 2.0, 3.0, 4.21931)  # din config.json: numărul de persoane reprezentat de fiecare clasă
WIN, PATCH, NVPT, RED = 224, 16, 32, 8
MEAN, STD = (0.485, 0.456, 0.406), (0.229, 0.224, 0.225)


def _build():
    import torch
    from torch import nn

    class Block(nn.Module):
        def __init__(s, d=768, h=12):
            super().__init__()
            s.attn = nn.MultiheadAttention(d, h, batch_first=True)
            s.ln_1, s.ln_2 = nn.LayerNorm(d), nn.LayerNorm(d)
            s.mlp = nn.Sequential(OrderedDict(c_fc=nn.Linear(d, 4 * d), gelu=nn.Identity(), c_proj=nn.Linear(4 * d, d)))

        def forward(s, x):
            y = s.ln_1(x)
            x = x + s.attn(y, y, y, need_weights=False)[0]
            y = s.mlp.c_fc(s.ln_2(x))
            return x + s.mlp.c_proj(y * torch.sigmoid(1.702 * y))  # QuickGELU

    class Transformer(nn.Module):
        def __init__(s):
            super().__init__()
            s.resblocks = nn.ModuleList(Block() for _ in range(12))

    class Encoder(nn.Module):
        def __init__(s):
            super().__init__()
            s.conv1 = nn.Conv2d(3, 768, PATCH, PATCH, bias=False)
            s.class_embedding = nn.Parameter(torch.zeros(768))
            s.positional_embedding = nn.Parameter(torch.zeros(197, 768))
            s.ln_pre, s.ln_post = nn.LayerNorm(768), nn.LayerNorm(768)
            s.transformer = Transformer()

    class Basic(nn.Module):
        def __init__(s, c=768):
            super().__init__()
            s.conv1 = nn.Conv2d(c, c, 3, padding=1, bias=False)
            s.bn1 = nn.BatchNorm2d(c)
            s.conv2 = nn.Conv2d(c, c, 3, padding=1, bias=False)
            s.bn2 = nn.BatchNorm2d(c)

        def forward(s, x):
            y = torch.relu(s.bn1(s.conv1(x)))
            return torch.relu(s.bn2(s.conv2(y)) + x)

    class Net(nn.Module):
        def __init__(s):
            super().__init__()
            s.image_encoder = Encoder()
            s.image_decoder = nn.Sequential(Basic())
            s.projection = nn.Conv2d(768, 512, 1)
            s.logit_scale = nn.Parameter(torch.zeros(()))
            for i in range(12):
                setattr(s, f"vpt_{i}", nn.Parameter(torch.zeros(NVPT, 768)))
            s.register_buffer("text", torch.zeros(5, 512))
            s.register_buffer("anchors", torch.tensor(ANCHORS).view(1, 1, 1, 5), persistent=False)

        def forward(s, x):  # x: (B,3,224,224) normalizat -> (B,28,28) numărul de persoane pe bloc 8×8
            e = s.image_encoder
            B = x.shape[0]
            x = e.conv1(x).flatten(2).transpose(1, 2)
            x = torch.cat([e.class_embedding.expand(B, 1, -1), x], 1) + e.positional_embedding
            x = e.ln_pre(x)
            for i, blk in enumerate(e.transformer.resblocks):
                v = getattr(s, f"vpt_{i}").expand(B, -1, -1)
                x = blk(torch.cat([x[:, :1], v, x[:, 1:]], 1))
                x = torch.cat([x[:, :1], x[:, NVPT + 1:]], 1)
            x = e.ln_post(x)[:, 1:].transpose(1, 2).reshape(B, 768, WIN // PATCH, WIN // PATCH)
            x = torch.nn.functional.interpolate(x, scale_factor=PATCH / RED, mode="bilinear")
            x = s.projection(s.image_decoder(x)).permute(0, 2, 3, 1)
            x = torch.nn.functional.normalize(x, dim=-1)
            logits = s.logit_scale.exp() * x @ torch.nn.functional.normalize(s.text, dim=-1).t()
            return (logits.softmax(-1) * s.anchors).sum(-1)

    return Net()


class Counter:
    """Încarcă modelul o dată și numără pe un cadru BGR; thread-safe (un singur apel odată)."""

    def __init__(self):
        import torch
        from huggingface_hub import hf_hub_download
        from safetensors.torch import load_file
        self.torch = torch
        self.dev = "cuda" if torch.cuda.is_available() else "mps" if torch.backends.mps.is_available() else "cpu"
        path = hf_hub_download(REPO, WEIGHTS, cache_dir=CACHE)
        sd = {k[len("model."):]: v for k, v in load_file(path).items() if not k.startswith("model.text_encoder.")}
        sd["text"] = torch.from_numpy(np.load(TEXT))
        net = _build()
        net.load_state_dict(sd)
        self.net = net.to(self.dev).eval()
        self.lock = threading.Lock()
        self.mean = torch.tensor(MEAN, device=self.dev).view(1, 3, 1, 1)
        self.std = torch.tensor(STD, device=self.dev).view(1, 3, 1, 1)
        self.count(np.zeros((WIN, WIN, 3), np.uint8))  # încălzire

    def count(self, bgr, max_w=1280):
        """-> (număr total, hartă de densitate (H/8, W/8) cu persoane/bloc)."""
        torch, F = self.torch, self.torch.nn.functional
        h, w = bgr.shape[:2]
        if w > max_w:
            import cv2
            bgr = cv2.resize(bgr, (max_w, int(h * max_w / w)))
            h, w = bgr.shape[:2]
        h8, w8 = max(WIN, h - h % RED), max(WIN, w - w % RED)
        with self.lock, torch.inference_mode():
            x = torch.from_numpy(np.ascontiguousarray(bgr[..., ::-1])).to(self.dev).permute(2, 0, 1)[None].float() / 255
            if (h8, w8) != (h, w):
                x = F.interpolate(x, size=(h8, w8), mode="bilinear", align_corners=False)
            x = (x - self.mean) / self.std
            ys = sorted({min(i * WIN, h8 - WIN) for i in range(-(-(h8 - WIN) // WIN) + 1)})
            xs = sorted({min(j * WIN, w8 - WIN) for j in range(-(-(w8 - WIN) // WIN) + 1)})
            pos = [(y, xx) for y in ys for xx in xs]
            out = self.net(torch.cat([x[:, :, y:y + WIN, xx:xx + WIN] for y, xx in pos]))
            acc = torch.zeros(h8 // RED, w8 // RED, device=self.dev)
            cnt = torch.zeros_like(acc)
            for (y, xx), o in zip(pos, out):  # ferestrele care se suprapun se mediază
                acc[y // RED:(y + WIN) // RED, xx // RED:(xx + WIN) // RED] += o
                cnt[y // RED:(y + WIN) // RED, xx // RED:(xx + WIN) // RED] += 1
            dm = (acc / cnt).float().cpu().numpy()
        return float(dm.sum()), dm


_counter: Counter | None = None
_failed = False
_load_lock = threading.Lock()  # camerele live pornesc numărarea mai târziu: modelul se încarcă o singură dată


def _get():
    global _counter, _failed
    with _load_lock:
        if _counter is None and not _failed:
            try:
                t0 = time.time()
                _counter = Counter()
                print(f"crowd: CLIP-EBC ViT-B/16 pe {_counter.dev} ({time.time() - t0:.0f}s)")
            except Exception as e:  # lipsă pachet, fără greutăți, memorie
                _failed = True
                print(f"crowd: dezactivat ({type(e).__name__}: {str(e)[:120]})")
    return _counter


def _loop(cam, hz):
    c = _get()
    if c is None:
        return
    while cam.running:
        t0 = time.time()
        fr = getattr(cam, "last_frame", None)
        # în pauză sau fără semnal cadrul e vechi: nu-l mai numărăm
        if fr is not None and cam.status == "live" and not getattr(cam, "paused", False):
            try:
                n, dm = c.count(fr)
                cam.crowd_count, cam.crowd_map = int(round(n)), dm
            except Exception as e:
                print(f"crowd: eroare ({type(e).__name__}: {str(e)[:120]})")
                return
        time.sleep(max(0.0, 1.0 / hz - (time.time() - t0)))


def start(cameras, hz=2.0, after=None):
    """Un fir pe cameră (modelul e partajat); pornit după ce camerele au primul cadru
    (și după `after()`, dacă e dat — încărcările simultane de modele au blocat procesul pe Mac)."""
    def go():
        t0 = time.time()
        while time.time() - t0 < 120 and any(c.fps == 0 for c in cameras):
            time.sleep(1)
        while after and not after() and time.time() - t0 < 300:
            time.sleep(1)
        if _get() is None:
            return
        for cam in cameras:
            threading.Thread(target=_loop, args=(cam, hz), daemon=True).start()
    threading.Thread(target=go, daemon=True).start()
