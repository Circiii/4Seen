# Demo prejurizare: 3 minute + 2 minute întrebări

## Înainte să intrați (5 minute)

1. Porniți serverul cu cele patru camere din clipuri reale de festival:
   ```
   .\.venv\Scripts\python app.py --cam cam1=videos\demo\scena.mp4:foh:off --cam cam2=videos\demo\multime.mp4:main:off --cam cam3=videos\demo\intrare.mp4:entr:off --cam cam4=videos\demo\cadere.mp4:camp:off
   ```
   (în Git Bash: `./demo.sh`)
2. Pe laptop deschideți http://localhost:8765, pe tot ecranul (F11).
3. Pe telefonul „medicului”: apăsați **Telefon** în bara de sus și scanați codul QR, apoi **„Activează alertele”**. Telefonul trebuie să fie pe același Wi-Fi; altfel deschideți /echipa/M1 într-un tab.
4. Apăsați **Reset** chiar înainte de demo: golește incidentele, echipele revin la poziții, ceasul revine la 22:15.

Camerele sunt clipuri reale (Pexels / Mixkit, licență gratuită), redate în buclă ca și cum ar fi fluxuri live. Sursele sunt în `eval/SOURCES.md`.

## Script (3:00)

**0:00–0:20 · Problema**
„La Beach, Please! 2026 au fost 359 de cazuri medicale într-o singură zi. Festivalul are zeci de camere, dar nimeni nu poate urmări toate ecranele. La Astroworld au trecut 65 de minute de la primul apel la 911 până la oprirea concertului. Problema nu e detecția, ci cât durează până ajunge omul potrivit.”

**0:20–1:20 · Live: căderea (CAM4, Camping)**
- La ~10 secunde după Reset, pe CAM4 persoana cade și rămâne jos. Apare **Cădere**, cu fața pixelată, iar conul camerei se aprinde roșu pe hartă.
- **Medic M1** e ales automat. Ruta verde merge pe drumul tehnic, cea roșie punctată e drumul prin mulțime: „3:30 în loc de 8:21, adică aproape 5 minute câștigate.”
- Telefonul primește clipul de 10 s, ETA-ul și traseul. Medicul apasă **PREIAU**; pe hartă M1 pleacă.
- **Jurnal**: „detecție → alocare sub o secundă; totul are oră, pentru audit.”

**1:20–2:10 · Anticipare (ML)**
- Ceasul pe **60×**. „Fața scenei Main” se încălzește pe hartă pe măsură ce se apropie headlinerul de la 23:00, iar punctele mulțimii se înroșesc.
- „Un model LightGBM prezice câte cazuri medicale vor apărea în fiecare zonă în următoarele 15 minute, din densitate, temperatură, timpul până la headliner, vânzări cashless și alertele camerelor, și spune de ce (etichetele de sub grafic).”
- Jos, sistemul propune mutarea unui medic spre fața scenei înainte de vârf. Apăsați **Aprobă mutarea**. „AI-ul propune, omul decide.”

**2:10–2:40 · Fața scenei (CAM1–CAM3)**
- **Incident de test → Cădere · Fața scenei Main**: medicul intră prin pit, nu prin public.
- CAM1–CAM3: urmărire pe schelet, fețe pixelate, indice de turbulență (densitate × varianța vitezei, Helbing 2007; semnalul a apărut cu ~10 minute înainte de dezastrul de la Hajj 2006). Pe mulțimea care dansează nu apare nicio alarmă.

**2:40–3:00 · Încheiere**
„Rulează pe camerele existente, pe un singur GPU, fără recunoaștere facială. Ce e real: detecția, dispeceratul, rutarea, telefonul. Ce e simulat: harta și datele modelului de risc. Cu datele ISU și cashless ale BP îl reantrenăm în câteva secunde. Pilot: Beach, Please! 2027.”

## Plan B

- Dacă CAM4 nu prinde căderea în 15 s: **Incident de test → Cădere · Bar Vest**.
- Dacă pică totul: înregistrarea de ecran (faceți una acum, cu Win+Alt+R).

## Cifre verificate pe clipuri (eval/RESULTS.md)

- Cădere: 11 din 19 clipuri de test detectate; clipul din demo e detectat la fiecare buclă.
- Alarme false pe mulțimi de concert: 0 pe clipurile din demo; ~0,6/min pe toate clipurile de mulțime înainte de ajustarea pragurilor.
- Bătăi: modelul video e slab pe filmări regizate (2 din 20). O spunem deschis; conflictul rămâne „de confirmat” de om.

## Întrebări probabile și răspunsuri scurte

- **„Ce faceți cu alarmele false?”** Fiecare alertă vine cu clip de 10 s, deci omul confirmă în 2 secunde. Căderea cere trunchi orizontal, corp întreg și 3 s la sol; „șezut pe scaun” e exclus explicit.
- **„GDPR?”** Procesare locală, fețe pixelate, nimic stocat în afara clipului de alertă (cu DPIA la implementare). Fără identificare, deci nu e practică interzisă de AI Act (art. 5).
- **„În mulțime densă?”** Căderea e greu de văzut din cauza ocluziei; acolo contează turbulența și densitatea.
- **„De unde datele pentru ML?”** Acum: sintetice, calibrate pe cifre publice. La BP: fișele SAJ/ISU pe oră și zonă, cashless și camerele; codul de antrenare e același.
- **„Cât costă?”** Laptopul nostru duce 4 camere la ~15–18 FPS; un server cu 4 GPU-uri ar duce ~50 (estimare). Se folosesc camerele existente.
- **„Ce aduce față de un dispecerat clasic?”** Acolo alerta pleacă de la un om care sună. Aici camera vede, iar sistemul alege echipa și ruta care ocolește mulțimea (Weidmann + Dijkstra), cu prognoză și pre-poziționare.
