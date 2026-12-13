"""Descriere scurtă a alertei cu Qwen3-VL-2B (opțional, pornit cu --caption).

Modelul se încarcă o dată, într-un fir de fundal; dacă ceva lipsește sau eșuează,
describe() întoarce None și restul sistemului merge ca înainte.
"""
from __future__ import annotations

import io
import os
import re
import threading
import time

MODEL_ID = "Qwen/Qwen3-VL-2B-Instruct"
CACHE = os.path.join(os.path.dirname(os.path.abspath(__file__)), "models", "hf")
MAX_PIXELS = 512 * 1024  # ~0,5 MP

# Qwen 2B scrie român stricat și inventează detalii, deci cerem fapte în engleză, într-un format fix,
# iar propoziția românească o compunem noi din șablon.
# (tipul alertei nu intră în prompt: „a căzut” îl face să confirme căderea și în cadre normale)
PROMPT = ("Look at the image. Count the people clearly visible and give the posture of the most prominent "
          "person or group. Use only what is clearly visible; \"lying on the ground\" means a body horizontal "
          "on the floor. Answer in exactly this format and nothing else:\n"
          "people=<integer, or crowd if more than 10, or 0>\n"
          "posture=<one of: standing, walking, running, sitting, lying on the ground, crouching, "
          "in close physical contact, dancing, unclear>")
NUM = {1: "O persoană", 2: "Două persoane", 3: "Trei persoane", 4: "Patru persoane", 5: "Cinci persoane",
       6: "Șase persoane", 7: "Șapte persoane", 8: "Opt persoane", 9: "Nouă persoane", 10: "Zece persoane"}
# stare -> (singular, plural)
STARE = {"standing": ("stă în picioare", "stau în picioare"), "walking": ("merge", "merg"),
         "running": ("aleargă", "aleargă"), "sitting": ("stă jos", "stau jos"),
         "lying on the ground": ("este întinsă pe jos", "sunt întinse pe jos"),
         "crouching": ("stă pe vine", "stau pe vine"),
         "close physical contact": ("este în contact fizic strâns", "sunt în contact fizic strâns"),
         "dancing": ("dansează", "dansează")}

_M = {"model": None, "proc": None, "dev": None}
_ready = threading.Event()
_failed = threading.Event()
_started = threading.Lock()
_infer = threading.Lock()
_loading = False


def _load():
    try:
        import torch
        from PIL import Image
        from transformers import AutoProcessor, Qwen3VLForConditionalGeneration
        if torch.cuda.is_available():
            dev, dt, att = "cuda", torch.bfloat16, "sdpa"
        elif torch.backends.mps.is_available():
            dev, dt, att = "mps", torch.bfloat16, "eager"  # sdpa + bf16 dă text corupt pe MPS
        else:
            dev, dt, att = "cpu", torch.float32, "sdpa"
        t0 = time.time()
        proc = AutoProcessor.from_pretrained(MODEL_ID, cache_dir=CACHE, size={"shortest_edge": 64 * 28 * 28,
                                                                      "longest_edge": MAX_PIXELS})
        model = Qwen3VLForConditionalGeneration.from_pretrained(MODEL_ID, cache_dir=CACHE, dtype=dt,
                                                               attn_implementation=att).to(dev).eval()
        _M.update(model=model, proc=proc, dev=dev)
        _generate(Image.new("RGB", (640, 360), (90, 90, 90)))  # încălzire: prima rulare e lentă pe MPS
        print(f"caption: {MODEL_ID} pe {dev} ({time.time() - t0:.0f}s)")
        _ready.set()
    except Exception as e:  # lipsă pachet, fără greutăți, memorie insuficientă
        print(f"caption: dezactivat ({type(e).__name__}: {str(e)[:120]})")
        _failed.set()


def preload():
    """Pornește încărcarea în fundal (apelabil de mai multe ori)."""
    global _loading
    with _started:
        if _loading:
            return
        _loading = True
    threading.Thread(target=_load, daemon=True).start()


def loaded() -> bool:
    """True după ce modelul s-a încărcat sau a eșuat: numărarea mulțimii pornește abia atunci."""
    return _ready.is_set() or _failed.is_set()


def clean(text: str) -> str | None:
    """Din răspunsul „people/state” face propoziția românească (sau None dacă nu se vede clar)."""
    t = text.lower()
    m_p = re.search(r"people\W*([a-z0-9]+)", t)
    m_s = re.search(r"posture\W*([a-z ]+)", t)
    if not m_p or not m_s:
        return None
    p = m_p.group(1)
    st = next((v for k, v in STARE.items() if k in m_s.group(1)), None)
    if p == "none" or st is None:
        return "Nu se vede clar."
    if p == "crowd" or (p.isdigit() and int(p) > 10):
        return f"O mulțime de oameni {st[1]}."
    if not p.isdigit() or int(p) < 1:
        return "Nu se vede clar."
    n = int(p)
    return f"{NUM[n]} {st[0] if n == 1 else st[1]}."


def _generate(img) -> str:
    import torch
    msgs = [{"role": "user", "content": [{"type": "image", "image": img}, {"type": "text", "text": PROMPT}]}]
    with _infer, torch.inference_mode():
        m, proc = _M["model"], _M["proc"]
        inp = proc.apply_chat_template(msgs, tokenize=True, add_generation_prompt=True,
                                       return_dict=True, return_tensors="pt")
        inp.pop("token_type_ids", None)
        inp = inp.to(m.device)
        out = m.generate(**inp, max_new_tokens=24, do_sample=False)
        return proc.batch_decode(out[:, inp["input_ids"].shape[1]:], skip_special_tokens=True,
                                 clean_up_tokenization_spaces=False)[0]


def describe(jpeg_bytes, typ, zone_name, wait=300.0):
    """Descrierea în română a imaginii alertei, sau None. Blochează doar firul apelantului.
    typ și zone_name nu intră în prompt (ar influența răspunsul); rămân în semnătură pentru apelant."""
    try:
        preload()
        t0 = time.time()
        while not _ready.is_set():
            if _failed.is_set() or time.time() - t0 > wait:
                return None
            time.sleep(0.1)
        from PIL import Image
        img = Image.open(io.BytesIO(jpeg_bytes)).convert("RGB")
        txt = _generate(img)
        if os.environ.get("CAPTION_DEBUG"):
            print("caption raw:", repr(txt))
        return clean(txt)
    except Exception as e:
        print(f"caption: eroare ({type(e).__name__}: {str(e)[:120]})")
        return None
