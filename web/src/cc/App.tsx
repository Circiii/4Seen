import { useEffect } from "react"
import { useStore } from "@/lib/store"
import { beep } from "@/lib/hooks"
import { TopBar } from "./TopBar"
import { MapCanvas } from "./map/MapCanvas"
import { LiveEmpty } from "./LiveEmpty"
import { RightPanel } from "./panel/RightPanel"

export function App() {
  const ready = useStore((s) => s.ready)
  const lastNew = useStore((s) => s.lastNew)
  const liveEmpty = useStore((s) => s.mode === "live" && s.camIds.length === 0)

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
      <div className="grid min-h-0 grid-cols-[1fr_400px]">
        <main className="relative min-h-0 min-w-0 overflow-hidden bg-bp-bg">
          <MapCanvas />
          {liveEmpty && <LiveEmpty />}
        </main>
        <RightPanel />
      </div>
    </div>
  )
}
