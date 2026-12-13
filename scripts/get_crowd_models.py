"""Descarcă ponderile pentru numărarea mulțimii (crowd.py) în models/hf.

  .venv/bin/python scripts/get_crowd_models.py            # CLIP-EBC (implicit) + ZIP-T NWPU (CROWD_MODEL=zip-t-nwpu)
  .venv/bin/python scripts/get_crowd_models.py --all      # și variantele ZIP comparate în eval/count_eval.py
  .venv/bin/python scripts/get_crowd_models.py --coco     # setul „coco” din eval/count_eval.py (~250 MB adnotări)

ZIP (Yiming Ma, MIT, https://huggingface.co/Yiming-M/ZIP-T): fișiere .pth cu configurație + ponderi;
crowd.py le citește cu torch.load(weights_only=True), deci nu rulează cod din fișier.
CLIP-EBC (același autor) se descarcă la prima rulare din crowd.py.
"""
from __future__ import annotations

import argparse
import os
import sys

HERE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, HERE)


def coco_set():
    """COCO val2017: imagini fără adnotări „crowd”, 1–30 persoane, mediana înălțimii casetelor ≥ 20% din cadru
    (oameni la câțiva metri, ca telefonul într-o sală); 30 / 50 / 50 / toate cu 1 / 2–4 / 5–9 / 10–30 persoane."""
    import collections
    import json
    import random
    import tempfile
    import urllib.request
    import zipfile
    import numpy as np
    out = os.path.join(HERE, "videos", "eval_data", "coco")
    os.makedirs(out, exist_ok=True)
    with tempfile.TemporaryDirectory() as tmp:
        z = os.path.join(tmp, "ann.zip")
        urllib.request.urlretrieve("http://images.cocodataset.org/annotations/annotations_trainval2017.zip", z)
        with zipfile.ZipFile(z) as f:
            d = json.loads(f.read("annotations/instances_val2017.json"))
    imgs = {i["id"]: i for i in d["images"]}
    per, crowd_ids = collections.defaultdict(list), set()
    for a in d["annotations"]:
        if a["category_id"] == 1:
            (crowd_ids.add(a["image_id"]) if a["iscrowd"] else per[a["image_id"]].append(a["bbox"]))
    cand = []
    for iid, bb in per.items():
        hs = np.array([b[3] for b in bb]) / imgs[iid]["height"]
        if iid not in crowd_ids and 1 <= len(bb) <= 30 and np.median(hs) >= 0.2:
            cand.append((iid, len(bb), float(np.median(hs))))
    random.seed(0)
    sel = []
    for lo, hi, k in [(1, 1, 30), (2, 4, 50), (5, 9, 50), (10, 30, 70)]:
        g = [c for c in cand if lo <= c[1] <= hi]
        random.shuffle(g)
        sel += g[:k]
    with open(os.path.join(out, "counts.csv"), "w") as f:
        f.write("name,count,med_h\n")
        for iid, n, mh in sel:
            name = imgs[iid]["file_name"]
            f.write(f"{name},{n},{mh:.3f}\n")
            if not os.path.exists(os.path.join(out, name)):
                urllib.request.urlretrieve(f"http://images.cocodataset.org/val2017/{name}", os.path.join(out, name))
    print(f"coco: {len(sel)} imagini în {out}")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--all", action="store_true")
    ap.add_argument("--coco", action="store_true", help="doar setul de evaluare COCO")
    a = ap.parse_args()
    if a.coco:
        return coco_set()
    from huggingface_hub import hf_hub_download
    import crowd
    want = list(crowd.ZIP_VARIANTS) if a.all else [crowd.ZIP_DEFAULT]
    for v in want:
        repo, rev, fn = crowd.zip_file(v)
        p = hf_hub_download(repo, fn, revision=rev, cache_dir=crowd.CACHE)
        print(f"{v}: {p} ({os.path.getsize(p) / 1e6:.0f} MB)")
    p = hf_hub_download(crowd.REPO, crowd.WEIGHTS, cache_dir=crowd.CACHE)
    print(f"clip-ebc: {p} ({os.path.getsize(p) / 1e6:.0f} MB)")


if __name__ == "__main__":
    main()
