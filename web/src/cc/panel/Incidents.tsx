import { useMemo, type ReactNode } from "react"
import { AnimatePresence, motion } from "motion/react"
import NumberFlow from "@number-flow/react"
import { NotebookIcon, ShieldCheckIcon } from "@phosphor-icons/react"
import { cn } from "@/lib/utils"
import { useStore } from "@/lib/store"
import { useNow } from "@/lib/hooks"
import { TYPE_LABEL } from "@/lib/format"
import type { Incident } from "@/lib/types"
import { CamPeek, Scroll, SectionLabel, StepBar, toneText, TypeIcon } from "./bits"
import { IncidentDetail } from "./IncidentDetail"
import { JournalSheet } from "./Journal"
import { byQueue, clockOf, closedAt, EASE, elapsed, etaLeft, isOpen, openIncident, statusLabel, X } from "./lib"

/** tabul Incidente: coada sau, dacă e ales unul, detaliul lui */
export function IncidentsTab() {
  const inc = useStore((s) => (s.focus ? s.incidents[s.focus] : undefined))
  return (
    <AnimatePresence mode="wait" initial={false}>
      {inc ? (
        <motion.div
          key={inc.id}
          className="flex min-h-0 flex-1 flex-col"
          initial={{ opacity: 0, x: 14 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 14, transition: { duration: 0.12 } }}
          transition={{ duration: 0.22, ease: EASE }}
        >
          <IncidentDetail i={inc} />
        </motion.div>
      ) : (
        <motion.div
          key="queue"
          className="flex min-h-0 flex-1 flex-col"
          initial={{ opacity: 0, x: -14 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -14, transition: { duration: 0.12 } }}
          transition={{ duration: 0.22, ease: EASE }}
        >
          <IncidentQueue />
        </motion.div>
      )}
    </AnimatePresence>
  )
}

type Item = { k: string; i: Incident } | { k: "done-head"; n: number }

function IncidentQueue() {
  const incidents = useStore((s) => s.incidents)
  const auditN = useStore((s) => s.audit.length)
  const kpi = useStore((s) => s.kpi)
  const nowS = useNow(1000)

  const { open, items } = useMemo(() => {
    const all = Object.values(incidents)
    const open = all.filter(isOpen).sort(byQueue)
    const done = all
      .filter((i) => !isOpen(i))
      .sort((a, b) => (closedAt(b) ?? b.ts) - (closedAt(a) ?? a.ts))
      .slice(0, 12)
    const items: Item[] = open.map((i) => ({ k: i.id, i }))
    if (done.length) items.push({ k: "done-head", n: done.length })
    for (const i of done) items.push({ k: i.id, i })
    return { open, items }
  }, [incidents])

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <Scroll>
        {open.length === 0 ? <Calm /> : <SectionLabel right={open.length}>Deschise</SectionLabel>}
        <ul>
          <AnimatePresence initial={false}>
            {items.map((it) =>
              "i" in it ? (
                <QueueRow key={it.k} i={it.i} nowS={nowS} />
              ) : (
                <motion.li key={it.k} layout="position" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <SectionLabel className="mt-2">Rezolvate</SectionLabel>
                </motion.li>
              )
            )}
          </AnimatePresence>
        </ul>
      </Scroll>

      <footer className="flex h-10 shrink-0 items-center gap-3 border-t border-edge px-2 text-[12px]">
        <JournalSheet>
          <button
            type="button"
            className="flex h-7 items-center gap-1.5 rounded-[6px] px-2 font-semibold text-ink-2 transition-colors duration-150 hover:bg-s2 hover:text-ink"
          >
            <NotebookIcon weight="bold" className="size-3.5" />
            Jurnal
            <span className="font-normal text-ink-3 tnum">{auditN}</span>
          </button>
        </JournalSheet>
        {kpi?.detect_to_assign != null && (
          <span className="ml-auto pr-2 text-ink-3">
            Detecție → echipă{" "}
            <span className="font-semibold text-ink-2 tnum">{kpi.detect_to_assign < 1 ? "<1 s" : `${Math.round(kpi.detect_to_assign)} s`}</span>
          </span>
        )}
      </footer>
    </div>
  )
}

