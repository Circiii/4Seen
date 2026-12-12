import { useState, type ReactNode } from "react"
import { motion } from "motion/react"
import { toast } from "sonner"
import {
  ArrowsClockwiseIcon,
  CheckIcon,
  FlagCheckeredIcon,
  MapPinIcon,
  ProhibitIcon,
  type Icon,
} from "@phosphor-icons/react"
import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { Segmented } from "@/components/segmented"
import { useStore } from "@/lib/store"
import { useNow } from "@/lib/hooks"
import { ACK_WINDOW, mmss, ROLE, STEPS, stepIndex, TYPE_HINT, TYPE_LABEL } from "@/lib/format"
import type { Incident, Team } from "@/lib/types"
import { LiveImg } from "@/cc/LiveImg"
import { CamPeek, Countdown, NoteInput, PanelBar, Scroll, SectionLabel, TeamGlyph, toneText, TypeIcon } from "./bits"
import { cap, clockOf, closedAt, EASE, elapsed, etaLeft, incUrl, isOpen, isVoid, lastAssign, send, statusLabel, X } from "./lib"

export function IncidentDetail({ i }: { i: Incident }) {
  const team = useStore((s) => (i.team ? s.teams[i.team] : undefined))
  const setFocus = useStore((s) => s.setFocus)
  const nowS = useNow(1000)
  const done = !isOpen(i)
  const x = X(i)

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <PanelBar back="Incidente" onBack={() => setFocus(null)}>
        {i.simulated && (
          <Badge variant="outline" className="h-5 rounded-[4px] border-edge-2 px-1.5 text-[11px] font-medium text-ink-3">
            Test
          </Badge>
        )}
        <span className="text-[12px] text-ink-3 tnum">#{i.id}</span>
      </PanelBar>

      <Scroll>
        <header className="px-4 pt-4">
          <div className="flex items-center gap-2.5">
            <TypeIcon type={i.type} muted={done} className="size-6" />
            <h2 className={cn("font-display text-[40px] leading-[0.9] uppercase", done ? "text-ink-2" : toneText(i.type))}>{TYPE_LABEL[i.type]}</h2>
            <span className="ml-auto self-start text-right leading-tight">
              <span className="block text-[18px] font-semibold tnum">{done ? elapsed((closedAt(i) ?? nowS) - i.t_detect) : elapsed(nowS - i.t_detect)}</span>
              <span className="block text-[11.5px] text-ink-3">{done ? "durată totală" : "de la detecție"}</span>
            </span>
          </div>
          <p className="mt-1.5 text-[13px] text-ink-2">{i.detail && i.detail !== "eveniment simulat pentru test" ? cap(i.detail) : TYPE_HINT[i.type]}</p>
          <p className="mt-2 flex flex-wrap items-center gap-x-1.5 gap-y-1 text-[12.5px] text-ink-3">
            <MapPinIcon weight="fill" className="size-3.5 text-ink-2" />
            <span className="font-medium text-ink">{i.zone_name}</span>
            {i.camera && (
              <>
                <span>·</span>
                <CamPeek id={i.camera} />
              </>
            )}
            <span>·</span>
            <span className="tnum">{clockOf(i.t_detect)}</span>
          </p>
          {done ? (
            <p className={cn("mt-2 flex items-center gap-1.5 text-[12.5px] font-medium", isVoid(i) ? "text-ink-2" : "text-go")}>
              {isVoid(i) ? <ProhibitIcon weight="bold" className="size-3.5" /> : <CheckIcon weight="bold" className="size-3.5" />}
              {statusLabel(i.status)} la {clockOf(closedAt(i))}
              {x.closed_by && <span className="font-normal text-ink-3">· {x.closed_by === "operator" ? "de operator" : `de ${x.closed_by}`}</span>}
              {x.close_reason && <span className="truncate font-normal text-ink-3">· {x.close_reason}</span>}
            </p>
          ) : x.confirmed ? (
            <p className="mt-2 flex items-center gap-1.5 text-[12.5px] text-ink-2">
              <CheckIcon weight="bold" className="size-3.5" />
              Confirmată de operator la {clockOf(x.t_confirm)}
            </p>
          ) : x.confirmed === false ? (
            <p className="mt-2 flex items-center gap-1.5 text-[12.5px] font-medium text-warn">
              <span className="size-1.5 rounded-[2px] bg-warn" />
              Neconfirmată. Verificați imaginea
            </p>
          ) : null}
        </header>

        <Media i={i} />

        {(i.caption || i.note) && (
          <div className="mx-4 mt-3 grid gap-2">
            {i.caption && (
              <figure>
                <figcaption className="text-[11.5px] text-ink-3">Descriere din cadru</figcaption>
                <blockquote className="mt-0.5 text-[13px] leading-snug text-ink">„{i.caption}”</blockquote>
              </figure>
            )}
            {i.note && <p className="text-[13px] font-medium text-warn">{cap(i.note)}.</p>}
          </div>
        )}

        <Response i={i} team={team} nowS={nowS} />
        <Lifecycle i={i} />
        <Trail id={i.id} />
      </Scroll>

      {!done && <Actions i={i} team={team} />}
    </div>
  )
}

