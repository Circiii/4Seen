/**
 * Grila ecranului, după referință: harta ocupă tot ecranul, peste ea stau coloana stângă, coloana dreaptă,
 * bara de sus și zona centrală (titlu sus, controale + cardul de jos). Harta își centrează zborurile între coloane.
 */
export const GAP = 16 // marginea și distanța dintre carduri
export const NAV_H = 64 // bara de navigare
export const RAIL_L = 320 // lățimea coloanei stângi
export const RAIL_R = 320 // lățimea coloanei drepte
export const TITLE_H = 112 // titlul mare + rândul de pastile de sub el
export const DOCK_H = 232 // cardul de jos din centru + bara de legendă

/** zona liberă a hărții, pentru padding-ul camerei MapLibre */
export const MAP_PADDING = {
  top: NAV_H + TITLE_H + GAP,
  bottom: DOCK_H + GAP * 2,
  left: GAP + RAIL_L + GAP,
  right: GAP + RAIL_R + GAP,
}
