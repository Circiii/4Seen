# Demo prejurizare: 3 minute + 2 minute întrebări

## Înainte să intrați (5 minute)

1. Porniți serverul: `.\.venv\Scripts\python app.py --cam cam1=0:foh:right --cam cam2=videos\jhb_pride_crowd.mp4:entr:auto`.
2. Pe laptop deschideți http://localhost:8765, pe tot ecranul (F11).
3. Pe telefonul „medicului”: `http://<IP>:8765/echipa/M1`, apoi apăsați **„Activează alertele”**.
   - IP-ul apare în consolă.
   - Telefonul trebuie să fie pe același Wi-Fi. Dacă nu e, deschideți /echipa/M1 într-un tab de browser.
4. Webcamul pe suport fix, la 3–4 m. Persoana trebuie să intre întreagă în cadru. Căderea se face lateral, pe o geacă sau saltea.
5. Apăsați **Reset** chiar înainte de demo (golește incidentele, echipele revin la poziții, ceasul revine la 22:15).
6. Pe CAM1, „sens așteptat” = `right`. Dacă oamenii din jur declanșează contra-flux, puneți `off`.

## Script (3:00)

**0:00–0:20 · Problema**
„La Beach, Please! 2026 au fost 359 de cazuri medicale într-o singură zi. BP are peste 150 de camere, dar nimeni nu poate urmări 150 de ecrane. La Astroworld au trecut 65 de minute de la primul apel la 911 până la oprirea concertului. Problema nu e detecția, ci cât durează până ajunge omul potrivit.”

**0:20–1:20 · Live: căderea**
- Colegul merge prin fața camerei. Nu se întâmplă nimic: sistemul nu alertează pentru mișcare normală.
- Colegul cade și rămâne jos 3 secunde. Pe CAM1 apare **CĂDERE**, cu fața pixelată.
- Pe hartă apare un punct roșu în „Fața scenei Main”. **Medic M1** e ales automat.
  - Ruta cyan trece prin pit și pe drumul tehnic.
  - Ruta roșie punctată e drumul prin mulțime.
  - „ETA 3:40; prin mulțime ar fi durat 4:09.”
- Telefonul vibrează. Se vede clipul de 10 s din momentul căderii, ETA-ul și traseul. Medicul apasă **PREIAU**, iar pe hartă M1 pleacă.
- Arătați jurnalul: „detecție → alocare: sub o secundă. Totul are oră, pentru audit.”

**1:20–2:10 · Anticipare (ML)**
- Ceasul festivalului pe **×60**. „Fața scenei Main” și „Mulțime Main” trec în roșu pe măsură ce se apropie headlinerul de la 23:00 (prognoza arată vârful înainte să apară).
- „Un model LightGBM prezice câte cazuri medicale vor apărea în fiecare zonă în următoarele 15 minute, din densitate, temperatură, ora până la headliner, alcool vândut prin cashless și alertele camerelor. Și explică de ce (panoul «De ce»).”
- În „Acțiuni recomandate”, sistemul propune mutarea lui M3 spre Mulțime Main înainte de vârf (fața scenei e deja acoperită de M1, prin pit, sub 2 min). Apăsați **Aprobă**. „AI-ul propune, omul decide.”

**2:10–2:40 · Mulțime reală**
CAM2 (video real dintr-o mulțime): urmărire, flux optic, indicele de turbulență (presiunea Helbing = densitate × varianța vitezei, același semnal care a apărut cu ~10 minute înainte de dezastrul de la Hajj 2006).

**2:40–3:00 · Încheiere**
„Rulează pe camerele existente, pe un singur GPU, fără recunoaștere facială și fără stocare. Ce e real: detecția, dispeceratul, rutarea, telefonul. Ce e simulat: harta și datele modelului de risc. Cu datele ISU și cashless ale BP îl reantrenăm în 5 secunde. Pilot: Beach, Please! 2027.”

## Plan B

- Dacă webcamul nu prinde căderea: **Simulează incident → CĂDERE · Fața scenei Main**. Clipul vine de la CAM1.
- Dacă pică totul: înregistrarea de ecran (faceți una acum, cu Win+Alt+R).

## Întrebări probabile și răspunsuri scurte

- **„Ce faceți cu alarmele false?”**
  - Fiecare alertă are clip de 10 s, deci omul confirmă în 2 secunde.
  - Căderea cere trunchi orizontal + corp întreg + 3 s la sol. Am eliminat explicit cazul „șezut pe scaun”.
  - Conflictul e marcat „de confirmat”.
- **„GDPR?”**
  - Procesare locală, fețe pixelate în toate imaginile, nimic stocat în afara clipului de alertă (cu DPIA la implementare).
  - Fără identificare, deci nu e practică interzisă de AI Act (art. 5).
- **„În mulțime densă?”** Căderea e greu de văzut din cauza ocluziei; acolo contează turbulența și densitatea. O spunem deschis.
- **„De unde datele pentru ML?”**
  - Acum: sintetice, calibrate pe cifre publice BP și ISU și pe literatura medicală de festival.
  - La BP: fișele SAJ/ISU pe oră și zonă + cashless + camerele. Codul de antrenare e același.
- **„Cât costă?”** Un GPU de laptop duce 2–3 camere la ~30 FPS; un server cu 4 GPU-uri ar duce ~50 de camere (estimare). Se folosesc camerele existente.
- **„Ce aduce față de Appmiral / un dispecerat clasic?”** Acolo alerta pleacă de la un om care sună. Aici camera vede și sistemul alege echipa și ruta ocolitoare (Weidmann + Dijkstra), cu prognoză și pre-poziționare.
