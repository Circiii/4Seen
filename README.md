# 4seen: siguranța mulțimii la Beach, Please!

Live & Festivals · HACKSTAGE 2026. Cod scris integral la eveniment, pe 12.12.2026.

4seen vede problemele din mulțime înainte să devină urgențe și duce cea mai apropiată echipă la locul exact. Culorile interfeței urmează paleta Beach, Please! (negru, verde neon, magenta, auriu). Nu este software oficial BP.

## Ideea (textul pentru prejurizare)

Categoria: Live & Festivals

Ideea: Un sistem de siguranță pentru festivaluri care observă problemele din mulțime înainte să devină urgențe. La Beach, Please! 2026 au fost 359 de cazuri medicale într-o zi. Cu camerele existente și Computer Vision vedem când cineva cade, o zonă se aglomerează sau izbucnește un conflict. Un model ML anticipează unde apar problemele, iar cea mai apropiată echipă primește locul exact și drumul cel mai rapid și eficient.

## Ce funcționează acum (real, testat)

| Componentă | Ce face | Stare |
|---|---|---|
| CV pe cameră (`cv.py`) | YOLO11m-pose + ByteTrack pe GPU. RTX 5070 Ti: ~30–39 FPS pe video, ~20 FPS pe webcam (limita camerei). | live |
| Cădere | Trunchi orizontal (unghi > 60°), corp întreg vizibil, timp la sol ≥ 3 s. Ignoră pe cine stă pe scaun (trunchi vertical) sau e prea aproape de cameră. Testat pe UR Fall (fall-05) și pe 19 clipuri (vezi „Rezultate verificate”). | live |
| Contra-flux | Traiectorie împotriva sensului așteptat (sau a celui dominant, în modul `auto`), ≥ 1,2 s, corp întreg. | live |
| Turbulență | Flux optic Farnebäck pe grilă 16×9. Presiune = densitate × varianța vitezei (Helbing 2007). Bază calibrată automat; alertă la ×3 față de normal timp de 2 s. | live |
| Conflict | Euristică pe pose: încheietura/glezna lui A intră rapid în corpul lui B, repetat. Dacă există ponderile modelului video de bătăi, se adaugă și acesta. Slab în mosh pit și pe filmări regizate, deci confirmat de om. | live (euristic) |
| Confidențialitate | Capul fiecărei persoane e pixelat în stream și în clipuri. Fără recunoaștere facială, ID-uri anonime pe sesiune. Se salvează doar clipul de 10 s al unei alerte. | live |
| Dispecerat (`app.py`) | Alege echipa potrivită (medic, securitate, steward) cu cel mai mic ETA. Dijkstra pe graful amplasamentului. Viteza pe fiecare alee vine din diagrama fundamentală Weidmann, v(ρ). Drumul tehnic și pit-ul ocolesc mulțimea. Arată și ruta naivă prin mulțime, cu timpul pierdut. | live |
| Realocare | Dacă echipa nu confirmă în 45 s sau apasă „Nu pot”, se trimite următoarea. | live |
| Telefonul echipei (`/echipa/M1`) | Vibrație și sunet, clip de 10 s din momentul detecției, ETA, traseu pe hartă, butoanele PREIAU / AM AJUNS / REZOLVAT / Nu pot. | live |
| Model ML de risc (`risk.py`) | LightGBM (Poisson): cazuri medicale estimate pe zonă în următoarele 15 minute, plus prognoză pe 60 de minute. Factorii explicați prin SHAP (pred_contrib). | antrenat pe date sintetice calibrate |
| Pre-poziționare | Acoperire maximă greedy: zona cu vârf prognozat trebuie să aibă un medic la ≤ 2 min. Sistemul propune mutarea, omul apasă „Aprobă”. | live |
| Jurnal de audit | Fiecare detecție, alocare, confirmare și rezolvare, cu oră. KPI: detecție→alocare, ETA mediu, câștigul rutei. | live |
| Descriere automată a cadrului (`--caption`) | O linie de text despre cadrul alertei, de la un model vizual local mic (Qwen3-VL-2B, Apache-2.0). Rulează pe laptop. | opțional |
| Numărare în mulțime densă (`--crowd`) | Estimează câți oameni sunt acolo unde YOLO nu mai vede indivizi (CLIP-EBC, MIT). | opțional, în lucru |

Cele două componente opționale pot lipsi din demo. Restul sistemului nu depinde de ele.

### Ce e simulat (o spunem deschis)