function QueueRow({ i, nowS }: { i: Incident; nowS: number }) {
  const team = useStore((s) => (i.team ? s.teams[i.team] : undefined))
  const done = !isOpen(i)
  const stuck = i.status === "fără echipă liberă"
  // cere atenția operatorului: neconfirmată, fără echipă sau echipa n-a preluat încă
  const waiting = !done && (X(i).confirmed === false || stuck || i.status === "nou" || i.status === "alocat")
  const left = i.status === "în drum" ? etaLeft(i, team) : null

  return (
    <motion.li
      layout="position"
      initial={{ opacity: 0, y: -6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, transition: { duration: 0.15 } }}
      transition={{ duration: 0.22, ease: EASE, layout: { duration: 0.25, ease: EASE } }}
    >
      <div
        role="button"
        tabIndex={0}
        onClick={() => openIncident(i.id)}
        onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), openIncident(i.id))}
        className={cn(
          "relative grid cursor-pointer grid-cols-[18px_minmax(0,1fr)_auto] items-start gap-x-3 border-b border-edge px-4 py-2.5 text-left transition-colors duration-150 outline-none hover:bg-s2 focus-visible:bg-s2",
          done && "opacity-60"
        )}
      >
        {waiting && <span className={cn("absolute inset-y-0 left-0 w-[2px]", stuck || toneText(i.type) === "text-crit" ? "bg-crit" : "bg-warn")} />}
        <TypeIcon type={i.type} muted={done} className="mt-[2px] size-[18px]" />
        <span className="min-w-0">
          <span className="flex items-baseline gap-2">
            <span className={cn("font-display text-[19px] leading-none uppercase", done ? "text-ink-2" : toneText(i.type))}>{TYPE_LABEL[i.type]}</span>
            <span className="truncate text-[13px] font-medium text-ink">{i.zone_name}</span>
          </span>
          <span className="mt-1.5 flex min-w-0 items-center gap-1.5 text-[12px] text-ink-3">
            {i.camera && (
              <>
                <CamPeek id={i.camera} />
                <Dot />
              </>
            )}
            {team && <span className="font-semibold text-ink-2">{team.id}</span>}
            <span className={cn("truncate", stuck ? "text-crit" : i.status === "alocat" ? "text-warn" : undefined)}>
              {done ? `${statusLabel(i.status)} la ${clockOf(closedAt(i))}` : statusLabel(i.status)}
            </span>
            {left != null && (
              <>
                <Dot />
                <span className="text-ink-2 tnum">{elapsed(left)}</span>
              </>
            )}
          </span>
        </span>
        <span className="flex flex-col items-end gap-2 pt-[2px]">
          <span className="text-[12px] text-ink-2 tnum" title={done ? "Durata totală" : "De la detecție"}>
            {done ? elapsed((closedAt(i) ?? i.ts) - i.t_detect) : elapsed(nowS - i.t_detect)}
          </span>
          <StepBar status={i.status} />
        </span>
      </div>
    </motion.li>
  )
}

const Dot = () => <span className="text-ink-3/60">·</span>

/** fără alerte deschise: ce urmărește sistemul acum */
function Calm() {
  const cams = useStore((s) => s.cams)
  const camIds = useStore((s) => s.camIds)
  const teams = useStore((s) => s.teams)
  const audit = useStore((s) => s.audit)
  const zones = useStore((s) => s.graph?.zones)
  const mode = useStore((s) => s.mode)

  const list = camIds.map((id) => cams[id]).filter(Boolean)
  const live = list.filter((c) => c.status === "live")
  const people = live.reduce((n, c) => n + (c.count || c.persons || 0), 0)
  const dense = live.reduce<(typeof live)[number] | null>((m, c) => ((c.density ?? 0) > (m?.density ?? -1) ? c : m), null)
  const tl = Object.values(teams)
  const free = tl.filter((t) => t.status === "liber").length
  const recent = audit.slice(0, 5)

  return (
    <div className="border-b border-edge">
      <div className="flex items-start gap-3 px-4 pt-5 pb-4">
        <ShieldCheckIcon weight="fill" className="mt-0.5 size-5 shrink-0 text-ink-3" />
        <div className="min-w-0">
          <div className="text-[15px] font-semibold">Nicio alertă</div>
          <p className="mt-0.5 text-[13px] text-ink-2">
            {live.length
              ? `${live.length} ${live.length === 1 ? "cameră urmărește" : "camere urmăresc"} mulțimea`
              : mode === "live"
                ? "Nicio cameră live. Adăugați una din bara de sus"
                : "Nicio cameră conectată"}
          </p>
        </div>
      </div>

      <dl className="mx-4 mb-4 grid grid-cols-3 divide-x divide-edge rounded-[8px] border border-edge">
        <Stat k="Oameni în cadre" v={<NumberFlow value={people} locales="ro-RO" />} />
        <Stat
          k="Densitate max."
          v={dense ? <NumberFlow value={dense.density ?? 0} locales="ro-RO" format={{ minimumFractionDigits: 1, maximumFractionDigits: 1 }} /> : "–"}
          sub={dense && zones ? zones[dense.zone]?.name : undefined}
          warn={(dense?.density ?? 0) >= 4}
        />
        <Stat
          k="Echipe libere"
          v={
            <>
              <NumberFlow value={free} />
              <span className="text-ink-3">/{tl.length}</span>
            </>
          }
        />
      </dl>

      {recent.length > 0 && (
        <>
          <SectionLabel>Ultimele evenimente</SectionLabel>
          <ol className="px-4 pb-4">
            {recent.map((e, k) => (
              <li key={`${e.ts}-${k}`} className="grid grid-cols-[58px_1fr] gap-2 py-1 text-[12px] leading-snug">
                <time className="text-ink-3 tnum">{e.clock}</time>
                <span className="line-clamp-2 text-ink-2">{e.msg}</span>
              </li>
            ))}
          </ol>
        </>
      )}
    </div>
  )
}

function Stat({ k, v, sub, warn }: { k: string; v: ReactNode; sub?: string; warn?: boolean }) {
  return (
    <div className="min-w-0 px-3 py-2.5">
      <dt className="truncate text-[11.5px] text-ink-3">{k}</dt>
      <dd className={cn("mt-1 text-[18px] leading-none font-semibold tnum", warn && "text-warn")}>{v}</dd>
      {sub && <dd className="mt-1 truncate text-[11.5px] text-ink-3">{sub}</dd>}
    </div>
  )
}

