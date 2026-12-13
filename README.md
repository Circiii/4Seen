# 4seen: siguranța mulțimii la Beach, Please!

Live & Festivals · HACKSTAGE 2026. Cod scris integral la eveniment, pe 12.12.2026.

4seen vede problemele din mulțime înainte să devină urgențe și duce cea mai apropiată echipă la locul exact. Nu este software oficial BP.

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
| Conflict | Euristică pe pose: încheietura/glezna lui A intră rapid în corpul lui B, repetat. Se adaugă modelul video de bătăi (X3D-M). Alerta cere un grup mic: cel mult 6 oameni urmăriți și cel mult 12 numărați în cadru, deci un mosh pit nu dă conflict. Confirmat de om. | live |
| Confidențialitate | Capul fiecărei persoane e pixelat în stream și în clipuri. Fără recunoaștere facială, ID-uri anonime pe sesiune. Se salvează doar clipul de 10 s al unei alerte. | live |
| Dispecerat (`app.py`) | Alege echipa potrivită (medic, securitate, steward) cu cel mai mic ETA. Dijkstra pe graful amplasamentului. Viteza pe fiecare alee vine din diagrama fundamentală Weidmann, v(ρ). Drumul tehnic și pit-ul ocolesc mulțimea. Arată și ruta naivă prin mulțime, cu timpul pierdut. | live |
| Realocare | Dacă echipa nu confirmă în 45 s sau apasă „Nu pot”, se trimite următoarea. | live |
| Telefonul echipei (`/echipa/M1`) | Vibrație și sunet, clip de 10 s din momentul detecției, ETA, traseu pe hartă, butoanele PREIAU / AM AJUNS / REZOLVAT / Nu pot. | live |
| Model ML de risc (`risk.py`) | LightGBM (Poisson): cazuri medicale estimate pe zonă în următoarele 15 minute, plus prognoză pe 60 de minute. Factorii explicați prin SHAP (pred_contrib). | antrenat pe date sintetice calibrate |
| Pre-poziționare | Acoperire maximă greedy: zona cu vârf prognozat trebuie să aibă un medic la ≤ 2 min. Sistemul propune mutarea, omul apasă „Aprobă”. | live |
| Jurnal de audit | Fiecare detecție, alocare, confirmare și rezolvare, cu oră. KPI: detecție→alocare, ETA mediu, câștigul rutei. | live |
| Descriere automată a cadrului (`--caption`) | O linie de text despre cadrul alertei, de la un model vizual local mic (Qwen3-VL-2B, Apache-2.0). Rulează pe laptop. | opțional |
| Numărare în mulțime densă (`--crowd`) | Estimează câți oameni sunt acolo unde YOLO nu mai vede indivizi (CLIP-EBC, MIT). Din număr și suprafața cadrului (`--area`) iese densitatea. | folosit în demo |

Cele două componente opționale pot lipsi din demo. Restul sistemului nu depinde de ele.

### Trasee de siguranță și evacuare (`sitegraph.py`, `evacuare.py`)

