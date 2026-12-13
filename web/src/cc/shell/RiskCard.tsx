import { lazy, Suspense, useMemo } from "react"
import NumberFlow, { NumberFlowGroup } from "@number-flow/react"
import AnimatedTabs from "@/components/ui/animated-tabs"
import { useStore } from "@/lib/store"
import type { Mode } from "@/lib/types"
import { clockAt, minuteNow, useHistory } from "./history"

/** pragul critic, ca pe server: 2,5 cazuri / 15 min (Demo) sau 5 pers/m² (Live, nivelul critic Fruin) */
const CRIT_LAM = 2.5
const CRIT_DENS = 5
/** factorii care împing riscul în sus, în cuvinte simple (motivele modelului pentru zona arătată) */
const WHY: Record<string, (v: number) => string> = {
  "densitate (p/m²)": (v) => `${v.toLocaleString("ro-RO", { maximumFractionDigits: 1 })} pers/m²`,
  "temperatură": (v) => `${Math.round(v)}°C`,
  "oameni în zonă": (v) => `${Math.round(v / 1000)} mii de oameni`,
  "minute până la headliner": (v) => (v > 0 ? `headliner în ${Math.round(v)} min` : "headliner pe scenă"),
  "headliner pe scenă": () => "headliner pe scenă",
  "vânzări alcool (cashless)": () => "vânzări de alcool în creștere",
  "turbulență mulțime": () => "mișcare haotică",
  "alerte camere 15 min": (v) => `${Math.round(v)} alerte din camere`,
  "ore de la deschidere (oboseală)": (v) => `ora ${Math.round(v)} de festival`,
  "umiditate": (v) => `umiditate ${Math.round(v)}%`,
}

/** cât istoric arătăm înainte de „Acum” (minute) */
const PAST = 30

// graficul (recharts) se încarcă separat: e jumătate din codul paginii și nu trebuie pentru primul ecran
const RiskChart = lazy(() => import("./RiskChart"))

export type Row = { t: number; past?: number; fc?: number; hot?: number }

/**
 * „Risc medical”, analogul „On-time performance” din referință: cifra mare e riscul maxim de acum,
 * graficul e istoricul zonei celei mai riscante (adunat de la încărcarea paginii) și prognoza ei pe o oră.
 * În Live, fără prognoză, cardul arată densitatea maximă măsurată de camere.
 */
