# 4seen

Siguranța mulțimii la Beach, Please!, din camerele care există deja.

HACKSTAGE 2026 · Live & Festivals · cod scris integral la eveniment. Nu este software oficial BP.

La Beach, Please! 2026 au fost 359 de cazuri medicale într-o singură zi. 4seen urmărește camerele festivalului, vede când cineva cade, când izbucnește o bătaie sau când o zonă se aglomerează periculos, și trimite cea mai apropiată echipă pe drumul cel mai rapid.

## Cum funcționează

1. **Camera vede.** YOLO11 pose urmărește fiecare om și îi desenează scheletul. Fețele sunt pixelate, nu există recunoaștere facială.
2. **Modelele decid.** Un clasificator LightGBM recunoaște căderile, X3D recunoaște bătăile, iar fluxul optic măsoară turbulența mulțimii (Helbing). Brațele încrucișate în X înseamnă „am nevoie de ajutor”.
3. **Echipa pleacă.** Dispeceratul alege medicul, agentul de securitate sau stewardul cu cel mai mic timp de sosire. Ruta ocolește mulțimea densă și incidentele deschise.
4. **Omul confirmă.** Operatorul confirmă sau respinge fiecare alertă. Echipa primește pe telefon clipul de 10 s, traseul și butoanele PREIAU / AM AJUNS / REZOLVAT.

Pe lângă alerte, un model de risc estimează unde vor apărea cazuri medicale în următoarele 15 și 60 de minute și propune unde să stea echipele.

## Ce conține

| Modul | Rol |
|---|---|
| `cv.py`, `infer.py` | detecție pe camere: schelete, căderi, contra-flux, turbulență, semnal de ajutor |
| `violence.py` | detecția bătăilor pe clipuri video (X3D-M) |
| `crowd.py` | numărarea oamenilor în mulțimea densă (CLIP-EBC) |
| `risk.py` | prognoza riscului medical pe zone (LightGBM + SHAP) |
| `app.py`, `sitegraph.py` | server, dispecerat și rute pe harta festivalului |
| `evacuare.py` | plan de evacuare pe zone, cu timpi de golire |
| `web/` | interfața: hartă 3D, camere live, alerte, jurnal |

## Pornire rapidă

```bash
./demo.sh            # pornește demo-ul cu cele 6 camere Beach, Please!
./public.sh 8765     # opțional: link public HTTPS pentru juriu și telefoane
```

Apoi deschizi http://localhost:8765. Telefonul echipei se conectează scanând codul QR de pe butonul „Telefon”.

Pentru Windows, pașii compleți sunt în [RULARE-WINDOWS.md](RULARE-WINDOWS.md). Scenariul de prezentare este în [DEMO.md](DEMO.md).

## Moduri

- **Demo:** șase filmări Beach, Please! rulează în buclă ca fluxuri live. Butonul „Incident de test” simulează o alertă.
- **Live:** analizează doar camerele adăugate de voi (telefon, laptop, RTSP). Zonele fără cameră apar „fără date”, nimic nu e simulat.

## Rezultate măsurate

| Test | Rezultat |
|---|---|
| Căderi detectate | 11 din 19 clipuri |
| Alarme false pe clipurile din demo | 0 |
| Bătăi pe clipuri fără bătaie | 0 alarme din 12 |
| Viteză (RTX 5070 Ti, 6 camere) | ~13 cadre/s pe cameră |

Detaliile sunt în `eval/RESULTS.md`.

## Limite

- În mulțimea foarte densă YOLO nu mai vede fiecare om. Acolo `crowd.py` estimează numărul.
- Detecția bătăilor e slabă pe filmări regizate, de aceea conflictul rămâne „de confirmat” de operator.
- Modelul de risc e antrenat pe date sintetice, calibrate pe cifrele publice BP. Cu fișele medicale reale se reantrenează același cod.
- Harta zonelor este orientativă, nu harta oficială a festivalului.

## Licențe

YOLO11 (AGPL-3.0), OpenCV (Apache-2.0), LightGBM, FastAPI, React, Vite, Tailwind, shadcn/ui (MIT). Sursele clipurilor sunt în `videos/real/SURSE.md` și `eval/SOURCES.md`. Toate datele folosite sunt fictive sau sintetice (art. 9.5).