- **Ruta echipei ocolește incidentele.** Aleile din cercul de ~30 m din jurul unui incident deschis costă de 2,5 ori mai mult. Când apare un incident nou, echipa deja pe drum primește o rută nouă doar dacă e mai bună cu cel puțin 15 s (sau 15%). Pe hartă, în alertă și pe telefon scrie de ce: „ocolește conflictul din Mulțime Main Stage, pe la Intersecție Est”.
- **Cea mai apropiată nu e mereu cea mai rapidă.** Dacă echipa cea mai apropiată ar trebui să treacă prin mulțime, alerta spune asta cu cifre: „M3 e mai aproape (267 m), dar prin mulțime ar ajunge în 7:56”. Pe hartă, cele două rute au eticheta lor: „cel mai rapid” și „scurt, prin mulțime”.
- **Evacuare pe zone (butonul „Evacuare”).** Fiecare zonă primește una sau două ieșiri, cu procente, un text pentru ecranele LED și o instrucțiune pentru stewarzi. Timpul de golire = mersul (Weidmann) + coada la cel mai îngust punct, la 82 pers/m/min (Green Guide). Oamenii sunt împărțiți în grupuri de 1.000 și trimiși pe rând la ieșirea unde ar termina cel mai devreme. Zonele aflate într-un cerc de pericol ies pe altă parte. Calculul durează 1–4 ms și se reface la fiecare incident.
- **Cifrele sunt orientative.** Lățimile porților și ale aleilor sunt presupuse, iar două dintre ieșiri (camping, urgență Est) le-am pus noi și sunt marcate „urgență”. La scenariul serii (~131 mii de oameni) golirea durează ~36 min, cu blocajul la ieșirea din camping. Pentru 8 min (Green Guide) ar trebui ~200 m de ieșiri; schema are 65 m. Asta e o constatare pe o schemă, nu planul de evacuare al festivalului.

### Ce e simulat (o spunem deschis)

- Harta e pusă pe terenul Nibiru dintre Costinești și Tuzla, unde se ține Beach, Please! (OpenStreetMap). Zonele și scenele din interior sunt o amplasare orientativă, nu harta oficială BP. Imaginea din satelit e mai veche decât festivalul.
- Pozițiile echipelor pe hartă sunt simulate și în Live.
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

Demo-ul e un simulator cu șase camere: clipuri redate în buclă ca fluxuri live, analizate în timp real.

```powershell
cd Hackstage_SanFrancisco
.\.venv\Scripts\python app.py --crowd --cam cam1=videos\real\bp_scena_zi_2024.mp4:foh:off --area cam1=250 --cam cam2=videos\real\bp_multime_zi_2023.mp4:main:off --area cam2=400 --cam cam3=videos\real\alerta_turbulenta.mp4:foh:off --area cam3=60 --cam cam4=videos\real\alerta_cadere.mp4:camp:off --area cam4=20 --cam cam5=videos\real\alerta_bataie.mp4:barw:off --area cam5=20 --cam cam6=videos\real\bp_lung_zi_2024.mp4:main:off --area cam6=120
```

În Git Bash, aceleași șase camere pornesc cu `./demo.sh`.

- CAM1, CAM2 și CAM6: camerele oficiale Beach, Please! (fața scenei `foh`, mulțimea de la Main Stage `main`). Densitate și număr de oameni, fără alarme.
- CAM3 mosh pit (`foh`), CAM4 Camping (`camp`), CAM5 Bar Vest (`barw`): clipuri publice cu cameră fixă. Turbulența, căderea și conflictul pornesc singure din detecție, la fiecare buclă.
- CAM6: mulțimea de la Main Stage (`main`), Beach, Please! 2024, un cadru fix de peste 2 minute cu oamenii aproape.
- Clipurile nu sunt în repo. Sursele, citările și licențele sunt în `videos/real/SURSE.md`.
- Centrul de comandă: http://localhost:8765
- Telefonul medicului (în aceeași rețea Wi-Fi): butonul „Telefon” din bara de sus arată codul QR pentru `http://<IP-laptop>:8765/echipa/M1`.
- Alte echipe: M2, M3 (medici); S1, S2, S3 (securitate); W1, W2 (stewarzi).
- Formatul `--cam`: `id=sursă:zonă[:sens]`.
- `--area id=m²`: suprafața văzută de o cameră demo, din care se calculează densitatea (implicit 20 m²). Ex. `--area cam2=400` pentru un cadru larg peste mulțime.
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
- Ponderile modelului de bătăi: `models/violence_x3d_m.pt` (X3D-M, 12 MB, MIT, Hugging Face `visionlab-ai/school-violence-detection-models`). Se descarcă cu `.venv/bin/python scripts/get_violence_model.py`. Fără ele, conflictul folosește doar scheletul.
- Modelele de numărare a mulțimii (CLIP-EBC, opțional ZIP-T): `.venv/bin/python scripts/get_crowd_models.py`.
- Clasificatorul de cădere: `models/fall_lgbm.txt`. Se reface cu `scripts/get_eval_data.sh`, apoi `.venv/bin/python eval/detect_eval.py cache --sets urfd,gmd,crowd` și `.venv/bin/python scripts/train_fall.py`. Fără el, căderea folosește regulile geometrice. Cifre înainte/după: `eval/RESULTS_DETECTIE.md`.

