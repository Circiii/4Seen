# Demo 4seen: 3 minute + 2 minute întrebări

## Înainte să intrați (5 minute)

1. Porniți serverul cu cele patru camere din clipuri reale de festival:
   ```
   .\.venv\Scripts\python app.py --cam cam1=videos\demo\scena.mp4:foh:off --cam cam2=videos\demo\multime.mp4:main:off --cam cam3=videos\demo\intrare.mp4:entr:off --cam cam4=videos\demo\cadere.mp4:camp:off
   ```
   - În Git Bash: `./demo.sh`.
   - Interfața e deja construită în `static/app/`. Nu aveți nevoie de Node.
   - Clipurile din `videos/demo/` nu sunt în repo. Verificați că există pe laptop.
2. Pe laptop deschideți http://localhost:8765, pe tot ecranul (F11).
   - Verificați: cele patru camere în stânga, 8 echipe în lista „Echipe”, hartă și prognoză în centru.
3. Pe telefonul „medicului” apăsați „Telefon” în bara de sus și scanați codul QR pentru M1. Sau deschideți `http://<IP>:8765/echipa/M1`.
   - Apăsați „Activează sunetul și vibrația”. Fără asta telefonul nu sună.
   - Telefonul trebuie să fie pe același Wi-Fi. Dacă nu e, deschideți /echipa/M1 într-un tab de browser.
4. Închideți panoul „Jurnal”, dacă e deschis. Viteza ceasului: 1×.
5. Chiar înainte să începeți să vorbiți apăsați „Incident de test” → „Resetează demo” (ultimul rând din meniu). Se golesc incidentele, echipele revin la bază, ceasul revine la 22:15. Căderea de pe CAM4 apare la ~10 secunde după reset.

Camerele sunt clipuri reale (Pexels / Mixkit, licență gratuită), redate în buclă ca și cum ar fi fluxuri live. Sursele sunt în `eval/SOURCES.md`.

## Script (3:00)

### 0:00–0:20 · Problema
„La Beach, Please! 2026 au fost 359 de cazuri medicale într-o singură zi. Festivalul are zeci de camere, dar nimeni nu poate urmări toate ecranele. La Astroworld au trecut 65 de minute de la primul apel la 911 până la oprirea concertului. Problema nu e detecția, ci cât durează până ajunge omul potrivit.”

### 0:20–1:20 · Live: căderea (CAM4, Camping)
- La ~10 secunde după reset, pe CAM4 persoana cade și rămâne jos. Pe imagine apare eticheta roșie „Cădere”, cu fața pixelată, iar conul camerei se aprinde roșu pe hartă.
- În coloana din dreapta se deschide cardul incidentului:
  - tipul „Cădere”, zona „Camping” și camera CAM4;
  - clipul de 10 s, cu fețe pixelate;
  - Medic M1, ales automat;
  - bara „Așteaptă confirmarea”, cu 45 s și numele echipei următoare.
- Pe hartă, ruta verde merge pe drumul tehnic, iar cea roșie punctată e drumul prin mulțime: „3:30 în loc de 8:21, adică aproape 5 minute câștigate.”
- Telefonul vibrează. Se vede clipul de 10 s, ETA-ul și traseul. Medicul apasă „PREIAU”. Pe hartă M1 pleacă, iar cardul trece la „În drum”.
- Dacă aveți timp, pe telefon apăsați „AM AJUNS”, apoi „REZOLVAT”. Cardul arată cei 5 pași: Detectat, Alocat, În drum, Ajuns, Rezolvat.
  - Dacă lipsește timp, apăsați „Închide incidentul” pe laptop.
- Deschideți „Jurnal”: „detecție → alocare sub o secundă; totul are oră, pentru audit.” Închideți panoul.

### 1:20–2:10 · Anticipare (ML): „4seen = vedem înainte”
- Setați ceasul pe 60× (comutatorul 1× / 20× / 60×, sus, lângă ora festivalului). Graficul magenta arată cazurile medicale prognozate pe 15 minute, pentru următoarea oră.
  - „Un model LightGBM prezice câte cazuri medicale vor apărea în fiecare zonă în următoarele 15 minute, din densitate, temperatură, timpul până la headliner, alcool vândut prin cashless și alertele camerelor, și spune de ce (etichetele de sub grafic).”
- Alegeți zona „Mulțime Main” din selectorul de deasupra graficului.
- Apăsați „Derulează prognoza” (butonul play) sau trageți glisorul magenta cu mouse-ul.
  - Harta trece în magenta. Apare banda „Prognoză pentru 22:45 · peste 30 min”.
  - Zonele se colorează după riscul de atunci. „Vârful apare înainte de headlinerul de la 23:00.”
  - Apăsați „Acum” în bandă ca să reveniți la harta live.
