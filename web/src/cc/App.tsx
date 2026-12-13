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
import { useTier } from "./layout"

/**
 * Ecranul centrului de comandă: harta din satelit pe tot ecranul, iar peste ea cardurile de sticlă.
 * Fiecare zonă își ia poziția din ./layout, ca harta să-și centreze zborurile în spațiul rămas liber.
 */
export function App() {
  const ready = useStore((s) => s.ready)
  const lastNew = useStore((s) => s.lastNew)
  const liveEmpty = useStore((s) => s.mode === "live" && s.camIds.length === 0)
  const compact = useTier() === "compact"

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

  if (compact) {
    // tabletă în picioare și telefon: harta sus, sub ea aceleași carduri, într-o coloană care se derulează
    return (
      <div className="h-full overflow-x-hidden overflow-y-auto overscroll-contain bg-bp-bg">
        <div className="relative h-[60svh] min-h-[320px] overflow-hidden">
          <main className="absolute inset-0">
            <MapCanvas />
          </main>
          <span className="pointer-events-none absolute inset-x-0 top-0 z-20 h-28 bg-[linear-gradient(rgb(0_0_0/0.55),transparent)]" />
          <span className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-16 bg-[linear-gradient(transparent,var(--bp-bg))]" />
          <TopNav />
          {liveEmpty && <LiveEmpty />}
        </div>
        <div className="relative z-10 -mt-3 flex flex-col gap-3 px-3 pb-[max(16px,env(safe-area-inset-bottom))]">
          <TitleBar />
          <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-3 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
            <LeftRail />
            <div className="flex min-w-0 flex-col gap-3">
              <RightRail />
              <CenterDock />
            </div>
          </div>
        </div>
        <CctvDialog />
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
