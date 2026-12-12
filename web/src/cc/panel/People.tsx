import { useEffect, useMemo, useState } from "react"
import NumberFlow from "@number-flow/react"
import { cn } from "@/lib/utils"
import { useStore } from "@/lib/store"
import { addMin } from "@/lib/format"
import { useSteady } from "@/lib/hooks"
import { one } from "./lib"

const BARS = 60 // 30 de minute ale ceasului, o bară la 30 s
const STEP = 0.5 // minute de ceas pe bară
const CRIT_DENS = 4

/** oamenii din cadre, adunați în browser: [minutul ceasului festivalului, oameni] */
let hist: [number, number][] = []
const subs = new Set<() => void>()

/**
 * Oamenii văzuți acum. În Live, pe zone, de la server: două telefoane care văd același loc nu numără
 * aceiași oameni de două ori. În Demo fiecare cameră are zona ei, deci se adună camerele.
 */
function totalPeople(s: ReturnType<typeof useStore.getState>) {
  if (s.mode === "live") return Object.values(s.risk?.zones ?? {}).reduce((n, z) => n + (z.covered && z.people ? z.people : 0), 0)
  return s.camIds.reduce((n, id) => {
    const c = s.cams[id]
    return c && c.status === "live" ? n + (c.count || c.persons || 0) : n
  }, 0)
}
const peopleNow = () => totalPeople(useStore.getState())

// o probă la 2 s, cât timp e deschisă pagina
const timer = setInterval(() => {
  const t = useStore.getState().scenario?.t_min
  if (t == null || !useStore.getState().ready) return
  // ceasul a sărit înapoi (reset, alt mod): istoricul vechi nu mai are sens
  if (hist.length && t < hist[hist.length - 1][0] - 1) hist = []
  hist = [...hist.filter(([m]) => m > t - BARS * STEP - 1), [t, peopleNow()]]
  subs.forEach((f) => f())
}, 2000)
import.meta.hot?.dispose(() => clearInterval(timer))

function useHist() {
  const [, tick] = useState(0)
  useEffect(() => {
    const f = () => tick((n) => n + 1)
    subs.add(f)
    return () => {
      subs.delete(f)
    }
  }, [])
  return hist
}

/** cardul „Oameni în cadre”, analogul „Riders today” din referință */
export function PeopleCard({ className }: { className?: string }) {
  const cams = useStore((s) => s.cams)
  const camIds = useStore((s) => s.camIds)
  const risk = useStore((s) => s.risk)
  const coverage = useStore((s) => s.coverage)
  const zones = useStore((s) => s.graph?.zones)
  const clock = useStore((s) => s.clock)
  const tNow = useStore((s) => s.scenario?.t_min ?? 0)
  const h = useHist()

  const live = camIds.map((id) => cams[id]).filter((c) => c?.status === "live")
  const people = useStore(totalPeople)
  const shown = useSteady(people)

  // zonele peste prag: din cameră, din acoperire (Live) sau din model (Demo)
  const dens: Record<string, number> = {}
  for (const c of live) if (c.density != null) dens[c.zone] = Math.max(dens[c.zone] ?? 0, c.density)
  for (const [z, v] of Object.entries(coverage)) if (v.density != null) dens[z] = Math.max(dens[z] ?? 0, v.density)
  for (const [z, v] of Object.entries(risk?.zones ?? {})) if (v.dens != null) dens[z] = Math.max(dens[z] ?? 0, v.dens)
  const hot = Object.entries(dens)
    .filter(([, v]) => v >= CRIT_DENS)
    .sort((a, b) => b[1] - a[1])

  // barele: maximul din fiecare jumătate de minut de ceas, cele mai vechi în stânga
  const bars = useMemo(() => {
    const b: (number | null)[] = Array(BARS).fill(null)
    for (const [m, v] of h) {
      const k = BARS - 1 - Math.floor((tNow - m) / STEP)
      if (k >= 0 && k < BARS) b[k] = Math.max(b[k] ?? 0, v)
    }
    return b
  }, [h, tNow])
  const max = Math.max(1, ...bars.map((v) => v ?? 0))
  const peak = Math.max(0, ...bars.map((v) => v ?? 0))

  return (
    <section className={cn("glass shrink-0 px-4 pt-4 pb-3.5", className)} aria-label="Oameni în cadre">
      <header className="flex items-baseline justify-between gap-3">
        <h2 className="text-[16px] text-ink">Oameni în cadre</h2>
        <span className="truncate text-[12.5px] text-ink-3">
          {live.length} {live.length === 1 ? "cameră" : "camere"} · vârf {peak.toLocaleString("ro-RO")}
        </span>
      </header>

      <div className="mt-2 flex items-baseline gap-3">
        <NumberFlow value={shown} locales="ro-RO" className="text-[38px] leading-none font-light tracking-tight text-ink tnum" />
        <span className="text-[13px] text-ink-3">acum, în cadre</span>
      </div>

      <div className="mt-3 flex min-w-0 items-center gap-1.5">
        <span className="shrink-0 text-[12px] text-ink-3">Peste {CRIT_DENS} pers/m²:</span>
        {hot.length ? (
          <span className="flex min-w-0 gap-1.5">
            {hot.slice(0, 2).map(([z, v]) => (
              <span
                key={z}
                title={`${zones?.[z]?.name ?? z}: ${one(v)} pers/m²`}
                className="h-[26px] min-w-0 truncate rounded-full border border-crit/45 bg-crit/10 px-2.5 text-[12px] leading-[24px] text-ink tnum"
              >
                {one(v)} · {zones?.[z]?.name ?? z}
              </span>
            ))}
            {hot.length > 2 && <span className="shrink-0 text-[12px] leading-[26px] text-ink-3">+{hot.length - 2}</span>}
          </span>
        ) : (
          <span className="text-[12px] text-ink-2">nicio zonă</span>
        )}
      </div>

      <div className="mt-3 flex h-10 items-end gap-[2px]" role="img" aria-label={`Oameni în cadre, ultimele 30 de minute. Vârf ${peak}`}>
        {bars.map((v, k) => (
          <span
            key={k}
            className={cn(
              "flex-1 rounded-t-[1px] transition-[height] duration-500",
              v == null ? "bg-white/8" : v >= peak * 0.85 && peak > 0 ? "bg-lime" : "bg-ink-3/55"
            )}
            style={{ height: v == null ? 2 : `${Math.max(6, (v / max) * 100)}%` }}
          />
        ))}
      </div>
      <div className="mt-1.5 flex justify-between text-[11px] text-ink-3 tnum">
        {[30, 22, 15, 7, 0].map((m) => (
          <span key={m}>{m ? addMin(clock, -m) : "acum"}</span>
        ))}
      </div>
    </section>
  )
}
