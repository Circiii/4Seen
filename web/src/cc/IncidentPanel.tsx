import { useMemo } from "react"
import { AnimatePresence, motion } from "motion/react"
import { CheckCheck, Cctv, Route as RouteIcon, ShieldCheck } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { post, useStore } from "@/lib/store"
import { ACK_WINDOW, ago, mmss, ROLE, STEPS, stepIndex, TYPE_HINT, TYPE_LABEL, TYPE_TONE } from "@/lib/format"
import { useNow } from "@/lib/hooks"
import { Digits } from "@/components/digits"
import type { Incident } from "@/lib/types"

const EASE = [0.16, 1, 0.3, 1] as const

export function IncidentPanel() {
  const incidents = useStore((s) => s.incidents)
  const focus = useStore((s) => s.focus)
  const setFocus = useStore((s) => s.setFocus)
  useNow(1000)

  const list = useMemo(
    () => Object.values(incidents).sort((a, b) => Number(a.status === "rezolvat") - Number(b.status === "rezolvat") || b.ts - a.ts),
    [incidents]
  )
  let f = focus ? incidents[focus] : undefined
  if (!f || f.status === "rezolvat") f = list.find((i) => i.status !== "rezolvat")
  const rest = list.filter((i) => i.id !== f?.id).slice(0, 8)
  const open = list.filter((i) => i.status !== "rezolvat").length

  return (
    <>
      <h2 className="flex items-center justify-between px-4 pt-3 pb-2 text-[13px] font-semibold">
        Incidente
        <span className={`font-normal ${open ? "text-crit" : "text-ink-3"}`}>{open ? `${open} deschise` : "niciunul deschis"}</span>
      </h2>
      <ScrollArea className="min-h-0 flex-1">
        <div className="flex flex-col gap-3 px-3 pb-3">
          <AnimatePresence mode="wait" initial={false}>
            {f ? (
              <motion.div
                key={f.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.3, ease: EASE }}
              >
                <FocusCard i={f} />
              </motion.div>
            ) : (
              <motion.div key="calm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <Calm />
              </motion.div>
            )}
          </AnimatePresence>

          {rest.length > 0 && (
            <ul className="flex flex-col">
              <AnimatePresence initial={false}>
                {rest.map((i) => (
                  <motion.li key={i.id} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
                    <button
                      onClick={() => setFocus(i.id)}
                      className={`flex h-11 w-full items-center gap-3 rounded-md px-2 text-left text-[13px] hover:bg-s2 ${i.status === "rezolvat" ? "opacity-50" : ""}`}
                    >
                      <span className={`size-2 shrink-0 rounded-full ${i.status === "rezolvat" ? "bg-ink-3" : TYPE_TONE[i.type] === "crit" ? "bg-crit" : "bg-warn"}`} />
                      <span className="font-medium">{TYPE_LABEL[i.type]}</span>
                      <span className="min-w-0 flex-1 truncate text-ink-2">{i.zone_name}</span>
                      <span className="shrink-0 font-mono text-[12px] text-ink-3 tnum">
                        {i.status === "rezolvat" ? "rezolvat" : `${i.team ?? "–"} · ${mmss(i.eta)}`}
                      </span>
                    </button>
                  </motion.li>
                ))}
              </AnimatePresence>
            </ul>
          )}
        </div>
      </ScrollArea>
    </>
  )
}

/** fără alerte: ce urmărește sistemul acum + ultimele evenimente din jurnal */
function Calm() {
  const teams = useStore((s) => s.teams)
  const camIds = useStore((s) => s.camIds)
  const audit = useStore((s) => s.audit)
  const free = Object.values(teams).filter((t) => t.status === "liber").length
  const recent = audit.slice(0, 7)
  return (
    <div className="flex flex-col gap-4 pt-1">
      <div className="flex items-start gap-3 px-1">
        <ShieldCheck className="mt-0.5 size-5 shrink-0 text-go" />
        <div>
          <div className="text-[15px] font-semibold">Nicio alertă</div>
          <p className="mt-0.5 text-[13px] text-ink-2">
            {camIds.length ? `${camIds.length} camere urmăresc mulțimea.` : "Nicio cameră conectată."} {free} echipe libere.
          </p>
        </div>
      </div>
      {recent.length > 0 && (
        <div className="border-t border-edge pt-3">
          <div className="px-1 pb-2 text-[12px] text-ink-3">Ultimele evenimente</div>
          <ol className="flex flex-col gap-2 px-1">
            {recent.map((e, k) => (
              <li key={`${e.ts}-${k}`} className="flex gap-3 text-[12.5px] leading-snug">
                <time className="shrink-0 font-mono text-ink-3 tnum">{e.clock}</time>
                <span className="line-clamp-2 text-ink-2">{e.msg}</span>
              </li>
            ))}
          </ol>
        </div>
      )}
    </div>
  )
}