- Harta e o schemă orientativă a amplasamentului, nu harta oficială BP.
- Densitatea zonelor fără cameră vine din scenariul serii: ziua 3, caniculă, headliner la 23:00.
- Camerele din demo sunt clipuri reale de festival (Pexels / Mixkit), redate în buclă ca fluxuri live.
- Modelul de risc e antrenat pe 46.400 de rânduri sintetice (40 de zile simulate × 10 zone × la 5 minute).
  - Generatorul e calibrat pe cifre publice: ~180 de cazuri/zi în medie și ~360 în ziua de vârf (BP 2026: 359 într-o zi).
  - Multiplicatorii vin din literatură: căldură, densitate, alcool, oboseală, headliner (Arbon 2001; Milsten 2002; Scheers 2022).
  - Pe zilele de test: AUC 0,98 față de 0,95 la media pe oră, deviance −32%.
  - Cu fișele SAJ/ISU reale și vânzările cashless ale BP se reantrenează același cod.
- Deplasarea echipelor pe hartă e animată ×6. ETA-ul afișat e cel real.

### Ce NU face

- Nu numără oamenii într-o mulțime foarte densă; acolo YOLO nu mai vede indivizi. `--crowd` încearcă să acopere asta, dar e în lucru.
- Nu „previne busculadele”. Dă alerta mai devreme și duce omul potrivit mai repede.
- Nu recunoaște fiabil bătăile. Vezi mai jos.

## Rezultate verificate pe clipuri

Sursa: `eval/RESULTS.md` (script `eval_clips.py`). Clipurile rulează în timp real, în buclă, cu YOLO11m-pose + ByteTrack.

| Metrică | Rezultat |
|---|---|
| Căderi detectate | 11 din 19 clipuri |
| Alarme false pe clipurile din demo | 0 |
| Alarme false pe toate clipurile de mulțime | 7 în 11,1 min (~0,6/min) |
| Bătăi detectate | 2 din 20 clipuri; 0 alarme pe cele 12 clipuri RWF fără bătaie |

- Căderi ratate (8 din 19): clipuri de noapte, 640×480 sau cu corpul doar în parte în cadru.
- Cele 3 alarme de cădere pe clipuri fără cădere sunt pe două filmări regizate de luptă la sol, unde oamenii chiar sunt la sol.
- Din cele 7 alarme pe mulțimi, 6 sunt contra-flux în modul `auto` și una e turbulență. Patru dintre cele contra-flux vin de la poarta de intrare, unde fluxul merge în ambele sensuri; cu sensul `off` dispar. În demo sensul e `off`.
- Modelul video de bătăi e slab pe filmări regizate și nedeterminist: două detecții pe 20 de clipuri, iar la repetarea rulării niciuna nu s-a mai produs. De aceea conflictul rămâne „de confirmat” de om.
- Cu 3 fluxuri într-un proces, pe laptopul de demo: 12–17 FPS pe flux.

## Rulare

Demo cu patru camere din filmări reale de festival:

```powershell
cd Hackstage_SanFrancisco
.\.venv\Scripts\python app.py --crowd --cam cam1=videos\real\scena.mp4:foh:off --cam cam2=videos\real\multime.mp4:main:off --cam cam3=videos\real\intrare.mp4:entr:off --cam cam4=videos\real\cadere.mp4:s2:off
```

În Git Bash, aceleași patru camere pornesc cu `./demo.sh`.

- CAM1 fața scenei (`foh`), CAM2 mulțimea de la Main Stage (`main`), CAM3 intrare (`entr`), CAM4 Scena 2 (`s2`).
- Centrul de comandă: http://localhost:8765
- Telefonul medicului (în aceeași rețea Wi-Fi): butonul „Telefon” din bara de sus arată codul QR pentru `http://<IP-laptop>:8765/echipa/M1`.
- Alte echipe: M2, M3 (medici); S1, S2, S3 (securitate); W1, W2 (stewarzi).
- Formatul `--cam`: `id=sursă:zonă[:sens]`.
  - Sursa: `0` pentru webcam, sau o cale de video.
  - Zona: `foh`, `main`, `s2`, `barw`, `bare`, `food`, `entr`, `toilw`, `toile` sau `camp`.
  - Sensul: `right`, `left`, `up`, `down`, `auto` sau `off`.
- Parametri utili:
  - `--port 8770`: alt port (necesar în modul dev, vezi mai jos);
  - `--down 3`: secunde la sol până la alertă;
  - `--model yolo11s-pose.pt`: model mai rapid;
  - `--no-blur`: fără pixelare;
  - `--caption`, `--crowd`: componentele opționale din tabel.
- Rezervă fără cameră: butonul „Incident de test” din bara de sus. Merge complet offline.

Ce nu e în repo:

