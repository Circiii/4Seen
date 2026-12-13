# Surse clipuri reale (doar pentru demo)

În repo sunt doar cele 6 clipuri Beach, Please! folosite de `demo.sh`. `bp_albert_foh_2024.mp4` și `bp_lung_zi_2024.mp4` sunt recomprimate (H.264 crf 23), ca să încapă sub limita de 100 MB a GitHub.

Clipurile sunt taiate din videoclipuri YouTube descarcate in `videos/real/raw/`.
Format final: H.264, fara sunet, 30 fps, 1280x720, `+faststart`.

## scena.mp4 (18,5 s)
- URL: https://www.youtube.com/watch?v=Hj4SV-XPK7s
- Titlu: Travis Scott full set at @BEACHPLEASEfestival 2024
- Canal: VladInFrame
- Segment folosit: 10:41 - 10:59,5 din filmul original (cadru continuu, fara taieturi)
- Se vede: scena principala Beach, Please! noaptea, multime vazuta din spate, filmata din multime.
  Oamenii sunt mici si in siluete, deci detectorul vede putini.

## multime.mp4 (14,2 s)
- URL: https://www.youtube.com/watch?v=KquHku5AIAQ
- Titlu: Travis Scott - FE!N @Beach, Please! Costinesti. Romania. Gigantic Crowd
- Canal: Mircea Tanasoiu
- Segment folosit: 0:06 - 0:20 (cadru continuu, taieturi la 5,8 s si 20,4 s)
- Se vede: vedere larga peste multimea de la scena principala, noaptea, filmata de sus.
  Multimea este prea departe pentru detectorul de poze (0 persoane).

## intrare.mp4 (17 s)
- URL: https://www.youtube.com/watch?v=yWEwjXaiLI0
- Titlu: Crowds entering and leaving the Henley Regatta 2019
- Canal: pin ner
- Segment folosit: 0:00,3 - 0:17,3 (camera fixa, fara taieturi)
- Se vede: oameni care merg pe o alee la intrarea in zona evenimentului, ziua.
  Nu este festival de muzica (regata Henley, Marea Britanie), dar este singurul plan fix gasit cu oameni care trec printr-o intrare.

## cadere.mp4 (14 s)
- URL: https://www.youtube.com/watch?v=1vjS07heb7M
- Titlu: Girl Passes out at Buzz Beach ball concert (Kansas City 2012)
- Canal: Justin Rouse
- Segment folosit: 0:21 - 0:35,2 (fara textul scris peste imagine in original)
- Se vede: o fata care a lesinat in primul rand la concert este ridicata si scoasa de personalul de la eveniment, cu multime in jur.
  Camera este de tip GoPro, tinuta in mana. Fata nu ramane intinsa pe jos in cadru, deci nu este o cadere curata.

## Alte fisiere din raw/
Descarcate si respinse (taieturi rapide, logo, camera in miscare sau fara multime vizibila):
aftermovie Beach, Please! 2025, Yeat live oficial, Central Cee intrare pe scena, Lollapalooza 2 clipuri de stiri (elicopter),
Wireless 2015 gatecrash, si cateva clipuri cu fani lesinati vazute doar de pe scena.

## Clipuri noi Beach, Please! (camerele oficiale ale festivalului, 13 dec.)
Sursă: live-urile oficiale de pe canalul YouTube BEACH, PLEASE! Festival. Cameră fixă pe Main Stage, filmată între seturi.
Prelucrare: crop care scoate overlay-urile live-ului (countdown, logo), eticheta din mijloc pixelată, 1280x720, 30 fps, H.264, fără sunet.
Brut în `raw/bp/` (segmente 1080p60 descărcate doar pe intervalele de mai jos).

- `bp_multime_zi_2023.mp4` (101,8 s): https://www.youtube.com/watch?v=SVV9zSAFM8g (LIVE 2023, Ziua 3), 1:15:52–1:17:34. Ziua, scena și mulțime foarte densă, văzută de sus.
- `bp_scena_zi_2024.mp4` (116,9 s): https://www.youtube.com/watch?v=wj2SoLRTupQ (LIVE 2024, Ziua 4), 1:23:10–1:25:07. Ziua, Main Stage, mulțime în față.
- `bp_scena_zi2_2024.mp4` (119,6 s): același live, 1:25:30–1:27:30. Cadru puțin mai apropiat.
- `bp_scena_apus_2024.mp4` (91,6 s): https://www.youtube.com/watch?v=kL8GbUMtbng (LIVE 2024, Ziua 3), 3:54:06–3:55:38. Apus, mulțime densă.
- `bp_capete_2024.mp4` (33 s): același live, 4:04:39–4:05:12. Mulțime de aproape, de sus, seara.