function FocusCard({ i }: { i: Incident }) {
  const teams = useStore((s) => s.teams)
  const t = i.team ? teams[i.team] : undefined
  const tone = TYPE_TONE[i.type]
  const toneText = tone === "crit" ? "text-crit" : "text-warn"
  const step = stepIndex(i.status)
  const gain = t && i.naive_eta && i.eta != null ? i.naive_eta - i.eta : 0
  const nowS = useNow(1000)
  const ackLeft = i.status === "alocat" && i.t_assign ? Math.max(0, ACK_WINDOW - (nowS - i.t_assign)) : null
  const nextAlt = i.alts?.[0]

  return (
    <article className="overflow-hidden rounded-lg border border-edge-2 bg-bp-bg">
      <header className="flex items-start gap-3 p-4 pb-3">
        <span className={`mt-1.5 size-2.5 shrink-0 rounded-[3px] ${tone === "crit" ? "bg-crit" : "bg-warn"}`} />
        <div className="min-w-0 flex-1">
          <h3 className={`font-display text-[40px] leading-[0.9] uppercase ${toneText}`}>{TYPE_LABEL[i.type]}</h3>
          <p className="mt-1.5 text-[13px] text-ink-2">{TYPE_HINT[i.type]}</p>
        </div>
        <div className="flex flex-col items-end gap-1.5">
          <span className="font-mono text-[12px] text-ink-3 tnum">acum {ago(i.ts)}</span>
          {i.simulated && (
            <Badge variant="outline" className="text-ink-3">
              test
            </Badge>
          )}
        </div>
      </header>

      <div className="px-4">
        <div className="flex items-center gap-2 text-[13px]">
          <span className="font-medium">{i.zone_name}</span>
          {i.camera && (
            <span className="flex items-center gap-1 font-mono text-[12px] text-ink-3">
              <Cctv className="size-3.5" />
              {i.camera.toUpperCase()}
            </span>
          )}
        </div>
        <Clip i={i} />
        {i.caption && (
          <p className="mt-2 text-[13px] text-ink">
            „{i.caption}”<span className="ml-1.5 text-[12px] text-ink-3">descriere din cadru</span>
          </p>
        )}
        {i.note && <p className="mt-2 text-[13px] text-warn">{cap(i.note)}.</p>}
      </div>

      <div className="mt-4 border-t border-edge px-4 py-3">
        {t ? (
          <div className="flex items-center gap-3">
            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-go font-mono text-[13px] font-bold text-black">{t.id}</span>
            <div className="min-w-0 flex-1 leading-tight">
              <div className="text-[14px] font-medium">
                {ROLE[t.type]} {t.id}
              </div>
              <div className="mt-0.5 text-[12px] text-ink-3">
                {Math.round(i.route?.meters ?? 0)} m · {Math.round(i.route?.crowd_m ?? 0)} m prin mulțime
              </div>
            </div>
            <div className="text-right leading-none">
              <div className="font-display text-[56px] leading-[0.85]">
                <Digits s={i.status === "la fața locului" ? "0:00" : mmss(i.eta)} />
              </div>
              <div className="mt-1 text-[12px] text-ink-3">{i.status === "la fața locului" ? "ajuns" : "până ajunge"}</div>
            </div>
          </div>
        ) : (
          <div className="flex items-center gap-3 text-[13px]">
            <span className="grid size-10 place-items-center rounded-full border border-dashed border-edge-2 text-ink-3">–</span>
            {i.status === "fără echipă liberă" ? (
              <span className="text-crit">Nicio echipă liberă. Escaladat la coordonator.</span>
            ) : (
              <span className="text-ink-2">Caut cea mai apropiată echipă…</span>
            )}
          </div>
        )}

        {gain > 10 && i.status !== "la fața locului" && (
          <p className="mt-3 flex items-center gap-2 text-[13px] text-go">
            <RouteIcon className="size-4" />
            Cu {mmss(gain)} mai repede decât drumul prin mulțime
          </p>
        )}

        {ackLeft != null && (
          <div className="mt-3">
            <div className="flex justify-between text-[12px]">
              <span className="text-warn">Așteaptă confirmarea</span>
              <span className="font-mono text-ink-2 tnum">
                {mmss(ackLeft)}
                {nextAlt ? ` · apoi ${nextAlt.team}` : ""}
              </span>
            </div>
            <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-s3">
              <div className="h-full bg-warn transition-[width] duration-1000 ease-linear" style={{ width: `${(ackLeft / ACK_WINDOW) * 100}%` }} />
            </div>
          </div>
        )}
      </div>

      <footer className="border-t border-edge px-4 pt-3 pb-4">
        <ol className="grid grid-cols-5 gap-1" aria-label="Stadiu">
          {STEPS.map((s, k) => (
            <li key={s.key} className="flex flex-col gap-1.5">
              <span className="relative h-1 overflow-hidden rounded-full bg-s3">
                <motion.span
                  className="absolute inset-0 origin-left bg-ink"
                  initial={false}
                  animate={{ scaleX: k <= step ? 1 : 0 }}
                  transition={{ duration: 0.35, ease: EASE, delay: k <= step ? k * 0.04 : 0 }}
                />
              </span>
              <span className={`text-[11.5px] ${k === step ? "font-semibold text-ink" : k < step ? "text-ink-2" : "text-ink-3"}`}>{s.label}</span>
            </li>
          ))}
        </ol>
        <Timeline id={i.id} />
        {t && i.status !== "rezolvat" && (
          <div className="mt-3 flex justify-end">
            <Button variant="ghost" size="sm" onClick={() => post(`/api/team/${t.id}/rezolvat`)}>
              <CheckCheck />
              Închide incidentul
            </Button>
          </div>
        )}
      </footer>
    </article>
  )
}

