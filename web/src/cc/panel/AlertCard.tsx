import { useState, type ReactNode } from "react"
import { motion } from "motion/react"
import { toast } from "sonner"
import {
  ArrowsClockwiseIcon,
  CaretDownIcon,
  CaretUpIcon,
  CheckIcon,
  DotsThreeIcon,
  FlagCheckeredIcon,
  MapPinIcon,
  SparkleIcon,
  type Icon,
} from "@phosphor-icons/react"
import { cn } from "@/lib/utils"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { useStore } from "@/lib/store"
import { useNow } from "@/lib/hooks"
import { ACK_WINDOW, mmss, ROLE, STEPS, stepIndex, TYPE_LABEL } from "@/lib/format"
import type { Incident, Team } from "@/lib/types"
import { LiveImg } from "@/cc/LiveImg"
import { useUI } from "@/cc/ui"
import { Bang, Countdown, Frame, isCrit, NoSignal, NoteInput, PILL_PRIMARY, useCamClock } from "./bits"
import { agoText, cap, clockOf, closedAt, EASE, etaLeft, headline, incUrl, isOpen, isVoid, lastAssign, one, send, statusLabel } from "./lib"
import { RouteNotes } from "@/cc/safety/RouteNotes"

/** alerta deschisă, ca în referință: cerc „!”, zona afectată, imaginea camerei, sugestia și acțiunile */
export function AlertCard({ i, onCollapse }: { i: Incident; onCollapse: () => void }) {
  const team = useStore((s) => (i.team ? s.teams[i.team] : undefined))
  const nowS = useNow(1000)
  const done = !isOpen(i)
  const tone = done ? "off" : isCrit(i.type) ? "crit" : "warn"

  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.24, ease: EASE }}
      className={cn("p-3 pb-3.5", done ? "glass-inset" : "glass-alert")}
    >
      <div className="flex items-start gap-3">
        <Bang tone={tone} className="mt-px" />
        <div className="min-w-0 flex-1">
          <h3 className="text-[15px] leading-snug text-ink">{headline(i)}</h3>
          <p className="mt-0.5 truncate text-[12.5px] text-ink-3">
            {agoText(nowS, i.t_detect)}
            {i.camera && ` · ${i.camera.toUpperCase()}`}
            {i.simulated && " · test"}
          </p>
          <StateLine i={i} />
        </div>
        <button
          type="button"
          onClick={onCollapse}
          aria-label="Restrânge alerta"
          className="-mt-0.5 -mr-1 grid size-7 shrink-0 place-items-center rounded-full text-ink-2 transition-colors duration-150 hover:bg-white/10 hover:text-ink"
        >
          <CaretUpIcon weight="bold" className="size-3.5" />
        </button>
      </div>

      <div className="mt-3 pl-8">
        <Affected i={i} />
        <Media i={i} />
        {(i.caption || i.note) && (
          <div className="mt-2 grid gap-1 text-[12.5px] leading-snug">
            {i.caption && <p className="text-ink-2">„{i.caption}”</p>}
            {i.note && <p className="font-medium text-warn">{cap(i.note)}</p>}
          </div>
        )}
        {!done && <Suggestion i={i} team={team} nowS={nowS} />}
        {/* etapele apar după confirmare; până atunci contează doar sugestia și numărătoarea */}
        {(done || i.confirmed || !!i.t_accept) && <Stages i={i} />}
        {!done && <Actions i={i} team={team} />}
        <Trail id={i.id} />
      </div>
    </motion.div>
  )
}

/** confirmată / neconfirmată / închisă */
function StateLine({ i }: { i: Incident }) {
  if (!isOpen(i)) {
    return (
      <p className={cn("mt-1.5 flex items-center gap-1.5 text-[12.5px]", isVoid(i) ? "text-ink-2" : "text-go")}>
        <CheckIcon weight="bold" className="size-3 shrink-0" />
        <span className="truncate">
          {statusLabel(i.status)} la {clockOf(closedAt(i))}
          {i.closed_by && ` · ${i.closed_by === "operator" ? "de operator" : `de ${i.closed_by}`}`}
          {i.close_reason && ` · ${i.close_reason}`}
        </span>
      </p>
    )
  }
  if (i.confirmed) return <p className="mt-1.5 text-[12.5px] text-ink-2">Confirmată la {clockOf(i.t_confirm)}</p>
  return null
}