## Clipuri apropiate BP (13 dec.)
Același brut ca mai sus (`raw/bp/`), crop 1280x720 fără scalare pe partea de jos a cadrului, ca oamenii să fie mari pentru detecția de schelet.
- `bp_aproape_2024.mp4` (120 s): wj2SoLRTupQ, 1:25:30–1:27:30. Rândurile din față și gardul; banda cu text din live e pixelată.
- `bp_aproape_2023.mp4` (102 s): SVV9zSAFM8g, 1:15:52–1:17:34. Mulțimea din stânga, de sus.

## Clipuri pentru alerte (seturi publice de cercetare, cameră fixă)
Lipite din clipuri scurte ale aceleiași camere: întâi calm, apoi incidentul. 1280x720, 30 fps, fără sunet.
- `alerta_bataie.mp4` (50,5 s): AIRTLab Violence Detection Dataset (Bianculli et al., Data in Brief 33, 2020, github.com/airtlab/A-Dataset-for-Automatic-Violence-Detection-in-Videos), cam2 (cameră fixă în colțul camerei). non-violent 2, 7, 8, 9, 10 (0–21,9 s), apoi violent 8, 9, 10, 11, 13 (de la 21,9 s). Licență: de verificat în repo înainte de prezentare publică; citare obligatorie.
- `alerta_cadere.mp4` (29,6 s): GMDCSA24 (Alam et al., 2024), licență MIT. Subject 2: ADL 11 (0–10 s, calm), apoi Fall 18 (la sol la ~20,3 s). Ultimul cadru e ținut 8 s, cu omul la sol. Alertă offline: CĂDERE la 24,2 s.
- `alerta_turbulenta.mp4` (27,4 s): Wikimedia Commons, „One Step Closer – Live in Philadelphia”, CC BY-SA 4.0. Mosh pit. Atenție: e filmat din mână de lângă scenă, nu e cameră fixă.
- `alerta_bataie_rwf.mp4` (35 s): RWF-2000 val (Cheng et al.), NonFight 0001, 0003, 0004, apoi Fight 0016, 0037, 0042, 0059 (de la 15 s). Licență: DOAR CERCETARE. Nu se arată public, deci nu intră în demo.

## Licențe (verificate 13 dec., 05:00)
- Clipurile BP (`bp_*`): live-uri de pe canalul oficial BEACH, PLEASE! Festival, licență YouTube standard. Imagini ale festivalului pentru care facem demo-ul; nu au o licență de reutilizare declarată.
- GMDCSA24 (`alerta_cadere`): MIT. Se poate arăta public, cu citare.
- AIRTLab (`alerta_bataie`): repo-ul GitHub nu are fișier de licență (API GitHub: license = null). Articolul (Data in Brief 2020) e CC BY 4.0, dar asta nu acoperă clipurile. Actori amatori, scene jucate, cu acord informat semnat. Licența clipurilor nu e declarată, deci arătarea publică e decizia echipei.
- One Step Closer, Philadelphia (`alerta_turbulenta`): Wikimedia Commons, CC BY-SA 4.0. Se poate arăta public, cu atribuire.
- RWF-2000 (`alerta_bataie_rwf`): doar cercetare. NU se arată public.
- Candidați nedescărcați: UMN (fugă în mulțime) nu are licență declarată nicăieri, doar set de cercetare; Monaco (canal YouTube „Crowd Safety Videos”), licență YouTube standard.

