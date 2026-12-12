// Cardul de jos din centru, construit ca „Schedule deviation” din referință: subtitlu, cifra mare light,
// segmentatul „Pe zonă | Timp de răspuns” și tabelul cu valori urmate de liniuțe-cod-de-bare.
import { useEffect, useMemo, useState, type ReactNode } from "react"
import { motion } from "motion/react"
import { ArrowCounterClockwiseIcon, MapTrifoldIcon, PauseIcon, PlayIcon } from "@phosphor-icons/react"
import AnimatedTabs from "@/components/ui/animated-tabs"
import { Slider } from "@/components/ui/slider"
import { useStore } from "@/lib/store"
import { addMin, LEVEL_LABEL, mmss, nf, TYPE_LABEL } from "@/lib/format"
import { cn } from "@/lib/utils"
import type { Incident } from "@/lib/types"

type Tab = "zone" | "resp"
type Tone = "ink" | "warn" | "crit" | "mute" | "next"

const TABS: { id: Tab; label: string }[] = [
  { id: "zone", label: "Pe zonă" },
  { id: "resp", label: "Timp de răspuns" },
]
const MINS = [0, 15, 30, 45, 60]
const COLS = "minmax(132px,1.35fr) repeat(4,minmax(0,1fr))"
const COLS_FC = "minmax(132px,1.35fr) repeat(5,minmax(0,1fr))"

// codul scurt al zonei, pentru cip (ca „T3” din referință)
const CODE: Record<string, string> = { foh: "FS", main: "MS", s2: "S2", barw: "BV", bare: "BE", food: "FC", entr: "IN", toilw: "TV", toile: "TE", camp: "CP" }
const code = (id: string) => CODE[id] ?? id.slice(0, 2).toUpperCase()

/** tonul unui număr de cazuri / 15 min, cu pragurile serverului: chihlimbar de la 1,2, roșu de la 2,5 */
const lamTone = (v: number): Tone => (v >= 2.5 ? "crit" : v >= 1.2 ? "warn" : "ink")

export function ZoneCard() {
  const [tab, setTab] = useState<Tab>("zone")
  // prognoza deschisă din altă parte (bara de sus, cardul de risc) aduce tabelul pe zone
  useEffect(() => useStore.subscribe((s, p) => s.view === "next" && p.view !== "next" && setTab("zone")), [])
  const hasFc = useStore((s) => s.forecastAvailable && !!s.risk && Object.keys(s.risk.forecast ?? {}).length > 0)
  const live = useStore((s) => s.mode === "live")

  return (
    <motion.section
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      aria-label="Prognoză pe zone"
      className="glass pointer-events-auto flex min-h-0 flex-1 flex-col overflow-hidden px-4 pt-3 pb-1.5"
    >
      {tab === "resp" ? <Response tab={<Tabs tab={tab} setTab={setTab} />} /> : hasFc ? <Forecast tab={<Tabs tab={tab} setTab={setTab} />} /> : <Density live={live} tab={<Tabs tab={tab} setTab={setTab} />} />}
    </motion.section>
  )
}

function Tabs({ tab, setTab }: { tab: Tab; setTab: (t: Tab) => void }) {
  return <AnimatedTabs<Tab> tabs={TABS} activeTab={tab} onChange={setTab} variant="segment" aria-label="Ce arată tabelul" tabClassName="px-3 py-1 text-[12.5px]" />
}

// ---------- elementele comune ----------
function Head({ title, sub, tab }: { title: string; sub: string; tab: ReactNode }) {
  return (
    <div className="flex shrink-0 items-start gap-3">
      <div className="min-w-0 flex-1">
        <h2 className="truncate text-[15px] leading-tight font-normal text-ink">{title}</h2>
        <p className="mt-0.5 truncate text-[12px] text-ink-3">{sub}</p>
      </div>
      {tab}
    </div>
  )
}

function Figure({ value, unit, caption, children }: { value: string; unit: string; caption: ReactNode; children?: ReactNode }) {
  return (
    <div className="mt-1 flex shrink-0 items-baseline gap-2 leading-none">
      <span className="text-[30px] font-light text-ink tnum">
        <span className="mr-1.5 text-[22px]">≈</span>
        {value}
      </span>
      <span className="text-[22px] font-light text-ink-3">{unit}</span>
      <span className="ml-1 min-w-0 truncate text-[12px] text-ink-2 tnum">{caption}</span>
      {children}
    </div>
  )
}

