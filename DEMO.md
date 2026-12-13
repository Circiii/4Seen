# Demo 4seen: 3 minute + 2 minute întrebări

## Înainte să intrați (5 minute)

1. Porniți simulatorul cu cele șase camere din clipuri:
   ```
   .\.venv\Scripts\python app.py --crowd --cam cam1=videos\real\bp_scena_zi_2024.mp4:foh:off --area cam1=250 --cam cam2=videos\real\bp_multime_zi_2023.mp4:main:off --area cam2=400 --cam cam3=videos\real\alerta_turbulenta.mp4:foh:off --area cam3=60 --cam cam4=videos\real\alerta_cadere.mp4:camp:off --area cam4=20 --cam cam5=videos\real\alerta_bataie.mp4:barw:off --area cam5=20 --cam cam6=videos\real\bp_lung_zi_2024.mp4:main:off --area cam6=120
   ```
   - `--area` e suprafața văzută de fiecare cameră, în m². Din ea se calculează densitatea.
   - În Git Bash: `./demo.sh`.
   - Interfața e deja construită în `static/app/`. Nu aveți nevoie de Node.
   - Clipurile din `videos/real/` nu sunt în repo. Copiați folderul pe laptop înainte.
   - `--crowd` numără oamenii din fiecare cadru. La prima pornire descarcă modelul (~640 MB), deci rulați o dată cu internet.
   - Porniți-l cu câteva minute înainte și închideți pe laptop ce consumă mult (alte servere, simulatoare, alte taburi cu 4seen). Totul rulează pe același procesor grafic: cu cât e mai liber, cu atât camerele analizează mai multe cadre pe secundă.
2. Pe laptop deschideți http://localhost:8765, pe tot ecranul (F11).
   - Verificați: harta din satelit pe tot ecranul, pe terenul real al festivalului (Nibiru), cu marea sus; cele șase camere cu unghiul de vedere și 8 echipe pe hartă; în stânga, „6 Camere”.
   - Imaginea camerelor nu stă pe hartă: o vedeți la hover pe cameră, cu „Camere” din bara de sus (toate pe tot ecranul), în „De urmărit” din stânga sau în alerta din dreapta.
3. Pe laptop apăsați butonul cu căști din dreapta sus („Telefonul echipei M1”) și scanați codul QR cu telefonul „medicului”. Sau deschideți `http://<IP>:8765/echipa/M1`.
   - Apăsați „Activează sunetul și vibrația”. Fără asta telefonul nu sună.
   - Telefonul trebuie să fie pe același Wi-Fi. Dacă nu e, deschideți /echipa/M1 într-un tab de browser.
4. Închideți „Jurnal”, dacă e deschis. Viteza ceasului: 1× (meniul „OP” din dreapta sus).
5. Chiar înainte să începeți să vorbiți apăsați meniul „OP” din dreapta sus → „Resetează demo”. Se golesc incidentele, echipele revin la bază, ceasul revine la 22:15.

### Mod Live (opțional): camera telefonului

Se pregătește înainte, nu pe scenă.

1. **Același Wi-Fi.** Laptopul și telefonul-cameră trebuie să fie pe același Wi-Fi (merge și hotspotul unui al treilea telefon). La pornire, serverul scrie linkul: `camera telefonului: https://<IP>:8766/camera`.
2. **Windows.** La prima pornire apare fereastra firewall-ului pentru Python. Bifați „Rețele private” și apăsați „Permite”. Fără asta, telefonul nu ajunge la laptop.
3. **În aplicație.** Apăsați „Live” în comutatorul de sub titlu. Camerele și incidentele demo dispar, „Incident de test” și prognoza se ascund, iar peste hartă apare un card cu un cod QR. Zonele fără cameră apar „fără date”.
4. **Pe telefonul-cameră.** Scanați codul QR. Browserul avertizează că certificatul nu e sigur; e certificatul local al laptopului.
   - iPhone: „Afișează detaliile” → „vizitează acest site web”.
   - Android: „Avansat” → „Continuă la …”.
