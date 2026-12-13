import { useEffect, useState, type ReactNode } from "react"
import { Dialog as DialogPrimitive } from "radix-ui"
import { motion } from "motion/react"
import { toast } from "sonner"
import { ArrowRightIcon, CaretDownIcon, SquaresFourIcon, TrashIcon, XIcon } from "@phosphor-icons/react"
import { cn } from "@/lib/utils"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { Dialog, DialogDescription, DialogOverlay, DialogPortal, DialogTitle } from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { post, useStore } from "@/lib/store"
import { ROLE, TYPE_LABEL } from "@/lib/format"
import type { CamState, Incident } from "@/lib/types"
import { LiveImg } from "@/cc/LiveImg"
import { useUI } from "@/cc/ui"
import { Bang, Frame, isCrit, NoSignal, RoundButton, SteadyFlow, useCamClock } from "./bits"
import { byQueue, clockOf, isOpen, one, openIncident, statusLabel, zoneCenter } from "./lib"

const KIND: Record<string, string> = { demo: "Clip demo", phone: "Telefon", webcam: "Camera laptopului", link: "Stream" }
const CRIT_DENS = 4

/** camera pe tot ecranul, ca fereastra CCTV din referință; „wall” = toate camerele */
export function CctvDialog() {
  const cctv = useUI((s) => s.cctv)
  const setCctv = useUI((s) => s.setCctv)
  const valid = useStore((s) => cctv === "wall" || (!!cctv && !!s.cams[cctv]))
  const open = !!cctv && valid

  // camera scoasă (sau dispărută la schimbarea modului): fereastra se închide de tot
  useEffect(
    () =>
      useStore.subscribe((s) => {
        const id = useUI.getState().cctv
        if (id && id !== "wall" && !s.cams[id]) setCctv(null)
      }),
    [setCctv]
  )

  return (
    <Dialog open={open} onOpenChange={(o) => !o && setCctv(null)}>
      <DialogPortal>
        <DialogOverlay className="bg-black/55 supports-backdrop-filter:backdrop-blur-[14px]" />
        <DialogPrimitive.Content
          className={cn(
            "glass-light fixed top-1/2 left-1/2 z-50 flex max-h-[calc(100vh-48px)] -translate-x-1/2 -translate-y-1/2 flex-col p-3 outline-none duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] data-open:animate-in data-open:fade-in-0 data-open:zoom-in-[0.97] data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-[0.98] data-closed:duration-150",
            cctv === "wall" ? "w-[min(1100px,calc(100vw-64px))]" : "w-[min(1240px,calc(100vw-64px))]",
            "max-md:max-h-[calc(100svh-24px)] max-md:w-[calc(100vw-24px)]",
          )}
        >
          {cctv === "wall" ? <Wall /> : cctv && valid ? <Single id={cctv} /> : null}
        </DialogPrimitive.Content>
      </DialogPortal>
    </Dialog>
  )
}

function Head({ title, sub, children }: { title: string; sub: ReactNode; children?: ReactNode }) {
  const setCctv = useUI((s) => s.setCctv)
  return (
    <header className="flex shrink-0 items-start gap-3 px-2 pt-1 pb-3">
      <div className="min-w-0 flex-1">
        <DialogTitle className="truncate text-[16px] font-normal text-ink">{title}</DialogTitle>
        <DialogDescription className="mt-1 truncate text-[12.5px] text-ink-2">{sub}</DialogDescription>
      </div>
      {children}
      <RoundButton label="Închide" onClick={() => setCctv(null)} className="size-8">
        <XIcon weight="bold" className="size-3.5" />
      </RoundButton>
    </header>
  )
}

/** alerta deschisă cea mai gravă, pentru fiecare cameră */
function useCamAlerts() {
  const incidents = useStore((s) => s.incidents)
  const m: Record<string, Incident> = {}
  for (const i of Object.values(incidents).filter(isOpen).sort(byQueue)) if (i.camera && !m[i.camera]) m[i.camera] = i
  return m
}