// ---------- imaginea: clipul alertei sau camera live ----------
function Media({ i }: { i: Incident }) {
  const cam = useStore((s) => (i.camera ? s.cams[i.camera] : undefined))
  const [pick, setPick] = useState<"clip" | "live" | null>(null)
  const hasClip = !!(i.clip || i.thumb)
  const canLive = !!cam && !!i.camera
  const mode = pick ?? (hasClip || !canLive ? "clip" : "live")

  if (!hasClip && !canLive) {
    return (
      <p className="mx-4 mt-3 rounded-[8px] border border-dashed border-edge-2 px-3 py-3 text-[12.5px] text-ink-3">
        {i.clip_note ? cap(i.clip_note) : "Fără cameră în această zonă."}
      </p>
    )
  }

  return (
    <div className="mx-4 mt-3">
      <div className="relative aspect-video overflow-hidden rounded-[8px] bg-s2 ring-1 ring-edge">
        {mode === "live" && canLive ? (
          cam.status === "live" ? (
            <LiveImg id={i.camera!} alt={`Camera ${i.camera!.toUpperCase()}, live`} className="size-full object-cover" />
          ) : (
            <Placeholder>{cam.status === "pauză" ? "Camera e pe pauză." : "Camera nu are semnal."}</Placeholder>
          )
        ) : i.clip ? (
          <video key={i.clip} src={i.clip} poster={i.thumb} autoPlay muted loop playsInline className="size-full object-cover" />
        ) : i.thumb ? (
          <img src={i.thumb} alt="Cadrul alertei" className="size-full object-cover" />
        ) : (
          <Placeholder>{i.clip_note ? cap(i.clip_note) : "Se salvează clipul de 10 s…"}</Placeholder>
        )}
        <span className="absolute top-2 left-2 flex h-5 items-center gap-1.5 rounded-[4px] bg-bp-bg/80 px-1.5 text-[11px] font-medium text-ink-2">
          {mode === "live" ? (
            <>
              <span className="size-1.5 rounded-[2px] bg-go" />
              Live
            </>
          ) : i.clip ? (
            "Clip de la detecție"
          ) : (
            "Cadrul alertei"
          )}
        </span>
        <span className="absolute bottom-2 left-2 h-5 rounded-[4px] bg-bp-bg/80 px-1.5 text-[11px] leading-5 text-ink-3">Fețe pixelate</span>
      </div>
      {canLive && hasClip && (
        <div className="mt-2 flex justify-end">
          <Segmented
            label="Sursa imaginii"
            value={mode}
            onChange={setPick}
            className="h-7"
            options={[
              { value: "clip", label: "Clip" },
              { value: "live", label: "Live" },
            ]}
          />
        </div>
      )}
    </div>
  )
}