/** zona afectată, cu linia verticală din stânga */
function Affected({ i }: { i: Incident }) {
  const cam = useStore((s) => (i.camera ? s.cams[i.camera] : undefined))
  const cov = useStore((s) => s.coverage[i.zone])
  const rz = useStore((s) => s.risk?.zones[i.zone])
  const inFrame = cam ? cam.count || cam.persons : null
  const dens = cam?.density ?? cov?.density ?? rz?.dens ?? null
  const people = inFrame ?? cov?.people ?? rz?.people ?? null
  const parts = [
    dens != null ? `${one(dens)} pers/m²` : null,
    people != null ? `${people.toLocaleString("ro-RO")} ${cam ? "oameni în cadru" : "oameni în zonă"}` : null,
  ].filter(Boolean)
  return (
    <div>
      <div className="text-[12.5px] text-ink-3">Zona afectată</div>
      <div className="mt-1.5 border-l border-white/20 pl-3">
        <div className="text-[15px] leading-tight text-ink">{i.zone_name}</div>
        <div className="mt-0.5 text-[12.5px] text-ink-3">{parts.length ? parts.join(" · ") : "Fără cameră live în zonă"}</div>
      </div>
    </div>
  )
}

/** clipul de la detecție sau camera live; un click deschide camera pe tot ecranul */
function Media({ i }: { i: Incident }) {
  const cam = useStore((s) => (i.camera ? s.cams[i.camera] : undefined))
  const setCctv = useUI((s) => s.setCctv)
  const clock = useCamClock()
  const hasClip = !!(i.clip || i.thumb)
  const live = cam?.status === "live"
  const id = i.camera

  if (!hasClip && !cam) {
    return (
      <p className="mt-3 rounded-[12px] border border-dashed border-white/15 px-3 py-3 text-[12.5px] text-ink-3">
        {i.clip_note ? cap(i.clip_note) : "Fără cameră în această zonă"}
      </p>
    )
  }

  const box =
    i.type === "DENSITATE" && cam?.density != null
      ? `Densitate · ${one(cam.density)} pers/m²`
      : `${TYPE_LABEL[i.type]}${i.confidence != null ? ` · ${Math.round(i.confidence * 100)}%` : ""}`

  return (
    <Frame
      className="mt-3 aspect-[4/3]"
      rec={hasClip ? "REC · CLIP" : "REC · LIVE"}
      cam={id?.toUpperCase()}
      box={isOpen(i) ? box : null}
      place={i.zone_name}
      time={hasClip ? i.clock : clock}
      onOpen={id && cam ? () => setCctv(id) : undefined}
      openLabel={id ? `Deschide camera ${id.toUpperCase()} pe tot ecranul` : undefined}
    >
      {i.clip ? (
        <video key={i.clip} src={i.clip} poster={i.thumb} autoPlay muted loop playsInline />
      ) : i.thumb ? (
        <img src={i.thumb} alt="Cadrul alertei" />
      ) : id && live ? (
        <LiveImg id={id} alt={`Camera ${id.toUpperCase()}, live`} className="size-full object-cover" />
      ) : (
        <NoSignal>{i.clip_note ? cap(i.clip_note) : cam?.status === "pauză" ? "Camera e pe pauză" : "Se salvează clipul de 10 s"}</NoSignal>
      )}
    </Frame>
  )
}

