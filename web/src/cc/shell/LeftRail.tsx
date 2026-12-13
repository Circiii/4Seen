import { motion } from "motion/react"
import NumberFlow from "@number-flow/react"
import { useShallow } from "zustand/react/shallow"
import AnimatedTabs from "@/components/ui/animated-tabs"
import { useStore } from "@/lib/store"
import { cn } from "@/lib/utils"
import { GAP, NAV_H, RAIL_L, useTier } from "../layout"
import { useUI, type Filter } from "../ui"
import { RiskCard } from "./RiskCard"
import { EvacCard } from "../safety/EvacCard"
import { WatchList } from "./WatchList"
import { camAlerts, camTone, DOT, TEAM_OF, teamTone, type Tone } from "./status"

/** coloana stângă: filtrul, starea echipelor sau a camerelor, riscul medical și ce trebuie urmărit întâi */
export function LeftRail() {
  const compact = useTier() === "compact"
  return (
    <aside
      className={compact ? "flex min-w-0 flex-col" : "pointer-events-none absolute z-20 flex flex-col"}
      style={compact ? undefined : { top: NAV_H, left: GAP, bottom: GAP, width: RAIL_L }}
      aria-label="Echipe, camere și risc"
    >
      <div
        className={
          compact
            ? "flex flex-col gap-2.5"
            : "pointer-events-auto -mx-2 flex min-h-0 flex-1 flex-col gap-2.5 overflow-y-auto overscroll-contain px-2 pb-1 [scrollbar-width:none]"
        }
      >
        <Rise i={0}>
          <FilterPills />
        </Rise>
        <Rise i={1}>
          <StatusCard />
        </Rise>
        <EvacCard />
        <Rise i={2}>
          <RiskCard />
        </Rise>
        <Rise i={3}>
          <WatchList />
        </Rise>
      </div>
    </aside>
  )
}

/** intrare sobră: fade + 6 px, pe rând */
function Rise({ i, children }: { i: number; children: React.ReactNode }) {
  return (
    <motion.div
      className="shrink-0"
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.05 * i, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  )
}

/** „3 Medici | 3 Securitate | 2 Stewarzi | 4 Camere”, cu numerele din date */
function FilterPills() {
  const filter = useUI((s) => s.filter)
  const setFilter = useUI((s) => s.setFilter)
  const counts = useStore(
    useShallow((s) => {
      const c = { medic: 0, sec: 0, steward: 0 }
      for (const t of Object.values(s.teams)) c[t.type]++
      return [c.medic, c.sec, c.steward, s.camIds.length] as const
    }),
  )
  const label = (n: number, text: string) => (
    <span className="flex items-baseline gap-1.5">
      <span className="text-ink tnum">{n}</span>
      <span>{text}</span>
    </span>
  )
  return (
    <AnimatedTabs<Filter>
      aria-label="Ce arată coloana"
      variant="segment"
      activeTab={filter}
      onChange={setFilter}
      layoutId="rail-filter"
      className="w-full p-1.5"
      tabClassName="h-9 px-1.5 text-[13px] font-normal"
      tabs={[
        { id: "medic", label: label(counts[0], "Medici") },
        { id: "securitate", label: label(counts[1], "Securitate") },
        { id: "steward", label: label(counts[2], "Stewarzi") },
        { id: "cam", label: label(counts[3], "Camere") },
      ]}
    />
  )
}

/** cardul cu 3 coloane: punct colorat, etichetă mică, cifra mare */
function StatusCard() {
  const filter = useUI((s) => s.filter)
  const counts = useStore(
    useShallow((s) => {
      const c: Record<Tone, number> = { go: 0, warn: 0, crit: 0 }
      if (filter === "cam") {
        const alerts = camAlerts(s.incidents)
        for (const id of s.camIds) if (s.cams[id]) c[camTone(s.cams[id], alerts.has(id))]++
      } else {
        for (const t of Object.values(s.teams)) if (t.type === TEAM_OF[filter]) c[teamTone(t)]++
      }
      return [c.go, c.warn, c.crit] as const
    }),
  )
  const labels = filter === "cam" ? ["Live", "Atenție", "Fără semnal"] : ["Libere", "În misiune", "Așteaptă"]
  const tones: Tone[] = ["go", "warn", "crit"]
  return (
    <div className="glass grid grid-cols-3 py-3.5">
      {tones.map((tone, k) => (
        <div key={tone} className={cn("flex min-w-0 flex-col gap-1 px-3", k === 0 && "pl-4", k > 0 && "border-l border-white/8")}>
          <span className="flex items-center gap-1.5 overflow-hidden text-[12px] whitespace-nowrap text-ink-2">
            <span className={cn("size-[7px] shrink-0 rounded-full", DOT[tone])} aria-hidden />
            {labels[k]}
          </span>
          <NumberFlow value={counts[k]} className="text-[28px] leading-[1.1] font-light text-ink tnum" />
        </div>
      ))}
    </div>
  )
}
