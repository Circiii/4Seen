# VEGHE: siguranța mulțimii la Beach, Please!

Live & Festivals · HACKSTAGE 2026. Cod scris integral la eveniment, pe 12.12.2026.

## Ideea (textul pentru prejurizare)

**Categoria:** Live & Festivals

**Ideea:** Un sistem de siguranță pentru festivaluri care observă problemele din mulțime înainte să devină urgențe. La Beach, Please! 2026 au fost 359 de cazuri medicale într-o zi. Cu camerele existente și Computer Vision vedem când cineva cade, o zonă se aglomerează sau izbucnește un conflict. Un model ML anticipează unde apar problemele, iar cea mai apropiată echipă primește locul exact și drumul cel mai rapid și eficient.

## Ce funcționează acum (real, testat)

| Componentă | Ce face | Stare |
|---|---|---|
| **CV pe cameră** (`cv.py`) | YOLO11m-pose + ByteTrack pe GPU. RTX 5070 Ti: ~30–39 FPS pe video, ~20 FPS pe webcam (limita camerei). | live |
| CĂDERE | Trunchi orizontal (unghi > 60°), corp întreg vizibil, timp la sol ≥ 3 s. Ignoră pe cine stă pe scaun (trunchi vertical) sau e prea aproape de cameră. Testat pe UR Fall (fall-05). | live |
| CONTRA-FLUX | Traiectorie împotriva sensului așteptat (sau a celui dominant, în modul `auto`), ≥ 1,2 s, corp întreg. | live |
| TURBULENȚĂ | Flux optic Farnebäck pe grilă 16×9. Presiune = densitate × varianța vitezei (Helbing 2007). Bază calibrată automat; alertă la ×3 față de normal timp de 2 s. | live |
| CONFLICT | Euristică pe pose: încheietura/glezna lui A intră rapid în corpul lui B, repetat. Slab în mosh pit, deci confirmat de om. | live (euristic) |
| **Confidențialitate** | Capul fiecărei persoane e pixelat în stream și în clipuri. Fără recunoaștere facială, ID-uri anonime pe sesiune. Se salvează doar clipul de 10 s al unei alerte. | live |
| **Dispecerat** (`app.py`) | Alege echipa potrivită (medic, securitate, steward) cu cel mai mic ETA. Dijkstra pe graful amplasamentului. Viteza pe fiecare alee vine din diagrama fundamentală Weidmann, v(ρ). Drumul tehnic și pit-ul ocolesc mulțimea. Arată și ruta naivă prin mulțime, cu timpul pierdut. | live |
| Realocare | Dacă echipa nu confirmă în 45 s sau apasă „Nu pot”, se trimite următoarea. | live |
| **Telefonul echipei** (`/echipa/M1`) | Vibrație și sunet, clip de 10 s din momentul detecției, ETA, traseu pe hartă, butoane PREIAU / AM AJUNS / REZOLVAT. | live |
| **Model ML de risc** (`risk.py`) | LightGBM (Poisson): cazuri medicale estimate pe zonă în următoarele 15 minute, plus prognoză pe 60 de minute. Factorii explicați prin SHAP (pred_contrib). | antrenat pe date sintetice calibrate |
| **Pre-poziționare** | Acoperire maximă greedy: zona cu vârf prognozat trebuie să aibă un medic la ≤ 2 min. Sistemul propune mutarea, omul apasă „Aprobă”. | live |
| **Jurnal de audit** | Fiecare detecție, alocare, confirmare și rezolvare, cu oră. KPI: detecție→alocare, ETA mediu, câștigul rutei. | live |

### Ce e simulat (o spunem deschis)

- **Harta** e o schemă orientativă a amplasamentului, nu harta oficială BP.
- **Densitatea zonelor fără cameră** vine din scenariul serii: ziua 3, caniculă, headliner la 23:00.
- **Modelul de risc** e antrenat pe 46.400 de rânduri sintetice (40 de zile simulate × 10 zone × la 5 minute).
  - Generatorul e calibrat pe cifre publice: ~180 de cazuri/zi în medie și ~360 în ziua de vârf (BP 2026: 359 într-o zi).
  - Multiplicatorii vin din literatură: căldură, densitate, alcool, oboseală, headliner (Arbon 2001; Milsten 2002; Scheers 2022).
  - Pe zilele de test: AUC 0,98 față de 0,95 la media pe oră, deviance −32%.
  - Cu fișele SAJ/ISU reale și vânzările cashless ale BP se reantrenează același cod.
- **Deplasarea echipelor** pe hartă e animată ×6. ETA-ul afișat e cel real.

### Ce NU face

- Nu numără oamenii într-o mulțime foarte densă; acolo YOLO nu mai vede indivizi.
- Nu „previne busculadele”. Dă alerta mai devreme și duce omul potrivit mai repede.

## Rulare

```powershell
cd veghe
.\.venv\Scripts\python app.py --cam cam1=videos\demo\scena.mp4:foh:off --cam cam2=videos\demo\multime.mp4:main:off --cam cam3=videos\demo\intrare.mp4:entr:off --cam cam4=videos\demo\cadere.mp4:camp:off
```

- Centrul de comandă: http://localhost:8765
- Telefonul medicului (în aceeași rețea Wi-Fi): butonul **Telefon** din bara de sus arată codul QR pentru `http://<IP-laptop>:8765/echipa/M1`.
- Alte echipe: M2, M3 (medici); S1, S2, S3 (securitate); W1, W2 (stewarzi).
- Formatul `--cam`: `id=sursă:zonă[:sens]`.
  - Sursa: `0` pentru webcam, sau o cale de video.
  - Zona: `foh`, `main`, `s2`, `barw`, `bare`, `food`, `entr`, `toilw`, `toile` sau `camp`.
  - Sensul: `right`, `left`, `up`, `down`, `auto` sau `off`.
- Parametri utili:
  - `--down 3`: secunde la sol până la alertă;
  - `--model yolo11s-pose.pt`: model mai rapid;
  - `--no-blur`: fără pixelare.
- Rezervă fără cameră: butonul **„Incident de test”**. Merge complet offline.
- Clipurile din `videos/demo/` nu sunt în repo (licențe Pexels / Mixkit, vezi `eval/SOURCES.md`); oricare video sau webcam (`0`) merge ca sursă.
- Ponderile modelului de bătăi (`models/rwf2000_r3d18.pth`, HF `Abdullahtahir11/rwf2000-violence-detection-3dresnet`) se descarcă separat; fără ele, conflictul folosește doar scheletul.

## Surse și licențe

| Sursă | Licență |
|---|---|
| Ultralytics YOLO11 | AGPL-3.0. Pentru produs: RF-DETR / RTMPose, Apache-2.0. |
| OpenCV | Apache-2.0 |
| LightGBM | MIT |
| FastAPI | MIT |
| imageio-ffmpeg | BSD |

Video-uri demo, folosite cu autor și licență:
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