const Placeholder = ({ children }: { children: ReactNode }) => (
  <div className="grid size-full place-items-center px-6 text-center text-[12.5px] text-ink-3">{children}</div>
)

// ---------- echipa, ETA, traseul ----------
function Response({ i, team, nowS }: { i: Incident; team?: Team; nowS: number }) {
  const audit = useStore((s) => s.audit)
  const done = !isOpen(i)
  const there = i.status === "la fața locului"
  const left = etaLeft(i, team)
  const r = i.route
  const gain = r && i.naive_eta != null && i.eta != null ? i.naive_eta - i.eta : null
  const assignedAt = lastAssign(audit, i.id, i.t_assign)
  const ackLeft = i.status === "alocat" && assignedAt ? Math.max(0, ACK_WINDOW - (nowS - assignedAt)) : null
  const nextAlt = i.alts?.find((a) => a.team !== i.team)

  if (done) return null

  return (
    <section className="mt-4 border-t border-edge">
      <SectionLabel>Intervenție</SectionLabel>
      <div className="px-4 pb-4">
        {team ? (
          <div className="flex items-center gap-3">
            <TeamGlyph type={team.type} busy className="size-10" />
            <div className="min-w-0 flex-1 leading-tight">
              <div className="text-[14px] font-semibold">{team.name}</div>
              <div className={cn("mt-1 text-[12px]", i.status === "alocat" ? "text-warn" : "text-ink-3")}>
                {i.status === "alocat" ? "Așteaptă confirmarea" : there ? "La fața locului" : `${ROLE[team.type]} · în drum`}
              </div>
            </div>
            <div className="flex flex-col items-end">
              <div className="text-[11.5px] text-ink-3">{there ? "ajuns" : i.status === "alocat" ? "estimat" : "până ajunge"}</div>
              {left != null && <Countdown s={left} className={cn("mt-1 font-display text-[52px] leading-[0.8]", there && "text-go")} />}
            </div>
          </div>
        ) : i.status === "fără echipă liberă" ? (
          <p className="text-[13px] font-medium text-crit">Nicio echipă liberă. Escaladat la coordonator.</p>
        ) : (
          <p className="text-[13px] text-ink-2">Se caută cea mai apropiată echipă liberă…</p>
        )}

        {ackLeft != null && (
          <div className="mt-3">
            <div className="flex justify-between text-[12px]">
              <span className="text-ink-3">Realocare automată</span>
              <span className="text-ink-2 tnum">
                {mmss(ackLeft)}
                {nextAlt ? ` · apoi ${nextAlt.team}` : ""}
              </span>
            </div>
            <Progress value={(ackLeft / ACK_WINDOW) * 100} className="mt-1.5 h-[3px] rounded-none bg-s3 [&>[data-slot=progress-indicator]]:bg-warn [&>[data-slot=progress-indicator]]:duration-1000 [&>[data-slot=progress-indicator]]:ease-linear" />
          </div>
        )}

        {team && r && (
          <dl className="mt-4 grid grid-cols-3 divide-x divide-edge rounded-[8px] border border-edge">
            <RouteStat k="Traseu" v={`${Math.round(r.meters)} m`} />
            <RouteStat k="Prin mulțime" v={`${Math.round(r.crowd_m)} m`} warn={r.crowd_m > 60} />
            <RouteStat
              k="Câștig ocolind"
              v={gain != null && gain > 10 ? mmss(gain) : "–"}
              go={gain != null && gain > 10}
              title={i.naive_eta != null ? `Drumul direct, prin mulțime, ar dura ${mmss(i.naive_eta)}` : undefined}
            />
          </dl>
        )}
      </div>
    </section>
  )
}

