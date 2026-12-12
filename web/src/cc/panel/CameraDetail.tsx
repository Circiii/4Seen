import { useEffect, useRef, useState, type ReactNode } from "react"
import NumberFlow from "@number-flow/react"
import { AnimatePresence, motion } from "motion/react"
import { ArrowRightIcon, CaretDownIcon, TrashIcon } from "@phosphor-icons/react"
import { toast } from "sonner"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { post, useStore } from "@/lib/store"
import { useNow } from "@/lib/hooks"
import { TYPE_LABEL, TYPE_TONE } from "@/lib/format"
import type { CamState } from "@/lib/types"
import { LiveImg } from "@/cc/LiveImg"
import { PanelBar, Scroll, SectionLabel, TypeIcon } from "./bits"
import { clockOf, EASE, elapsed, isOpen, openIncident, statusLabel } from "./lib"

const KIND: Record<string, string> = { demo: "Clip demo", phone: "Telefon", webcam: "Camera laptopului", link: "Stream" }
const HIST = 120 // ultimele 2 minute, o valoare pe secundă
const ONE = { minimumFractionDigits: 1, maximumFractionDigits: 1 } as const

/** câmpuri noi din cam_info (app.py), până ajung în lib/types.ts */
type CamX = CamState & { warming?: boolean; signal_age?: number | null; connected?: boolean | null; view_area_m2?: number }

