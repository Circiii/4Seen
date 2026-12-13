# Detecția 4seen: înainte și după (13 dec.)

Toate cifrele sunt pe Mac (Apple M5 Pro, MPS), cu YOLO11m-pose + ByteTrack, la 10 cadre/s. Detecțiile sunt rulate o dată
și salvate, apoi logica din `cv.Camera` e rejucată pe ele cu ceas simulat, deci rezultatul nu depinde de cât de ocupată
e placa video. Reproducere: secțiunea „Cum refaceți cifrele”.

## Căderi (prioritatea 1)

Seturi: UR Fall cam0 (30 căderi, 40 activități zilnice), GMDCSA24 (79 căderi, 81 activități, 4 persoane, zi/noapte),
39 de clipuri de mulțime fără incidente (32 min). Alertă corectă = alertă CĂDERE cât persoana e la sol (±1 s).
Alarmă falsă = orice altă alertă.

„După” e validat încrucișat: modelul e antrenat fără setul pe care e testat (alte camere, alți oameni, altă cameră
de filmare). Pe mulțimi, jumătate din clipuri nu au fost văzute la antrenare.

| Set | Înainte (reguli geometrice) | După (reguli SAU clasificator, cu filtru de mișcare) |
|---|---|---|
| UR Fall: căderi detectate | 17/30 (57%) | **22/30 (73%)** |
| UR Fall: alarme false | 0 în 5,4 min | 0 |
| GMDCSA24: căderi detectate | 57/79 (72%) | **75/79 (95%)** |
| GMDCSA24: alarme false | 4 (0,26/min) | 4 (0,26/min) |
| Mulțimi: alarme de cădere | 0 în 32 min | 0 |
| Întârziere mediană (de la atingerea solului) | 3,7–4,0 s | 3,4–3,8 s |
| Clipul demo mk48071 | alertă la 4,1 s | 4,1 s |
| Cost pe cadru (11 persoane) | – | +0,6 ms (YOLO: ~29 ms) |

Test Live, cap-coadă: serverul pornit separat pe portul 8797, cu un telefon simulat (`scripts/phone_sim.py`, JPEG
960 px, 12 cadre/s pe WebSocket, ca telefonul real).

- mk48071: alertă după 5 s de la cădere. Două căderi GMDCSA24: după 4 s și 4,5 s.
- Analiză: 12 cadre/s pe un singur telefon.
- 0 alerte pe: om așezat pe jos, flotări, 4 clipuri de mulțime, 2 non-bătăi.

Ce s-a schimbat:

- **Clasificator „persoană la sol”**, LightGBM pe 73 de trăsături ale scheletului (`cv.pose_feats`). Pe lângă unghiuri și
  proporții, primește înălțimea casetei față de cât de înalt era același om în picioare și față de cât de înalt e un om
  în picioare pe acel rând al imaginii (dreaptă învățată din oamenii în picioare din cadru). Antrenat pe 30 419 detecții:
  UR Fall, GMDCSA24 și mulțimi ca negative. Model: `models/fall_lgbm.txt` (0,5 MB, nu e în git; vezi mai jos).
- **Reguli SAU clasificator.** Pe datele nevăzute dau aceleași cifre ca clasificatorul singur, dar pe clipul demo
  alerta vine la 4,1 s în loc de 8,8 s. Fără fișierul modelului, camera rămâne pe reguli, ca înainte.
- **Moștenirea urmei.** ByteTrack schimbă des ID-ul exact când omul cade. Urma nouă preia istoricul celei pierdute de
  lângă ea: de cât timp e la sol și înălțimea în picioare.
- **Filtru de mișcare.** Cât timp umerii urcă și coboară (abatere standard > 0,03 lungimi de corp în 2 s), alerta se
  amână, cel mult 10 s. Pe GMDCSA24 scoate 3 din 7 alarme false (flotările), fără nicio cădere pierdută.
- **Etichete GMDCSA24 reparate.** „Fall (FW)”, intervale fără „to”, căderi fără interval: 2 căderi apăreau
  greșit ca ratate.

Ce rămâne:

- **Alarme false:** flotări la cameră laterală, om așezat pe podea după exerciții, citit întins pe pat.
- **Căderi ratate:** persoana iese din cadru sau e pierdută de YOLO la sol (frecvent în UR Fall: căderea se termină la
  marginea de jos a cadrului). Mai sunt căderile de-a lungul axei camerei (corp foarte scurtat) și o cameră de noapte.
- **Clipul de leșin de la concert** (`videos/real/cadere.mp4`, CAM4 din demo) nu dă alertă în nicio variantă: fata e
  scoasă pe brațe peste gard și nu ajunge la sol. În demo e folosit „Incident de test”, cum scrie în DEMO.md.

Încercat și abandonat:

- Detecție pe cadru rotit cu 90° (pentru corpurile culcate): rezultate amestecate.
- Prag mai mic de detecție în ByteTrack (0,1), ca YOLO să nu piardă omul la sol: oprit neterminat, încărca placa
  video a serverului de demo.
- Clasificatorul singur, fără reguli: alertă mai târzie pe clipul demo.

## Densitate / numărare

Lucrul e făcut în `crowd.py`, cu `eval/count_eval.py`. MAE și eroare relativă; „după” e validat încrucișat.

