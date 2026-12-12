import { useEffect, useMemo, useState } from "react"
import { Area, AreaChart, CartesianGrid, ReferenceLine, XAxis, YAxis } from "recharts"
import { ArrowRightIcon, PauseIcon, PlayIcon, XIcon } from "@phosphor-icons/react"
import { toast } from "sonner"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { ChartContainer, ChartTooltip, type ChartConfig } from "@/components/ui/chart"
import { Slider } from "@/components/ui/slider"
import { post, useStore } from "@/lib/store"
import { addMin, mmss, nf } from "@/lib/format"
import type { RiskZone } from "@/lib/types"
import { Scroll, SectionLabel } from "./bits"

const CRIT = 2.5
const config = { lam: { label: "Cazuri / 15 min", color: "var(--bp-magenta)" } } satisfies ChartConfig

// factorii care împing riscul în sus, în cuvinte simple
const CHIP: Record<string, (v: number) => string> = {
  "densitate (p/m²)": (v) => `${nf(v)} pers./m²`,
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

/** prognoza pentru următoarea oră: cazuri medicale la 15 min, pe zonă; harta o derulează pas cu pas */
export function ForecastView() {
  const risk = useStore((s) => s.risk)
  const zones = useStore((s) => s.graph?.zones)
  const clock = useStore((s) => s.clock)
  const fcStep = useStore((s) => s.fcStep)
  const setFcStep = useStore((s) => s.setFcStep)
  const setView = useStore((s) => s.setView)
  const mode = useStore((s) => s.mode)
  const [pick, setPick] = useState<string>("")
  // la deschiderea prognozei, harta derulează singură următoarea oră
  const [playing, setPlaying] = useState(() => useStore.getState().fcStep === 0)

  const steps = useMemo(() => risk?.steps ?? Array.from({ length: 13 }, (_, k) => k * 5), [risk])
  const ranked = useMemo(() => {
    const fc = risk?.forecast ?? {}
    return Object.keys(fc)
      .map((z) => ({ z, peak: Math.max(...fc[z]), at: fc[z].indexOf(Math.max(...fc[z])) }))
      .sort((a, b) => b.peak - a.peak)
  }, [risk])
  const zid = pick && ranked.some((r) => r.z === pick) ? pick : ranked[0]?.z
  const series = zid && risk ? risk.forecast[zid] : []
  const data = series.map((lam, k) => ({ m: steps[k], lam }))
  const peak = series.length ? Math.max(...series) : 0
  const peakAt = steps[series.indexOf(peak)] ?? 0
  const top = Math.max(CRIT, ...ranked.map((r) => r.peak))

  useEffect(() => {
    if (!playing) return
    const t = window.setInterval(() => {
      const s = useStore.getState().fcStep
      if (s >= steps.length - 1) {
        setPlaying(false)
        return
      }
      setFcStep(s + 1)
    }, 420)
    return () => clearInterval(t)
  }, [playing, steps.length, setFcStep])

  const zr: RiskZone | undefined = zid ? risk?.zones[zid] : undefined
  const seen = new Set<string>()
  const why = (zr?.top ?? [])
    .map((t) => CHIP[t.f]?.(t.val))
    .filter((x): x is string => !!x && !seen.has(x) && !!seen.add(x))

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="flex h-11 shrink-0 items-center gap-2 border-b border-edge pr-2 pl-4">
        <span className="size-2 rounded-[2px] bg-next" />
        <h2 className="text-[13px] font-semibold">Prognoză</h2>
        <span className="text-[12px] text-ink-3">următoarea oră</span>
        <Button size="icon-sm" variant="ghost" className="ml-auto rounded-[6px] text-ink-2" onClick={() => setView("now")} aria-label="Înapoi la situația de acum">
          <XIcon weight="bold" />
        </Button>
      </div>

      {!risk || !zid || !zones ? (
        <div className="px-4 py-5">
          {risk && (mode === "live" || (risk as { forecast_available?: boolean }).forecast_available === false) ? (
            <>
              <div className="text-[14px] font-semibold">Fără prognoză în modul Live.</div>
              <p className="mt-1 text-[13px] leading-snug text-ink-2">
                Modelul folosește scenariul serii: program, vreme, vânzări. Pentru camerele voastre nu există încă istoric. Prognoza rulează în modul Demo.
              </p>
            </>
          ) : (
            <p className="text-[13px] text-ink-3">Prognoza se calculează…</p>
          )}
        </div>
      ) : (
        <Scroll>
          <div className="flex items-baseline justify-between gap-3 px-4 pt-3">
            <span className="min-w-0 truncate text-[14px] font-semibold">{zones[zid]?.name}</span>
            <span className="shrink-0 text-[12px] text-ink-3 tnum">{fcStep ? `${addMin(clock, steps[fcStep])} · +${steps[fcStep]} min` : `acum · ${clock}`}</span>
          </div>
          <div className="px-4 text-[12px] text-ink-3">Cazuri medicale estimate la 15 min. Linia roșie: prag critic.</div>

          <div className="h-[184px] px-2 pt-1">
            <ChartContainer config={config} className="aspect-auto size-full">
              <AreaChart
                data={data}
                margin={{ top: 8, right: 12, bottom: 0, left: -12 }}
                onClick={(e) => {
                  const k = Number(e?.activeTooltipIndex)
                  if (!Number.isNaN(k)) {
                    setPlaying(false)
                    setFcStep(k)
                  }
                }}
              >
                <CartesianGrid vertical={false} stroke="var(--bp-edge)" />
                <XAxis
                  dataKey="m"
                  tickLine={false}
                  axisLine={false}
                  ticks={[0, 30, 60]}
                  tickFormatter={(m: number) => (m === 0 ? "acum" : addMin(clock, m))}
                  tick={{ fill: "var(--bp-ink-3)", fontSize: 11 }}
                />
                <YAxis
                  tickLine={false}
                  axisLine={false}
                  width={36}
                  allowDecimals={false}
                  tick={{ fill: "var(--bp-ink-3)", fontSize: 11 }}
                  domain={[0, (max: number) => Math.max(3, Math.ceil(max))]}
                />
                <ReferenceLine y={CRIT} stroke="var(--bp-red)" strokeDasharray="3 4" strokeOpacity={0.7} />
                <ReferenceLine x={steps[fcStep]} stroke="var(--bp-magenta)" strokeWidth={fcStep ? 1.5 : 0} />
                <ChartTooltip
                  cursor={{ stroke: "var(--bp-edge-2)" }}
                  content={({ active, payload }) =>
                    active && payload?.length ? (
                      <div className="rounded-[6px] border border-edge-2 bg-s2 px-2.5 py-1.5 text-[12px]">
                        <span className="tnum">{addMin(clock, Number(payload[0].payload.m))}</span>
                        <span className="ml-2 font-semibold text-next tnum">{nf(Number(payload[0].value))}</span>
                      </div>
                    ) : null
                  }
                />
                <Area dataKey="lam" type="monotone" stroke="var(--bp-magenta)" strokeWidth={2} fill="var(--bp-magenta)" fillOpacity={0.1} isAnimationActive={false} />
              </AreaChart>
            </ChartContainer>
          </div>

          <div className="flex items-center gap-3 px-4 pt-1 pb-3">
            <Button
              size="icon-sm"
              variant="outline"
              className="rounded-[6px] border-edge-2 bg-transparent"
              aria-label={playing ? "Oprește derularea" : "Derulează prognoza pe hartă"}
              onClick={() => {
                if (!playing && fcStep >= steps.length - 1) setFcStep(0)
                setPlaying((p) => !p)
              }}
            >
              {playing ? <PauseIcon weight="fill" /> : <PlayIcon weight="fill" />}
            </Button>
            <Slider
              min={0}
              max={steps.length - 1}
              step={1}
              value={[fcStep]}
              onValueChange={([v]) => {
                setPlaying(false)
                setFcStep(v)
              }}
              aria-label="Momentul afișat pe hartă"
              className="**:data-[slot=slider-range]:bg-next **:data-[slot=slider-thumb]:size-4 **:data-[slot=slider-thumb]:rounded-[4px] **:data-[slot=slider-thumb]:border-next **:data-[slot=slider-thumb]:bg-next"
            />
            <span className="w-[58px] shrink-0 text-right text-[12px] text-ink-2 tnum">{fcStep ? `+${steps[fcStep]} min` : "acum"}</span>
          </div>

          <section className="border-t border-edge px-4 py-3">
            <p className={cn("text-[13px] font-medium", peak >= CRIT ? "text-next" : "text-ink-2")}>
              {peak < 1.2
                ? "Risc scăzut în următoarea oră."
                : peakAt === 0
                  ? `Vârf acum: ${nf(peak)} cazuri / 15 min.`
                  : `Vârf la ${addMin(clock, peakAt)}: ${nf(peak)} cazuri / 15 min.`}
            </p>
            {why.length > 0 && <p className="mt-1 text-[12.5px] text-ink-3">De ce: {why.slice(0, 3).join(" · ")}.</p>}
          </section>

          <Recommendation />

          <section className="border-t border-edge pb-3">
            <SectionLabel right="vârf în oră">Zone</SectionLabel>
            <ul>
              {ranked.map((r) => (
                <li key={r.z}>
                  <button
                    type="button"
                    onClick={() => setPick(r.z)}
                    aria-pressed={r.z === zid}
                    className={cn(
                      "grid h-9 w-full grid-cols-[minmax(0,1fr)_88px_76px] items-center gap-3 px-4 text-left text-[13px] transition-colors duration-150 hover:bg-s2",
                      r.z === zid && "bg-s2"
                    )}
                  >
                    <span className={cn("truncate", r.z === zid ? "font-semibold text-ink" : "text-ink-2")}>{zones[r.z]?.name}</span>
                    <span className="relative h-[3px] bg-s3">
                      <span className="absolute inset-y-0 left-0 bg-next transition-[width] duration-300" style={{ width: `${Math.min(100, (r.peak / top) * 100)}%` }} />
                      <span className="absolute -inset-y-1 w-px bg-crit/70" style={{ left: `${(CRIT / top) * 100}%` }} />
                    </span>
                    <span className={cn("text-right text-[12px] tnum", r.peak >= CRIT ? "font-semibold text-next" : "text-ink-3")}>
                      {nf(r.peak)}
                      <span className="font-normal text-ink-3"> · {r.at ? addMin(clock, steps[r.at]) : "acum"}</span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </section>
        </Scroll>
      )}
    </div>
  )
}

function Recommendation() {
  const risk = useStore((s) => s.risk)
  const zones = useStore((s) => s.graph?.zones)
  const rec = risk?.recs?.[0]

  return (
    <section className="border-t border-edge px-4 py-3">
      <div className="text-[12px] font-semibold text-ink-3">Recomandare</div>
      {rec && zones ? (
        <div className="mt-2 flex items-end gap-3 rounded-[8px] border border-next/40 p-3">
          <div className="min-w-0 flex-1 text-[12.5px] leading-snug">
            <div className="flex items-center gap-1.5 text-[13px] font-semibold">
              {rec.team} <ArrowRightIcon weight="bold" className="size-3.5 text-ink-3" /> {zones[rec.zone]?.name}
            </div>
            <div className="mt-0.5 text-ink-2">Pleacă acum, ajunge înainte de vârf. De pe poziția actuală: {mmss(rec.eta_now)}.</div>
          </div>
          <Button
            className="h-9 shrink-0 rounded-[8px] bg-go px-3.5 text-[13px] font-semibold text-bp-bg hover:bg-go-hi"
            onClick={async () => {
              try {
                const r = await (await post(`/api/rec/${rec.id}`)).json()
                if (r.ok) toast.success(`${rec.team} se mută spre ${zones[rec.zone]?.name}.`)
                else toast.error(`${rec.team} nu mai e liber. Recomandarea se recalculează.`)
              } catch {
                toast.error("Comanda nu a ajuns la server.")
              }
            }}
          >
            Aprobă
          </Button>
        </div>
      ) : (
        <p className="mt-1 text-[12.5px] text-ink-3">Acoperire bună: fiecare zonă cu risc are un medic la cel mult 2 minute.</p>
      )}
    </section>
  )
}