export function RiskCard() {
  const risk = useStore((s) => s.risk)
  const mode = useStore((s) => s.mode)
  const tMin = useStore((s) => s.scenario?.t_min ?? null)
  const zones = useStore((s) => s.graph!.zones)
  const view = useStore((s) => s.view)
  const setView = useStore((s) => s.setView)
  const fcOn = useStore((s) => s.forecastAvailable)
  const hist = useHistory()

  const live = mode === "live" || !fcOn
  const CRIT = live ? CRIT_DENS : CRIT_LAM
  const histMode: Mode = live ? "live" : "demo"
  const next = !live && view === "next"

  const d = useMemo(() => {
    if (!risk) return null
    const zs = Object.entries(risk.zones)
    // zona urmărită: cea mai riscantă acum, sau cea cu vârful cel mai mare în prognoză
    let zone: string | null = null
    let val = -1
    for (const [z, r] of zs) {
      const v = live ? r.dens : next ? Math.max(...(risk.forecast[z] ?? [r.lam ?? 0])) : r.lam
      if (v != null && v > val) {
        val = v
        zone = z
      }
    }
    if (!zone) return { zone: null, value: null, rows: [] as Row[], x0: 0, x1: 1, now: 0, nowV: null, peak: null, yMax: 6 }
    const now = (hist.mode === histMode && hist.pts.length ? hist.pts[hist.pts.length - 1].t : null) ?? minuteNow(histMode, tMin) ?? 0
    const rows: Row[] = []
    const pts = hist.mode === histMode ? hist.pts : []
    for (const p of pts) {
      if (p.t < now - PAST) continue
      const v = live ? Math.max(0, ...Object.values(p.v)) : p.v[zone]
      if (v != null) rows.push({ t: p.t, past: v })
    }
    const nowV = live ? Math.max(0, ...zs.map(([, r]) => r.dens ?? 0)) : (risk.zones[zone]?.lam ?? null)
    if (nowV != null && (!rows.length || rows[rows.length - 1].t < now)) rows.push({ t: now, past: nowV })

    let peak: { t: number; v: number } | null = null
    const fc = live ? [] : (risk.forecast[zone] ?? [])
    const steps = risk.steps?.length ? risk.steps : fc.map((_, k) => k * 5)
    if (fc.length) {
      let k = 0
      fc.forEach((v, j) => {
        if (v > fc[k]) k = j
      })
      peak = { t: now + steps[k], v: fc[k] }
      // prognoza pornește din punctul de acum, ca linia să fie continuă; vârful și vecinii lui, în chihlimbar
      if (!rows.length) rows.push({ t: now })
      const v0 = nowV ?? fc[0]
      rows[rows.length - 1] = { ...rows[rows.length - 1], fc: v0, hot: k <= 1 ? v0 : undefined }
      fc.forEach((v, j) => {
        if (steps[j] === 0) return
        rows.push({ t: now + steps[j], fc: v, hot: Math.abs(j - k) <= 1 ? v : undefined })
      })
    }
    const top = Math.max(CRIT, ...rows.map((r) => Math.max(r.past ?? 0, r.fc ?? 0)))
    const yMax = Math.ceil((top * 1.15) / 2) * 2
    const value = live ? nowV : next ? (peak?.v ?? nowV) : nowV
    return { zone, value, rows, x0: now - PAST, x1: live ? now : now + 60, now, nowV, peak, yMax }
  }, [risk, live, next, hist, histMode, tMin, CRIT])

  if (!d) return null
  const zoneName = d.zone ? (zones[d.zone]?.name ?? d.zone) : null
  const why = live || !d.zone ? [] : [...new Set((risk?.zones[d.zone]?.top ?? []).map((t) => WHY[t.f]?.(t.val)).filter((x): x is string => !!x))].slice(0, 3)
  const value = d.value ?? 0
  const int = Math.floor(value + 1e-9)
  const dec = Math.floor((value - int) * 10 + 1e-6)

  return (
    <section className="glass px-5 pt-3.5 pb-2.5" aria-label={live ? "Densitatea maximă" : "Risc medical"}>
      <div className="flex h-9 items-center justify-between gap-3">
        <h2 className="text-[14px] font-normal text-ink">{live ? "Densitate maximă" : "Risc medical"}</h2>
        {!live && (
          <AnimatedTabs<"now" | "next">
            aria-label="Ce arată harta"
            variant="pill"
            activeTab={view}
            onChange={setView}
            layoutId="risk-view"
            className="p-[3px]"
            tabClassName="h-[26px] px-3 text-[12.5px] font-normal"
            tabs={[
              { id: "now", label: "Acum" },
              { id: "next", label: "Următoarea oră" },
            ]}
          />
        )}
      </div>

      <div className="mt-2.5 flex items-baseline gap-1.5">
        {d.value == null ? (
          <span className="text-[34px] leading-none font-light text-ink-3">–</span>
        ) : (
          <NumberFlowGroup>
            <span className="flex items-baseline text-[34px] leading-none font-light tnum">
              <NumberFlow value={int} className="text-ink" />
              <NumberFlow value={dec} prefix="," className="text-ink-3" />
            </span>
          </NumberFlowGroup>
        )}
        <span className="ml-1 text-[12.5px] text-ink">{live ? "pers/m²" : "cazuri / 15 min"}</span>
        <span className="text-[12.5px] text-ink-3">{live ? "maxim acum" : next && d.peak ? `vârf la ${clockAt("demo", d.peak.t)}` : "acum"}</span>
      </div>
      {/* un singur rând: pragul acum; în prognoză, de ce urcă riscul */}
      {d.value != null && (
        <p className="mt-1.5 truncate text-[12px] text-ink-2" title={why.length ? `De ce: ${why.join(" · ")}` : undefined}>
          {next && why.length ? `De ce: ${why.join(" · ")}` : `Prag critic ${CRIT.toLocaleString("ro-RO")}${live ? " pers/m²" : ""} · ${zoneName}`}
        </p>
      )}

      {d.zone == null ? (
        <div className="mt-2 grid h-[136px] place-items-center rounded-[14px] border border-dashed border-white/10 px-6 text-center text-[12px] text-ink-3">
          Nicio cameră live. Adăugați una ca să vedeți densitatea
        </div>
      ) : (
      <Suspense fallback={<div className="mt-2 h-[136px] w-full" />}>
        <RiskChart rows={d.rows} x0={d.x0} x1={d.x1} now={d.now} nowV={d.nowV} peak={d.peak} yMax={d.yMax} crit={CRIT} histMode={histMode} />
      </Suspense>
      )}
    </section>
  )
}