const people = (c: CamState) => c.count || c.persons || 0

// ---------- o cameră ----------
function Single({ id }: { id: string }) {
  const c = useStore((s) => s.cams[id])
  const graph = useStore((s) => s.graph)
  const teams = useStore((s) => s.teams)
  const setCctv = useUI((s) => s.setCctv)
  const camCount = useStore((s) => s.camIds.length)
  const alerts = useCamAlerts()
  const clock = useCamClock()
  const [res, setRes] = useState<number | null>(null)

  const zone = graph?.zones[c.zone]
  const live = c.status === "live"
  const n = people(c)
  const dens = c.density ?? 0
  const hot = alerts[id]

  // cea mai apropiată echipă liberă, după distanța pe hartă
  const at = c.pos ?? zoneCenter(zone?.poly)
  let near: (typeof teams)[string] | undefined
  if (at) {
    let best = Infinity
    for (const t of Object.values(teams)) {
      if (t.status !== "liber") continue
      const d = Math.hypot(t.x - at[0], t.y - at[1])
      if (d < best) {
        best = d
        near = t
      }
    }
  }

  const box = dens >= CRIT_DENS ? `Densitate · ${one(dens)} pers/m² · ridicată` : hot ? `${TYPE_LABEL[hot.type]} · ${statusLabel(hot.status).toLowerCase()}` : null
  const sub = [
    `${n.toLocaleString("ro-RO")} oameni în cadru`,
    c.density != null ? `${one(dens)} pers/m²` : null,
    near ? `cea mai apropiată echipă liberă: ${ROLE[near.type]} ${near.id}` : "nicio echipă liberă",
  ]
    .filter(Boolean)
    .join(" · ")

  return (
    <>
      <Head title={`${zone?.name ?? c.zone} · ${id.toUpperCase()}`} sub={sub}>
        {camCount > 1 && (
          <button
            type="button"
            onClick={() => setCctv("wall")}
            aria-label="Toate camerele"
            className="glass-pill flex h-8 shrink-0 items-center gap-1.5 px-3.5 text-[13px] text-ink-2 transition-colors duration-150 hover:text-ink max-sm:px-2"
          >
            <SquaresFourIcon className="size-4" aria-hidden />
            <span className="max-sm:hidden">Toate camerele</span>
          </button>
        )}
      </Head>
      <div className="flex min-h-0 gap-3 max-md:flex-col max-md:overflow-y-auto">
        <Frame
          big
          className="aspect-video min-w-0 flex-1 self-start max-md:w-full max-md:flex-none [&_canvas]:object-contain!"
          rec={live ? "REC · LIVE" : c.status === "pauză" ? "PAUZĂ" : "FĂRĂ SEMNAL"}
          cam={`${id.toUpperCase()}${res ? ` · ${res}p` : ""}`}
          box={live ? box : null}
          place={zone?.name}
          time={`${new Date().toLocaleDateString("ro-RO")} · ${clock}`}
        >
          {live ? (
            <LiveImg big id={id} alt={`Imaginea camerei ${id.toUpperCase()}`} className="size-full object-contain" onSize={(_, h) => setRes(h)} />
          ) : (
            <NoSignal>{c.status === "pauză" ? "Camera e pe pauză" : "Camera nu are semnal"}</NoSignal>
          )}
        </Frame>
        <Side id={id} c={c} />
      </div>
    </>
  )
}