## Mod Live: camera voastră

Comutatorul „Demo / Live” din bara de sus, sau `app.py --live` ca serverul să pornească direct în Live. În Live, clipurile demo se opresc și rămân doar camerele adăugate de voi. Totul se analizează pe loc: oameni în cadru, densitate, turbulență, sensul de mers, căderi, contra-flux, conflicte.

În Live nu se afișează nimic simulat:

- Densitatea și riscul unei zone vin doar de la camerele care o filmează acum. O zonă fără cameră apare „fără date” (`covered: false`, densitate `null`).
- Riscul în Live e o regulă pe ce măsoară camera: densitate (praguri Fruin: 2 / 3,5 / 5 pers./m²), turbulență, alerte din ultimele 15 minute. Modelul ML și prognoza pe o oră nu rulează în Live, pentru că au nevoie de vreme, program și vânzări, pe care nu le avem. Recomandările de pre-poziționare lipsesc din același motiv.
- Nu se pot crea incidente de test. Incidentele demo deschise se închid („anulat”) la trecerea în Live, iar echipele lor se eliberează.
- Ceasul e ora reală, nu ora scenariului.
- Echipele rămân, dar poziția lor pe hartă e animată pe ruta calculată (nu au GPS). Rutele prin zone fără cameră folosesc densitatea tipică a tipului de zonă, o presupunere fixă din plan.

Surse:

- **Telefonul ca cameră** (întârziere mică, doar Wi-Fi local): „Adaugă cameră” → „Telefon” → scanați codul QR. Pagina e pe HTTPS (portul serverului + 1, certificat generat local în `.certs/`), pentru că browserul dă acces la cameră doar pe HTTPS. La primul acces telefonul arată un avertisment de certificat: „Continuă”. Apoi „Pornește camera”.
- **Camera laptopului**: „Adaugă cameră” → „Laptop” (sau iPhone conectat ca webcam).
- **Link**: live de pe YouTube, cameră IP `rtsp://…` sau o aplicație de cameră IP pe telefon.
- Maximum 6 camere live pe hartă. Apăsați pe o cameră ca să o deschideți pe tot ecranul, cu datele ei; de acolo o și scoateți.

Link public (telefoane de oriunde, juriu):

- Serverul rămâne pe laptop, cu GPU-ul lui; `./public.sh` (necesită `brew install cloudflared`) deschide un tunel HTTPS Cloudflare către el și scrie adresa în `.public_url`. Codurile QR (camera telefonului, telefonul echipei) folosesc apoi adresa publică: merg de pe orice Wi-Fi sau de pe date mobile, cu certificat adevărat, fără avertisment.
- Centrul de comandă se deschide pe laptop la `http://localhost:8770`, fără tunel: imaginile camerelor nu mai fac drumul prin internet.
- Prin tunel telefonul trimite 10 cadre/s în loc de 15, ca Wi-Fi-ul sălii să ducă mai multe telefoane.
- Am ales tunelul în locul unui server în cloud: modelele (câțiva GB) și GPU-ul sunt deja pe laptop, iar planul gratuit ngrok are 1 GB și 20.000 de cereri pe lună, cât un singur telefon consumă în mai puțin de o oră. Link-ul se schimbă la fiecare pornire și nu are parolă: îl dați doar juriului.