const TEXT: Record<Tone, string> = { ink: "text-ink", warn: "text-warn", crit: "text-crit", mute: "text-ink-3", next: "text-next" }
const TICK: Record<Tone, string> = { ink: "text-white/25", warn: "text-warn/45", crit: "text-crit/55", mute: "text-white/12", next: "text-next/45" }
const BARCODE = { backgroundImage: "repeating-linear-gradient(90deg, currentColor 0 1px, transparent 1px 4px)" }

/** valoarea urmată de liniuțele subțiri care umplu celula */
function Cell({ v, tone = "ink" }: { v: ReactNode; tone?: Tone }) {
  return (
    <span className="flex min-w-0 items-center gap-2 pr-3">
      <span className={cn("shrink-0 text-[12.5px] tnum", TEXT[tone])}>{v}</span>
      <span className={cn("h-3.5 min-w-0 flex-1", TICK[tone])} style={BARCODE} aria-hidden />
    </span>
  )
}

function Chip({ c, name }: { c: ReactNode; name: string }) {
  return (
    <span className="inline-flex max-w-full min-w-0 items-center gap-2 justify-self-start rounded-full border border-white/12 py-[2px] pr-3 pl-[2px]">
      <span className="grid size-5 shrink-0 place-items-center rounded-full bg-white/10 text-[9.5px] font-medium text-ink">{c}</span>
      <span className="truncate text-[12.5px] text-ink">{name}</span>
    </span>
  )
}

function Table({ cols, head, children }: { cols: string; head: ReactNode[]; children: ReactNode }) {
  return (
    <div role="table" className="mt-2 flex min-h-0 flex-1 flex-col">
      <div role="row" className="grid shrink-0 px-1 pb-1 text-[12px] text-ink-3" style={{ gridTemplateColumns: cols }}>
        {head.map((h, k) => (
          <span key={k} role="columnheader" className="truncate">
            {h}
          </span>
        ))}
      </div>
      <div className="-mr-2 min-h-0 flex-1 overflow-y-auto pr-2">{children}</div>
    </div>
  )
}

function Row({ cols, first, children }: { cols: string; first?: boolean; children: ReactNode }) {
  return (
    <div
      role="row"
      className={cn(
        "grid h-[30px] items-center px-1",
        first ? "rounded-[12px] border border-white/8 bg-white/[0.045]" : "border-t border-white/6"
      )}
      style={{ gridTemplateColumns: cols }}
    >
      {children}
    </div>
  )
}

const Empty = ({ children }: { children: ReactNode }) => <p className="grid flex-1 place-items-center text-[12.5px] text-ink-3">{children}</p>

