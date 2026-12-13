import { motion } from "motion/react"
import { PlayIcon, RecordIcon } from "@phosphor-icons/react"
import AnimatedTabs from "@/components/ui/animated-tabs"
import { useStore } from "@/lib/store"
import type { Mode } from "@/lib/types"
import { AddCamera } from "../AddCamera"
import { GAP, NAV_H, RAIL_L, RAIL_R, TITLE_H, useTier } from "../layout"
import { IncidentMenu, switchMode } from "./tools"
import { EvacToggle } from "../safety/EvacCard"

/** titlul mare din centru și pastilele de sub el: incidentul de test (Demo) sau camera nouă (Live), apoi modul */
export function TitleBar() {
  const mode = useStore((s) => s.mode)
  const compact = useTier() === "compact"
  return (
    <div
      className={compact ? "flex flex-col items-start gap-3" : "pointer-events-none absolute z-20 flex flex-col items-start gap-3"}
      style={compact ? undefined : { top: NAV_H, left: GAP + RAIL_L + GAP, right: GAP + RAIL_R + GAP, height: TITLE_H }}
    >
      <motion.h1
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="-mt-1 text-[40px] leading-none font-light tracking-[-0.015em] whitespace-nowrap text-ink [text-shadow:0_2px_18px_rgb(0_0_0/0.45)] max-[1359px]:text-[34px] max-[1099px]:text-[28px]"
      >
        Centru de comandă
      </motion.h1>
      <div className="pointer-events-auto flex flex-wrap items-center gap-2.5">
        {mode === "live" ? <AddCamera /> : <IncidentMenu />}
        <EvacToggle />
        <AnimatedTabs<Mode>
          aria-label="Sursa camerelor"
          variant="pill"
          activeTab={mode}
          onChange={switchMode}
          layoutId="title-mode"
          tabClassName="h-8 px-4 text-[13.5px] font-normal"
          tabs={[
            { id: "demo", label: "Demo", icon: <PlayIcon className="size-4" />, title: "Filmări de festival și incidente de test" },
            { id: "live", label: "Live", icon: <RecordIcon weight={mode === "live" ? "fill" : "regular"} className={mode === "live" ? "size-4 text-crit" : "size-4"} />, title: "Doar camerele voastre" },
          ]}
        />
      </div>
    </div>
  )
}