/** ce scoate sistemul dintr-o cameră: imaginea, oamenii, densitatea, turbulența, sensul de mers, alertele */
export function CameraDetail({ id }: { id: string }) {
  const c = useStore((s) => s.cams[id]) as CamX | undefined
  const zone = useStore((s) => (c ? s.graph?.zones[c.zone]?.name : undefined))
  const incidents = useStore((s) => s.incidents)
  const setCamFocus = useStore((s) => s.setCamFocus)
  const hist = useHistory(id)
  const nowS = useNow(1000)
  if (!c) return null

  const live = c.status === "live"
  const n = c.count || c.persons
  const dens = c.density ?? 0
  const [densWord, densTone] = dens >= 4 ? ["periculoasă", "text-crit"] : dens >= 2 ? ["aglomerată", "text-warn"] : ["normală", "text-ink-3"]
  const turbHigh = c.turb >= 3
  const alerts = Object.values(incidents)
    .filter((i) => i.camera === id)
    .sort((a, b) => b.ts - a.ts)
    .slice(0, 8)
  const hot = alerts.find(isOpen)
  const removable = c.kind && c.kind !== "demo"
  const source = c.kind === "demo" || !c.label ? KIND[c.kind ?? "demo"] : c.label

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <PanelBar back="Camere" onBack={() => setCamFocus(null)}>
        <span className={cn("flex items-center gap-1.5 text-[12px] font-medium", live ? "text-ink-2" : "text-ink-3")}>
          <span className={cn("size-1.5 rounded-[2px]", live ? "bg-go" : "bg-ink-3")} />
          {live ? `Live · ${c.fps.toFixed(1)} cadre/s` : c.status === "pauză" ? "Pauză" : "Fără semnal"}
        </span>
        {live && c.warming && <span className="text-[12px] text-ink-3">· detecția pornește</span>}
        {c.connected === false ? (
          <span className="text-[12px] font-medium text-warn">· telefon deconectat</span>
        ) : c.signal_age != null && c.signal_age > 3 ? (
          <span className="text-[12px] font-medium text-warn tnum">· ultimul cadru acum {Math.round(c.signal_age)} s</span>
        ) : null}
      </PanelBar>

      <Scroll>
        <header className="flex items-end gap-3 px-4 pt-4 pb-3">
          <h2 className="font-display text-[36px] leading-[0.85] uppercase">{id}</h2>
          <p className="min-w-0 pb-0.5 text-[13px] leading-tight">
            <span className="block truncate font-medium">{zone}</span>
            <span className="block truncate text-[12px] text-ink-3">{source}</span>
          </p>
        </header>

        <div
          className={cn(
            "relative mx-4 aspect-video overflow-hidden rounded-[8px] bg-s2 ring-1",
            hot ? (TYPE_TONE[hot.type] === "crit" ? "ring-2 ring-crit" : "ring-2 ring-warn") : "ring-edge"
          )}
        >
          {live ? (
            <LiveImg id={id} alt={`Imaginea camerei ${id.toUpperCase()}`} className="size-full object-cover" />
          ) : (
            <div className="grid size-full place-items-center text-[12.5px] text-ink-3">{c.status === "pauză" ? "Camera e pe pauză." : "Camera nu are semnal."}</div>
          )}
          {hot && (
            <button
              type="button"
              onClick={() => openIncident(hot.id)}
              className={cn(
                "absolute top-2 left-2 flex h-6 items-center gap-1.5 rounded-[4px] px-2 text-[12px] font-semibold text-bp-bg",
                TYPE_TONE[hot.type] === "crit" ? "bg-crit" : "bg-warn"
              )}
            >
              {TYPE_LABEL[hot.type]}
              <span className="font-medium opacity-70 tnum">{elapsed(nowS - hot.t_detect)}</span>
              <ArrowRightIcon weight="bold" className="size-3" />
            </button>
          )}
        </div>

        <dl className="mx-4 mt-3 grid grid-cols-2 rounded-[8px] border border-edge [&>div:nth-child(-n+2)]:border-b [&>div:nth-child(odd)]:border-r [&>div]:border-edge">
          <Stat k="Oameni în cadru" sub={c.count ? `${c.persons} urmăriți individual` : "urmăriți individual"}>
            <NumberFlow value={n || 0} locales="ro-RO" />
          </Stat>
          <Stat k="Densitate" unit="pers/m²" sub={densWord} tone={densTone}>
            <NumberFlow value={dens} locales="ro-RO" format={ONE} />
          </Stat>
          <Stat k="Turbulență" sub={turbHigh ? "peste prag" : "sub prag (×3)"} tone={turbHigh ? "text-warn" : "text-ink-3"}>
            <NumberFlow value={c.turb} prefix="×" locales="ro-RO" format={ONE} />
          </Stat>
          <Stat k="Sens de mers" sub={flowWord(c.flow)}>
            <Flow deg={c.flow} />
          </Stat>
        </dl>

        <div className="mx-4 mt-4">
          <div className="flex items-baseline justify-between text-[12px] text-ink-3">
            <span>Oameni în cadru, ultimele 2 minute</span>
            <span className="tnum">max {Math.max(0, ...hist)}</span>
          </div>
          <Spark data={hist} />
        </div>

        <section className="mt-3 border-t border-edge">
          <SectionLabel right={alerts.length ? alerts.length : undefined}>Alerte de la această cameră</SectionLabel>
          {alerts.length === 0 ? (
            <p className="px-4 pb-4 text-[12.5px] text-ink-3">Niciuna. Căderile, conflictele, contra-fluxul și turbulența apar aici.</p>
          ) : (
            <ul className="pb-2">
              {alerts.map((i) => {
                const done = !isOpen(i)
                return (
                  <li key={i.id}>
                    <button
                      type="button"
                      onClick={() => openIncident(i.id)}
                      className={cn("flex h-9 w-full items-center gap-2.5 px-4 text-left text-[13px] transition-colors duration-150 hover:bg-s2", done && "opacity-60")}
                    >
                      <TypeIcon type={i.type} muted={done} className="size-4" />
                      <span className="font-medium">{TYPE_LABEL[i.type]}</span>
                      <span className="truncate text-[12px] text-ink-3">{statusLabel(i.status)}</span>
                      <span className="ml-auto text-[12px] text-ink-3 tnum">{clockOf(i.t_detect)}</span>
                    </button>
                  </li>
                )
              })}
            </ul>
          )}
        </section>

        <Settings id={id} direction={c.direction} area={c.view_area_m2} />

        {removable && (
          <div className="border-t border-edge px-4 py-3">
            <Button
              variant="ghost"
              className="h-8 gap-2 rounded-[8px] px-2 text-[13px] text-ink-2 hover:bg-crit/10 hover:text-crit"
              onClick={async () => {
                try {
                  const r = await fetch(`/api/cams/${id}`, { method: "DELETE" })
                  if (!r.ok) throw new Error()
                  setCamFocus(null)
                } catch {
                  toast.error("Camera nu a putut fi scoasă.")
                }
              }}
            >
              <TrashIcon weight="bold" />
              Scoate camera
            </Button>
          </div>
        )}
      </Scroll>
    </div>
  )
}

function Stat({ k, unit, sub, tone = "text-ink-3", children }: { k: string; unit?: string; sub: string; tone?: string; children: ReactNode }) {
  return (
    <div className="min-w-0 px-3 py-2.5">
      <dt className="text-[12px] text-ink-3">{k}</dt>
      <dd className="mt-1 flex items-baseline gap-1.5">
        <span className="font-display text-[30px] leading-none tnum">{children}</span>
        {unit && <span className="text-[12px] text-ink-3">{unit}</span>}
      </dd>
      <dd className={cn("mt-0.5 truncate text-[12px]", tone)}>{sub}</dd>
    </div>
  )
}

function Flow({ deg }: { deg?: number | null }) {
  if (deg == null) return <span className="text-ink-3">—</span>
  return (
    <motion.span className="inline-grid h-[30px] place-items-center" animate={{ rotate: deg }} transition={{ type: "spring", stiffness: 160, damping: 22 }}>
      <ArrowRightIcon weight="bold" className="size-6" aria-hidden />
    </motion.span>
  )
}

