"""Numărare mulțime densă — opțional, pornit cu --crowd.

Pe fiecare cameră, la câteva secunde: harta de densitate (CLIP-EBC ViT-B/16 NWPU; ZIP la cerere, vezi _get),
combinată cu casetele YOLO ale camerei (fuse) și netezită în timp (Smoother) -> cam.crowd_count, cam.crowd_map.
Combinația: cadru „de aproape” (harta ≈ YOLO) -> YOLO; mulțime (harta mult peste YOLO) -> harta. Motivul și
cifrele: eval/count_eval.py.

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
precalculate în models/clip_ebc_text.npy; greutățile se descarcă la prima rulare în models/hf
(sau cu scripts/get_crowd_models.py). Dacă ceva lipsește sau eșuează, camera rămâne cu numărătoarea YOLO.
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


# ---------------- ZIP (MobileNetV4, același autor, MIT) ----------------
# Yiming Ma et al., „ZIP: Scalable Crowd Counting via Zero-Inflated Poisson Modeling”,
# https://huggingface.co/Yiming-M/ZIP-T. Aici doar inferența: encoder timm + decoder ușor + capete
# „bin” și „pi” (probabilitatea de bloc gol); ieșirea = persoane pe bloc de 16×16 px.
ZIP_VARIANTS = {  # nume -> (repo, revizie, set de antrenare)
    "zip-t-shb": ("Yiming-M/ZIP-T", "bf86c151d4", "shb"),
    "zip-t-sha": ("Yiming-M/ZIP-T", "bf86c151d4", "sha"),
    "zip-t-nwpu": ("Yiming-M/ZIP-T", "bf86c151d4", "nwpu"),
    "zip-n-shb": ("Yiming-M/ZIP-N", "ab721f6c81", "shb"),
    "zip-n-nwpu": ("Yiming-M/ZIP-N", "ab721f6c81", "nwpu"),
}
ZIP_DEFAULT = "zip-t-nwpu"  # opțional (CROWD_MODEL): ~5× mai rapid decât CLIP-EBC, dar greșește mai des de aproape


def zip_file(variant):
    repo, rev, ds = ZIP_VARIANTS[variant]
    return repo, rev, f"checkpoints/{ds}/best_mae.pth"


def _build_zip(cfg):
    import timm
    import torch
    from torch import nn
    F = torch.nn.functional
    name = cfg["model_name"]
    light = name in ("mobilenetv4_conv_medium",)  # ZIP-T: blocuri „light”; ZIP-N/P: „lighter”

    class DS(nn.Module):  # convoluție separabilă: 3×3 pe canal + 1×1
        def __init__(s, i, o):
            super().__init__()
            s.depthwise = nn.Conv2d(i, i, 3, padding=1, groups=i, bias=False)
            s.pointwise = nn.Conv2d(i, o, 1, bias=False)

        def forward(s, x):
            return s.pointwise(s.depthwise(x))

    class Block(nn.Module):  # bloc rezidual (numele câmpurilor ca în checkpoint)
        def __init__(s, i, o):
            super().__init__()
            if light:
                s.conv1, s.norm1, s.conv2 = DS(i, o), nn.BatchNorm2d(o), DS(o, o)
            else:
                s.conv1, s.norm1 = nn.Conv2d(i, i, 3, padding=1, groups=i, bias=False), nn.BatchNorm2d(i)
                s.conv2 = nn.Conv2d(i, o, 1, bias=False)
            s.norm2 = nn.BatchNorm2d(o)
            s.downsample = nn.Sequential(nn.Conv2d(i, o, 1, bias=False), nn.BatchNorm2d(o)) if i != o else nn.Identity()

        def forward(s, x):
            y = torch.relu(s.norm1(s.conv1(x)))
            return torch.relu(s.norm2(s.conv2(y)) + s.downsample(x))

    class Wrap(nn.Module):  # doar pentru numele cheilor („.refine”)
        def __init__(s, m):
            super().__init__()
            s.refine = m

        def forward(s, x):
            return s.refine(x)

    blk = (lambda i, o: Wrap(Block(i, o))) if light else Block

    class Up(Wrap):  # mărire ×2, apoi bloc
        def forward(s, x):
            return s.refine(F.interpolate(x, scale_factor=2, mode="bilinear", align_corners=False))

    class Backbone(nn.Module):
        def __init__(s):
            super().__init__()
            s.encoder = timm.create_model(name, pretrained=False, features_only=True, out_indices=[-1])
            c, red = s.encoder.feature_info.channels()[-1], s.encoder.feature_info.reduction()[-1]
            ups = {red // 2: 1, red // 4: 2}[cfg["block_size"]]  # stride 32 -> blocul modelului (16 sau 8)
            s.refiner = Up(blk(c, 960)) if ups == 1 else nn.Sequential(Up(blk(c, 960)), Up(blk(960, 960)))
            s.decoder = nn.Sequential(blk(960, 480), blk(480, 240))

        def forward(s, x):
            return s.decoder(s.refiner(s.encoder(x)[0]))

    class Net(nn.Module):
        def __init__(s):
            super().__init__()
            nb = len(cfg["bins"])
            s.backbone = Backbone()
            s.bin_head, s.pi_head = nn.Conv2d(240, nb - 1, 1), nn.Conv2d(240, 2, 1)
            s.register_buffer("bin_centers", torch.tensor(cfg["bin_centers"], dtype=torch.float32).view(1, -1, 1, 1))

        def forward(s, x):  # -> (B, H/16, W/16) persoane pe bloc
            f = s.backbone(x)
            lam = (s.bin_head(f).softmax(1) * s.bin_centers[:, 1:]).sum(1)
            return s.pi_head(f).softmax(1)[:, 1] * lam

    return Net()


class ZipCounter:
    """Același contract ca Counter: count(bgr) -> (număr, hartă (H/16, W/16) cu persoane/bloc)."""

    def __init__(self, variant=ZIP_DEFAULT):
        import torch
        from huggingface_hub import hf_hub_download
        self.torch, self.variant = torch, variant
        self.dev = "cuda" if torch.cuda.is_available() else "mps" if torch.backends.mps.is_available() else "cpu"
        repo, rev, fn = zip_file(variant)
        try:
            path = hf_hub_download(repo, fn, revision=rev, cache_dir=CACHE, local_files_only=True)
        except Exception:  # încă nedescărcat (vezi scripts/get_crowd_models.py)
            path = hf_hub_download(repo, fn, revision=rev, cache_dir=CACHE)
        info = torch.load(path, map_location="cpu", weights_only=True)  # fără cod din fișier
        cfg = info["config"]
        self.min_side = max(448, int(cfg.get("input_size") or 448))  # ca în demo-ul autorului
        net = _build_zip(cfg)
        net.load_state_dict(info["weights"])
        self.net = net.to(self.dev).eval()
        self.lock = threading.Lock()
        self.mean = torch.tensor(MEAN, device=self.dev).view(1, 3, 1, 1)
        self.std = torch.tensor(STD, device=self.dev).view(1, 3, 1, 1)
        self.count(np.zeros((480, 640, 3), np.uint8))  # încălzire

    def count(self, bgr, max_w=1280):
        import cv2
        torch = self.torch
        h, w = bgr.shape[:2]
        r = min(1.0, max_w / w) if w > max_w else max(1.0, self.min_side / min(h, w))
        nw, nh = max(32, int(round(w * r / 32)) * 32), max(32, int(round(h * r / 32)) * 32)
        if (nw, nh) != (w, h):
            bgr = cv2.resize(bgr, (nw, nh), interpolation=cv2.INTER_AREA if r < 1 else cv2.INTER_CUBIC)
        with self.lock, torch.inference_mode():
            x = torch.from_numpy(np.ascontiguousarray(bgr[..., ::-1])).to(self.dev).permute(2, 0, 1)[None].float() / 255
            dm = self.net((x - self.mean) / self.std)[0].float().cpu().numpy()
        return float(dm.sum()), dm


FUSE_A, FUSE_B = 1.0, 5.0  # reglate în eval/count_eval.py (validare încrucișată pe SHA, SHB, sală, COCO)
SMOOTH_K = 3  # numărători la 3–4 s: mediana pe ~10 s
MODEL = "ebc"  # modelul de densitate implicit (vezi _get)


def fuse(dm, boxes, W=None, H=None, a=FUSE_A, b=FUSE_B):
    """Numărul de oameni din cadru, din harta de densitate dm (sau totalul ei) și casetele YOLO.

    Modelele de densitate sunt antrenate pe mulțimi văzute de departe: pe oameni de aproape și pe fundalul
    unei camere (cearceafuri, umbre) „văd” capete în plus, iar YOLO nu vede capetele mici dintr-o mulțime.
    Dacă harta nu numără mult peste YOLO (≤ a·YOLO + b), cadrul e „de aproape” și numără YOLO; altfel e
    mulțime și numără harta (dar niciodată sub YOLO). W, H: păstrate pentru apelurile vechi."""
    n_y, n_d = float(len(boxes)), float(np.sum(dm))
    if n_y and n_d <= a * n_y + b:
        return n_y
    return max(n_d, n_y)


class Smoother:
    """Netezirea numărătorii în timp: mediana ultimelor k valori (un cadru ciudat nu sare afișajul),
    opțional urmată de o medie exponențială."""

    def __init__(self, k=SMOOTH_K, ema=None):
        self.k, self.ema, self.h, self.v = k, ema, [], None

    def reset(self):
        self.h, self.v = [], None

    def __call__(self, n):
        self.h = (self.h + [float(n)])[-self.k:]
        m = float(np.median(self.h))
        self.v = m if self.ema is None or self.v is None else self.ema * m + (1 - self.ema) * self.v
        return self.v


_counter = None
_failed = False
_load_lock = threading.Lock()  # camerele live pornesc numărarea mai târziu: modelul se încarcă o singură dată


def _get():
    """Modelul de densitate: MODEL (sau variabila de mediu CROWD_MODEL), apoi CLIP-EBC; dacă nu merge niciunul,
    camerele rămân cu numărătoarea YOLO."""
    global _counter, _failed
    with _load_lock:
        if _counter is None and not _failed:
            want = os.environ.get("CROWD_MODEL", MODEL)
            for m in dict.fromkeys([want, "ebc"]):
                try:
                    t0 = time.time()
                    _counter = Counter() if m == "ebc" else ZipCounter(m)
                    print(f"crowd: {m} pe {_counter.dev} ({time.time() - t0:.0f}s)")
                    break
                except Exception as e:  # lipsă pachet (timm), fără greutăți, memorie
                    print(f"crowd: {m} indisponibil ({type(e).__name__}: {str(e)[:120]})")
            _failed = _counter is None
            if _failed:
                print("crowd: dezactivat, rămâne numărătoarea YOLO")
    return _counter


def _loop(cam, hz):
    c = _get()
    if c is None:
        return
    sm, scene = Smoother(), None
    while cam.running:
        t0 = time.time()
        fr = getattr(cam, "last_frame", None)
        # în pauză sau fără semnal cadrul e vechi: nu-l mai numărăm
        if fr is not None and cam.status == "live" and not getattr(cam, "paused", False):
            try:
                boxes = list(getattr(cam, "last_xyxy", None) or [])  # casetele YOLO ale ultimului cadru analizat
                n, dm = c.count(fr)
                key = (getattr(cam, "gen", 0), getattr(cam, "loop_n", 0), getattr(cam, "gap_n", 0))
                if key != scene:  # tăietură, clip reluat sau semnal revenit: istoricul nu mai contează
                    sm.reset()
                    scene = key
                n = fuse(dm, boxes)
                cam.crowd_count, cam.crowd_map = int(round(sm(n))), dm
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
