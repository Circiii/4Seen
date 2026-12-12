import { create } from "zustand"
import { useStore } from "@/lib/store"
import type { Mode } from "@/lib/types"

/**
 * Istoricul riscului pe zone, adunat în browser de la încărcarea paginii (serverul trimite doar starea de acum).
 * Demo: lam pe zone, pe ceasul festivalului (minute de la 16:00). Live: densitatea măsurată, pe ora reală.
 */
export interface Sample {
  /** minute: în Demo de la 16:00 (t_min), în Live de la miezul nopții */
  t: number
  v: Record<string, number>
}

interface History {
  mode: Mode
  pts: Sample[]
}

const MAX_PTS = 900

export const useHistory = create<History>(() => ({ mode: "demo", pts: [] }))

/** minutul de acum pe axa graficului */
export function minuteNow(mode: Mode, tMin: number | null | undefined): number | null {
  if (mode === "live") {
    const d = new Date()
    return d.getHours() * 60 + d.getMinutes() + d.getSeconds() / 60
  }
  return tMin ?? null
}

useStore.subscribe((s, p) => {
  if (!s.risk || s.risk === p.risk) return
  const mode: Mode = s.risk.mode ?? s.mode
  const t = minuteNow(mode, s.scenario?.t_min)
  if (t == null) return
  const v: Record<string, number> = {}
  for (const [z, r] of Object.entries(s.risk.zones)) {
    const x = mode === "live" ? r.dens : r.lam
    if (x != null) v[z] = x
  }
  useHistory.setState((h) => {
    let pts = h.mode === mode ? h.pts : []
    const last = pts[pts.length - 1]
    // ceasul a sărit înapoi (reset demo): începem din nou
    if (last && t < last.t - 0.01) pts = []
    else if (last && t - last.t < 0.005) pts = pts.slice(0, -1)
    return { mode, pts: [...pts, { t, v }].slice(-MAX_PTS) }
  })
})

/** minute → "22:45" (Demo: ceasul pornește la 16:00) */
export function clockAt(mode: Mode, t: number): string {
  const m = Math.floor((mode === "live" ? t : 16 * 60 + t) + 0.0001) % (24 * 60)
  return `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`
}
