# Surse clipuri de evaluare (videos/eval)

Toate fișierele sunt re-encodate H.264, fără audio, max. 1280 px lățime, 30 fps, tăiate la primele max. 24 s.
Originalele 1080p Pexels sunt în `raw_px/` (px<ID>.mp4), cele Mixkit 720p în `raw_mk/` și `raw/`.
Sufixul `_hold` = ultimul cadru înghețat 6 s (clipul din dataset se termină cu persoana la sol; fără asta bucla o „ridică”).

Licențe: **Pexels License** (gratuit, fără atribuire obligatorie, inclusiv uz comercial; nu se revând copii nemodificate),
**Mixkit Stock Video Free License** (gratuit, inclusiv comercial; fără redistribuire ca stock). Pagina sursă: `https://www.pexels.com/video/<slug>/`, `https://mixkit.co/free-stock-video/<slug>/`.

## crowd/ (festival)

| Fișier | Sursă | Autor | Licență | Ce se vede |
|---|---|---|---|---|
| foh_px26744649_jump.mp4 | pexels.com/video/concert-crowd-jumping-26744649 | Cristian Geza | Pexels | 14 s, 1080p orig. Public dens în fața scenei, lumină mov, sar și ridică mâinile; vedere de pe scenă. |
| foh_px26744705_purple.mp4 | pexels.com/video/concert-crowd-26744705 | Cristian Geza | Pexels | 16 s, aceeași serie, public dens, lumină mov, mai întunecat. |
| foh_px26745109_red.mp4 | pexels.com/video/crowd-26745109 | Cristian Geza | Pexels | 12 s, public dens de sus, lumină roșie; are ~3 s aproape negru la mijloc. |
| foh_mk14088_night.mp4 | mixkit.co/free-stock-video/festival-crowd-jumping-and-dancing-at-night-14088 | Mixkit | Mixkit | siluete de public cu mâinile sus, scenă galbenă în fundal; 720p. |
| main_mk4188_stage.mp4 | mixkit.co/free-stock-video/stage-of-an-electronic-music-festival-4188 | Mixkit | Mixkit | vedere înaltă peste mulțime spre scena unui festival de muzică electronică (foc/lumini); 720p. |
| main_px8087044_aerial.mp4 | pexels.com/video/high-angle-shot-of-a-music-festival-8087044 | Tom Fisk | Pexels | dronă, noaptea, festival întreg (scene, lumini, mulțime); orig. 36 s 1080p, tăiat la 24 s. |
| main_px3895037_aerial.mp4 | pexels.com/video/aerial-shot-of-people-watching-concert-3895037 | Tom Fisk | Pexels | dronă peste stadion plin, mii de lumini de telefon; orig. 31 s. |
| main_px3941285_overhead.mp4 | pexels.com/video/overhead-shot-of-an-outdoor-concert-3941285 | Tom Fisk | Pexels | dronă frontal pe scena mare, public jos în cadru, noaptea; orig. 36 s. |
| entr_px37994383_gate.mp4 | pexels.com/video/festival-entrance-crowds-at-daytime-event-37994383 | Fábio Reis de Abreu (Portuga) | Pexels | 21 s, zi, poarta de intrare a unui festival, oameni care intră și ies în ambele sensuri. |
| entr_px39239779_stadium.mp4 | pexels.com/video/energetic-crowd-at-stadium-entrance-on-game-day-39239779 | Hassan Ehsan | Pexels | 12 s, zi, mulțime densă la intrarea unui stadion (suporteri, nu festival). |
| entr_px9548487_walk.mp4 | pexels.com/video/people-walking-on-the-field-9548487 | Suraphat Nuea-on | Pexels | dronă joasă, zi, coloană de oameni pe o alee (procesiune cu mașini); orig. 40 s, 1366x720. |
| charlwood_720p_45s.mp4 | commons.wikimedia.org/wiki/File:Charlwood_Music_Festival_2026_Surrey_England.webm | vezi pagina Commons | CC BY-SA 4.0 | walkthrough handheld, public rar. |
| moshing_480p_33s.mp4 | commons.wikimedia.org/wiki/File:Moshing.ogv | vezi pagina Commons | CC BY-SA 3.0 | mosh pit noaptea, 480p. |
| concert_crowd.mp4, jhb_pride_crowd.mp4 | Wikimedia Commons (vezi README.md al proiectului) | vezi pagina Commons | CC BY-SA 4.0 | clipurile demo vechi. |

