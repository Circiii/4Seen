# Rezultate evaluare clipuri (eval_clips.py)

Setări: YOLO11m-pose + ByteTrack, down_secs=3, direction=off (fall/fight) / auto (crowd); fiecare clip rulat în timp real, în buclă, 2 x durata + 6 s. `t` = secunde reale de la pornirea clipului; `poz` = poziția aproximativă în clip (t mod durată). `vp` = P(bătaie) maxim din 3D-ResNet RWF-2000.

| Clip | Durată | Așteptat | Detectat (tip @t / poz) | OK | FPS | vp max | pers. max |
|---|---:|---|---|:-:|---:|---:|---:|
| crowd/charlwood_720p_45s.mp4 | 45.0 | - | CONTRA-FLUX @21.8s (poz 21.8s) persoană în contrasens față de fluxul mulțimii; CONTRA-FLUX @67.3s (poz 22.2s) persoană în contrasens față de fluxul mulțimii | FALS | 9.2 | 0.1 | 13 |
| crowd/concert_crowd.mp4 | 8.2 | - | nimic | da | 8.9 | 0.46 | 12 |
| crowd/entr_px37994383_gate.mp4 | 21.1 | - | CONTRA-FLUX @14.2s (poz 14.2s) persoană în contrasens față de fluxul mulțimii; CONTRA-FLUX @14.9s (poz 14.9s) persoană în contrasens față de fluxul mulțimii; CONTRA-FLUX @19.9s (poz 19.9s) persoană în contrasens față de fluxul mulțimii; CONTRA-FLUX @41.8s (poz 20.7s) persoană în contrasens față de fluxul mulțimii | FALS | 10.2 | 0.0 | 14 |
| crowd/entr_px39239779_stadium.mp4 | 11.9 | - | TURBULENȚĂ @10.5s (poz 10.5s) mișcare haotică în mulțime (×3.9 față de normal) | FALS | 13.1 | 0.0 | 15 |
| crowd/entr_px9548487_walk.mp4 | 24.0 | - | nimic | da | 12.8 | 0.02 | 12 |
| crowd/foh_mk14088_night.mp4 | 7.6 | - | nimic | da | 14.8 | 0.2 | 9 |
| crowd/foh_px26744649_jump.mp4 | 14.0 | - | nimic | da | 12.5 | 0.76 | 7 |
| crowd/foh_px26744705_purple.mp4 | 16.1 | - | nimic | da | 9.3 | 1.0 | 9 |
| crowd/foh_px26745109_red.mp4 | 11.8 | - | nimic | da | 10.7 | 0.21 | 6 |
| crowd/jhb_pride_crowd.mp4 | 13.5 | - | nimic | da | 9.9 | 0.87 | 10 |
| crowd/main_mk4188_stage.mp4 | 7.8 | - | nimic | da | 12.9 | 0.01 | 5 |
| crowd/main_px3895037_aerial.mp4 | 24.0 | - | nimic | da | 13.2 | 0.0 | 1 |
| crowd/main_px3941285_overhead.mp4 | 24.0 | - | nimic | da | 15.0 | 0.02 | 3 |
| crowd/main_px8087044_aerial.mp4 | 24.0 | - | nimic | da | 17.0 | 0.0 | 1 |
| crowd/moshing_480p_33s.mp4 | 33.8 | - | nimic | da | 10.2 | 0.39 | 4 |
| fall/gm_s1f01_hold.mp4 | 12.9 | CĂDERE | CĂDERE @11.6s (poz 11.6s) persoană la sol, nu se ridică (3s); CĂDERE @22.0s (poz 9.1s) persoană la sol, nu se ridică (3s) | da | 9.4 | 0.0 | 1 |
| fall/gm_s1f04_hold.mp4 | 11.0 | CĂDERE | CĂDERE @7.0s (poz 7.0s) cădere bruscă, nu se ridică (3s); CĂDERE @17.8s (poz 6.8s) persoană la sol, nu se ridică (3s) | da | 9.1 | 0.01 | 2 |
| fall/gm_s1f08_hold.mp4 | 10.4 | CĂDERE | CĂDERE @6.0s (poz 6.0s) cădere bruscă, nu se ridică (3s); CĂDERE @16.0s (poz 5.6s) persoană la sol, nu se ridică (3s) | da | 8.8 | 0.0 | 1 |
| fall/gm_s1f13_hold.mp4 | 10.3 | CĂDERE | nimic | RATAT | 13.7 | 0.0 | 1 |
| fall/gm_s2f05_hold.mp4 | 10.5 | CĂDERE | CĂDERE @8.0s (poz 8.0s) cădere bruscă, nu se ridică (3s); CĂDERE @17.0s (poz 6.4s) persoană la sol, nu se ridică (3s) | da | 8.4 | 0.0 | 1 |
| fall/gm_s2f12.mp4 | 12.3 | CĂDERE | nimic | RATAT | 9.7 | 0.0 | 1 |
| fall/gm_s2f16_hold.mp4 | 10.0 | CĂDERE | CĂDERE @5.5s (poz 5.5s) persoană la sol, nu se ridică (3s); CĂDERE @15.6s (poz 5.5s) persoană la sol, nu se ridică (3s); CĂDERE @25.8s (poz 5.7s) persoană la sol, nu se ridică (3s) | da | 8.7 | 0.0 | 1 |
| fall/gm_s3f01_hold.mp4 | 9.8 | CĂDERE | CĂDERE @5.9s (poz 5.9s) cădere bruscă, nu se ridică (3s); CĂDERE @15.3s (poz 5.5s) persoană la sol, nu se ridică (3s); CĂDERE @24.9s (poz 5.2s) persoană la sol, nu se ridică (3s) | da | 7.7 | 0.0 | 1 |
| fall/gm_s3f15_hold.mp4 | 11.7 | CĂDERE | nimic | RATAT | 8.2 | 0.0 | 1 |
| fall/gm_s3f19_hold.mp4 | 11.7 | CĂDERE | nimic | RATAT | 9.3 | 0.44 | 2 |
| fall/mixkit23566.mp4 | 9.2 | CĂDERE | nimic | RATAT | 7.5 | 0.0 | 1 |
| fall/mixkit23814.mp4 | 21.7 | CĂDERE | CĂDERE @22.1s (poz 0.4s) persoană la sol, nu se ridică (3s); CĂDERE @44.2s (poz 0.8s) persoană la sol, nu se ridică (3s) | da | 8.8 | 0.0 | 1 |
| fall/mixkit48071.mp4 | 13.6 | CĂDERE | CĂDERE @10.0s (poz 10.0s) persoană la sol, nu se ridică (3s); CĂDERE @20.9s (poz 7.3s) cădere bruscă, nu se ridică (3s) | da | 12.3 | 0.0 | 1 |
| fall/urfall03_hold.mp4 | 13.2 | CĂDERE | nimic | RATAT | 9.1 | 0.0 | 1 |
| fall/urfall08_hold.mp4 | 9.0 | CĂDERE | CĂDERE @6.4s (poz 6.4s) cădere bruscă, nu se ridică (3s); CĂDERE @15.3s (poz 6.3s) persoană la sol, nu se ridică (3s) | da | 9.3 | 0.24 | 2 |
| fall/urfall12_hold.mp4 | 9.7 | CĂDERE | CĂDERE @6.8s (poz 6.8s) cădere bruscă, nu se ridică (3s); CĂDERE @15.5s (poz 5.8s) persoană la sol, nu se ridică (3s) | da | 7.5 | 0.37 | 2 |
| fall/urfall17_hold.mp4 | 9.2 | CĂDERE | nimic | RATAT | 10.7 | 0.0 | 1 |
| fall/urfall22_hold.mp4 | 7.9 | CĂDERE | CĂDERE @5.1s (poz 5.1s) persoană la sol, nu se ridică (3s); CĂDERE @12.5s (poz 4.7s) persoană la sol, nu se ridică (3s); CĂDERE @20.7s (poz 5.0s) persoană la sol, nu se ridică (3s) | da | 9.7 | 0.0 | 1 |
| fall/urfall27_hold.mp4 | 9.1 | CĂDERE | nimic | RATAT | 9.4 | 0.0 | 1 |
| fight/mixkit40967.mp4 | 13.0 | CONFLICT | nimic | RATAT | 9.1 | 0.5 | 3 |
| fight/mixkit40969.mp4 | 9.4 | CONFLICT | nimic | RATAT | 9.3 | 0.09 | 2 |
| fight/mixkit40974.mp4 | 14.0 | CONFLICT | nimic | RATAT | 6.6 | 0.07 | 3 |
| fight/mixkit49608.mp4 | 12.8 | CONFLICT | nimic | RATAT | 9.1 | 0.01 | 2 |
| fight/px10505848_street.mp4 | 12.9 | CONFLICT | CĂDERE @13.0s (poz 0.2s) persoană la sol, nu se ridică (3s); CĂDERE @24.5s (poz 11.6s) cădere bruscă, nu se ridică (4s) | RATAT | 8.4 | 0.55 | 2 |
| fight/px10505850_street2.mp4 | 13.5 | CONFLICT | CĂDERE @22.9s (poz 9.4s) persoană la sol, nu se ridică (3s) | RATAT | 9.8 | 0.78 | 3 |
| fight/px5275235_court.mp4 | 8.4 | CONFLICT | nimic | RATAT | 7.9 | 0.8 | 4 |
| fight/rwf_fight_0006.mp4 | 5.0 | CONFLICT | nimic | RATAT | 10.4 | 0.27 | 2 |
| fight/rwf_fight_0007.mp4 | 5.0 | CONFLICT | nimic | RATAT | 9.8 | 0.05 | 2 |
| fight/rwf_fight_0008.mp4 | 5.0 | CONFLICT | nimic | RATAT | 9.3 | 0.06 | 2 |
| fight/rwf_fight_0009.mp4 | 5.0 | CONFLICT | nimic | RATAT | 11.1 | 0.0 | 0 |
| fight/rwf_fight_0020.mp4 | 5.0 | CONFLICT | nimic | RATAT | 9.4 | 1.0 | 6 |
| fight/rwf_fight_0040.mp4 | 5.0 | CONFLICT | nimic | RATAT | 10.0 | 0.56 | 2 |
| fight/rwf_fight_0060.mp4 | 4.3 | CONFLICT | nimic | RATAT | 10.3 | 0.67 | 2 |
| fight/rwf_fight_0080.mp4 | 5.0 | CONFLICT | CONFLICT @10.6s (poz 0.6s) model video RWF-2000: P(bătaie)=0.93 + contact fizic între 2 persoane | da | 9.3 | 0.97 | 5 |
| fight/rwf_fight_0100.mp4 | 4.6 | CONFLICT | nimic | RATAT | 19.3 | 1.0 | 5 |
| fight/rwf_fight_0120.mp4 | 5.0 | CONFLICT | nimic | RATAT | 9.6 | 0.94 | 5 |
| fight/rwf_fight_0140.mp4 | 5.0 | CONFLICT | nimic | RATAT | 9.6 | 0.75 | 6 |
| fight/rwf_fight_0160.mp4 | 5.0 | CONFLICT | nimic | RATAT | 9.1 | 0.51 | 11 |
| fight/rwf_fight_0180.mp4 | 5.0 | CONFLICT | CONFLICT @14.0s (poz 4.0s) model video RWF-2000: P(bătaie)=1.00 + contact fizic între 2 persoane | da | 9.3 | 0.82 | 3 |
| fight/rwf_non_0001.mp4 | 5.0 | - | nimic | da | 9.5 | 0.0 | 1 |
| fight/rwf_non_0002.mp4 | 5.0 | - | nimic | da | 9.4 | 0.12 | 10 |
| fight/rwf_non_0003.mp4 | 5.0 | - | nimic | da | 9.6 | 0.05 | 2 |
| fight/rwf_non_0020.mp4 | 5.0 | - | nimic | da | 9.6 | 0.0 | 1 |
| fight/rwf_non_0040.mp4 | 5.0 | - | nimic | da | 11.0 | 0.0 | 0 |
| fight/rwf_non_0060.mp4 | 5.0 | - | nimic | da | 9.1 | 0.01 | 2 |
| fight/rwf_non_0080.mp4 | 5.0 | - | nimic | da | 11.8 | 0.0 | 1 |
| fight/rwf_non_0100.mp4 | 5.0 | - | nimic | da | 9.1 | 0.05 | 6 |
| fight/rwf_non_0120.mp4 | 5.0 | - | nimic | da | 12.8 | 0.0 | 3 |
| fight/rwf_non_0140.mp4 | 5.0 | - | nimic | da | 10.0 | 0.0 | 10 |
| fight/rwf_non_0160.mp4 | 5.0 | - | nimic | da | 16.0 | 0.0 | 0 |
| fight/rwf_non_0180.mp4 | 5.0 | - | nimic | da | 11.0 | 0.0 | 0 |