/** coloana din dreapta imaginii: ce măsoară camera, alertele ei, calibrarea */
function Side({ id, c }: { id: string; c: CamState }) {
  const incidents = useStore((s) => s.incidents)
  const setCctv = useUI((s) => s.setCctv)
  const live = c.status === "live"
  const dens = c.density ?? 0
  const turbHigh = c.turb >= 3
  const list = Object.values(incidents)
    .filter((i) => i.camera === id)
    .sort((a, b) => b.ts - a.ts)
    .slice(0, 5)
  const removable = c.kind && c.kind !== "demo"
  const source = c.kind === "demo" || !c.label ? KIND[c.kind ?? "demo"] : c.label

  return (
    <aside className="flex w-[272px] shrink-0 flex-col gap-2 overflow-y-auto max-md:w-full max-md:overflow-visible">
      <div className="glass-inset px-3.5 py-3">
        <p className="flex items-center gap-1.5 truncate text-[12px] text-ink-2">
          <span className={cn("size-1.5 shrink-0 rounded-full", live ? "bg-go" : "bg-ink-3")} />
          {live ? `Live · ${one(c.fps)} cadre/s` : c.status === "pauză" ? "Pauză" : "Fără semnal"}
          <span className="text-ink-3">· {source}</span>
        </p>
        {live && c.warming && <p className="mt-1 text-[12px] text-ink-3">Detecția pornește</p>}
        {c.connected === false ? (
          <p className="mt-1 text-[12px] text-warn">Telefon deconectat</p>
        ) : c.signal_age != null && c.signal_age > 3 ? (
          <p className="mt-1 text-[12px] text-warn tnum">Ultimul cadru acum {Math.round(c.signal_age)} s</p>
        ) : null}
        <dl className="mt-3 grid grid-cols-2 gap-x-3 gap-y-3">
          <Stat k="Oameni în cadru" sub={c.count ? `${c.persons} urmăriți individual` : "urmăriți individual"}>
            <SteadyFlow value={people(c)} locales="ro-RO" />
          </Stat>
          <Stat
            k="Densitate"
            sub={dens >= CRIT_DENS ? "ridicată" : dens >= 2 ? "aglomerată" : "normală"}
            tone={dens >= CRIT_DENS ? "text-crit" : dens >= 2 ? "text-warn" : undefined}
          >
            <SteadyFlow value={dens} locales="ro-RO" format={{ minimumFractionDigits: 1, maximumFractionDigits: 1 }} />
          </Stat>
          <Stat k="Turbulență" sub={turbHigh ? "peste prag" : "sub prag (×3)"} tone={turbHigh ? "text-warn" : undefined}>
            <SteadyFlow value={c.turb} prefix="×" locales="ro-RO" format={{ minimumFractionDigits: 1, maximumFractionDigits: 1 }} />
          </Stat>
          <Stat k="Sens de mers" sub={flowWord(c.flow)}>
            <Flow deg={c.flow} />
          </Stat>
        </dl>
      </div>

      <div className="glass-inset px-1.5 py-2">
        <div className="px-2 pb-1 text-[12.5px] text-ink-3">Alerte de la această cameră</div>
        {list.length === 0 ? (
          <p className="px-2 pb-1 text-[12.5px] leading-snug text-ink-3">Niciuna. Căderile, conflictele, contrasensul și turbulența apar aici</p>
        ) : (
          <ul>
            {list.map((i) => {
              const done = !isOpen(i)
              return (
                <li key={i.id}>
                  <button
                    type="button"
                    onClick={() => openIncident(i.id)}
                    className="flex h-9 w-full items-center gap-2.5 rounded-[10px] px-2 text-left text-[13px] transition-colors duration-150 hover:bg-white/6"
                  >
                    <Bang tone={done ? "off" : isCrit(i.type) ? "crit" : "warn"} className="size-4 text-[10px]" />
                    <span className={done ? "text-ink-2" : "text-ink"}>{TYPE_LABEL[i.type]}</span>
                    <span className="truncate text-[12px] text-ink-3">{statusLabel(i.status)}</span>
                    <span className="ml-auto text-[12px] text-ink-3 tnum">{clockOf(i.t_detect).slice(0, 5)}</span>
                  </button>
                </li>
              )
            })}
          </ul>
        )}
      </div>

      <Settings key={id} id={id} direction={c.direction} area={c.view_area_m2} />

      {removable && (
        <button
          type="button"
          className="flex h-9 shrink-0 items-center gap-2 self-start rounded-full px-3 text-[13px] text-ink-2 transition-colors duration-150 hover:bg-crit/12 hover:text-crit"
          onClick={async () => {
            try {
              const r = await fetch(`/api/cams/${id}`, { method: "DELETE" })
              if (!r.ok) throw new Error()
              setCctv(null)
              toast.success(`Camera ${id.toUpperCase()} a fost scoasă`)
            } catch {
              toast.error("Camera nu a putut fi scoasă")
            }
          }}
        >
          <TrashIcon className="size-4" aria-hidden />
          Scoate camera
        </button>
      )}
    </aside>
  )
}

