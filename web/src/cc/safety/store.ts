// Traseele de siguranță: dacă se vede planul de evacuare și ce zonă e aleasă în el.
import { create } from "zustand"
import type { Egress, EgressZone } from "@/lib/types"

interface Safety {
  /** planul de evacuare pe hartă și cardul lui în coloana stângă */
  evac: boolean
  setEvac: (on: boolean) => void
  /** zona aleasă în card: traseul ei iese în față pe hartă, iar cardul arată textele pentru ecrane */
  zone: string | null
  setZone: (z: string | null) => void
}

export const useSafety = create<Safety>((set) => ({
  evac: false,
  setEvac: (evac) => set({ evac, zone: null }),
  zone: null,
  setZone: (zone) => set({ zone }),
}))

/** minute întregi, rotunjite în sus (un plan de evacuare nu promite mai puțin decât calculează) */
export const minutes = (s: number | null | undefined) => (s == null ? "–" : `${Math.max(1, Math.ceil(s / 60))} min`)

/** 130.462 → „130 mii”, 8.400 → „8,4 mii”, 900 → „900” */
export function people(n: number): string {
  if (n < 1000) return String(n)
  const k = n / 1000
  return `${k.toLocaleString("ro-RO", { maximumFractionDigits: k < 10 ? 1 : 0 })} mii`
}

/** tonul unui timp de golire: până la 15 min liniște, până la 30 atenție, peste critic */
export function clearTone(s: number | null | undefined): "ink" | "warn" | "crit" {
  if (s == null) return "crit"
  return s <= 15 * 60 ? "ink" : s <= 30 * 60 ? "warn" : "crit"
}

/** zonele, de la cea care se golește cel mai greu */
export function slowestFirst(e: Egress): [string, EgressZone][] {
  return Object.entries(e.zones).sort((a, b) => (b[1].clearance_s ?? 1e9) - (a[1].clearance_s ?? 1e9))
}
