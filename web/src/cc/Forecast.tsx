import { useEffect, useMemo, useRef, useState } from "react"
import { Area, AreaChart, CartesianGrid, ReferenceLine, XAxis, YAxis } from "recharts"
import { ArrowRight, Pause, Play } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { ChartContainer, ChartTooltip, type ChartConfig } from "@/components/ui/chart"
import { Slider } from "@/components/ui/slider"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { post, useStore } from "@/lib/store"
import { addMin, mmss, nf } from "@/lib/format"
import type { RiskZone } from "@/lib/types"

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

export function Forecast() {
  const risk = useStore((s) => s.risk)
  const zones = useStore((s) => s.graph!.zones)
  const clock = useStore((s) => s.clock)
  const fcStep = useStore((s) => s.fcStep)
  const setFcStep = useStore((s) => s.setFcStep)
  const [pick, setPick] = useState<string>("")
  const [playing, setPlaying] = useState(false)
  const timer = useRef<number | null>(null)

  const steps = risk?.steps ?? Array.from({ length: 13 }, (_, k) => k * 5)
  const ranked = useMemo(() => {
    const fc = risk?.forecast ?? {}
    return Object.keys(fc).sort((a, b) => Math.max(...fc[b]) - Math.max(...fc[a]))
  }, [risk])
  const zid = pick && ranked.includes(pick) ? pick : ranked[0]
  const series = zid && risk ? risk.forecast[zid] : []
  const data = series.map((lam, k) => ({ m: steps[k], lam }))
  const peak = series.length ? Math.max(...series) : 0
  const peakAt = steps[series.indexOf(peak)] ?? 0

  useEffect(() => {
    if (!playing) return
    timer.current = window.setInterval(() => {
      const s = useStore.getState().fcStep
      if (s >= steps.length - 1) {
        setPlaying(false)
        return
      }
      setFcStep(s + 1)
    }, 420)
    return () => {
      if (timer.current) clearInterval(timer.current)
    }
  }, [playing, steps.length, setFcStep])

  if (!risk || !zid) return null
  const zr: RiskZone | undefined = risk.zones[zid]
  const seen = new Set<string>()
  const why = (zr?.top ?? [])
    .map((t) => CHIP[t.f]?.(t.val))
    .filter((x): x is string => !!x && !seen.has(x) && !!seen.add(x))

  return (
    <section className="grid h-[212px] shrink-0 grid-cols-[1fr_340px] border-t border-edge bg-s1 2xl:grid-cols-[1fr_380px]" aria-label="Prognoză">
      <div className="flex min-w-0 flex-col gap-2 px-4 pt-3 pb-3">
        <div className="flex items-center gap-3">
          <h2 className="shrink-0 text-[13px] font-semibold whitespace-nowrap">
            Prognoză <span className="font-normal text-ink-3">· cazuri medicale la 15 min</span>
          </h2>
          <Select value={zid} onValueChange={setPick}>
            <SelectTrigger size="sm" className="ml-auto h-7 w-auto gap-2 text-[12px]" aria-label="Zona">
              <span className="size-1.5 rounded-full bg-next" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent align="end">
              {ranked.map((z) => (
                <SelectItem key={z} value={z}>
                  {zones[z].name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="flex min-h-0 flex-1 gap-3">
          <ChartContainer config={config} className="aspect-auto h-full min-w-0 flex-1">
            <AreaChart
              data={data}
              margin={{ top: 6, right: 8, bottom: 0, left: -18 }}
              onClick={(e) => {
                const k = Number(e?.activeTooltipIndex)
                if (!Number.isNaN(k)) setFcStep(k)
              }}
            >
              <defs>
                <linearGradient id="fcFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="var(--bp-magenta)" stopOpacity={0.35} />
                  <stop offset="1" stopColor="var(--bp-magenta)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid vertical={false} stroke="var(--bp-edge)" />
              <XAxis
                dataKey="m"
                tickLine={false}
                axisLine={false}
                ticks={[0, 15, 30, 45, 60]}
                tickFormatter={(m: number) => (m === 0 ? "acum" : addMin(clock, m))}
                tick={{ fill: "var(--bp-ink-3)", fontSize: 11 }}
              />
              <YAxis tickLine={false} axisLine={false} width={40} tick={{ fill: "var(--bp-ink-3)", fontSize: 11 }} domain={[0, (max: number) => Math.max(3, Math.ceil(max))]} />
              <ReferenceLine y={CRIT} stroke="var(--bp-red)" strokeDasharray="3 4" strokeOpacity={0.7} />
              <ReferenceLine x={steps[fcStep]} stroke="var(--bp-magenta)" strokeWidth={fcStep ? 1.5 : 0} />
              <ChartTooltip
                cursor={{ stroke: "var(--bp-edge-2)" }}
                content={({ active, payload }) =>
                  active && payload?.length ? (
                    <div className="rounded-md border border-edge-2 bg-s2 px-2.5 py-1.5 text-[12px]">
                      <span className="font-mono tnum">{addMin(clock, Number(payload[0].payload.m))}</span>
                      <span className="ml-2 font-semibold text-next tnum">{nf(Number(payload[0].value))}</span>
                    </div>
                  ) : null
                }
              />
              <Area dataKey="lam" type="monotone" stroke="var(--bp-magenta)" strokeWidth={2} fill="url(#fcFill)" isAnimationActive={false} />
            </AreaChart>
          </ChartContainer>
        </div>

        <div className="flex items-center gap-3">
          <Button
            size="icon-sm"
            variant="outline"
            aria-label={playing ? "Oprește derularea" : "Derulează prognoza"}
            onClick={() => {
              if (!playing && fcStep >= steps.length - 1) setFcStep(0)
              setPlaying((p) => !p)
            }}
          >
            {playing ? <Pause /> : <Play />}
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
            className="**:data-[slot=slider-range]:bg-next **:data-[slot=slider-thumb]:size-4 **:data-[slot=slider-thumb]:border-next **:data-[slot=slider-thumb]:bg-next"
          />
          <span className="w-[116px] shrink-0 text-right font-mono text-[12px] text-ink-2 tnum">
            {fcStep ? `${addMin(clock, steps[fcStep])} · +${steps[fcStep]} min` : "Hartă: acum"}
          </span>
        </div>
      </div>

      <Recommendation zid={zid} peak={peak} peakAt={peakAt} why={why} />
    </section>
  )
}

function Recommendation({ zid, peak, peakAt, why }: { zid: string; peak: number; peakAt: number; why: string[] }) {
  const risk = useStore((s) => s.risk)
  const zones = useStore((s) => s.graph!.zones)
  const clock = useStore((s) => s.clock)
  const rec = risk?.recs?.[0]
  const warn = peak >= CRIT

  return (
    <div className="flex min-w-0 flex-col gap-2 border-l border-edge px-4 pt-3 pb-3">
      <div className="text-[13px] font-semibold">{zones[zid].name}</div>
      <p className={`text-[13px] ${warn ? "text-next" : "text-ink-2"}`}>
        {peak < 1.2
          ? "Risc scăzut în următoarea oră."
          : peakAt === 0
            ? `Vârf acum: ${nf(peak)} cazuri / 15 min.`
            : `Vârf la ${addMin(clock, peakAt)}: ${nf(peak)} cazuri / 15 min.`}
      </p>
      {why.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {why.slice(0, 3).map((w) => (
            <span key={w} className="rounded-full border border-edge-2 px-2 py-0.5 text-[11.5px] text-ink-2">
              {w}
            </span>
          ))}
        </div>
      )}
      <div className="mt-auto">
        {rec ? (
          <div className="flex items-end gap-3 rounded-md border border-next/30 bg-next/[0.06] p-2.5">
            <div className="min-w-0 flex-1 text-[12.5px] leading-snug">
              <div className="flex items-center gap-1.5 font-semibold">
                {rec.team} <ArrowRight className="size-3.5 text-ink-3" /> {zones[rec.zone].name}
              </div>
              <div className="text-ink-2">Pleacă acum, ajunge înainte de vârf. De pe poziția actuală: {mmss(rec.eta_now)}.</div>
            </div>
            <Button
              size="lg"
              className="shrink-0 font-semibold"
              onClick={async () => {
                const r = await (await post(`/api/rec/${rec.id}`)).json()
                if (r.ok) toast.success(`${rec.team} se mută spre ${zones[rec.zone].name}.`)
                else toast.error(`${rec.team} nu mai e liber. Recomandarea se recalculează.`)
              }}
            >
              Aprobă
            </Button>
          </div>
        ) : (
          <p className="text-[12.5px] text-ink-3">Acoperire bună: fiecare zonă cu risc are un medic la cel mult 2 minute.</p>
        )}
      </div>
    </div>
  )
}