function Stat({ k, sub, tone, children }: { k: string; sub: string; tone?: string; children: ReactNode }) {
  return (
    <div className="min-w-0">
      <dt className="truncate text-[12px] text-ink-3">{k}</dt>
      <dd className="mt-1 text-[26px] leading-none font-light text-ink tnum">{children}</dd>
      <dd className={cn("mt-1 truncate text-[12px]", tone ?? "text-ink-3")}>{sub}</dd>
    </div>
  )
}

function Flow({ deg }: { deg?: number | null }) {
  if (deg == null) return <span className="text-ink-3">–</span>
  return (
    <motion.span className="inline-grid h-[26px] place-items-center" animate={{ rotate: deg }} transition={{ type: "spring", stiffness: 160, damping: 22 }}>
      <ArrowRightIcon className="size-5" aria-hidden />
    </motion.span>
  )
}

function flowWord(deg?: number | null) {
  if (deg == null) return "fără mișcare clară"
  const w = ["spre dreapta", "în jos, spre dreapta", "în jos", "în jos, spre stânga", "spre stânga", "în sus, spre stânga", "în sus", "în sus, spre dreapta"]
  return w[Math.round((((deg % 360) + 360) % 360) / 45) % 8]
}

// ---------- calibrarea și reglajele detecției ----------
const DIRS: [string, string][] = [
  ["right", "Spre dreapta"],
  ["left", "Spre stânga"],
  ["up", "În sus"],
  ["down", "În jos"],
  ["auto", "Automat"],
  ["off", "Oprit"],
]

const SLIDER = "**:data-[slot=slider-range]:bg-ink-2 **:data-[slot=slider-thumb]:size-3.5 **:data-[slot=slider-thumb]:border-ink **:data-[slot=slider-thumb]:bg-ink"