function RouteStat({ k, v, go, warn, title }: { k: string; v: string; go?: boolean; warn?: boolean; title?: string }) {
  return (
    <div className="min-w-0 px-3 py-2" title={title}>
      <dt className="truncate text-[11.5px] text-ink-3">{k}</dt>
      <dd className={cn("mt-0.5 text-[15px] font-semibold tnum", go && "text-go", warn && "text-warn")}>{v}</dd>
    </div>
  )
}

// ---------- etapele, cu ora fiecăreia ----------
function Lifecycle({ i }: { i: Incident }) {
  const k = isVoid(i) ? -1 : stepIndex(i.status)
  const stuck = i.status === "fără echipă liberă"
  const times = [i.t_detect, i.t_assign, i.t_accept, i.t_arrive, i.t_resolve]
  return (
    <section className="border-t border-edge">
      <SectionLabel>Etape</SectionLabel>
      <ol className="grid grid-cols-5 gap-1.5 px-4 pb-4" aria-label="Etapele incidentului">
        {STEPS.map((s, j) => {
          const t = times[j]
          const reached = j <= k || !!t
          return (
            <li key={s.key} className="min-w-0">
              <span className="relative block h-[3px] overflow-hidden bg-s3">
                <motion.span
                  className={cn("absolute inset-0 origin-left", stuck && j === 1 ? "bg-crit" : j === k ? "bg-ink" : "bg-ink-2")}
                  initial={false}
                  animate={{ scaleX: reached || (stuck && j === 1) ? 1 : 0 }}
                  transition={{ duration: 0.25, ease: EASE, delay: reached ? j * 0.04 : 0 }}
                />
              </span>
              <span className={cn("mt-2 block text-[12px] leading-tight", stuck && j === 1 ? "font-semibold text-crit" : j === k ? "font-semibold text-ink" : reached ? "text-ink-2" : "text-ink-3")}>
                {stuck && j === 1 ? "Fără echipă" : s.label}
              </span>
              {t ? (
                <Tooltip>
                  <TooltipTrigger asChild>
                    <time className="block text-[11px] text-ink-3 tnum">{clockOf(t)}</time>
                  </TooltipTrigger>
                  <TooltipContent side="bottom">{j === 0 ? "Detectat de cameră" : `+${mmss(t - i.t_detect)} de la detecție`}</TooltipContent>
                </Tooltip>
              ) : (
                <span className="block text-[11px] text-ink-3/60">–</span>
              )}
            </li>
          )
        })}
      </ol>
    </section>
  )
}

/** ce s-a întâmplat cu incidentul, din jurnal (cele mai vechi primele), plus o notă manuală (ex. mesaj radio) */
function Trail({ id }: { id: string }) {
  const audit = useStore((s) => s.audit)
  const rows = audit.filter((e) => e.ref === id).reverse()
  return (
    <section className="border-t border-edge pb-5">
      <SectionLabel>Cronologie</SectionLabel>
      {rows.length > 0 && (
        <ol className="px-4">
          {rows.map((e, k) => (
            <li key={`${e.ts}-${k}`} className="grid grid-cols-[58px_1fr] gap-2 py-1 text-[12px] leading-snug">
              <time className="text-ink-3 tnum">{e.clock}</time>
              <span className={e.kind === "warn" ? "text-warn" : e.kind === "alert" || e.kind === "note" ? "text-ink" : "text-ink-2"}>{e.msg}</span>
            </li>
          ))}
        </ol>
      )}
      <NoteInput refId={id} className="mx-4 mt-2" />
    </section>
  )
}

// ---------- acțiunile operatorului ----------
type Act = { key: string; label: string; icon: Icon; url: string; hint?: string; ok?: string; fallback?: string }