Mai multe telefoane într-o sală:

- Fiecare telefon scanează același cod QR și primește un id scurt (`TEL65`). Dacă două telefoane nimeresc același id, al doilea își alege singur altul: telefonul trimite și o cheie aleatoare a lui (`dev`), așa că nu se mai dau afară unul pe altul.
- Telefoanele din aceeași zonă, neașezate pe hartă, se împart pe o elipsă în interiorul zonei, fiecare privind spre centru. Cu `PATCH /api/cams/{id}` (`pos`, `heading`) le puneți exact unde stau.
- Oamenii din zonă nu se numără de două ori: pentru fiecare cameră se eșantionează cadrul pe hartă și se vede câte conuri acoperă fiecare punct. Un om văzut de 2 camere contează o dată. Conuri separate: se adună; același loc văzut de toate: cât vede una. Densitatea zonei rămâne maximul dintre camere.
- iPhone: Safari nu deschide WebSocket securizat către certificatul local, chiar dacă pagina a fost acceptată. După două încercări eșuate, pagina trimite cadrele prin cereri HTTPS obișnuite (`POST /api/phone/{id}/frame`), care merg; în colț apare „HTTPS”. Pe Android rămâne WebSocket.
- Ecranul rămâne aprins (Wake Lock), iar dacă telefonul a oprit camera (ecran stins, alt app), ea repornește când reveniți în pagină.
- Toate locurile ocupate: un telefon nou ia locul celui care tace de cel mai mult timp (peste 1 minut), cu intrare în jurnal.
- Toate camerele împart un singur GPU și un singur model (`infer.py`): cadrele camerelor care așteaptă intră împreună într-un lot, în fp16, iar fiecare cameră își păstrează urmărirea ei (ByteTrack). Pe laptopul nostru (Apple M5 Pro, YOLO11m-pose, 640 px), 4 clipuri și 2 telefoane deodată: ~9 cadre analizate pe secundă fiecare (55 în total), față de ~4 (25 în total) când fiecare cameră trecea pe rând prin GPU. `FOURSEEN_BATCH=0` revine la varianta veche.

Calibrare (opțional, `POST /api/cams` la adăugare sau `PATCH /api/cams/{id}` oricând):

- `view_area_m2`: câți metri pătrați de teren cuprinde cadrul. Din el se calculează densitatea. Implicit 60 m² (telefon ținut spre mulțime); 25 m² aproape, 150 m² de sus.
- `pos: [x, y]` (metri pe hartă), `heading` (grade, 0 = est, în sensul acelor de ceasornic), `fov` (grade, implicit 65). Cu poziția setată, locul incidentului pe hartă se calculează din punctul din cadru. Fără ea, camera stă pe stâlpul zonei și incidentul apare în zona ei.
- Telefonul trimite aceleași valori în URL (`/ws/cam/{id}?zone=…&area=60&dev=…`, sau la `POST /api/phone/{id}/frame`). La reconectare nu suprascrie ce a schimbat operatorul.
- Contra-fluxul e oprit implicit pe camerele live: pe imagini reale, cu oameni în ambele sensuri, dă multe alarme false. Se pornește cu `direction`.

Calitatea alertelor pe imagini reale:

- Primele 2,5 s după conectare (sau după revenirea semnalului): fără alerte.
- Același tip de alertă din aceeași cameră: cel mult o dată la 30 s. Repetările se adună în incidentul deschis (`hits`).
- Cădere: persoana trebuie să stea la sol cel puțin 3 s (`--down`, se aplică și camerelor live).
- Fiecare incident are un scor `confidence` între 0 și 1. E un scor euristic (detector × postură × cât de bine se văd articulațiile), nu o probabilitate calibrată.

Omul decide, iar jurnalul păstrează tot:

