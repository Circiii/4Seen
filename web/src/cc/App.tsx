import { useEffect } from "react"
import { useStore } from "@/lib/store"
import { beep } from "@/lib/hooks"
import { TopBar } from "./TopBar"
import { MapView } from "./MapView"
import { Teams } from "./Teams"
import { IncidentPanel } from "./IncidentPanel"
import { Forecast } from "./Forecast"
import { CameraPanel } from "./CameraPanel"

export function App() {
  const ready = useStore((s) => s.ready)
  const lastNew = useStore((s) => s.lastNew)
  const view = useStore((s) => s.view)
  const camFocus = useStore((s) => s.camFocus)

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
    <div className="grid h-full grid-rows-[52px_1fr] overflow-hidden">
      <TopBar />
      <div className="grid min-h-0 grid-cols-[1fr_376px] 2xl:grid-cols-[1fr_420px]">
        <main className="flex min-h-0 min-w-0 flex-col">
          <MapView />
        </main>
        {/* un singur panou, după situație: prognoza, datele unei camere, altfel incidentul activ (sau liniștea) și echipele */}
        <aside className="flex min-h-0 flex-col border-l border-edge bg-s1" aria-label={view === "next" ? "Prognoză" : camFocus ? "Camera" : "Incidente și echipe"}>
          {view === "next" ? (
            <Forecast />
          ) : camFocus ? (
            <CameraPanel id={camFocus} />
          ) : (
            <>
              <IncidentPanel />
              <Teams />
            </>
          )}
        </aside>
      </div>
    </div>
  )
}
