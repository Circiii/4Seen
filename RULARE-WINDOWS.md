# 4seen pe Windows cu placă NVIDIA

Ghid pentru a rula **tot 4seen pe laptopul tău**: serverul (detecția pe placa NVIDIA, cele 6 camere, alertele)
și linkul public prin Cloudflare. Laptopul tău devine backend-ul: centrul de comandă, telefoanele echipelor
și juriul se conectează toate la el, nu la Mac.

Durează ~20–30 min, cea mai mare parte e descărcarea.

Serverul de pe Mac e oprit: demo-ul rulează de acum doar la tine.

## Pe scurt

1. Instalezi Git for Windows, Python 3.12 și driverul NVIDIA la zi.
2. Clonezi repo-ul și faci mediul Python cu PyTorch pe CUDA (pașii 1–2).
3. Descarci modelele (pasul 3).
4. Dezarhivezi `4seen-clipuri.zip` primit de la Ștefan în `videos/real/` (pasul 4).
5. Pornești serverul: `./demo.sh` (pasul 5) și verifici http://localhost:8765.
6. Pornești linkul public: `./public.sh 8765` într-o a doua fereastră (pasul 6).
7. Trimiți linkul echipei, îl verifici de pe telefon și apeși „Resetează demo” înainte de prezentare.

## Ce îți trebuie

- Windows 10/11, placă NVIDIA RTX, driver la zi (verifică cu `nvidia-smi` în terminal)
- [Git for Windows](https://git-scm.com/download/win) (include Git Bash)
- [Python 3.12](https://www.python.org/downloads/release/python-3120/) (bifează „Add python.exe to PATH”)
- ~10 GB liberi
- Arhiva `4seen-clipuri.zip` (cele 6 clipuri Beach, Please!, ~430 MB), primită separat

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
videos/real/bp_albert_foh_2024.mp4
videos/real/bp_multime_zi_2023.mp4
videos/real/bp_albert_fata_2024.mp4
videos/real/bp_ursaru_scena_2026.mp4
videos/real/bp_ursaru_multime_2026.mp4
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
- toate camerele arată filmări Beach, Please!, cu numărul de oameni și densitatea;
- nu apare nicio alertă singură (corect: pe aceste filmări nu se întâmplă nimic). Alertele le dai din „Incident de test”.

Viteza camerelor se vede din terminal:

```bash
curl -s http://localhost:8765/api/init | .venv/Scripts/python -c "import json,sys; [print(k, v['fps']) for k,v in json.load(sys.stdin)['cams'].items()]"
```

Oprire: Ctrl+C în fereastra Git Bash.

## 6. Linkul public, de pe laptopul tău

Serverul din pasul 5 rămâne pornit. Instalează cloudflared, apoi deschide o **a doua** fereastră Git Bash, în folderul `4seen`:

```bash
winget install --id Cloudflare.cloudflared
./public.sh 8765
```

Scrie un link `https://….trycloudflare.com`. **Acesta e linkul 4seen de acum încolo**: duce direct la serverul de pe laptopul tău.

- Trimite-l echipei. Linkul vechi, de pe Mac, nu se mai folosește.
- Codurile QR din aplicație (telefonul echipei, camera telefonului) folosesc automat linkul nou și merg și pe date mobile.
- Pe laptop deschizi centrul de comandă la http://localhost:8765 (fără tunel, mai rapid). Pe alte dispozitive, prin link.
- Linkul e valabil cât timp ambele ferestre Git Bash rămân deschise. Dacă repornești `./public.sh`, linkul se schimbă și trebuie trimis din nou.
- Laptopul să stea conectat la priză, cu ecranul pornit și fără sleep.

Verifică de pe telefon, pe date mobile: deschide linkul și trebuie să vezi centrul de comandă cu camerele live.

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
| `./public.sh` nu scrie niciun link | verifică `cloudflared --version`; închide și redeschide Git Bash după instalare, ca să-l găsească |
| harta e neagră | așteaptă 5–10 s, se încarcă pe etape; dacă rămâne neagră, reîncarcă pagina |