// ---------- Pe zonă: prognoza pentru următoarea oră ----------
function Forecast({ tab }: { tab: ReactNode }) {
  const risk = useStore((s) => s.risk)
  const zones = useStore((s) => s.graph?.zones)
  const clock = useStore((s) => s.clock)
  const view = useStore((s) => s.view)
  const fcStep = useStore((s) => s.fcStep)
  const setView = useStore((s) => s.setView)
  const setFcStep = useStore((s) => s.setFcStep)

  const steps = useMemo(() => (risk?.steps?.length ? risk.steps : Array.from({ length: 13 }, (_, k) => k * 5)), [risk])
  // indicele pasului cel mai apropiat de fiecare coloană (acum, +15 … +60)
  const idx = useMemo(() => MINS.map((m) => steps.reduce((b, s, k) => (Math.abs(s - m) < Math.abs(steps[b] - m) ? k : b), 0)), [steps])
  const rows = useMemo(() => {
    const fc = risk?.forecast ?? {}
    return Object.keys(fc)
      .map((z) => ({ z, vals: idx.map((k) => fc[z][k] ?? 0), peak: Math.max(...fc[z]), at: fc[z].indexOf(Math.max(...fc[z])) }))
      .sort((a, b) => b.peak - a.peak)
  }, [risk, idx])
  const top = rows[0]
  const next = view === "next"
  const col = next ? idx.reduce((b, k, j) => (Math.abs(steps[k] - steps[fcStep]) < Math.abs(steps[idx[b]] - steps[fcStep]) ? j : b), 0) : -1

  // la deschiderea prognozei, harta derulează singură următoarea oră, pas cu pas
  const [playing, setPlaying] = useState(() => useStore.getState().view === "next" && useStore.getState().fcStep === 0)
  useEffect(
    () =>
      useStore.subscribe((s, p) => {
        if (s.view === "next" && p.view !== "next") setPlaying(s.fcStep === 0)
        else if (s.view !== "next" && p.view === "next") setPlaying(false)
      }),
    []
  )
  useEffect(() => {
    if (!playing) return
    const t = window.setInterval(() => {
      const s = useStore.getState()
      if (s.fcStep >= steps.length - 1) setPlaying(false)
      else s.setFcStep(s.fcStep + 1)
    }, 420)
    return () => clearInterval(t)
  }, [playing, steps.length])

  return (
    <>
      <Head title="Prognoză pe zone" sub="Următoarea oră · Costinești" tab={tab} />
      {top && (
        <Figure value={nf(top.peak)} unit="cazuri / 15 min" caption={next ? null : `vârf la ${addMin(clock, steps[top.at] ?? 0)} · ${zones?.[top.z]?.name ?? top.z}`}>
          {next ? (
            <span className="ml-auto flex w-[46%] min-w-[220px] items-center gap-3 self-center">
              <span className="shrink-0 text-[12px] text-next tnum">
                {addMin(clock, steps[fcStep] ?? 0)} · +{steps[fcStep] ?? 0} min
              </span>
              <button
                type="button"
                aria-label={playing ? "Oprește derularea" : "Derulează prognoza pe hartă"}
                onClick={() => {
                  if (!playing && fcStep >= steps.length - 1) setFcStep(0)
                  setPlaying((p) => !p)
                }}
                className="glass-pill grid size-7 shrink-0 place-items-center text-ink hover:text-ink focus-visible:outline-2 focus-visible:outline-ink"
              >
                {playing ? <PauseIcon weight="fill" className="size-3.5" /> : <PlayIcon weight="fill" className="size-3.5" />}
              </button>
              <Slider
                min={0}
                max={steps.length - 1}
                step={1}
                value={[fcStep]}
                onValueChange={(v) => {
                  setPlaying(false)
                  setFcStep(v[0])
                }}
                aria-label="Momentul din prognoză arătat pe hartă"
                className="min-w-0 flex-1 [&_[data-slot=slider-range]]:bg-next"
              />
              <button
                type="button"
                onClick={() => setView("now")}
                className="flex shrink-0 items-center gap-1 rounded-full px-1.5 text-[12px] text-ink-2 hover:text-ink focus-visible:outline-2 focus-visible:outline-ink"
              >
                <ArrowCounterClockwiseIcon className="size-3.5" aria-hidden />
                Acum
              </button>
            </span>
          ) : (
            <button
              type="button"
              onClick={() => setView("next")}
              className="glass-pill ml-auto flex shrink-0 items-center gap-1.5 self-center px-3 py-1 text-[12px] text-ink-2 hover:text-ink focus-visible:outline-2 focus-visible:outline-ink"
            >
              <MapTrifoldIcon className="size-3.5" aria-hidden />
              Pe hartă
            </button>
          )}
        </Figure>
      )}
      <Table cols={COLS_FC} head={["Zonă", ...MINS.map((m, j) => <span key={m} className={cn(j === col && "text-next")}>{m ? `+${m}` : "Acum"}</span>)]}>
        {rows.map((r, k) => (
          <Row key={r.z} cols={COLS_FC} first={k === 0}>
            <Chip c={code(r.z)} name={zones?.[r.z]?.name ?? r.z} />
            {r.vals.map((v, j) => (
              <Cell key={j} v={nf(v)} tone={j === col ? "next" : lamTone(v)} />
            ))}
          </Row>
        ))}
      </Table>
    </>
  )
}

