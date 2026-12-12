import { useState, type ReactNode } from "react"
import { AnimatePresence, motion } from "motion/react"
import {
  ArrowUpRightIcon,
  CaretRightIcon,
  DeviceMobileCameraIcon,
  FilmStripIcon,
  FirstAidKitIcon,
  IdentificationBadgeIcon,
  LaptopIcon,
  LinkSimpleIcon,
  MapPinIcon,
  ShieldIcon,
  VideoCameraSlashIcon,
  type Icon,
} from "@phosphor-icons/react"
import { useShallow } from "zustand/react/shallow"
import { useStore } from "@/lib/store"
import { mmss, nf, ROLE } from "@/lib/format"
import type { CamState, Incident, Team, TeamStatus, TeamType } from "@/lib/types"
import { cn } from "@/lib/utils"
import { LiveImg } from "../LiveImg"
import { useUI } from "../ui"
import { camAlerts, camTone, TEAM_OF, teamTone, type Tone } from "./status"

/** densitatea critică (nivelul critic Fruin, ca pe server) */
const DENS_CRIT = 5

const TEAM_ICON: Record<TeamType, Icon> = { medic: FirstAidKitIcon, sec: ShieldIcon, steward: IdentificationBadgeIcon }
const KIND_ICON: Record<string, Icon> = { demo: FilmStripIcon, phone: DeviceMobileCameraIcon, webcam: LaptopIcon, link: LinkSimpleIcon }
const KIND_LABEL: Record<string, string> = { demo: "Clip demo", phone: "Telefon", webcam: "Webcam", link: "Flux video" }
const PLURAL: Record<TeamType, string> = { medic: "medici", sec: "echipe de securitate", steward: "stewarzi" }

const TEAM_LABEL: Record<TeamStatus, string> = {
  liber: "Liberă",
  alocat: "Așteaptă",
  "în drum": "În drum",
  "la fața locului": "Ajunsă",
  repoziționare: "Se mută",
}
// întâi ce cere atenție: neconfirmate, pe drum, ajunse, apoi restul
const TEAM_RANK: Record<TeamStatus, number> = { alocat: 0, "în drum": 1, "la fața locului": 2, repoziționare: 3, liber: 4 }

const PILL: Record<Tone | "off", string> = {
  go: "border-go/45 text-go",
  warn: "border-warn/45 text-warn",
  crit: "border-crit/50 text-crit",
  off: "border-white/15 text-ink-3",
}