// ---------- sugestia: echipa trimisă, ETA, câștigul ocolind mulțimea ----------
function Suggestion({ i, team, nowS }: { i: Incident; team?: Team; nowS: number }) {
  const audit = useStore((s) => s.audit)
  const left = etaLeft(i, team)
  const r = i.route
  const gain = r && i.naive_eta != null && i.eta != null ? i.naive_eta - i.eta : null
  const assignedAt = lastAssign(audit, i.id, i.t_assign)
  const ackLeft = i.status === "alocat" && assignedAt ? Math.max(0, ACK_WINDOW - (nowS - assignedAt)) : null
  const nextAlt = i.alts?.find((a) => a.team !== i.team)
  const stuck = i.status === "fără echipă liberă"

  let head = "Sugestie"
  let body: ReactNode
  if (stuck) {
    head = "Escaladat"
    body = <span className="text-crit">Nicio echipă liberă. Escaladat la coordonator</span>
  } else if (!team) {
    body = "Se caută cea mai apropiată echipă liberă"
  } else if (i.status === "la fața locului") {
    head = "Echipa"
    body = `${ROLE[team.type]} ${team.id} e la fața locului`
  } else if (i.status === "în drum") {
    head = "Echipa"
    body = (
      <>
        {ROLE[team.type]} {team.id} în drum · ajunge în {left != null ? <Countdown s={left} className="text-ink" /> : "–"}
      </>
    )
  } else {
    body = (
      <>
        Trimite {ROLE[team.type]} {team.id} · ETA {mmss(i.eta)}
        {gain != null && gain > 10 && <>, ocolind mulțimea câștigă {mmss(gain)}</>}
      </>
    )
  }

  return (
    <div className="mt-3.5">
      <div className="flex items-center gap-2 text-[14px] text-ink">
        <SparkleIcon className="size-3.5 text-ink-2" aria-hidden />
        {head}
      </div>
      {/* lungimea traseului stă în tooltip; pe hartă se vede oricum drumul */}
      <p
        className="mt-0.5 pl-[22px] text-[12.5px] leading-snug text-ink-2"
        title={team && r && !stuck ? `Traseu ${Math.round(r.meters)} m · ${Math.round(r.crowd_m)} m prin mulțime` : undefined}
      >
        {body}
      </p>
      {!stuck && <RouteNotes i={i} />}
      {ackLeft != null && (
        <div className="mt-2.5 pl-[22px]">
          <div className="flex justify-between gap-2 text-[12px]">
            <span className="text-ink-3">Așteaptă confirmarea</span>
            <span className="text-ink-2 tnum">
              {mmss(ackLeft)}
              {nextAlt ? ` · apoi ${nextAlt.team}` : ""}
            </span>
          </div>
          <div className="mt-1.5 h-[3px] overflow-hidden rounded-full bg-white/10">
            <div className="h-full rounded-full bg-warn transition-[width] duration-1000 ease-linear" style={{ width: `${(ackLeft / ACK_WINDOW) * 100}%` }} />
          </div>
        </div>
      )}
    </div>
  )
}

// ---------- etapele ----------
function Stages({ i }: { i: Incident }) {
  const k = isVoid(i) ? -1 : stepIndex(i.status)
  const stuck = i.status === "fără echipă liberă"
  const times = [i.t_detect, i.t_assign, i.t_accept, i.t_arrive, i.t_resolve]
  return (
    <ol className="mt-3.5 grid grid-cols-5 gap-1" aria-label="Etapele incidentului">
      {STEPS.map((s, j) => {
        const reached = j <= k || !!times[j]
        const red = stuck && j === 1
        return (
          <li key={s.key} className="min-w-0" title={times[j] ? `${s.label} la ${clockOf(times[j])}` : undefined}>
            <span className={cn("block h-[3px] rounded-full transition-colors duration-300", red ? "bg-crit" : reached ? (j === k ? "bg-ink" : "bg-ink-2") : "bg-white/12")} />
            <span className={cn("mt-1.5 block truncate text-[10.5px] leading-tight", red ? "text-crit" : j === k ? "text-ink" : reached ? "text-ink-2" : "text-ink-3")}>
              {red ? "Fără echipă" : s.label}
            </span>
          </li>
        )
      })}
    </ol>
  )
}

// ---------- acțiunile operatorului ----------
type Act = { key: string; label: string; icon: Icon; url: string; hint?: string; ok?: string; fallback?: string }

