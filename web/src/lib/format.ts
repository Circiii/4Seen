import type { IncStatus, IncType, TeamType } from "./types"

/** 134 → "2:14" */
export function mmss(s: number | null | undefined): string {
  if (s == null || Number.isNaN(s)) return "–"
  const v = Math.max(0, Math.round(s))
  return `${Math.floor(v / 60)}:${String(v % 60).padStart(2, "0")}`
}

export const now = () => Date.now() / 1000

export const TYPE_LABEL: Record<IncType, string> = {
  "CĂDERE": "Cădere",
  "CONFLICT": "Conflict",
  "CONTRA-FLUX": "Contra-flux",
  "TURBULENȚĂ": "Turbulență",
  "DENSITATE": "Densitate",
  "AJUTOR": "Semnal ajutor",
}

/** ce vede camera, în cuvinte simple */
export const TYPE_HINT: Record<IncType, string> = {
  "CĂDERE": "Persoană la sol de peste 3 s",
  "CONFLICT": "Posibil conflict. De confirmat",
  "CONTRA-FLUX": "Mers împotriva mulțimii",
  "TURBULENȚĂ": "Mișcare haotică în mulțime",
  "DENSITATE": "Prea mulți oameni pe m²",
  "AJUTOR": "Brațe în X deasupra capului",
}

/** roșu = critic acum, auriu = atenție */
export const TYPE_TONE: Record<IncType, "crit" | "warn"> = {
  "CĂDERE": "crit",
  "CONFLICT": "crit",
  "CONTRA-FLUX": "warn",
  "TURBULENȚĂ": "warn",
  "DENSITATE": "warn",
  "AJUTOR": "crit",
}

export const TONE_HEX = { crit: "#ff453a", warn: "#ffc94d" } as const

export const ROLE: Record<TeamType, string> = { medic: "Medic", sec: "Securitate", steward: "Steward" }

export const STEPS: { key: IncStatus; label: string }[] = [
  { key: "nou", label: "Detectat" },
  { key: "alocat", label: "Alocat" },
  { key: "în drum", label: "În drum" },
  { key: "la fața locului", label: "Ajuns" },
  { key: "rezolvat", label: "Rezolvat" },
]

export function stepIndex(s: IncStatus): number {
  const i = STEPS.findIndex((x) => x.key === s)
  return i < 0 ? 0 : i
}

/** timpul de confirmare înainte de realocare automată (app.py: escalate după 45 s) */
export const ACK_WINDOW = 45

export const LEVEL_LABEL = ["scăzut", "moderat", "ridicat", "critic"] as const

export function levelOf(lam: number): 0 | 1 | 2 | 3 {
  return lam < 0.5 ? 0 : lam < 1.2 ? 1 : lam < 2.5 ? 2 : 3
}

export function ago(ts: number): string {
  const s = Math.max(0, now() - ts)
  if (s < 60) return `${Math.floor(s)} s`
  return `${Math.floor(s / 60)} min`
}

/** "22:15" + 30 min → "22:45" */
export function addMin(clock: string, m: number): string {
  const [h, mi] = clock.split(":").map(Number)
  if (Number.isNaN(h)) return clock
  const t = (h * 60 + mi + m + 24 * 60) % (24 * 60)
  return `${String(Math.floor(t / 60)).padStart(2, "0")}:${String(t % 60).padStart(2, "0")}`
}

export const nf = (v: number, d = 1) => v.toLocaleString("ro-RO", { minimumFractionDigits: d, maximumFractionDigits: d })
