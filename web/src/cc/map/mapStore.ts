// Starea interfeței hărții (doar pentru hartă): ce straturi se văd și dacă imaginile satelitare au venit.
import { create } from "zustand"

export type LayerKey = "cams" | "teams" | "crowd" | "zones"
export const LAYER_KEYS: LayerKey[] = ["cams", "teams", "crowd", "zones"]

interface MapUi {
  layers: Record<LayerKey, boolean>
  setLayers: (on: LayerKey[]) => void
  /** null = încă nu știm; false = nu s-a încărcat nicio dală (fără internet) */
  satOk: boolean | null
  setSatOk: (v: boolean) => void
}

export const useMapUi = create<MapUi>((set) => ({
  layers: { cams: true, teams: true, crowd: true, zones: true },
  setLayers: (on) => set({ layers: { cams: on.includes("cams"), teams: on.includes("teams"), crowd: on.includes("crowd"), zones: on.includes("zones") } }),
  satOk: null,
  setSatOk: (v) => set((s) => (s.satOk === v ? s : { satOk: v })),
}))