function Settings({ id, direction, area }: { id: string; direction: string; area?: number }) {
  const [turb, setTurb] = useState(3)
  const [down, setDown] = useState(3)
  const [m2, setM2] = useState(() => Math.round(area ?? 60))
  const send = (k: string, v: string | number) => post(`/api/cam/${id}`, { [k]: v })
  const sendArea = async (v: number) => {
    try {
      const r = await fetch(`/api/cams/${id}`, { method: "PATCH", headers: { "content-type": "application/json" }, body: JSON.stringify({ view_area_m2: v }) })
      if (!r.ok) throw new Error()
    } catch {
      toast.error("Suprafața nu a putut fi salvată")
    }
  }
  return (
    <div className="glass-inset px-3.5 py-3">
      {area != null && (
        <div className="grid gap-2 text-[12.5px] text-ink-2">
          <span className="flex justify-between gap-2">
            Suprafața din cadru <span className="text-ink tnum">{m2} m²</span>
          </span>
          <Slider min={10} max={400} step={5} value={[m2]} onValueChange={([v]) => setM2(v)} onValueCommit={([v]) => sendArea(v)} aria-label="Suprafața cadrului, în m²" className={SLIDER} />
          <span className="text-[11.5px] leading-snug text-ink-3">Calibrează densitatea: câți m² de teren cuprinde imaginea</span>
        </div>
      )}
      <Collapsible className={area != null ? "mt-2.5 border-t border-white/8 pt-1" : undefined}>
        <CollapsibleTrigger className="group flex h-8 w-full items-center justify-between text-[12.5px] text-ink-3 transition-colors duration-150 hover:text-ink-2">
          Reglaje detecție
          <CaretDownIcon weight="bold" className="size-3 transition-transform duration-200 group-data-[state=open]:rotate-180" />
        </CollapsibleTrigger>
        <CollapsibleContent className="grid gap-3.5 pt-1 pb-1">
          <label className="grid gap-1.5 text-[12.5px] text-ink-2">
            Sensul normal de mers (pentru contrasens)
            <Select defaultValue={direction} onValueChange={(v) => send("direction", v)}>
              <SelectTrigger className="h-8 w-full rounded-full border-white/12 bg-white/5 text-[13px]">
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
          <div className="grid gap-2 text-[12.5px] text-ink-2">
            <span className="flex justify-between">
              Prag turbulență <span className="text-ink tnum">×{turb}</span>
            </span>
            <Slider min={1.5} max={8} step={0.5} value={[turb]} onValueChange={([v]) => setTurb(v)} onValueCommit={([v]) => send("turb_sens", v)} aria-label="Prag turbulență" className={SLIDER} />
          </div>
          <div className="grid gap-2 text-[12.5px] text-ink-2">
            <span className="flex justify-between">
              Secunde la sol până la alertă <span className="text-ink tnum">{down} s</span>
            </span>
            <Slider min={1} max={6} step={0.5} value={[down]} onValueChange={([v]) => setDown(v)} onValueCommit={([v]) => send("down_secs", v)} aria-label="Secunde la sol" className={SLIDER} />
          </div>
        </CollapsibleContent>
      </Collapsible>
    </div>
  )
}

// ---------- toate camerele ----------
function Wall() {
  const camIds = useStore((s) => s.camIds)
  const cams = useStore((s) => s.cams)
  const graph = useStore((s) => s.graph)
  const mode = useStore((s) => s.mode)
  const setCctv = useUI((s) => s.setCctv)
  const alerts = useCamAlerts()
  const clock = useCamClock()
  const ids = camIds.filter((id) => cams[id])
  const live = ids.filter((id) => cams[id].status === "live")
  const total = live.reduce((n, id) => n + people(cams[id]), 0)

  return (
    <>
      <Head title="Toate camerele" sub={`${live.length} din ${ids.length} live · ${total.toLocaleString("ro-RO")} oameni în cadre`} />
      {ids.length === 0 ? (
        <p className="px-2 pb-4 text-[13px] text-ink-3">{mode === "live" ? "Nicio cameră. Adăugați una din bara de sus" : "Nicio cameră conectată"}</p>
      ) : (
        <ul className={cn("grid min-h-0 gap-3 overflow-y-auto", ids.length <= 4 ? "grid-cols-2" : "grid-cols-3")}>
          {ids.map((id) => {
            const c = cams[id]
            const on = c.status === "live"
            const hot = alerts[id]
            const dens = c.density ?? 0
            return (
              <li key={id}>
                <Frame
                  className="aspect-video"
                  rec={on ? "LIVE" : c.status === "pauză" ? "PAUZĂ" : "FĂRĂ SEMNAL"}
                  cam={id.toUpperCase()}
                  box={!on ? null : hot ? TYPE_LABEL[hot.type] : dens >= CRIT_DENS ? `Densitate · ${one(dens)} pers/m²` : null}
                  place={`${graph?.zones[c.zone]?.name ?? c.zone} · ${people(c)} oameni`}
                  time={clock}
                  onOpen={() => setCctv(id)}
                  openLabel={`Deschide camera ${id.toUpperCase()}`}
                >
                  {on ? <LiveImg id={id} alt={`Camera ${id.toUpperCase()}`} className="size-full object-cover" /> : <NoSignal>Fără semnal</NoSignal>}
                </Frame>
              </li>
            )
          })}
        </ul>
      )}
    </>
  )
}