5. **Pornirea camerei.** Alegeți zona și apăsați „Pornește camera”, apoi permiteți accesul la cameră.
   - Pentru altă zonă sau altă distanță față de mulțime folosiți „Adaugă cameră”: zona, „Cât cuprinde cadrul” (aproape / mediu / departe) și sursa. Densitatea se calculează din suprafața aleasă.
   - Țineți telefonul orizontal. Pe vertical nu trimite nimic. Merge și cu rotirea ecranului blocată: senzorul vede că telefonul e culcat și îndreaptă imaginea. Pe iPhone, la „Pornește camera” permiteți „Mișcare și orientare”; dacă o refuzați, deblocați rotirea sau apăsați „Trimite vertical”.
   - Puneți telefonul sus și nemișcat (pe un trepied sau sprijinit), cu sala în cadru.
6. **Verificare.** Camera apare pe hartă cu unghiul de vedere, iar zona ei se colorează după densitate. Click pe ea deschide camera pe tot ecranul: imaginea live, oamenii din cadru, densitatea și turbulența.
   - Contrasensul e oprit pe camerele live (dă alarme false când telefonul se mișcă). Pozițiile echipelor sunt simulate.
7. **Revenire.** Pentru scriptul de mai jos, apăsați înapoi „Demo”. Camera telefonului rămâne conectată, dar nu se afișează și nu dă alerte cât timp sunteți în Demo. Incidentele din Live se anulează la comutare.

Alternative fără telefon, din „Adaugă cameră”:
- „Laptop”: camera laptopului. Pe Mac trebuie permisă în Setări sistem → Confidențialitate → Cameră.
- „Link”: un stream rtsp sau YouTube. Conectarea durează până la 45 s.

Camerele sunt clipuri redate în buclă ca fluxuri live, iar analiza rulează pe ele în timp real, exact ca pe o cameră:
- CAM1 și CAM2: camerele oficiale Beach, Please! (2024 și 2023), de pe YouTube, doar pentru demo. Pe ele se văd densitatea și numărul de oameni; nu apare nicio alarmă.
- CAM3, CAM4, CAM5: clipuri publice cu cameră fixă, în care se întâmplă ceva. Alertele pornesc singure din detecție:
  - Turbulență, CAM3 (Fața scenei Main): un mosh pit de la un concert (Wikimedia, CC BY-SA 4.0).
  - Cădere, CAM4 (Camping): GMDCSA24 (MIT).
  - Conflict, CAM5 (Bar Vest): AIRTLab (scene jucate de actori).
- CAM6: mulțimea de la Main Stage, Beach, Please! 2024, un singur cadru fix de peste 2 minute. Oamenii sunt mari în cadru: se văd scheletele urmărite și fețele pixelate, fără alarme.
- După „Resetează demo”, căderea și conflictul apar singure în cel mult ~75 s, turbulența în ~1–2 minute.
- Sursele, citările și licențele sunt în `videos/real/SURSE.md`.

## Script (3:00)

### 0:00–0:20 · Problema
„La Beach, Please! 2026 au fost 359 de cazuri medicale într-o singură zi. Festivalul are zeci de camere, dar nimeni nu poate urmări toate ecranele. La Astroworld au trecut 65 de minute de la primul apel la 911 până la oprirea concertului. Problema nu e detecția, ci cât durează până ajunge omul potrivit.”

### 0:20–1:20 · Alerta: căderea (CAM4, Camping)
- Alerta de cădere vine singură: pe CAM4 cineva cade și nu se mai ridică, iar după 3 s la sol pornește alerta. Harta zboară la Camping, punctul incidentului pulsează și camera CAM4 se face roșie. „Nimeni n-a apăsat nimic: camera a văzut căderea.”
  - Dacă nu a venit încă, apăsați „Incident de test” → „Cădere” (Camping), cu aceeași cameră.
