import { useSyncExternalStore } from "react"

/**
 * Grila ecranului, după referință: harta ocupă tot ecranul, peste ea stau coloana stângă, coloana dreaptă,
 * bara de sus și zona centrală (titlu sus, controale + cardul de jos). Harta își centrează zborurile între coloane.
 *
 * Trei trepte după lățime: „wide” (de la 1360 px) ca în referință; „mid” (1100–1359, laptop) cu coloane mai
 * înguste; „compact” (tabletă în picioare, telefon): harta sus, cardurile dedesubt, într-o singură coloană care
 * se derulează. Valorile de mai jos se schimbă odată cu treapta (sunt legături vii); componentele care le folosesc
 * citesc treapta cu useTier(), ca să se redeseneze.
 */
export type Tier = "wide" | "mid" | "compact"

const tierOf = (w: number): Tier => (w < 1100 ? "compact" : w < 1360 ? "mid" : "wide")

export let GAP = 16 // marginea și distanța dintre carduri
export const NAV_H = 64 // bara de navigare
export let RAIL_L = 320 // lățimea coloanei stângi
export let RAIL_R = 320 // lățimea coloanei drepte
export const TITLE_H = 112 // titlul mare + rândul de pastile de sub el
export const DOCK_H = 232 // cardul de jos din centru + bara de legendă

let tier: Tier = "wide"
function apply(t: Tier) {
  tier = t
  GAP = t === "wide" ? 16 : 12
  RAIL_L = RAIL_R = t === "wide" ? 320 : 304
}
apply(typeof window === "undefined" ? "wide" : tierOf(window.innerWidth))

const subs = new Set<() => void>()
if (typeof window !== "undefined") {
  window.addEventListener("resize", () => {
    const t = tierOf(window.innerWidth)
    if (t === tier) return
    apply(t)
    for (const f of subs) f()
  })
}
const subscribe = (f: () => void) => {
  subs.add(f)
  return () => {
    subs.delete(f)
  }
}
const snapshot = () => tier

/** treapta de acum; componenta se redesenează când se schimbă */
export function useTier(): Tier {
  return useSyncExternalStore(subscribe, snapshot, snapshot)
}

/** zona liberă a hărții, pentru padding-ul camerei MapLibre (pe ecran îngust harta stă singură, sus) */
export const MAP_PADDING = {
  get top() {
    return tier === "compact" ? NAV_H + 40 : NAV_H + TITLE_H + GAP
  },
  get bottom() {
    return tier === "compact" ? 72 : DOCK_H + GAP * 2
  },
  get left() {
    return tier === "compact" ? 16 : GAP + RAIL_L + GAP
  },
  get right() {
    return tier === "compact" ? 16 : GAP + RAIL_R + GAP
  },
}