function Actions({ i, team }: { i: Incident; team?: Team }) {
  const [busy, setBusy] = useState<string | null>(null)
  const t = team?.id
  const x = X(i)
  const id = i.id

  const confirm: Act = { key: "confirm", label: "Confirmă alerta", icon: CheckIcon, url: incUrl(id, "confirm"), hint: "Ai văzut imaginea: alertă reală." }
  const dismiss: Act = {
    key: "dismiss",
    label: "Fals pozitiv",
    icon: ProhibitIcon,
    url: incUrl(id, "dismiss"),
    hint: t ? `Închide alerta și eliberează ${t}.` : "Închide alerta fără intervenție.",
    ok: "Marcat fals pozitiv.",
  }
  const resolve: Act = {
    key: "resolve",
    label: "Închide rezolvat",
    icon: FlagCheckeredIcon,
    url: incUrl(id, "resolve"),
    fallback: t ? `/api/team/${t}/rezolvat` : undefined,
    hint: t ? `Cazul e rezolvat; ${t} devine liber.` : "Cazul e rezolvat.",
  }
  const reassign: Act = {
    key: "reassign",
    label: t ? "Realocă" : "Caută echipă",
    icon: ArrowsClockwiseIcon,
    url: incUrl(id, "reassign"),
    fallback: t ? `/api/team/${t}/refuz` : undefined,
    hint: t ? `Eliberează ${t} și trimite următoarea echipă liberă.` : "Caută din nou cea mai apropiată echipă liberă.",
  }
  const accept: Act | null =
    t && i.status === "alocat" ? { key: "accept", label: `${t} a preluat`, icon: CheckIcon, url: `/api/team/${t}/preiau`, hint: `${t} a confirmat prin stație.` } : null
  const arrive: Act | null = t && i.status === "în drum" ? { key: "arrive", label: "Marchează sosirea", icon: MapPinIcon, url: `/api/team/${t}/ajuns` } : null

  // întâi decizia operatorului (reală / fals pozitiv), apoi pasul următor al echipei
  let primary: Act | null
  let more: Act[]
  if (x.confirmed === false) {
    primary = confirm
    more = t ? [dismiss, reassign] : [dismiss]
  } else if (accept) {
    primary = accept
    more = [reassign, dismiss]
  } else if (arrive) {
    primary = arrive
    more = [reassign, resolve]
  } else if (i.status === "la fața locului") {
    primary = resolve
    more = [dismiss]
  } else if (i.status === "fără echipă liberă") {
    primary = reassign
    more = [resolve, dismiss]
  } else {
    primary = null
    more = [dismiss]
  }

  const run = async (a: Act) => {
    setBusy(a.key)
    let err = await send(a.url)
    // server fără rutele noi de operator: aceeași acțiune prin echipă
    if (err !== null && a.fallback) err = await send(a.fallback)
    setBusy(null)
    if (err === null) {
      if (a.ok) toast.success(a.ok)
    } else {
      toast.error(err || "Comanda nu a ajuns la server. Încearcă din nou.")
    }
  }

  return (
    <footer className="grid shrink-0 gap-2 border-t border-edge bg-s1 p-3">
      {primary && (
        <Button
          onClick={() => run(primary)}
          disabled={!!busy}
          className="h-10 w-full rounded-[8px] bg-go text-[13.5px] font-semibold text-bp-bg hover:bg-go-hi"
          title={primary.hint}
        >
          <primary.icon weight="bold" />
          {primary.label}
        </Button>
      )}
      {more.length > 0 && (
        <div className="flex gap-2">
          {more.map((a) => (
            <Tooltip key={a.key}>
              <TooltipTrigger asChild>
                <Button
                  variant="outline"
                  onClick={() => run(a)}
                  disabled={!!busy}
                  className="h-8 flex-1 rounded-[8px] border-edge-2 bg-transparent text-[12.5px] font-semibold text-ink-2 hover:text-ink"
                >
                  <a.icon weight="bold" />
                  {a.label}
                </Button>
              </TooltipTrigger>
              {a.hint && <TooltipContent side="top">{a.hint}</TooltipContent>}
            </Tooltip>
          ))}
        </div>
      )}
    </footer>
  )
}
