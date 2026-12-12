import { AnimatePresence, motion } from "motion/react"
import { ArrowRightIcon } from "@phosphor-icons/react"
import { cn } from "@/lib/utils"
import { useStore } from "@/lib/store"
import { ROLE, TYPE_LABEL } from "@/lib/format"
import type { Team, TeamStatus } from "@/lib/types"
import { Countdown, Scroll, SectionLabel, TeamGlyph, toneText } from "./bits"
import { EASE, etaLeft, openIncident, TEAM_ORDER, TEAM_STATUS } from "./lib"

// în misiune: întâi cele care încă n-au confirmat
const BUSY_ORDER: Record<TeamStatus, number> = { alocat: 0, "în drum": 1, "la fața locului": 2, repoziționare: 3, liber: 4 }

export function TeamsTab() {
  const teams = useStore((s) => s.teams)
  const list = Object.values(teams).sort((a, b) => TEAM_ORDER[a.type] - TEAM_ORDER[b.type] || a.id.localeCompare(b.id))
  const busy = list.filter((t) => t.status !== "liber").sort((a, b) => BUSY_ORDER[a.status] - BUSY_ORDER[b.status])
  const free = list.filter((t) => t.status === "liber")

  return (
    <Scroll>
      <ul>
        <AnimatePresence initial={false}>
          {busy.length > 0 && (
            <motion.li key="h-busy" layout="position" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <SectionLabel right={busy.length}>În misiune</SectionLabel>
            </motion.li>
          )}
          {busy.map((t) => (
            <TeamRow key={t.id} t={t} />
          ))}
          <motion.li key="h-free" layout="position" transition={{ layout: { duration: 0.25, ease: EASE } }}>
            <SectionLabel right={`${free.length} din ${list.length}`} className={busy.length ? "mt-2" : undefined}>
              Libere
            </SectionLabel>
          </motion.li>
          {free.map((t) => (
            <TeamRow key={t.id} t={t} />
          ))}
        </AnimatePresence>
      </ul>
      {free.length === 0 && <p className="px-4 py-3 text-[12.5px] text-warn">Nicio echipă liberă. Incidentele noi se escaladează la coordonator.</p>}
    </Scroll>
  )
}

function TeamRow({ t }: { t: Team }) {
  const inc = useStore((s) => (t.incident ? s.incidents[t.incident] : undefined))
  const nodes = useStore((s) => s.graph?.nodes)
  const busy = t.status !== "liber"
  const st = TEAM_STATUS[t.status]
  const left = inc && t.status === "în drum" ? etaLeft(inc, t) : null
  const dest = t.status === "repoziționare" && t.path?.length ? nodes?.[t.path[t.path.length - 1]]?.name : undefined
  const here = nodes?.[t.node]?.name ?? ""

  const body = (
    <>
      <TeamGlyph type={t.type} busy={busy} />
      <span className="min-w-0 flex-1 leading-tight">
        <span className="flex items-baseline gap-1.5 text-[13px]">
          <span className="font-semibold">{t.id}</span>
          <span className="text-ink-2">{ROLE[t.type]}</span>
        </span>
        <span className="mt-1 flex min-w-0 items-center gap-1 text-[12px] text-ink-3">
          {inc ? (
            <>
              <span className={cn("font-semibold", toneText(inc.type))}>{TYPE_LABEL[inc.type]}</span>
              <span className="truncate">· {inc.zone_name}</span>
            </>
          ) : dest ? (
            <span className="truncate">Spre {dest}</span>
          ) : (
            <span className="truncate">{here}</span>
          )}
        </span>
      </span>
      <span className="flex shrink-0 flex-col items-end gap-1 leading-tight">
        <span className={cn("text-[12px] font-semibold", st.tone)}>{st.label}</span>
        {left != null ? (
          <Countdown s={left} className="text-[12px] text-ink-2" />
        ) : inc ? (
          <ArrowRightIcon weight="bold" className="size-3.5 text-ink-3 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-ink-2" />
        ) : null}
      </span>
    </>
  )

  return (
    <motion.li
      layout="position"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2, ease: EASE, layout: { duration: 0.25, ease: EASE } }}
    >
      {inc ? (
        <button
          type="button"
          onClick={() => openIncident(inc.id)}
          className="group flex w-full items-center gap-3 border-b border-edge px-4 py-2.5 text-left transition-colors duration-150 hover:bg-s2"
          aria-label={`${t.name}: ${TYPE_LABEL[inc.type]}, ${inc.zone_name}. Deschide incidentul`}
        >
          {body}
        </button>
      ) : (
        <div className="flex items-center gap-3 border-b border-edge px-4 py-2.5">{body}</div>
      )}
    </motion.li>
  )
}
