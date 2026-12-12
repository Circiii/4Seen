import { useState } from "react"
import AnimatedTabs from "@/components/ui/animated-tabs"
import { useStore } from "@/lib/store"
import { GAP, NAV_H } from "../layout"
import { useUI, type NavTab } from "../ui"
import { BellButton, ClockPill, OperatorMenu, PhoneButton } from "./tools"

/**
 * Bara de sus, direct peste hartă (fără fundal): sigla, navigația în pastile și, în dreapta,
 * ora, telefonul echipei, alertele deschise și meniul operatorului.
 */
export function TopNav() {
  return (
    <header
      className="pointer-events-none absolute inset-x-0 top-0 z-30 flex items-center gap-5"
      style={{ height: NAV_H, paddingLeft: GAP + 4, paddingRight: GAP }}
    >
      <Brand />
      <Nav />
      <div className="pointer-events-auto ml-auto flex items-center gap-2">
        <ClockPill />
        <PhoneButton />
        <BellButton />
        <OperatorMenu />
      </div>
    </header>
  )
}

function Brand() {
  return (
    <div className="pointer-events-auto flex shrink-0 items-center gap-3">
      <span className="grid size-8 place-items-center rounded-full border-[1.5px] border-ink/85 text-[15px] leading-none font-medium text-ink" aria-hidden>
        4
      </span>
      <span className="text-[18px] font-medium tracking-[-0.01em] text-ink">4seen</span>
      <span className="text-[13px] whitespace-nowrap text-ink-3 max-[1360px]:hidden">Beach, Please! · Costinești</span>
    </div>
  )
}

/** navigația: fiecare pastilă deschide ceva real (harta, peretele de camere, echipele, prognoza, jurnalul) */
function Nav() {
  const view = useStore((s) => s.view)
  const forecast = useStore((s) => s.forecastAvailable)
  const cctv = useUI((s) => s.cctv)
  const journal = useUI((s) => s.journal)
  const filter = useUI((s) => s.filter)
  // ultima alegere dintre Hartă live și Echipe; restul se citesc din ce e deschis
  const [picked, setPicked] = useState<"map" | "teams">("map")

  const active: NavTab = journal ? "log" : cctv ? "cams" : view === "next" ? "forecast" : picked === "teams" && filter !== "cam" ? "teams" : "map"

  const tabs: { id: NavTab; label: string }[] = [
    { id: "map", label: "Hartă live" },
    { id: "cams", label: "Camere" },
    { id: "teams", label: "Echipe" },
    ...(forecast ? [{ id: "forecast" as const, label: "Prognoză" }] : []),
    { id: "log", label: "Jurnal" },
  ]

  const go = (id: NavTab) => {
    const ui = useUI.getState()
    const s = useStore.getState()
    if (id !== "log") ui.setJournal(false)
    if (id !== "cams") ui.setCctv(null)
    if (id === "map") {
      setPicked("map")
      s.setView("now")
    } else if (id === "cams") {
      ui.setCctv("wall")
    } else if (id === "teams") {
      setPicked("teams")
      if (ui.filter === "cam") ui.setFilter("medic")
      if (s.view === "next") s.setView("now")
    } else if (id === "forecast") {
      if (s.forecastAvailable) s.setView("next")
    } else {
      ui.setJournal(true)
    }
  }

  return (
    <nav className="pointer-events-auto min-w-0" aria-label="Navigare">
      <AnimatedTabs<NavTab> variant="bare" aria-label="Secțiuni" activeTab={active} onChange={go} tabs={tabs} tabClassName="h-9 px-[18px] text-[14px] font-normal" layoutId="top-nav" />
    </nav>
  )
}
