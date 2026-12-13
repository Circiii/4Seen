# 4seen pe Windows cu placă NVIDIA

Ghid pentru a rula demo-ul (6 camere, Beach, Please! + incidente) pe un laptop Windows cu placă NVIDIA.
Durează ~20–30 min, cea mai mare parte e descărcarea.

## Ce îți trebuie

- Windows 10/11, placă NVIDIA RTX, driver la zi (verifică cu `nvidia-smi` în terminal)
- [Git for Windows](https://git-scm.com/download/win) (include Git Bash)
- [Python 3.12](https://www.python.org/downloads/release/python-3120/) (bifează „Add python.exe to PATH”)
- ~10 GB liberi
- Arhiva `4seen-clipuri.zip` (cele 6 clipuri, ~224 MB), primită separat

Toate comenzile de mai jos se dau în **Git Bash**.

## 1. Codul

```bash
git clone https://github.com/Circiii/Hackstage_SanFrancisco.git 4seen
cd 4seen
git pull origin main
```

Dacă ai deja repo-ul: `git checkout main && git pull`.

## 2. Mediul Python, cu PyTorch pe CUDA

```bash
py -3.12 -m venv .venv
.venv/Scripts/python -m pip install --upgrade pip
.venv/Scripts/python -m pip install torch==2.11.0 torchvision==0.26.0 --index-url https://download.pytorch.org/whl/cu128
.venv/Scripts/python -m pip install -r requirements.txt
```

Verifică că PyTorch vede placa (trebuie să scrie `True` și numele plăcii):

```bash
.venv/Scripts/python -c "import torch; print(torch.cuda.is_available(), torch.cuda.get_device_name(0))"
```

Dacă scrie `False`, PyTorch s-a instalat fără CUDA: rulează din nou prima comandă `pip install torch...` cu `--force-reinstall`.

## 3. Modelele

```bash
.venv/Scripts/python scripts/get_violence_model.py
.venv/Scripts/python scripts/get_crowd_models.py
```

Modelul de schelete (`yolo11m-pose.pt`) se descarcă singur la prima pornire.

## 4. Clipurile

Dezarhivează `4seen-clipuri.zip` în `videos/real/`, ca să ai:

```
videos/real/bp_scena_zi_2024.mp4
videos/real/bp_multime_zi_2023.mp4
videos/real/alerta_turbulenta.mp4
videos/real/alerta_cadere.mp4
videos/real/alerta_bataie.mp4
videos/real/bp_lung_zi_2024.mp4
videos/real/SURSE.md
```

## 5. Pornire

```bash
./demo.sh
```

Prima pornire durează 1–2 minute (încarcă modelele). Apoi deschide **http://localhost:8765** în Chrome sau Edge, pe tot ecranul (F11).

Verificări rapide:
- toate cele 6 camere apar „Live”;
- CAM1, CAM2 și CAM6 arată mulțimea de la Beach, Please! cu numărul de oameni;
- în primul minut vin singure alertele de Turbulență (CAM3), Conflict (CAM5) și Cădere (CAM4).

Viteza camerelor se vede din terminal:

```bash
curl -s http://localhost:8765/api/init | .venv/Scripts/python -c "import json,sys; [print(k, v['fps']) for k,v in json.load(sys.stdin)['cams'].items()]"
```

Oprire: Ctrl+C în fereastra Git Bash.

## 6. Link public pentru telefoane (opțional)

Instalează cloudflared, apoi deschide o **a doua** fereastră Git Bash, în folderul `4seen`:

```bash
winget install --id Cloudflare.cloudflared
./public.sh 8765
```

Scrie un link `https://….trycloudflare.com`. Codurile QR din aplicație (telefonul echipei, camera telefonului) îl folosesc automat, merg și pe date mobile.
Centrul de comandă rămâne deschis pe laptop la http://localhost:8765.

## În timpul demo-ului

- Ține deschisă o singură pagină 4seen pe laptop și închide aplicațiile grele.
- Apasă „Resetează demo” (meniul operatorului, dreapta sus) chiar înainte de prezentare.
- Fereastra mare a unei camere ține-o deschisă doar câteva secunde, pentru că încetinește celelalte camere.
- Pașii prezentării sunt în `DEMO.md`.

## Probleme

| Simptom | Ce faci |
|---|---|
| `torch.cuda.is_available()` dă `False` | reinstalează torch cu linia `--index-url .../cu128` și `--force-reinstall`; actualizează driverul NVIDIA |
| „Address already in use” | alt server e pe 8765: `./demo.sh --port 8770` și deschide http://localhost:8770 |
| o cameră apare „Fără semnal” | clipul lipsește sau are alt nume în `videos/real/` |
| harta e neagră | așteaptă 5–10 s, se încarcă pe etape; dacă rămâne neagră, reîncarcă pagina |