## Totaluri

| Metrică | Valoare |
|---|---|
| Căderi detectate / clipuri cu cădere | 11 / 19 |
| CĂDERE false pe clipuri fără cădere | 3 alarme în 2 / 47 clipuri |
| Bătăi detectate / clipuri cu bătaie | 2 / 20 |
| CONFLICT fals pe clipuri fără bătaie | 0 alarme în 0 / 46 clipuri |
| din care pe RWF NonFight | 0 / 12 clipuri |
| Alarme false / minut pe clipuri de mulțime | 7 în 11.1 min = 0.63/min |
| CONTRA-FLUX pe clipuri de mulțime | 6 |
| TURBULENȚĂ pe clipuri de mulțime | 1 (pe moshing e așteptată, nu e numărată ca falsă) |
| vp max mediu: bătaie / non-bătaie RWF | 0.52 / 0.02 |

## Note (adăugate manual)

- Condiții: rularea de bază a avut 4–6 fluxuri simultan + serverul de pe 8765 pe același GPU, deci doar ~9–13 FPS per flux. Cu 3 fluxuri într-un proces (configurația demo): 12–17 FPS; un singur flux: ~20 FPS.
- Confirmare în configurația demo (3 camere, un proces): `fall/mixkit48071.mp4` → CĂDERE la 10,0 s și 20,9 s (a doua buclă: ~7,3 s de la începutul clipului; căderea e la ~2,5 s); `crowd/foh_px26744649_jump.mp4` și `crowd/main_px8087044_aerial.mp4` → zero evenimente.
- `crowd/entr_px37994383_gate.mp4`: 4 × CONTRA-FLUX cu direction=auto (flux în ambele sensuri la poartă). Rulat separat cu direction=off: zero evenimente (`rerun_gate_off.json`).
- Bătăi, nedeterminist: `rwf_fight_0080` și `rwf_fight_0180` au dat CONFLICT în prima rulare (10,6 s, respectiv 14,0 s) dar NU la repetare (`rerun_fights.json`), deși vp a fost 0,98 / 0,85. Niciun clip de bătaie nu e detectat fiabil.
- Cele 3 alarme CĂDERE „false” sunt pe `fight/px10505848_street` și `px10505850_street2`: luptătorii chiar sunt la sol (luptă la sol regizată), deci nu sunt cu adevărat false.
- Modelul video dă P(bătaie) mare pe public dens de concert: 1,00 pe `foh_px26744705_purple`, 0,87 pe `jhb_pride_crowd`, 0,82 pe `foh_px26744649_jump`. Singurul lucru care oprește alarma este condiția de pereche apropiată cu lovituri.
- Numărul de persoane (YOLO) pe clipurile aeriene de noapte este 0–1: arată bine, dar contorul de persoane rămâne aproape zero. Pe FOH: 6–9 detectate din sute (public dens, întuneric); pe intrări: 14–15.
- Căderi ratate (8/19): urfall03/17/27, gm_s1f13, gm_s2f12, gm_s3f15, gm_s3f19 (clipuri de noapte / 640x480 / corp parțial) și mixkit23566 (cadru apropiat, persoană deja la sol).
