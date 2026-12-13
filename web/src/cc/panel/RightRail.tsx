import { GAP, NAV_H, RAIL_R, useTier } from "../layout"
import { AlertsCard } from "./Alerts"
import { Journal } from "./Journal"
import { PeopleCard } from "./People"

/** coloana dreaptă, ca în referință: „Alerte live” ocupă tot ce rămâne, „Oameni în cadre” stă jos */
export function RightRail() {
  const compact = useTier() === "compact"
  return (
    <>
      <div
        className={compact ? "flex min-w-0 flex-col gap-3" : "pointer-events-none absolute z-20 flex flex-col gap-4"}
        style={compact ? undefined : { top: NAV_H, right: GAP, bottom: GAP, width: RAIL_R }}
      >
        <AlertsCard className="pointer-events-auto min-h-[180px] flex-1" />
        <PeopleCard className="pointer-events-auto" />
      </div>
      <Journal />
    </>
  )
}