- În „Alerte live”, în dreapta, se deschide alerta (cardul roșcat):
  - tipul „Cădere”, zona „Scena 2” și camera CAM4;
  - imaginea camerei, cu fețe pixelate; click pe ea o deschide pe tot ecranul;
  - „Sugestie”: medicul cel mai apropiat, ales automat, cu ETA și timpul câștigat ocolind mulțimea;
  - sub sugestie, dacă altă echipă e mai aproape în linie dreaptă: „M3 e mai aproape, dar prin mulțime ar ajunge în …”. Pe hartă, rutele au etichetele „cel mai rapid” și „scurt, prin mulțime”;
  - bara „Așteaptă confirmarea”, cu 45 s și numele echipei următoare.
- Apăsați „Confirmă”: „operatorul vede clipul și confirmă; dacă e alarmă falsă, apasă «Fals pozitiv» și echipa se întoarce”.
- Pe hartă, ruta albă merge pe drumul tehnic, iar cea roșie punctată e drumul prin mulțime. Lângă echipă apare cardul ei de sticlă: minutele până la incident, cât din drum a parcurs și butonul de telefon.
- Telefonul vibrează. Se vede clipul de 10 s, ETA-ul și traseul. Medicul apasă „Preiau”. Pe hartă echipa pleacă, iar alerta trece la „În drum”.
- Dacă aveți timp, pe telefon apăsați „AM AJUNS”, apoi „REZOLVAT”. Alerta arată cei 5 pași: Detectat, Alocat, În drum, Ajuns, Rezolvat.
  - Dacă lipsește timp, pe laptop: „⋯” din alertă → „Închide rezolvat”.
- Deschideți „Jurnal” din bara de sus: „detecție → alocare sub o secundă; totul are oră, pentru audit.” Se poate descărca CSV. Închideți-l.

### 1:20–2:10 · Anticipare (ML): „4seen = vedem înainte”
- Setați ceasul pe 60× (meniul „OP” din dreapta sus). Cardul „Risc medical” din stânga arată cazurile medicale pe 15 minute în zona cea mai riscantă: linia plină e ce s-a întâmplat. Pe „Următoarea oră”, rândul de sub cifră devine „De ce: …”, motivele modelului (oameni în zonă, densitate, temperatură, headliner în N min).
  - „Un model LightGBM prezice câte cazuri medicale vor apărea în fiecare zonă în următoarele 15 minute, din densitate, temperatură, timpul până la headliner, alcool vândut prin cashless și alertele camerelor, și spune de ce (rândul «De ce»).”
- Apăsați „Prognoză” în bara de sus (sau „Următoarea oră” în „Risc medical”). Harta derulează singură următoarea oră.
  - Zonele se colorează în turcoaz după riscul de atunci. În grafic apare prognoza punctată, cu vârful în chihlimbar. „Vârful apare înainte de headlinerul de la 23:00.”
  - Jos, „Prognoză pe zone” arată fiecare zonă acum și la +15, +30, +45, +60 min. Butonul play/pauză și glisorul de lângă el mută ora.
  - Apăsați „Acum” (în cardul de jos) sau „Hartă live” ca să reveniți la harta de acum.
- În dreapta apare grupul „Prognoză”, cu recomandarea: un medic liber, mutat spre zona cu vârful, cu ETA de pe poziția actuală. Medicul de la incident e încă ocupat, deci echipa propusă poate fi alta decât în repetiții.
  - Apăsați „Aprobă”. Apare mesajul că echipa se mută. „Sistemul propune, omul decide.”

### 2:10–2:40 · Fața scenei și mulțimea (CAM1–CAM3, CAM6)
- Turbulența vine singură de pe CAM3, un mosh pit în fața scenei. Dacă nu a venit încă: „Incident de test” → „Turbulență” (Fața scenei Main).
- Conflictul din Bar Vest (CAM5) vine tot singur; e marcat „de confirmat” de om.
- Deschideți CAM6, mulțimea Beach, Please! de aproape: scheletele urmărite, fețele pixelate, numărul de oameni și densitatea. Închideți-o după câteva secunde: camera deschisă mare se desenează cu 30 de cadre/s și încetinește analiza celorlalte camere.
- CAM1–CAM3 sunt clipuri reale: urmărire pe schelet, fețe pixelate, indice de turbulență (densitate × varianța vitezei, Helbing 2007; același semnal a apărut cu ~10 minute înainte de dezastrul de la Hajj 2006). Pe mulțimea care dansează nu apare nicio alarmă.
- Dacă serverul rulează cu `--caption`: cardul alertei are o linie în ghilimele, „descriere din cadru”. Dacă nu rulează, nu o menționați.