function flowWord(deg?: number | null) {
  if (deg == null) return "fără mișcare clară"
  const w = ["spre dreapta", "în jos, spre dreapta", "în jos", "în jos, spre stânga", "spre stânga", "în sus, spre stânga", "în sus", "în sus, spre dreapta"]
  return w[Math.round((((deg % 360) + 360) % 360) / 45) % 8]
}

/** istoricul numărului de oameni, ținut în browser cât e deschis panoul */
function useHistory(id: string) {
  const [hist, setHist] = useState<number[]>([])
  const ref = useRef<number[]>([])
  useEffect(() => {
    ref.current = []
    const t = setInterval(() => {
      const c = useStore.getState().cams[id]
      if (!c) return
      ref.current = [...ref.current, c.count || c.persons].slice(-HIST)
      setHist(ref.current)
    }, 1000)
    return () => clearInterval(t)
  }, [id])
  return hist
}

function Spark({ data }: { data: number[] }) {
  const W = 300
  const H = 56
  const max = Math.max(1, ...data)
  const pts = data.map((v, i) => `${(i / (HIST - 1)) * W},${H - 2 - (v / max) * (H - 6)}`).join(" ")
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="mt-1.5 h-14 w-full" preserveAspectRatio="none" role="img" aria-label="Evoluția numărului de oameni">
      <line x1="0" x2={W} y1={H - 1} y2={H - 1} stroke="var(--bp-edge)" />
      {data.length > 1 && <polyline points={pts} fill="none" stroke="var(--bp-ink)" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />}
    </svg>
  )
}

// ---------- reglajele detecției pentru camera asta ----------
const DIRS: [string, string][] = [
  ["right", "Spre dreapta"],
  ["left", "Spre stânga"],
  ["up", "În sus"],
  ["down", "În jos"],
  ["auto", "Automat"],
  ["off", "Oprit"],
]

function Settings({ id, direction, area }: { id: string; direction: string; area?: number }) {
  const [open, setOpen] = useState(false)
  const [turb, setTurb] = useState(3)
  const [down, setDown] = useState(3)
  const [m2, setM2] = useState(() => Math.round(area ?? 60))
  const send = (k: string, v: string | number) => post(`/api/cam/${id}`, { [k]: v })
  const sendArea = async (v: number) => {
    try {
      const r = await fetch(`/api/cams/${id}`, { method: "PATCH", headers: { "content-type": "application/json" }, body: JSON.stringify({ view_area_m2: v }) })
      if (!r.ok) throw new Error()
    } catch {
      toast.error("Suprafața nu a putut fi salvată.")
    }
  }
  return (
    <section className="border-t border-edge">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="flex h-10 w-full items-center justify-between px-4 text-[12px] font-semibold text-ink-3 transition-colors duration-150 hover:text-ink-2"
      >
        Reglaje detecție
        <CaretDownIcon weight="bold" className={cn("size-3.5 transition-transform duration-200", open && "rotate-180")} />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: EASE }}
            className="overflow-hidden"
          >
            <div className="grid gap-4 px-4 pb-4">
              <label className="grid gap-1.5 text-[12px] text-ink-2">
                Sensul normal de mers (pentru contra-flux)
                <Select defaultValue={direction} onValueChange={(v) => send("direction", v)}>
                  <SelectTrigger className="h-8 w-full rounded-[8px] text-[13px]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {DIRS.map(([v, l]) => (
                      <SelectItem key={v} value={v}>
                        {l}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </label>
              {area != null && (
                <div className="grid gap-2 text-[12px] text-ink-2">
                  <span className="flex justify-between">
                    Suprafața văzută de cameră (pentru densitate) <span className="text-ink tnum">{m2} m²</span>
                  </span>
                  <Slider min={10} max={400} step={5} value={[m2]} onValueChange={([v]) => setM2(v)} onValueCommit={([v]) => sendArea(v)} aria-label="Suprafața cadrului" />
                </div>
              )}
              <div className="grid gap-2 text-[12px] text-ink-2">
                <span className="flex justify-between">
                  Prag turbulență <span className="text-ink tnum">×{turb}</span>
                </span>
                <Slider min={1.5} max={8} step={0.5} value={[turb]} onValueChange={([v]) => setTurb(v)} onValueCommit={([v]) => send("turb_sens", v)} aria-label="Prag turbulență" />
              </div>
              <div className="grid gap-2 text-[12px] text-ink-2">
                <span className="flex justify-between">
                  Secunde la sol până la alertă <span className="text-ink tnum">{down} s</span>
                </span>
                <Slider min={1} max={6} step={0.5} value={[down]} onValueChange={([v]) => setDown(v)} onValueCommit={([v]) => send("down_secs", v)} aria-label="Secunde la sol" />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
