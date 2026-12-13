#!/usr/bin/env bash
# Datele de evaluare și antrenare pentru detecție (nu sunt în repo; ajung în videos/eval_data/, ignorat de git).
#   UR Fall Detection (cam0, 30 căderi + 40 activități, etichete pe cadru) — Kwolek & Kepski, uz de cercetare
#   GMDCSA24 (4 subiecți, căderi + activități, intervale etichetate) — MIT
#   ShanghaiTech A/B, setul de test (numărare mulțime) — uz de cercetare
# Apoi:
#   .venv/bin/python eval/detect_eval.py cache      # detecțiile YOLO, o dată (~20 min pe M-series)
#   .venv/bin/python eval/detect_eval.py score      # recall căderi, alarme false/min, întârziere
#   .venv/bin/python scripts/train_fall.py          # clasificatorul „la sol” -> models/fall_lgbm.txt
set -euo pipefail
cd "$(dirname "$0")/.."
D=videos/eval_data
mkdir -p "$D/urfd" "$D/sht"

U=https://fenix.ur.edu.pl/~mkepski/ds/data
for f in urfall-cam0-falls.csv urfall-cam0-adls.csv; do
  [ -s "$D/urfd/$f" ] || curl -sfL -o "$D/urfd/$f" "$U/$f"
done
for i in $(seq -w 1 30); do [ -s "$D/urfd/fall-$i-cam0.mp4" ] || curl -sfL -o "$D/urfd/fall-$i-cam0.mp4" "$U/fall-$i-cam0.mp4"; done
for i in $(seq -w 1 40); do [ -s "$D/urfd/adl-$i-cam0.mp4" ] || curl -sfL -o "$D/urfd/adl-$i-cam0.mp4" "$U/adl-$i-cam0.mp4"; done

[ -d "$D/gmd/Subject 1" ] || git clone --depth 1 https://github.com/ekramalam/GMDCSA24-A-Dataset-for-Human-Fall-Detection-in-Videos.git "$D/gmd"

HF=https://huggingface.co/datasets/KTAEHWA/shanghaitech-crowd-counting/resolve/main/data
[ -s "$D/sht/A_test.parquet" ] || curl -sfL -o "$D/sht/A_test.parquet" "$HF/part_A_test_data-00000-of-00001-c5e0a32674388d67.parquet"
[ -s "$D/sht/B_test.parquet" ] || curl -sfL -o "$D/sht/B_test.parquet" "$HF/part_B_test_data-00000-of-00001-5fa64741044e9db4.parquet"
# imaginile + counts.csv din parquet (pyarrow doar pentru extragere, nu e în requirements)
for p in A B; do
  [ -s "$D/sht/$p/counts.csv" ] || uv run --quiet --with pyarrow --with pillow python -I - "$D/sht/${p}_test.parquet" "$D/sht/$p" <<'EOF'
import csv, io, os, sys
import pyarrow.parquet as pq
from PIL import Image
src, dst = sys.argv[1], sys.argv[2]
os.makedirs(dst, exist_ok=True)
rows = [("name", "count")]
for i, r in enumerate(pq.read_table(src).to_pylist()):
    img = r["image"]
    Image.open(io.BytesIO(img["bytes"] if isinstance(img, dict) else img)).convert("RGB").save(f"{dst}/{i:04d}.jpg", quality=95)
    rows.append((f"{i:04d}.jpg", r["count"]))
csv.writer(open(f"{dst}/counts.csv", "w")).writerows(rows)
EOF
done
echo "gata: $D"
