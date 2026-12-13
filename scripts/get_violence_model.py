"""Descarcă greutățile modelului video de bătăi în models/.

Implicit: X3D-M antrenat pe RWF-2000 (visionlab-ai/school-violence-detection-models, MIT, 12 MB).
Cu --r3d18: și 3D-ResNet-18 RWF-2000 (Abdullahtahir11/rwf2000-violence-detection-3dresnet, MIT, 398 MB),
folosit doar la comparația din eval/violence_eval.py.

    .venv/bin/python scripts/get_violence_model.py [--r3d18]
"""
from __future__ import annotations

import argparse
import hashlib
import os
import shutil
import sys

HERE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MODELS = os.path.join(HERE, "models")

# (repo, revizie fixată, fișier în repo, sha256, nume local)
X3D = ("visionlab-ai/school-violence-detection-models", "a744b6af7496f0cbfa4f0ba32acd46b65e52d4e1",
       "final/final_x3d_realtime.pt", "e833f69d110f167cad4a6c38d385564bdb2f6de63d246e45cb03ff9aa17f0349",
       "violence_x3d_m.pt")
R3D18 = ("Abdullahtahir11/rwf2000-violence-detection-3dresnet", "225c156c8a97f790bdb0ff6b8443a8d735225799",
         "rwf2000_best_model.pth", "4741ca1fc058dd82c1f0342d6dc8a7df49909c5e0fee045ac7d444d86d887df9",
         "violence_r3d18_rwf.pth")


def sha256(path):
    h = hashlib.sha256()
    with open(path, "rb") as f:
        for chunk in iter(lambda: f.read(1 << 20), b""):
            h.update(chunk)
    return h.hexdigest()


def fetch(spec):
    repo, rev, name, digest, local = spec
    dst = os.path.join(MODELS, local)
    if os.path.exists(dst) and sha256(dst) == digest:
        print(f"există deja: {dst}")
        return dst
    from huggingface_hub import hf_hub_download
    src = hf_hub_download(repo, name, revision=rev)
    got = sha256(src)
    if got != digest:  # fișierul nu e cel verificat: nu-l punem în models/
        sys.exit(f"sha256 greșit pentru {repo}/{name}: {got}")
    os.makedirs(MODELS, exist_ok=True)
    tmp = dst + ".part"
    shutil.copyfile(src, tmp)
    os.replace(tmp, dst)  # atomic: serverul nu vede niciodată un fișier pe jumătate
    print(f"salvat: {dst} ({os.path.getsize(dst) / 1e6:.1f} MB)")
    return dst


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("--r3d18", action="store_true", help="și modelul vechi 3D-ResNet-18, pentru comparație")
    args = ap.parse_args()
    fetch(X3D)
    if args.r3d18:
        fetch(R3D18)
