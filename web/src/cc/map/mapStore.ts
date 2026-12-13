// Starea interfeței hărții: ce straturi se văd, dacă imaginile satelitare au venit, ce e ales pe hartă,
// vederea (relief sau de sus) și comenzile camerei (le înregistrează harta, le folosesc butoanele din CenterDock).
import { create } from "zustand"

export type LayerKey = "cams" | "teams" | "crowd" | "zones"
export const LAYER_KEYS: LayerKey[] = ["cams", "teams", "crowd", "zones"]

/** echipa sau camera aleasă cu clic pe hartă (fereastra de sticlă se ancorează lângă ea) */
export type Pick = { kind: "team" | "cam"; id: string } | null

const VIEW_KEY = "4seen.map.view"
function readView3d() {
  try {
    return localStorage.getItem(VIEW_KEY) !== "2d"
  } catch {
    return true
  }
}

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
  /** vederea în relief (implicit) sau de sus, ca o schemă */
  view3d: boolean
  setView3d: (v: boolean) => void
  /** orientarea curentă a hărții (grade), pentru săgeata nordului */
  bearing: number
  setBearing: (b: number) => void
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
  view3d: readView3d(),
  setView3d: (view3d) => {
    try {
      localStorage.setItem(VIEW_KEY, view3d ? "3d" : "2d")
    } catch {
      /* fără localStorage (mod privat): alegerea ține doar până la reîncărcare */
    }
    set({ view3d })
  },
  bearing: 114,
  setBearing: (b) => set((s) => (Math.abs(s.bearing - b) < 0.5 ? s : { bearing: b })),
}))