function Actions({ i, team }: { i: Incident; team?: Team }) {
  const [busy, setBusy] = useState<string | null>(null)
  const t = team?.id
  const id = i.id

  const confirm: Act = { key: "confirm", label: "Confirmă", icon: CheckIcon, url: incUrl(id, "confirm"), hint: "Ai văzut imaginea: alertă reală" }
  const dismiss: Act = {
    key: "dismiss",
    label: "Fals pozitiv",
    icon: CheckIcon,
    url: incUrl(id, "dismiss"),
    hint: t ? `Închide alerta și eliberează ${t}` : "Închide alerta fără intervenție",
    ok: "Marcat fals pozitiv",
  }
  const resolve: Act = {
    key: "resolve",
    label: "Închide rezolvat",
    icon: FlagCheckeredIcon,
    url: incUrl(id, "resolve"),
    fallback: t ? `/api/team/${t}/rezolvat` : undefined,
    hint: t ? `Cazul e rezolvat; ${t} devine liber` : "Cazul e rezolvat",
    ok: "Incident închis",
  }
  const reassign: Act = {
    key: "reassign",
    label: t ? "Realocă" : "Caută echipă",
    icon: ArrowsClockwiseIcon,
    url: incUrl(id, "reassign"),
    fallback: t ? `/api/team/${t}/refuz` : undefined,
    hint: t ? `Eliberează ${t} și trimite următoarea echipă liberă` : "Caută din nou cea mai apropiată echipă liberă",
  }
  const accept: Act | null =
    t && i.status === "alocat" ? { key: "accept", label: `${t} a preluat`, icon: CheckIcon, url: `/api/team/${t}/preiau`, hint: `${t} a confirmat prin stație` } : null
  const arrive: Act | null = t && i.status === "în drum" ? { key: "arrive", label: "Marchează sosirea", icon: MapPinIcon, url: `/api/team/${t}/ajuns` } : null

  // întâi decizia operatorului (reală / fals pozitiv), apoi pasul următor al echipei
  const primary: Act | null =
    i.confirmed === false
      ? confirm
      : accept ?? arrive ?? (i.status === "la fața locului" ? resolve : i.status === "fără echipă liberă" ? reassign : null)
  const menu = [accept, arrive, reassign, resolve].filter((a): a is Act => !!a && a.key !== primary?.key)

  const run = async (a: Act) => {
    setBusy(a.key)
    let err = await send(a.url)
    // server fără rutele noi de operator: aceeași acțiune prin echipă
    if (err !== null && a.fallback) err = await send(a.fallback)
    setBusy(null)
    if (err === null) {
      if (a.ok) toast.success(a.ok)
    } else {
      toast.error(err || "Comanda nu a ajuns la server. Încearcă din nou")
    }
  }

  return (
    <div className="mt-4 flex items-center gap-1">
      {primary && (
        <button
          type="button"
          onClick={() => run(primary)}
          disabled={!!busy}
          title={primary.hint}
          className={PILL_PRIMARY}
        >
          {primary.label}
        </button>
      )}
      <button
        type="button"
        onClick={() => run(dismiss)}
        disabled={!!busy}
        title={dismiss.hint}
        className="h-9 rounded-full px-3.5 text-[13.5px] whitespace-nowrap text-ink-2 transition-colors duration-150 hover:bg-white/8 hover:text-ink disabled:opacity-50"
      >
        {dismiss.label}
      </button>
      {menu.length > 0 && (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              type="button"
              aria-label="Mai multe acțiuni"
              disabled={!!busy}
              className="glass-pill ml-auto grid size-8 shrink-0 place-items-center text-ink-2 transition-colors duration-150 hover:text-ink disabled:opacity-50"
            >
              <DotsThreeIcon weight="bold" className="size-4" />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-auto min-w-56 rounded-[14px] border border-white/10 bg-[rgb(30_30_32/0.97)] p-1 shadow-[0_18px_40px_-12px_rgb(0_0_0/0.8)] ring-0 backdrop-blur-xl">
            {menu.map((a) => (
              <DropdownMenuItem key={a.key} onSelect={() => run(a)} className="items-start gap-2.5 rounded-[10px] px-2.5 py-2 text-[13px]">
                <a.icon className="mt-px size-4 text-ink-2" />
                <span className="flex flex-col leading-tight">
                  {a.label}
                  {a.hint && <span className="text-[11.5px] text-ink-3">{a.hint}</span>}
                </span>
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      )}
    </div>
  )
}

/** ce s-a întâmplat cu incidentul, din jurnal (cele mai vechi primele), plus o notă manuală (ex. mesaj radio) */
function Trail({ id }: { id: string }) {
  const audit = useStore((s) => s.audit)
  const rows = audit.filter((e) => e.ref === id).reverse()
  return (
    <Collapsible className="mt-3 border-t border-white/8 pt-1">
      <CollapsibleTrigger className="group flex h-8 w-full items-center justify-between text-[12.5px] text-ink-3 transition-colors duration-150 hover:text-ink-2">
        <span>
          Cronologie <span className="tnum">{rows.length}</span>
        </span>
        <CaretDownIcon weight="bold" className="size-3 transition-transform duration-200 group-data-[state=open]:rotate-180" />
      </CollapsibleTrigger>
      <CollapsibleContent>
        <ol className="pb-1">
          {rows.map((e, k) => (
            <li key={`${e.ts}-${k}`} className="grid grid-cols-[56px_1fr] gap-2 py-1 text-[12px] leading-snug">
              <time className="text-ink-3 tnum">{e.clock}</time>
              <span className={e.kind === "warn" ? "text-warn" : e.kind === "alert" || e.kind === "note" ? "text-ink" : "text-ink-2"}>{e.msg}</span>
            </li>
          ))}
        </ol>
        <NoteInput refId={id} className="mt-1.5" />
      </CollapsibleContent>
    </Collapsible>
  )
}