/** „De urmărit”: cardurile două câte două, întâi ce cere atenție */
export function WatchList() {
  const filter = useUI((s) => s.filter)
  const [all, setAll] = useState(false)
  const ids = useStore(
    useShallow((s) => {
      if (filter === "cam") {
        const alerts = camAlerts(s.incidents)
        const rank = (id: string) => {
          const c = s.cams[id]
          if (!c) return 9
          const t = camTone(c, alerts.has(id))
          return (alerts.has(id) ? 0 : t === "warn" ? 1 : t === "crit" ? 3 : 2) * 100 - (c.density ?? 0)
        }
        return [...s.camIds].sort((a, b) => rank(a) - rank(b))
      }
      return Object.values(s.teams)
        .filter((t) => t.type === TEAM_OF[filter])
        .sort((a, b) => TEAM_RANK[a.status] - TEAM_RANK[b.status] || a.id.localeCompare(b.id))
        .map((t) => t.id)
    }),
  )
  const cams = filter === "cam"
  // două carduri, ca în referință; restul cu „Toate”
  const shown = all ? ids : ids.slice(0, 2)
  const what = cams ? (ids.length === 1 ? "cameră" : "camere") : PLURAL[TEAM_OF[filter]]
  const more = cams ? ids.length > 0 : ids.length > 2

  return (
    <section aria-label="De urmărit">
      <div className="flex items-end justify-between gap-3 px-1 pt-1 pb-3">
        <div className="min-w-0">
          <h2 className="text-[14px] font-normal text-ink">De urmărit</h2>
          <p className="mt-0.5 text-[12px] text-ink-3">
            {ids.length === 0 ? (cams ? "Nicio cameră încă" : "Nicio echipă de acest tip") : `Primele ${shown.length} din ${ids.length} ${what}`}
          </p>
        </div>
        {more && (
          <button
            type="button"
            onClick={() => (cams ? useUI.getState().setCctv("wall") : setAll((v) => !v))}
            className="flex shrink-0 items-center gap-1 rounded-full py-1 pr-1 pl-2 text-[13px] text-ink-2 transition-colors duration-150 hover:text-ink"
          >
            {cams ? "Toate" : all ? "Mai puține" : "Toate"}
            <CaretRightIcon className={cn("size-3.5 transition-transform duration-200", !cams && all && "rotate-90")} />
          </button>
        )}
      </div>
      <ul className="grid grid-cols-2 gap-2.5">
        <AnimatePresence initial={false} mode="popLayout">
          {shown.map((id) => (
            <motion.li
              key={(cams ? "c:" : "t:") + id}
              layout="position"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            >
              {cams ? <CamCard id={id} /> : <TeamCard id={id} />}
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </section>
  )
}

// ---------- anatomia cardului din referință ----------

function Card({ onClick, label, selected, children }: { onClick?: () => void; label: string; selected?: boolean; children: ReactNode }) {
  const cls = cn(
    "group relative flex h-full w-full flex-col overflow-hidden rounded-[18px] px-3.5 pt-3 pb-3 text-left transition-[background,border-color] duration-200",
    selected ? "glass-light" : "glass",
    onClick && "hover:border-white/16",
  )
  return onClick ? (
    <button type="button" onClick={onClick} aria-label={label} className={cls}>
      {children}
    </button>
  ) : (
    <div className={cls} aria-label={label}>
      {children}
    </div>
  )
}

function Head({ title, sub, link }: { title: string; sub: string; link: boolean }) {
  return (
    <div className="flex items-start justify-between gap-2">
      <div className="min-w-0">
        <div className="truncate text-[15px] leading-tight text-ink">{title}</div>
        <div className="mt-0.5 truncate text-[11px] text-ink-3">{sub}</div>
      </div>
      {link && <ArrowUpRightIcon className="mt-0.5 size-3.5 shrink-0 text-ink-2 transition-transform duration-150 group-hover:translate-x-px group-hover:-translate-y-px group-hover:text-ink" aria-hidden />}
    </div>
  )
}

/** cipul care stă peste marginea de jos a imaginii: „(T1) 7402” */
function Chip({ icon: I, children }: { icon: Icon; children: ReactNode }) {
  return (
    <span className="relative z-10 mx-auto -mt-3.5 flex h-7 max-w-[92%] items-center gap-1.5 rounded-full border border-white/12 bg-[rgb(24_24_26/0.88)] pr-2.5 pl-0.5 text-[11.5px] text-ink shadow-[0_4px_12px_-4px_rgb(0_0_0/0.6)] backdrop-blur-md">
      <span className="grid size-6 shrink-0 place-items-center rounded-full bg-white/10 text-ink-2">
        <I className="size-3.5" />
      </span>
      <span className="truncate tnum">{children}</span>
    </span>
  )
}

function StatusRow({ tone, label, right }: { tone: Tone | "off"; label: string; right: ReactNode }) {
  return (
    <div className="mt-2.5 flex items-center justify-between gap-1.5">
      <span className={cn("flex h-[22px] items-center rounded-full border px-2 text-[11px] whitespace-nowrap", PILL[tone])}>{label}</span>
      <span className="truncate text-[11px] text-ink-2 tnum">{right}</span>
    </div>
  )
}

function Field({ label, value }: { label: string; value: ReactNode }) {
  return (
    <div className="mt-2.5 min-w-0">
      <div className="text-[11px] text-ink-3">{label}</div>
      <div className="mt-0.5 truncate text-[12.5px] text-ink">{value}</div>
    </div>
  )
}

/** glisorul din referință: opriri (puncte goale), partea parcursă albă, poziția (punct alb mare) */
function Track({ p, stops, from, to, label }: { p: number; stops: number[]; from: string; to: string; label: string }) {
  const v = Math.min(1, Math.max(0, p))
  return (
    <div className="mt-auto pt-3">
      <div role="meter" aria-label={label} aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(v * 100)} className="relative mx-1 h-3">
        <span className="absolute inset-x-0 top-1/2 h-[2px] -translate-y-1/2 rounded-full bg-white/14" />
        <motion.span
          className="absolute top-1/2 left-0 h-[2px] -translate-y-1/2 rounded-full bg-ink"
          animate={{ width: `${v * 100}%` }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        />
        {stops.map((s, k) => (
          <span
            key={k}
            className={cn("absolute top-1/2 size-[7px] -translate-x-1/2 -translate-y-1/2 rounded-full border", s <= v ? "border-ink bg-ink" : "border-white/45 bg-[#151516]")}
            style={{ left: `${s * 100}%` }}
          />
        ))}
        <motion.span
          className="absolute top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-ink shadow-[0_0_0_3px_rgb(255_255_255/0.14),0_0_10px_rgb(255_255_255/0.45)]"
          animate={{ left: `${v * 100}%` }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        />
      </div>
      <div className="mt-1 flex justify-between gap-2 text-[10px] text-ink-3">
        <span className="truncate">{from}</span>
        <span className="truncate">{to}</span>
      </div>
    </div>
  )
}

// ---------- camere ----------

/** ora ultimului cadru primit, „23:58” */
const lastFrame = (age: number) => new Date(Date.now() - age * 1000).toLocaleTimeString("ro-RO", { hour: "2-digit", minute: "2-digit" })

function CamCard({ id }: { id: string }) {
  const c = useStore((s) => s.cams[id]) as CamState | undefined
  const zone = useStore((s) => (c ? (s.graph?.zones[c.zone]?.name ?? c.zone) : ""))
  const alert = useStore((s) => camAlerts(s.incidents).has(id))
  if (!c) return null
  const tone = camTone(c, alert)
  const live = c.status === "live" || c.status === "pornire"
  const label = alert ? "Alertă" : !live ? "Fără semnal" : c.warming || c.status === "pornire" ? "Pornește" : "Live"
  const pillTone: Tone | "off" = alert ? "crit" : tone === "crit" ? "off" : tone
  const age = c.signal_age
  // fără semnal: „Fără semnal” apare o singură dată, în pastilă; restul cardului spune ce știm
  const sub = !live ? (age != null && age < 86400 ? `Ultim cadru ${lastFrame(age)}` : "Fără cadre încă") : age == null ? (c.kind === "demo" ? "Clip demo · live" : "Live") : age < 1.5 ? "Actualizat acum" : age < 60 ? `Actualizat acum ${Math.round(age)} s` : `Actualizat acum ${Math.round(age / 60)} min`
  const dens = c.density ?? null
  const name = id.toUpperCase()

  return (
    <Card onClick={() => useUI.getState().setCctv(id)} label={`${name}, ${zone}: ${label}. Deschide camera`} selected={alert}>
      <Head title={name} sub={sub} link />
      <div className="relative mt-2.5 -mr-3.5 -ml-1 flex flex-col">
        {live ? (
          <div className="relative h-[66px] overflow-hidden rounded-l-[10px] bg-[#0d0d0e]">
            <LiveImg id={id} alt={`Imaginea camerei ${name}`} className="size-full object-cover opacity-90 [filter:grayscale(1)_contrast(1.08)_brightness(1.05)]" />
            <span className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent_55%,rgb(0_0_0/0.45))]" />
          </div>
        ) : (
          // ca la echipe: un câmp de sticlă cu iconița, nu o cutie neagră goală
          <div className="relative grid h-[66px] place-items-center overflow-hidden rounded-l-[10px] bg-[radial-gradient(120%_90%_at_50%_10%,rgb(255_255_255/0.1),rgb(255_255_255/0.02)_60%,transparent)]">
            <VideoCameraSlashIcon weight="duotone" className="size-9 text-ink-3" aria-hidden />
          </div>
        )}
        <Chip icon={KIND_ICON[c.kind ?? "demo"] ?? FilmStripIcon}>
          {!live ? (KIND_LABEL[c.kind ?? "demo"] ?? "Cameră") : c.persons === 1 ? "1 persoană" : `${c.persons} persoane`}
        </Chip>
      </div>
      <StatusRow tone={pillTone} label={label} right={live && dens != null ? `${nf(dens)} p/m²` : "–"} />
      <Field label="Zona" value={zone} />
      <Track p={(dens ?? 0) / DENS_CRIT} stops={[0, 2 / DENS_CRIT, 3.5 / DENS_CRIT, 1]} from="0" to={`prag ${DENS_CRIT}`} label="Densitatea față de pragul critic" />
    </Card>
  )
}

// ---------- echipe ----------

/** secunde rămase până la incident, din progresul echipei pe traseu */
function etaLeft(i: Incident, t: Team): number | null {
  if (i.status === "la fața locului") return 0
  if (i.eta == null) return null
  if (t.status !== "în drum" || !i.route) return i.eta
  const legs = i.route.legs
  let done = t.leg_t ?? 0
  for (let j = 0; j < Math.min(t.leg_i ?? 0, legs.length); j++) done += legs[j].secs
  return Math.max(0, i.eta - done)
}

/** progresul pe traseu (0–1) și opririle, după durata fiecărui segment */
function routeProgress(t: Team, inc: Incident | undefined): { p: number; stops: number[] } {
  if (t.status === "la fața locului") return { p: 1, stops: [0, 1] }
  const legs = inc?.route?.legs
  if (legs?.length && inc?.route?.secs) {
    const total = inc.route.secs
    const stops = [0]
    let acc = 0
    for (const l of legs) stops.push((acc += l.secs) / total)
    let done = t.status === "în drum" ? (t.leg_t ?? 0) : 0
    if (t.status === "în drum") for (let j = 0; j < Math.min(t.leg_i ?? 0, legs.length); j++) done += legs[j].secs
    return { p: done / total, stops }
  }
  const n = t.path?.length ?? 0
  if (n > 1) {
    const stops = t.path!.map((_, k) => k / (n - 1))
    return { p: ((t.leg_i ?? 0) + Math.min(1, t.leg_t ?? 0)) / (n - 1), stops }
  }
  return { p: 0, stops: [0, 1] }
}

function TeamCard({ id }: { id: string }) {
  const t = useStore((s) => s.teams[id]) as Team | undefined
  const inc = useStore((s) => (t?.incident ? s.incidents[t.incident] : undefined))
  const nodes = useStore((s) => s.graph?.nodes)
  const focused = useStore((s) => !!t?.incident && s.focus === t.incident)
  if (!t) return null
  const I = TEAM_ICON[t.type]
  const here = nodes?.[t.node]?.name ?? t.node
  const end = t.path?.length ? (nodes?.[t.path[t.path.length - 1]]?.name ?? "") : ""
  const start = t.path?.length ? (nodes?.[t.path[0]]?.name ?? "") : here
  const left = inc ? etaLeft(inc, t) : null
  const { p, stops } = routeProgress(t, inc)
  const target = inc ? inc.zone_name : t.status === "repoziționare" ? end : null

  return (
    <Card
      onClick={inc ? () => openOnMap(inc.id) : undefined}
      label={inc ? `${t.name}: ${TEAM_LABEL[t.status]}, spre ${inc.zone_name}. Arată pe hartă` : `${t.name}: ${TEAM_LABEL[t.status]}, ${here}`}
      selected={focused}
    >
      <Head title={t.id} sub={ROLE[t.type]} link={!!inc} />
      <div className="relative mt-2.5 -mr-3.5 -ml-1 flex flex-col">
        <div className="relative grid h-[66px] place-items-center overflow-hidden rounded-l-[10px] bg-[radial-gradient(120%_90%_at_50%_10%,rgb(255_255_255/0.13),rgb(255_255_255/0.02)_60%,transparent)]">
          <I weight="duotone" className="size-10 text-ink-2" aria-hidden />
        </div>
        <Chip icon={MapPinIcon}>{here}</Chip>
      </div>
      <StatusRow tone={teamTone(t)} label={TEAM_LABEL[t.status]} right={left != null ? `ETA ${mmss(left)}` : t.status === "liber" ? "la bază" : ""} />
      <Field label="Ținta" value={target ? `${target}${left != null && left > 0 ? ` · ${Math.max(1, Math.round(left / 60))} min` : ""}` : "Fără misiune"} />
      <Track p={p} stops={stops} from={start} to={inc ? inc.zone_name : end || "–"} label="Progresul pe traseu" />
    </Card>
  )
}

/** echipa în misiune: incidentul ei devine cel urmărit, harta arată echipa și traseul */
function openOnMap(incId: string) {
  const s = useStore.getState()
  useUI.getState().setCctv(null)
  if (s.camFocus) s.setCamFocus(null)
  if (s.view === "next") s.setView("now")
  s.setFocus(incId)
}