Descărcate dar nefolosite (portret sau prea scurte): px39930652, px35323903, px18897331, px12768311, px34923166, px38981697, px32798104 (portret);
px30328849 (5 s), px3845379 (7 s, tilt), px34686008 (puțini oameni), px41073751 (doar 540x360), px12525522 (întunecat), px28440970 (200 fps slow-motion), px3941288, px14881072, px38892283/4 (neevaluate, lipsă de timp).

## fall/

| Fișier | Sursă | Autor | Licență | Ce se întâmplă |
|---|---|---|---|---|
| mixkit48071.mp4 | mixkit.co/free-stock-video/young-woman-falls-to-ground-unconscious-after-attack-48071 | Mixkit | Mixkit | EXTERIOR, 13,6 s. Femeie lovită cade pe pietriș la ~s 2,5 și rămâne nemișcată până la final (~10 s), corp întreg în cadru. |
| mixkit23814.mp4 | mixkit.co/free-stock-video/tired-man-falls-in-the-snow-23814 | Mixkit | Mixkit | EXTERIOR, 21,7 s. Bărbat merge prin zăpadă spre cameră, cade la ~s 16 și rămâne jos; siluetă mică. |
| mixkit23566.mp4 | mixkit.co/free-stock-video/a-killed-soldier-lying-on-the-ground-23566 | Mixkit | Mixkit | persoană deja la sol (fără cădere), cadru apropiat. |
| gm_s{1,2,3}fNN_hold.mp4, gm_s2f12.mp4 | github.com/ekramalam/GMDCSA24-A-Dataset-for-Human-Fall-Detection-in-Videos (Subject N/Fall/NN.mp4) | E. Alam et al. | MIT | interior (apartament), căderi din mers / din picioare / de pe scaun; momentele sunt în Fall.csv din repo. |
| urfallNN_hold.mp4 | fenix.ur.edu.pl/~mkepski/ds/uf.html (fall-NN-cam0.mp4, jumătatea RGB) | Kwolek & Kepski, UR Fall Detection | uz academic necomercial (vezi pagina; neverificat de mine) | interior (birou), cădere din picioare / de pe scaun. |

## fight/

| Fișier | Sursă | Autor | Licență | Ce se întâmplă |
|---|---|---|---|---|
| px10505848_street.mp4 | pexels.com/video/two-boys-fighting-on-the-ground-10505848 | cottonbro studio | Pexels | EXTERIOR, 13 s, între blocuri: doi tineri se îmbrâncesc, cad și se luptă la sol. Regizat. |
| px10505850_street2.mp4 | pexels.com/video/boy-with-baseball-bat-watching-boys-fighting-10505850 | cottonbro studio | Pexels | continuarea: luptă la sol, al treilea cu bâtă se apropie. |
| px5275235_court.mp4 | pexels.com/video/men-fighting-while-playing-basketball-5275235 | cottonbro studio | Pexels | EXTERIOR, 8 s, teren de baschet: doi bărbați se împing și se iau la bătaie. |
| mixkit49608.mp4 | mixkit.co/free-stock-video/a-thug-in-a-pink-suit-kicks-and-hits-an-49608 | Mixkit | Mixkit | un singur om lovește un televizor cu bâta (nu e bătaie între două persoane). |
| mixkit40967/40969/40974.mp4 | mixkit.co/free-stock-video/boxers-hitting-in-a-fight-40967, ...-40969, ...-40974 | Mixkit | Mixkit | box în ring (40974 e portret). |
| rwf_fight_NNNN.mp4, rwf_non_NNNN.mp4 | huggingface.co/datasets/nghaanh03/RWF-2000 (raw/val/Fight, raw/val/NonFight) | Cheng et al., RWF-2000 (SMIIP Lab) | DOAR CERCETARE (acord RWF-2000); oglinda HF nu declară licență, oglinda A1mal/RWF-2000-Dataset declară MIT | CCTV real, 5 s per clip. Folosiți doar pentru evaluare, nu le proiectați public. |

## Ce nu am putut obține

- Wikimedia Commons API: răspunde cu pagină de eroare (rate limit) la căutare; am refolosit doar clipurile Commons deja descărcate.
- Mixkit: fără cont se pot lua doar 360p/720p (1080p dă 403).
- HF `xentim/fall-detection-sample`: acces restricționat (gated). `34data/*`, `backseollgi/RWF-2000`: doar arhive zip de 0,1–12 GB, fără licență declarată; sărit.
- Pexels/Pixabay „fainting / collapse / heat stroke”: rezultatele sunt aproape toate interior sau fără cădere propriu-zisă; singurele căderi în exterior găsite sunt cele două de pe Mixkit.
- Kaggle MCP: nefolosit (lipsă de timp).
