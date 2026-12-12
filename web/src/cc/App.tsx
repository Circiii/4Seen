import { useEffect } from "react"
import { useStore } from "@/lib/store"
import { beep } from "@/lib/hooks"
import { TopBar } from "./TopBar"
import { MapView } from "./MapView"
import { Cameras } from "./Cameras"
import { Teams } from "./Teams"
import { IncidentPanel } from "./IncidentPanel"
import { Forecast } from "./Forecast"
import { PhoneLink } from "./PhoneLink"

export function App() {
  const ready = useStore((s) => s.ready)
  const lastNew = useStore((s) => s.lastNew)

  useEffect(() => {
    if (lastNew) beep(2)
  }, [lastNew])

  if (!ready) {
    return (
      <div className="grid h-full place-items-center text-ink-2">
        <div className="flex items-center gap-3">
          <span className="size-2 animate-pulse rounded-full bg-warn" />
          Se conectează la server…
        </div>
      </div>
    )
  }

  return (
    <div className="grid h-full grid-rows-[56px_1fr] overflow-hidden">
      <TopBar />
      <div className="grid min-h-0 grid-cols-[280px_1fr_360px] 2xl:grid-cols-[312px_1fr_392px]">
        <aside className="flex min-h-0 flex-col border-r border-edge bg-s1" aria-label="Camere și echipe">
          <Cameras />
          <Teams />
          <PhoneLink />
        </aside>
        <main className="flex min-h-0 min-w-0 flex-col">
          <MapView />
          <Forecast />
        </main>
        <aside className="flex min-h-0 flex-col border-l border-edge bg-s1" aria-label="Incidente">
          <IncidentPanel />
        </aside>
      </div>
    </div>
  )
}