/** cronologia incidentului, din jurnal (cele mai vechi primele) */
function Timeline({ id }: { id: string }) {
  const audit = useStore((s) => s.audit)
  const rows = audit.filter((e) => e.ref === id).slice(0, 6).reverse()
  if (!rows.length) return null
  return (
    <ol className="mt-4 flex flex-col gap-1.5 border-t border-edge pt-3" aria-label="Cronologie">
      {rows.map((e, k) => (
        <li key={`${e.ts}-${k}`} className="flex gap-2.5 text-[12px] leading-snug">
          <time className="shrink-0 font-mono text-ink-3 tnum">{e.clock}</time>
          <span className="line-clamp-2 text-ink-2">{e.msg}</span>
        </li>
      ))}
    </ol>
  )
}

function Clip({ i }: { i: Incident }) {
  const src = i.clip || i.thumb || ""
  if (!src && !i.camera) return <p className="mt-2 text-[12.5px] text-ink-3">{i.clip_note ? cap(i.clip_note) : "Fără cameră în această zonă."}</p>
  return (
    <div className="relative mt-2 grid aspect-video place-items-center overflow-hidden rounded-md bg-s2 text-[12.5px] text-ink-3">
      {i.clip ? (
        <video key={i.clip} src={i.clip} poster={i.thumb} autoPlay muted loop playsInline className="size-full object-cover" />
      ) : i.thumb ? (
        <img src={i.thumb} alt="" className="size-full object-cover" />
      ) : (
        <span className="px-6 text-center">{i.clip_note ? cap(i.clip_note) : "Se pregătește clipul de 10 s"}</span>
      )}
      {src && <span className="absolute bottom-2 left-2 rounded bg-bp-bg/80 px-1.5 py-0.5 text-[11px] text-ink-2">Fețe pixelate</span>}
    </div>
  )
}

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)