### Varianta Live (în locul secțiunii 2:10–2:40, doar dacă ați testat-o în sală)
- Apăsați „Live”. Camerele demo dispar. „Asta e camera unui telefon din sală, acum.” Click pe cameră: se deschide pe tot ecranul; oamenii din cadru și densitatea se schimbă când se mișcă lumea.
- Un coleg se întinde pe jos în fața camerei și stă nemișcat peste 3 secunde. Alerta de cădere pornește singură și se trimite cea mai apropiată echipă.
- Dacă alerta nu vine în 10 secunde, nu așteptați. Apăsați „Demo”, apoi „Incident de test” → „Cădere” și mergeți mai departe (în Live meniul de test nu există).

### 2:40–3:00 · Încheiere
„Rulează pe camerele existente, pe un singur GPU, fără recunoaștere facială. Ce e real: urmărirea și numărarea pe imagine, dispeceratul, rutarea, telefonul. Alertele din demo vin singure din detecție, pe clipuri publice cu cameră fixă; pe camerele Beach, Please! nu apare nicio alarmă falsă. Detectorul de cădere e testat separat, pe 19 clipuri. Ce e simulat: harta și datele modelului de risc. Cu datele ISU și cashless ale BP îl reantrenăm în câteva secunde. Pilot: Beach, Please! 2027.”

## Plan B

- Dacă telefonul nu se conectează: deschideți `/echipa/M1` într-un tab de browser pe laptop, lângă centrul de comandă.
- Dacă prognoza nu se mișcă: apăsați play sau trageți glisorul din cardul „Prognoză pe zone”.
- Dacă telefonul-cameră nu se conectează: verificați același Wi-Fi și firewall-ul (pasul 2 din „Mod Live”), apoi reîncărcați pagina pe telefon. Dacă nici așa nu merge, rămâneți pe Demo.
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
- „În mulțime densă?” Căderea e greu de văzut din cauza ocluziei; acolo contează turbulența și densitatea. Cu `--crowd`, CLIP-EBC estimează câți oameni sunt în cadru acolo unde YOLO nu mai vede indivizi; numărul apare în fișa fiecărei camere.
- „De unde datele pentru ML?” Acum: sintetice, calibrate pe cifre publice și pe literatura medicală de festival; nota modelului e în „Jurnal”. La BP: fișele SAJ/ISU pe oră și zonă, cashless și camerele. Codul de antrenare e același.
- „Cât costă?” Laptopul nostru (Mac M5 Pro) duce 6 camere la ~8–10 cadre/s fiecare, cu inferență în loturi; un server cu 4 GPU-uri ar duce ~50 (estimare). Se folosesc camerele existente.
- „Ce aduce față de un dispecerat clasic?” Acolo alerta pleacă de la un om care sună. Aici camera vede, iar sistemul alege echipa și ruta care ocolește mulțimea (Weidmann + Dijkstra), cu prognoză și pre-poziționare.
- „Și dacă trebuie evacuat?” Butonul „Evacuare” de sub titlu: fiecare zonă primește ieșirea (sau două), textul pentru LED și instrucțiunea pentru stewarzi; săgețile verzi arată fluxul pe hartă. La scenariul serii ies ~36 min, iar pentru 8 min (Green Guide) ar trebui ~200 m de ieșiri. Lățimile sunt presupuse, deci cifra e orientativă. Cu un incident deschis, zona din jurul lui iese pe altă parte.
- „E software oficial Beach, Please!?” Nu. Harta e pusă pe terenul real al festivalului, dar amplasarea din interior și datele sunt simulate.
