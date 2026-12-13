import { useState } from "react"
import AnimatedTabs from "@/components/ui/animated-tabs"
import { LogoMark } from "@/components/logo"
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
      className="pointer-events-none absolute inset-x-0 top-0 z-30 flex items-center gap-5 max-[1099px]:flex-wrap max-[1099px]:gap-x-3 max-[1099px]:gap-y-1.5 max-[1099px]:pt-3"
      style={{ minHeight: NAV_H, paddingLeft: GAP + 4, paddingRight: GAP }}
    >
      <Brand />
      <Nav />
      <div className="pointer-events-auto ml-auto flex items-center gap-2 max-[1099px]:order-2">
        <span className="contents max-sm:hidden">
          <ClockPill />
        </span>
        <span className="contents max-sm:hidden">
          <PhoneButton />
        </span>
        <BellButton />
        <OperatorMenu />
      </div>
    </header>
  )
}

function Brand() {
  return (
    <div className="pointer-events-auto flex shrink-0 items-center gap-3">
      <LogoMark className="size-8 shrink-0 text-ink" />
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
    <nav
      className="pointer-events-auto min-w-0 max-[1099px]:order-3 max-[1099px]:-mx-1 max-[1099px]:basis-full max-[1099px]:overflow-x-auto max-[1099px]:px-1 max-[1099px]:[scrollbar-width:none]"
      aria-label="Navigare"
    >
      <AnimatedTabs<NavTab> variant="bare" aria-label="Secțiuni" activeTab={active} onChange={go} tabs={tabs} tabClassName="h-9 px-[18px] text-[14px] font-normal" layoutId="top-nav" />
    </nav>
  )
}