## Citări
- AIRTLab: M. Bianculli, N. Falcionelli, P. Sernani, S. Tomassini, P. Contardo, M. Lombardi, A. F. Dragoni, „A dataset for automatic violence detection in videos”, Data in Brief 33 (2020) 106587, doi:10.1016/j.dib.2020.106587. Date: github.com/airtlab/A-Dataset-for-Automatic-Violence-Detection-in-Videos.
- GMDCSA24: E. Alam, A. Sufian, P. Dutta, M. Leo, I. A. Hameed, „GMDCSA24: A Dataset for Human Fall Detection in Videos”, Data in Brief (2024). Licență MIT.
- UMN (dacă e folosit): „Unusual crowd activity dataset”, University of Minnesota, http://mha.cs.umn.edu/ (folosit în R. Mehran, A. Oyama, M. Shah, „Abnormal crowd behavior detection using social force model”, CVPR 2009).
- One Step Closer – Live in Philadelphia: Wikimedia Commons, CC BY-SA 4.0 (autorul, conform paginii fișierului).

## Clip lung BP (13 dec., 06:15)
- `bp_lung_zi_2024.mp4` (136,5 s în demo, din 239,5 s, un singur cadru continuu, fără tăieturi): https://www.youtube.com/watch?v=kL8GbUMtbng (LIVE: BEACH, PLEASE! FESTIVAL 2024 — DAY 3), 0:49:19–0:53:18. Camera fixă de pe Main Stage, ziua, mulțimea în față. Brut 1080p60 în `raw/bp/s7_zi24_lung.mp4`. Crop 1280x720 pe partea de jos (oamenii mari), banda de text din mijloc estompată, 30 fps, H.264, fără sunet. Pentru demo păstrăm doar secundele 103–239,5 (136,5 s): pe la secunda 98 mulțimea sare la un drop și, la 4 cadre/s, detecția poate da o turbulență falsă. Varianta întreagă: `bp_lung_zi_2024_full.mp4`.
- Căutare în 8 live-uri oficiale (2023–2026), după storyboard: acesta e cel mai lung cadru fix pe mulțime. Live-urile din 2025–2026 schimbă unghiul la câteva secunde.
- Test 4seen (port 8813, 1 cameră, --crowd, --area 300): 7–12 cadre/s, 130–160 de oameni în cadru, densitate 0,5 pers/m² (normal), turbulență ×2,5 (sub prag), 0 alerte pe toată bucla de 4 minute.

## Clipuri BP din seturile oficiale (13 dec., 09:00)
Sursă: canalul YouTube oficial BEACH, PLEASE! Festival, seturi „LIVE @ Beach, Please! (FULL)”. Brut 720p în `raw/bp/set_*.mp4`. Cadre selectate automat (YOLO: ≥12 persoane, fără persoană mare în prim-plan), apoi verificate vizual. Lipite în ordine, 1280x720, 30 fps, H.264 crf 20, fără sunet.
- `bp_ursaru_multime_2026.mp4` (82 s, 19 cadre): URSARU x MADATORRICELLI 2026, https://www.youtube.com/watch?v=JHxU-DS_rGc. Zi, mulțime densă la distanță medie.
- `bp_ursaru_scena_2026.mp4` (111 s, 23 cadre): același set, scena văzută din mulțime, același unghi.
- `bp_albert_turn_2024.mp4` (43 s, 11 cadre): AlbertNBN 2024, https://www.youtube.com/watch?v=p8GWdvYywU0. Mulțimea uriașă de sus, spre apus.
- `bp_albert_foh_2024.mp4` (183 s, 42 cadre): același set, scena văzută peste mulțime.
- `bp_albert_fata_2024.mp4` (145 s, 29 cadre): același set, rândurile din față la gard, oameni mari, mâini sus.
- `bp_yeat_2025.mp4` (76 s), `bp_yeat_2026.mp4` (69 s): Yeat – Flawlëss, LIVE @ Beach, Please! 2025 și 2026, primite de la echipă (fișiere locale). Noapte, dronă FPV peste mulțime, mosh pit. Doar scalate la 720p, fără sunet.
Test offline 4seen (cod 4seen-live, imgsz 640): 0 alerte pe toate 7, inclusiv la tăieturile de montaj. Mosh pit-urile din Yeat nu declanșează turbulența.
Persoane găsite de YOLO pose (640 / 1280 / 1920): ursaru_multime 11 / 24 / 55, albert_fata 10 / 15 / 16, lung_zi 13 / 22 / 24.
