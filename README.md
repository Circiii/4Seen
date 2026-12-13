# 4seen

**Vede urgența din mulțime înainte să devină tragedie, pe camerele pe care festivalul le are deja.**

HACKSTAGE 2026 · Live & Festivals · cod scris integral la eveniment. Nu este software oficial BP.

### ▶ [Deschide demo-ul live](https://texts-paint-merger-trace.trycloudflare.com)

> **Notă:** linkul de demo din submisie (`telecommunications-studios-lambda-textiles.trycloudflare.com`) nu mai funcționează. Tunelul Cloudflare care expune serverul de pe laptop s-a resetat, iar tunelurile rapide primesc la fiecare pornire o adresă nouă, aleatorie. Aplicația și codul sunt aceleași; demo-ul live e acum la https://texts-paint-merger-trace.trycloudflare.com.

Centrul de comandă rulează acum, cu șase camere Beach, Please! analizate în timp real pe GPU. Apasă „Incident de test” ca să vezi tot lanțul: detecție, alocarea echipei, ruta pe hartă și alerta pe telefonul medicului.

La Beach, Please! 2026 au fost 359 de cazuri medicale într-o singură zi. Azi, un om căzut în mulțime e găsit când îl observă cineva. 4seen îl găsește în câteva secunde: analizează fiecare cameră în timp real, detectează căderi, bătăi, aglomerări periculoase și semnale de ajutor, apoi trimite cea mai apropiată echipă pe drumul cel mai rapid, ocolind mulțimea.

Rulează local, pe un singur laptop cu GPU, fără cloud și fără recunoaștere facială.

## Cum funcționează

1. **Camera vede.** YOLO11 pose urmărește fiecare om și îi construiește scheletul în timp real. Fețele sunt pixelate din prima clipă.
2. **AI-ul înțelege.** Un clasificator LightGBM antrenat de noi recunoaște căderile, un model video X3D recunoaște bătăile, iar fluxul optic măsoară presiunea mulțimii după modelul Helbing (dezastrul de la Hajj, 2006). Brațele încrucișate în X înseamnă „am nevoie de ajutor”.
3. **Echipa pleacă.** Dispeceratul alege medicul, agentul sau stewardul cu cel mai mic timp de sosire. Rutele folosesc viteza reală de mers prin mulțime (Weidmann) și ocolesc incidentele deschise.
4. **Omul decide.** Operatorul confirmă alerta, iar echipa primește pe telefon clipul de 10 s, traseul pe hartă și butoanele PREIAU / AM AJUNS / REZOLVAT. Fiecare pas intră într-un jurnal de audit.

**Predicție, nu doar reacție:** un model de risc estimează unde vor apărea cazuri medicale în următoarele 15 și 60 de minute, explică de ce (SHAP) și propune unde să stea echipele înainte de vârf.

**Evacuare în milisecunde:** la un incident, sistemul calculează pentru fiecare zonă ieșirea, timpul de golire și textul pentru ecranele LED.

## Ce conține

| Modul | Rol |
|---|---|
| `cv.py`, `infer.py` | viziune pe toate camerele într-un singur lot pe GPU: schelete, căderi, contra-flux, turbulență, semnal de ajutor |
| `violence.py` | detecția bătăilor pe clipuri video (X3D-M) |
| `crowd.py` | numărarea oamenilor în mulțimea densă (CLIP-EBC) |
| `risk.py` | prognoza riscului medical pe zone (LightGBM Poisson + SHAP) |
| `app.py`, `sitegraph.py` | server, dispecerat, realocare automată și rute pe harta festivalului |
| `evacuare.py` | plan de evacuare pe zone, recalculat la fiecare incident |
| `web/` | centrul de comandă: hartă 3D a festivalului, camere live, alerte, jurnal |

## Rulează pe calculatorul tău

Demo-ul de mai sus e deja pornit. Pașii de aici sunt pentru cine vrea să ruleze 4seen pe propriul laptop cu GPU.

```bash
./demo.sh            # centrul de comandă cu 6 camere Beach, Please!
./public.sh 8765     # link public HTTPS pentru juriu și telefoanele echipelor
```

Pe acel calculator, centrul de comandă se deschide la http://localhost:8765. Telefonul echipei se conectează scanând codul QR de pe butonul „Telefon”. Orice telefon devine cameră live prin „Adaugă cameră”.

Pașii pentru Windows sunt în [RULARE-WINDOWS.md](RULARE-WINDOWS.md), scenariul de prezentare în [DEMO.md](DEMO.md).

## Două moduri

- **Demo:** șase filmări reale Beach, Please! analizate live, plus „Incident de test” pentru o alertă completă de la cameră până la telefonul medicului.
- **Live:** camerele voastre (telefon, laptop, RTSP), analizate pe loc. Zonele fără cameră apar „fără date”; nimic nu e inventat.

## Rezultate măsurate

| Test | Rezultat |
|---|---|
| Alarme false pe filmările Beach, Please! | 0 |
| Căderi detectate pe clipuri de test | 11 din 19 |
| Alarme de bătaie pe clipuri fără bătaie | 0 din 12 |
| Modelul de risc pe zilele de test | AUC 0,98 |
| Viteză (RTX 5070 Ti, 6 camere simultan) | 7–13 cadre/s pe fiecare cameră |

Metodologia și clipurile sunt în `eval/RESULTS.md`.

## Pasul următor cu Beach, Please!

Codul e gata să primească datele reale ale festivalului: fluxurile camerelor existente, fișele medicale SAJ/ISU și vânzările cashless. Cu ele, modelul de risc (azi antrenat pe date sintetice calibrate pe cifrele publice BP) se reantrenează fără modificări, iar harta orientativă devine planul oficial al amplasamentului. Conflictele rămân confirmate de operator, ca decizia finală să fie mereu a unui om.

## Licențe

YOLO11 (AGPL-3.0), OpenCV (Apache-2.0), LightGBM, FastAPI, React, Vite, Tailwind, shadcn/ui (MIT). Sursele clipurilor sunt în `videos/real/SURSE.md` și `eval/SOURCES.md`. Toate datele folosite sunt fictive sau sintetice (art. 9.5).