// ---------- Live fără prognoză: densitatea pe zonele văzute de camere ----------
function Density({ live, tab }: { live: boolean; tab: ReactNode }) {
  const risk = useStore((s) => s.risk)
  const zones = useStore((s) => s.graph?.zones)
  const rows = useMemo(
    () =>
      Object.entries(risk?.zones ?? {})
        .filter(([, r]) => r.covered !== false && r.dens != null)
        .map(([z, r]) => ({ z, dens: r.dens ?? 0, people: r.people, cams: r.cams ?? [], lv: r.level }))
        .sort((a, b) => b.dens - a.dens),
    [risk]
  )
  const top = rows[0]
  const densTone = (d: number): Tone => (d >= 4 ? "crit" : d >= 2 ? "warn" : "ink")
  return (
    <>
      <Head title="Densitate pe zone" sub={live ? "Live · doar zonele văzute de camere" : "Acum · Costinești"} tab={tab} />
      {top ? (
        <>
          <Figure value={nf(top.dens)} unit="pers / m²" caption={`${zones?.[top.z]?.name ?? top.z}${top.people != null ? ` · ${nf(top.people, 0)} persoane` : ""}`} />
          <Table cols={COLS} head={["Zonă", "Densitate", "Persoane", "Camere", "Nivel"]}>
            {rows.map((r, k) => (
              <Row key={r.z} cols={COLS} first={k === 0}>
                <Chip c={code(r.z)} name={zones?.[r.z]?.name ?? r.z} />
                <Cell v={nf(r.dens)} tone={densTone(r.dens)} />
                <Cell v={r.people != null ? nf(r.people, 0) : "–"} tone="mute" />
                <Cell v={r.cams.length ? r.cams.map((c) => c.toUpperCase()).join(", ") : "–"} tone="mute" />
                <Cell v={r.lv != null ? LEVEL_LABEL[r.lv] : "–"} tone={r.lv != null && r.lv >= 3 ? "crit" : r.lv != null && r.lv >= 2 ? "warn" : "mute"} />
              </Row>
            ))}
          </Table>
        </>
      ) : (
        <Empty>{risk ? "Nicio zonă nu e văzută de o cameră live" : "Se calculează…"}</Empty>
      )}
    </>
  )
}

// ---------- Timp de răspuns: detectare → alocare → pornire → sosire ----------
const span = (a: number | null | undefined, b: number | null | undefined) => (a != null && b != null ? Math.max(0, b - a) : null)

function Response({ tab }: { tab: ReactNode }) {
  const incidents = useStore((s) => s.incidents)
  const rows = useMemo(
    () =>
      Object.values(incidents)
        .sort((a, b) => b.ts - a.ts)
        .slice(0, 20),
    [incidents]
  )
  const full = rows.map((i) => span(i.t_detect, i.t_arrive)).filter((v): v is number => v != null)
  const avg = full.length ? full.reduce((a, b) => a + b, 0) / full.length : null
  const tone = (v: number | null, warn: number, crit: number): Tone => (v == null ? "mute" : v >= crit ? "crit" : v >= warn ? "warn" : "ink")
  return (
    <>
      <Head title="Timp de răspuns" sub="Incidentele recente · de la detectare la sosire" tab={tab} />
      {rows.length ? (
        <>
          <Figure
            value={avg != null ? mmss(avg) : "–"}
            unit="min"
            caption={avg != null ? `în medie, pe ${full.length} ${full.length === 1 ? "incident ajuns" : "incidente ajunse"}` : "nicio echipă n-a ajuns încă"}
          />
          <Table cols={COLS} head={["Incident", "Detectat", "Alocat", "Pornit", "Ajuns"]}>
            {rows.map((i: Incident, k) => {
              const al = span(i.t_detect, i.t_assign)
              const st = span(i.t_assign, i.t_accept)
              const ar = span(i.t_accept, i.t_arrive)
              return (
                <Row key={i.id} cols={COLS} first={k === 0}>
                  <Chip c={code(i.zone)} name={`${TYPE_LABEL[i.type]} · ${i.zone_name}`} />
                  <Cell v={i.clock} tone="mute" />
                  <Cell v={al != null ? `+${mmss(al)}` : "–"} tone={tone(al, 15, 45)} />
                  <Cell v={st != null ? `+${mmss(st)}` : "–"} tone={tone(st, 30, 45)} />
                  <Cell v={ar != null ? `+${mmss(ar)}` : "–"} tone={tone(ar, 180, 300)} />
                </Row>
              )
            })}
          </Table>
        </>
      ) : (
        <Empty>Niciun incident în seara asta</Empty>
      )}
    </>
  )
}
