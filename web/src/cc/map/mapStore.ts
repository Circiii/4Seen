// Starea interfeței hărții: ce straturi se văd, dacă imaginile satelitare au venit, ce e ales pe hartă
// și comenzile camerei (le înregistrează harta, le folosesc butoanele din CenterDock).
import { create } from "zustand"

export type LayerKey = "cams" | "teams" | "crowd" | "zones"
export const LAYER_KEYS: LayerKey[] = ["cams", "teams", "crowd", "zones"]

/** echipa sau camera aleasă cu clic pe hartă (fereastra de sticlă se ancorează lângă ea) */
export type Pick = { kind: "team" | "cam"; id: string } | null

export interface MapCtl {
  zoomIn: () => void
  zoomOut: () => void
  recenter: () => void
  /** zboară la un punct din unitățile locale */
  flyTo: (x: number, y: number) => void
}

interface MapUi {
  layers: Record<LayerKey, boolean>
  setLayers: (on: LayerKey[]) => void
  /** null = încă nu știm; false = nu s-a încărcat nicio dală (fără internet) */
  satOk: boolean | null
  setSatOk: (v: boolean) => void
  pick: Pick
  setPick: (p: Pick) => void
  /** fereastra echipei trimise a fost închisă cu clic pe hartă (revine la următorul incident) */
  quiet: boolean
  setQuiet: (q: boolean) => void
  ctl: MapCtl | null
  setCtl: (c: MapCtl | null) => void
  /** festivalul în 3D (scene, mulțime, rute ca panglici); altfel schema plată de sus */
  is3d: boolean
  setIs3d: (on: boolean) => void
}

export const useMapUi = create<MapUi>((set) => ({
  layers: { cams: true, teams: true, crowd: true, zones: true },
  setLayers: (on) => set({ layers: { cams: on.includes("cams"), teams: on.includes("teams"), crowd: on.includes("crowd"), zones: on.includes("zones") } }),
  satOk: null,
  setSatOk: (v) => set((s) => (s.satOk === v ? s : { satOk: v })),
  pick: null,
  setPick: (pick) => set({ pick, quiet: false }),
  quiet: false,
  setQuiet: (quiet) => set({ quiet }),
  ctl: null,
  setCtl: (ctl) => set({ ctl }),
  is3d: true,
  setIs3d: (is3d) => set({ is3d }),
}))