- În dreapta panoului: motivele („de ce”), ca etichete scurte (de exemplu densitate, temperatură, headliner în N min).
  - Dedesubt, recomandarea: un medic liber, mutat spre Mulțime Main, cu ETA de pe poziția actuală. M1 e încă la incidentul din Camping, deci echipa propusă poate fi alta decât în repetiții.
  - Apăsați „Aprobă”. Apare mesajul că echipa se mută. „Sistemul propune, omul decide.”

### 2:10–2:40 · Fața scenei și mulțimea (CAM1–CAM3)
- „Incident de test” → „Cădere · Fața scenei Main”: medicul intră prin pit, nu prin public.
- CAM1–CAM3 sunt clipuri reale: urmărire pe schelet, fețe pixelate, indice de turbulență (densitate × varianța vitezei, Helbing 2007; același semnal a apărut cu ~10 minute înainte de dezastrul de la Hajj 2006). Pe mulțimea care dansează nu apare nicio alarmă.
- Dacă serverul rulează cu `--caption`: cardul alertei are o linie în ghilimele, „descriere din cadru”. Dacă nu rulează, nu o menționați.

### 2:40–3:00 · Încheiere
„Rulează pe camerele existente, pe un singur GPU, fără recunoaștere facială. Ce e real: detecția, dispeceratul, rutarea, telefonul. Ce e simulat: harta și datele modelului de risc. Cu datele ISU și cashless ale BP îl reantrenăm în câteva secunde. Pilot: Beach, Please! 2027.”

## Plan B

- Dacă CAM4 nu prinde căderea în 15 s: „Incident de test” → „Cădere · Bar Vest”.
- Dacă telefonul nu se conectează: deschideți `/echipa/M1` într-un tab de browser pe laptop, lângă centrul de comandă.
- Dacă prognoza nu se mișcă: trageți glisorul magenta cu mouse-ul sau apăsați un punct pe grafic.
- Dacă pică totul: înregistrarea de ecran (faceți una acum, cu Win+Alt+R).

## Cifre verificate pe clipuri (eval/RESULTS.md)

- Cădere: 11 din 19 clipuri de test detectate. Clipul din demo e detectat la fiecare buclă.
- Alarme false pe mulțimi de concert: 0 pe clipurile din demo; ~0,6/min pe toate clipurile de mulțime (7 alarme în 11,1 min), la rularea de bază.
- Bătăi: modelul video e slab pe filmări regizate (2 din 20). O spunem deschis; conflictul rămâne „de confirmat” de om.
- Ponderile modelului de bătăi (`models/rwf2000_r3d18.pth`) nu sunt în repo. Fără ele, conflictul folosește doar scheletul.

## Întrebări probabile și răspunsuri scurte

- „Ce faceți cu alarmele false?”
  - Fiecare alertă are clip de 10 s, deci omul confirmă în 2 secunde.
  - Căderea cere trunchi orizontal, corp întreg și 3 s la sol; „șezut pe scaun” e exclus explicit. Pragul se schimbă cu `--down`.
  - Conflictul e marcat „Posibil conflict. De confirmat”.
- „GDPR?” Procesare locală, fețe pixelate, nimic stocat în afara clipului de alertă (cu DPIA la implementare). Fără identificare, deci nu e practică interzisă de AI Act (art. 5).
- „În mulțime densă?” Căderea e greu de văzut din cauza ocluziei; acolo contează turbulența și densitatea. Numărarea pentru mulțimi dense (`--crowd`) e în lucru. O spunem deschis.
- „De unde datele pentru ML?” Acum: sintetice, calibrate pe cifre publice și pe literatura medicală de festival; nota modelului e în „Jurnal”. La BP: fișele SAJ/ISU pe oră și zonă, cashless și camerele. Codul de antrenare e același.
- „Cât costă?” Laptopul nostru duce 4 camere la ~15–18 FPS; un server cu 4 GPU-uri ar duce ~50 (estimare). Se folosesc camerele existente.
- „Ce aduce față de un dispecerat clasic?” Acolo alerta pleacă de la un om care sună. Aici camera vede, iar sistemul alege echipa și ruta care ocolește mulțimea (Weidmann + Dijkstra), cu prognoză și pre-poziționare.
- „E software oficial Beach, Please!?” Nu. Culorile urmează paleta BP, dar harta și datele sunt simulate.
