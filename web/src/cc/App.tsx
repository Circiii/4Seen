import { useEffect } from "react"
import { useStore } from "@/lib/store"
import { beep } from "@/lib/hooks"
import { MapCanvas } from "./map/MapCanvas"
import { LiveEmpty } from "./LiveEmpty"
import { TopNav } from "./shell/TopNav"
import { TitleBar } from "./shell/TitleBar"
import { LeftRail } from "./shell/LeftRail"
import { CenterDock } from "./center/CenterDock"
import { RightRail } from "./panel/RightRail"
import { CctvDialog } from "./panel/CctvDialog"

/**
 * Ecranul centrului de comandă: harta din satelit pe tot ecranul, iar peste ea cardurile de sticlă.
 * Fiecare zonă își ia poziția din ./layout, ca harta să-și centreze zborurile în spațiul rămas liber.
 */
export function App() {
  const ready = useStore((s) => s.ready)
  const lastNew = useStore((s) => s.lastNew)
  const liveEmpty = useStore((s) => s.mode === "live" && s.camIds.length === 0)

  useEffect(() => {
    if (lastNew) beep(2)
  }, [lastNew])

  if (!ready) {
    return (
      <div className="grid h-full place-items-center bg-bp-bg text-ink-2">
        <div className="flex items-center gap-3 text-[14px]">
          <span className="size-2 rounded-full bg-warn" />
          Se conectează la server…
        </div>
      </div>
    )
  }

  return (
    <div className="relative h-full overflow-hidden bg-bp-bg">
      <main className="absolute inset-0">
        <MapCanvas />
      </main>
      <TopNav />
      <TitleBar />
      <LeftRail />
      <CenterDock />
      <RightRail />
      {liveEmpty && <LiveEmpty />}
      <CctvDialog />
    </div>
  )
}