- Pe un incident: confirmare (`/confirm`), fals pozitiv cu motiv (`/dismiss`, rămâne în istoric cu starea „fals pozitiv”, echipa se eliberează), închidere (`/resolve`), altă echipă (`/reassign`).
- Jurnalul evenimentului se completează doar prin adăugare, ca un jurnal SGSA: fiecare alertă, alocare, confirmare, refuz, decizie a operatorului, cameră adăugată, calibrată, ștearsă, semnal pierdut sau revenit și schimbare de mod, cu oră, cine și ce. Se descarcă din `/api/log.csv`; cu `--jurnal fisier.jsonl` se scrie și pe disc.

Robustețe: un telefon care nu mai trimite cadre valide 3 s devine „fără semnal” (cu intrare în jurnal) și revine singur când reîncepe să trimită. Cadrele stricate sau prea mari se ignoră și se numără (`bad_frames`).

## Interfața

Aplicația din `web/` e scrisă în React + TypeScript + Tailwind + shadcn/ui, construită cu Vite. Harta folosește MapLibre GL (react-map-gl), cu imagini din satelit Esri; iconițele sunt Phosphor, cifrele animate NumberFlow, animațiile Motion, fontul Figtree. Tab-urile animate și cardul de sticlă de pe hartă pornesc de la componente publice de pe 21st.dev (Animated Tabs, Glass Card).

Semnul 4seen (`web/src/components/logo.tsx`, și ca favicon) e un cerc subțire cu o curbă și un punct: curba e valul mării și vârful mulțimii din grafic, iar punctul de deasupra e momentul prevăzut, înainte să vină vârful. Împreună se citesc și ca un om cu brațele deschise.

Harta din satelit ocupă tot ecranul, iar peste ea stau carduri de sticlă:
- Bara de sus: „Hartă live”, „Camere” (toate camerele pe tot ecranul), „Echipe”, „Prognoză”, „Jurnal”. În dreapta: ora și modul, telefonul echipei M1 (cod QR), clopoțelul cu alertele deschise și meniul operatorului (viteza ceasului, „Resetează demo”).
- Sub titlu: „Incident de test” (în Demo) sau „Adaugă cameră” (în Live) și comutatorul „Demo / Live”.
- Stânga: echipele și camerele pe tipuri, starea lor, „Risc medical” (istoric, prognoză și motivele modelului) și „De urmărit”.
- Centru: harta cu zonele după risc, densitatea mulțimii, echipele, traseele și camerele cu unghiul de vedere; cardul echipei trimise; jos, legenda și „Prognoză pe zone” (pe zonă sau timpii de răspuns). În Live, zonele fără cameră apar „fără date”.
- Dreapta: „Alerte live”, grupate pe tipuri. Alerta deschisă are imaginea camerei, echipa sugerată și butoanele „Confirmă”, „Fals pozitiv”, „Realocă”, „Închide rezolvat”. Dedesubt, „Oameni în cadre”.
- Imaginea unei camere apare doar la cerere: hover pe cameră, „Camere”, „De urmărit” sau alerta. Se deschide pe tot ecranul, cu calibrarea cadrului.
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
| Figtree (font) | OFL |
| Barlow Condensed (font) | OFL |

Clipuri video:
- Simulatorul din demo: transmisiunile oficiale Beach, Please! de pe YouTube (doar pentru demo); GMDCSA24 (Alam et al., 2024, MIT) pentru cădere; *One Step Closer – Live in Philadelphia*, Wikimedia Commons, CC BY-SA 4.0, pentru mosh pit; AIRTLab Violence Detection Dataset (Bianculli et al., *Data in Brief* 33, 2020) pentru conflict. Detalii în `videos/real/SURSE.md`.
- Clipurile din evaluare vin de pe Pexels (Pexels License) și Mixkit (Mixkit Stock Video Free License), plus câteva din Wikimedia Commons și din seturi de cercetare. Autorul, sursa și licența fiecărui clip sunt în `eval/SOURCES.md`.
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
