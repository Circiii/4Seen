import type { ReactNode } from "react"
import { AnimatePresence, LayoutGroup, motion } from "motion/react"
import NumberFlow from "@number-flow/react"
import { cn } from "@/lib/utils"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useStore } from "@/lib/store"
import { CamerasTab } from "./Cameras"
import { ForecastView } from "./Forecast"
import { IncidentsTab } from "./Incidents"
import { TeamsTab } from "./Teams"
import { EASE, isOpen, setTab, usePanel, type PanelTab } from "./lib"

/**
 * Panoul din dreapta (400 px, toată înălțimea de sub bara de sus).
 * Ordinea: prognoza (view = "next") > tabul Camere cu camera aleasă (camFocus) > tabul ales.
 * Un incident ales pe hartă (focus) deschide tabul Incidente cu detaliul lui.
 */
export function RightPanel({ className }: { className?: string }) {
  const view = useStore((s) => s.view)
  return (
    <aside
      className={cn("flex h-full min-h-0 w-[400px] shrink-0 flex-col overflow-hidden border-l border-edge bg-s1", className)}
      aria-label={view === "next" ? "Prognoză" : "Incidente, camere și echipe"}
    >
      <AnimatePresence mode="wait" initial={false}>
        {view === "next" ? (
          <Fade key="next">
            <ForecastView />
          </Fade>
        ) : (
          <Fade key="now">
            <PanelTabs />
          </Fade>
        )}
      </AnimatePresence>
    </aside>
  )
}

function Fade({ children }: { children: ReactNode }) {
  return (
    <motion.div
      className="flex min-h-0 flex-1 flex-col"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.1 } }}
      transition={{ duration: 0.18, ease: EASE }}
    >
      {children}
    </motion.div>
  )
}

function PanelTabs() {
  const tab = usePanel((s) => s.tab)
  const open = useStore((s) => Object.values(s.incidents).filter(isOpen).length)
  const camsLive = useStore((s) => Object.values(s.cams).filter((c) => c.status === "live").length)
  const camsAll = useStore((s) => s.camIds.filter((id) => s.cams[id]).length)
  const teamsFree = useStore((s) => Object.values(s.teams).filter((t) => t.status === "liber").length)
  const teamsAll = useStore((s) => Object.keys(s.teams).length)

  return (
    <Tabs value={tab} onValueChange={(v) => setTab(v as PanelTab)} className="min-h-0 flex-1 gap-0">
      <LayoutGroup id="panel-tabs">
        <TabsList
          variant="line"
          className="h-11 w-full shrink-0 justify-stretch gap-0 rounded-none border-b border-edge p-0 px-1 group-data-horizontal/tabs:h-11"
        >
          <Tab value="inc" active={tab === "inc"} label="Incidente">
            <NumberFlow value={open} className={open ? "font-semibold text-crit" : "text-ink-3"} />
          </Tab>
          <Tab value="cam" active={tab === "cam"} label="Camere">
            <span className="text-ink-3">
              {camsLive === camsAll ? (
                <NumberFlow value={camsLive} />
              ) : (
                <>
                  <NumberFlow value={camsLive} />/{camsAll}
                </>
              )}
            </span>
          </Tab>
          <Tab value="team" active={tab === "team"} label="Echipe">
            <span className={teamsFree === 0 && teamsAll > 0 ? "font-semibold text-warn" : "text-ink-3"}>
              <NumberFlow value={teamsFree} />/{teamsAll}
            </span>
          </Tab>
        </TabsList>
      </LayoutGroup>

      <TabsContent value="inc" className="flex min-h-0 flex-1 flex-col">
        <IncidentsTab />
      </TabsContent>
      <TabsContent value="cam" className="flex min-h-0 flex-1 flex-col">
        <CamerasTab />
      </TabsContent>
      <TabsContent value="team" className="flex min-h-0 flex-1 flex-col">
        <TeamsTab />
      </TabsContent>
    </Tabs>
  )
}

function Tab({ value, active, label, children }: { value: PanelTab; active: boolean; label: string; children: ReactNode }) {
  return (
    <TabsTrigger
      value={value}
      className={cn(
        "h-full flex-1 gap-2 rounded-none border-0 px-2 text-[13px] font-semibold transition-colors duration-150 after:hidden focus-visible:ring-0",
        active ? "text-ink" : "text-ink-3 hover:text-ink-2"
      )}
    >
      {label}
      <span className="text-[12px] font-medium tnum">{children}</span>
      {active && (
        <motion.span
          layoutId="panel-tab-line"
          className="absolute inset-x-2 -bottom-px h-[2px] bg-ink"
          transition={{ type: "spring", stiffness: 520, damping: 42, mass: 0.7 }}
        />
      )}
    </TabsTrigger>
  )
}