- Clipurile din `videos/real/` (filmări de pe YouTube, doar pentru demo; sursele în `videos/real/SURSE.md`). Orice video sau webcam (`0`) merge ca sursă.
- Ponderile modelului de bătăi: `models/rwf2000_r3d18.pth`, de pe Hugging Face, `Abdullahtahir11/rwf2000-violence-detection-3dresnet`. Se descarcă separat. Fără ele, conflictul folosește doar scheletul.

## Mod Live: camera voastră

Comutatorul „Demo / Live” din bara de sus. În Live, clipurile demo se opresc și rămân doar camerele adăugate de voi; incidentele de test și viteza ceasului dispar. Totul se analizează pe loc: oameni în cadru, densitate, turbulență, sensul de mers, căderi, contra-flux, conflicte.

- **Telefonul ca cameră** (întârziere mică, doar Wi-Fi local): „Adaugă cameră” → „Telefon” → scanați codul QR. Pagina e pe HTTPS (portul serverului + 1, certificat generat local în `.certs/`), pentru că browserul dă acces la cameră doar pe HTTPS. La primul acces telefonul arată un avertisment de certificat: „Continuă”. Apoi „Pornește camera”.
- **Camera laptopului**: „Adaugă cameră” → „Laptop” (sau iPhone conectat ca webcam).
- **Link**: live de pe YouTube, cameră IP `rtsp://…` sau o aplicație de cameră IP pe telefon.
- Maximum 4 camere pe hartă. Apăsați pe o cameră ca să vedeți datele ei în panoul din dreapta; de acolo o și scoateți.

## Interfața

Aplicația din `web/` e scrisă în React + TypeScript + Tailwind + shadcn/ui, construită cu Vite.

- Bara de sus: „Demo / Live”, „Acum / Următoarea oră”, „Incident de test” (în Demo), „Adaugă cameră” (în Live), „Telefon” (codul QR pentru telefonul lui M1), „Jurnal”.
- Harta: fiecare cameră stă în colțul cel mai apropiat de locul ei, legată cu o linie. Panoul din dreapta arată, pe rând: incidentul activ și echipele, datele unei camere sau prognoza.
- Build-ul e în `static/app/` și este inclus în repo. FastAPI îl servește la `/`, `/echipa/{id}` și `/camera`. Laptopul de demo nu are nevoie de Node.
- Rebuild după orice schimbare în `web/`:

```powershell
cd web
npm install
npm run build
```

- Mod dev, cu reîncărcare la salvare:
  1. Pornește serverul Python pe portul 8770: `.\.venv\Scripts\python app.py --port 8770 --cam ...`
  2. În `web/`, rulează `npm run dev`.
  3. Deschide http://localhost:5173. Vite trimite `/api`, `/ws`, `/stream`, `/snap`, `/qr.svg` și `/static/clips` către `localhost:8770` (vezi `web/vite.config.ts`).

## Surse și licențe

| Sursă | Licență |
|---|---|
| Ultralytics YOLO11 | AGPL-3.0. Pentru produs: RF-DETR / RTMPose, Apache-2.0. |
| OpenCV | Apache-2.0 |
| LightGBM | MIT |
| FastAPI | MIT |
| imageio-ffmpeg | BSD |
| Qwen3-VL-2B (opțional) | Apache-2.0 |
| CLIP-EBC (opțional) | MIT |
| React | MIT |
| Vite | MIT |
| Tailwind CSS | MIT |
| shadcn/ui | MIT |
| Radix UI | MIT |
| Motion | MIT |
| Recharts | MIT |
| Lucide | ISC |
| Geist (font) | OFL |
| Barlow Condensed (font) | OFL |

Clipuri video:
- Clipurile din demo și din evaluare vin de pe Pexels (Pexels License) și Mixkit (Mixkit Stock Video Free License), plus câteva din Wikimedia Commons și din seturi de cercetare. Autorul, sursa și licența fiecărui clip sunt în `eval/SOURCES.md`.
- *Johannesburg Pride 2013*, Wikimedia Commons, CC BY-SA 4.0;
- *Crowd chanting… Girls Frontline Music Carnival*, Wikimedia Commons, CC BY-SA 4.0;
- UR Fall Detection Dataset (Kępski & Kwolek), uz academic, doar pentru test.

Referințe:
- Helbing, Johansson & Al-Abideen 2007, *Dynamics of crowd disasters* (Hajj 2006);
- Weidmann 1993 (diagrama fundamentală);
- Arbon 2001 și Milsten 2002 (prezentări medicale la evenimente de masă);
- decretul francez 2023-828 (VSA, Paris 2024: 8 tipuri de evenimente, fără recunoaștere facială).

Cercetarea completă (metode, dataseturi, licențe) e în raportul echipei.

Datele folosite sunt fictive sau sintetice (art. 9.5).