| Set | Înainte (max între YOLO și CLIP-EBC) | După (`crowd.fuse`) |
|---|---|---|
| ShanghaiTech A (mulțimi foarte dense) | 71,1 / 15,2% | 71,1 / 15,2% |
| ShanghaiTech B (stradă) | 12,07 / 8,4% | 12,07 / 8,4% |
| Sală, GMDCSA24 (1 persoană) | 0,91 / 91% | **0,02 / 1,9%** |
| Sală, COCO (1–30 oameni) | 1,46 / 21,0% | 1,61 / 19,1% |
| Video sală, eroare pe cadru | 1,147 | **0,096** |

- **Regula:** dacă harta de densitate numără cel mult YOLO + 5, cadrul e „de aproape” și contează YOLO. Altfel contează
  harta, dar niciodată sub YOLO. Peste ea se aplică mediana ultimelor 3 numărători.
- **De ce:** CLIP-EBC vedea capete pe texturi și umbre, iar `max()` le ducea în densitate. În sala cu telefoane, unde
  se face testul Live, asta conta cel mai mult.
- **Clipurile demo:** același număr, dar salturile dintre numărători scad la jumătate (mulțime 157 → 78).
- **Live (port 8797):** clipul de mulțime dă 145–164 oameni la 960 px. Un singur om în cameră dă 1.
- **ZIP-T:** de ~5× mai rapid, dar mai slab de aproape (COCO 27,5%). Rămâne opțional, cu `CROWD_MODEL=zip-t-nwpu`.

## Conflict (bătaie)

Lucrul e făcut în `violence.py`, cu `eval/violence_eval.py`. RWF-2000 val întreg: 200 bătăi, 200 non-bătăi.

| | Înainte: 3D-ResNet-18, 3 s | După: X3D-M, 4 s |
|---|---|---|
| AUC pe fereastră | 0,957 | **0,965** |
| Recall / precizie, doar modelul (prag 0,8) | 0,66 / 0,96 | **0,73 / 0,97** |
| Secunde peste prag pe clipurile de festival | 8 | **0** |
| Timp pe evaluare, CPU | 1046 ms | **163 ms** |
| Greutăți | 398 MB | 12 MB (MIT) |

Live (port 8797):

- Bătăi RWF: 3 din 4 detectate, la 7–8 s.
- 0 alerte pe 2 non-bătăi, pe clipurile de scenă și intrare din demo și pe 2 mosh pit-uri.
- Primul mosh pit dădea și CONFLICT, la 3 s după turbulență. Acum conflictul nu se mai semnalează în 30 s după o
  alertă de turbulență pe aceeași cameră, pentru că turbulența acoperă deja incidentul.

Condițiile noi din `cv.py`:

- fereastra e de 4 s;
- o secundă contează doar cu P > 0,8 și cel mult 6 persoane în cadru;
- alerta cere 2 secunde la rând și doi oameni la mai puțin de 1,5 înălțimi de corp;
- lovitura pe schelet nu mai e obligatorie, pentru că rata majoritatea bătăilor.

Risc rămas: grupuri mici lipite (îmbrățișări, sărituri), pentru care nu avem clipuri de test. Conflictul rămâne „de
confirmat” de om.

## Turbulență și contra-flux

| | Înainte | După |
|---|---|---|
| Turbulență: alarme false pe mulțimi | 2 în 13,7 min (0,15/min), 19 clipuri | 1 în 32,3 min (0,03/min), 39 clipuri |
| Contra-flux (sens `auto`): alarme false | 4 (0,29/min), 19 clipuri | 0, 39 clipuri |
| Mosh pit (One Step Closer, Philadelphia) | nedetectat | turbulență la 9,8 s (Live: 10 s) |

- **Turbulența** folosește viteza raportată la înălțimea oamenilor, presiune doar lângă oamenii detectați, un nivel de
  referință absolut și cel puțin 3 celule vecine fierbinți.
- **Alarma rămasă** vine de la un GoPro ținut în mână, care se rotește. Camerele fixe nu au problema asta.
- **Contra-fluxul** `auto` cere ca sensul fluxului să fie stabil și ca cel puțin 3 oameni să meargă chiar în acel sens.
- **Nedetectate:** Moshing, Wall of Death și CCTV-ul de la Belgrad, pentru că YOLO vede sub 5 oameni și indicele nu se
  calculează. Poarta ar putea folosi numărătoarea mulțimii în loc de YOLO; neîncercat.

## Cum refaceți cifrele

```bash
scripts/get_eval_data.sh                                 # UR Fall, GMDCSA24, ShanghaiTech (nu intră în git)
.venv/bin/python eval/detect_eval.py cache --sets urfd,gmd,crowd,demo   # YOLO o dată pe clip (~40 min)
.venv/bin/python scripts/train_fall.py --thr 0.5         # validare încrucișată + models/fall_lgbm.txt
.venv/bin/python eval/detect_eval.py score --show        # căderi + alte alerte, pe toate seturile
.venv/bin/python eval/turb_eval.py score --variants base,final
.venv/bin/python scripts/get_crowd_models.py && .venv/bin/python eval/count_eval.py report --methods yolo,ebc
.venv/bin/python scripts/get_violence_model.py && .venv/bin/python eval/violence_eval.py report --thr 0.8
```

- **Rejucarea** se împarte pe nucleele procesorului (`EVAL_WORKERS`, implicit toate minus 3). Validarea încrucișată
  durează câteva minute în loc de peste 10.
- **Test Live fără telefon:** porniți un server separat (`app.py --port 8797 --https-port 0 --live`), apoi
  `scripts/phone_sim.py <clip> --port 8797 --zone s2`. Folosiți câte o zonă pe test: o a doua cădere în aceeași zonă
  intră în incidentul deja deschis.
