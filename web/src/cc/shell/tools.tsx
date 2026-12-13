import type { ReactNode } from "react"
import NumberFlow from "@number-flow/react"
import {
  ArrowCounterClockwiseIcon,
  BellIcon,
  CaretRightIcon,
  GaugeIcon,
  HeadsetIcon,
  NotebookIcon,
  WarningIcon,
} from "@phosphor-icons/react"
import { toast } from "sonner"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useNow } from "@/lib/hooks"
import { post, useStore } from "@/lib/store"
import { TYPE_LABEL, TYPE_TONE } from "@/lib/format"
import { CLOSED, type Incident, type IncType, type Mode } from "@/lib/types"
import { cn } from "@/lib/utils"
import { useUI } from "../ui"

/** incidentele de test, pe camera zonei */
export const SIMS: [IncType, string][] = [
  ["CĂDERE", "main"],
  ["CĂDERE", "camp"],
  ["CONFLICT", "barw"],
  ["CONFLICT", "main"],
  ["TURBULENȚĂ", "foh"],
  ["CONTRA-FLUX", "main"],
  ["AJUTOR", "main"],
]

/** butonul rotund de sticlă din bara de sus */
export const ROUND = "glass-pill relative grid size-[38px] shrink-0 place-items-center text-ink-2 transition-colors duration-150 hover:text-ink"
/** meniurile și ferestrele mici, în sticlă */
export const MENU = "glass rounded-[18px] p-1.5 text-ink ring-0"
export const MENU_LABEL = "px-2 pt-1.5 pb-1 text-[11.5px] font-medium text-ink-3"
export const MENU_ITEM = "h-9 gap-2.5 rounded-[12px] px-2.5 text-[13px] focus:bg-white/8"

/** comutarea Demo / Live, cu mesajul de confirmare */
export function switchMode(m: Mode) {
  const s = useStore.getState()
  if (s.mode === m) return
  s.setMode(m)
  toast(m === "live" ? "Mod Live: doar camerele voastre" : "Mod Demo: filmări de festival și incidente de test")
}

/** temperatura serii (din scenariul demo) */
export function useTemp(): number | null {
  const live = useStore((s) => s.mode === "live")
  const t = useStore((s) => (s.scenario ? Math.round(s.scenario.day.tmax - (0.9 * s.scenario.t_min) / 60) : null))
  return live ? null : t
}

const pad = (n: number) => String(n).padStart(2, "0")

/** ora cu secunde: în Demo ceasul scenariului (16:00 + t_min), în Live ora reală */
export function useClockSec(): string {
  const live = useStore((s) => s.mode === "live")
  const sec = useStore((s) => (s.scenario ? Math.floor((16 * 60 + s.scenario.t_min) * 60) : null))
  const clock = useStore((s) => s.clock)
  const now = useNow(1000)
  const total = live ? null : sec
  if (total == null) {
    if (!live) return clock
    const d = new Date(now * 1000)
    return `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`
  }
  const v = ((total % 86400) + 86400) % 86400
  return `${pad(Math.floor(v / 3600))}:${pad(Math.floor((v % 3600) / 60))}:${pad(v % 60)}`
}

/** pastila de stare, ca în referință: „● Demo · 22:15:30”; temperatura stă în tooltip */
export function ClockPill() {
  const mode = useStore((s) => s.mode)
  const online = useStore((s) => s.online)
  const time = useClockSec()
  const temp = useTemp()
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <div className="glass-pill flex h-[38px] shrink-0 items-center gap-2 px-4 text-[13px] whitespace-nowrap">
          <span className={cn("size-2 rounded-full", !online ? "bg-crit" : mode === "live" ? "bg-go" : "bg-warn")} aria-hidden />
          <span className="text-ink">{!online ? "Reconectare" : mode === "live" ? "Live" : "Demo"}</span>
          <span className="text-ink-3">·</span>
          <span className="tnum text-ink">{time}</span>
        </div>
      </TooltipTrigger>
      <TooltipContent>
        {!online ? "Legătura cu serverul s-a întrerupt. Se reconectează" : mode === "live" ? "Ora reală. Doar camerele voastre" : "Ora festivalului în scenariul demo"}
        {online && temp != null ? ` · ${temp}°C` : ""}
      </TooltipContent>
    </Tooltip>
  )
}

/** QR-ul pentru telefonul medicului M1 (aceeași rețea Wi-Fi, sau de oriunde dacă serverul are adresă publică) */
export function PhoneButton() {
  const lan = useStore((s) => s.lan)
  const port = useStore((s) => s.port)
  const pub = useStore((s) => s.publicUrl)
  return (
    <Popover>
      <Tooltip>
        <TooltipTrigger asChild>
          <PopoverTrigger asChild>
            <button type="button" aria-label="Telefonul echipei M1" className={ROUND}>
              <HeadsetIcon className="size-[18px]" />
            </button>
          </PopoverTrigger>
        </TooltipTrigger>
        <TooltipContent>Telefonul echipei M1</TooltipContent>
      </Tooltip>
      <PopoverContent align="end" sideOffset={8} className={cn(MENU, "w-64 p-4")}>
        <div className="flex flex-col items-center gap-3 text-center">
          <img src="/qr.svg?team=M1" alt="Cod QR pentru telefonul echipei M1" width={176} height={176} className="size-[176px] rounded-[14px] bg-white p-2" />
          <div className="text-[13px] leading-snug">
            <div className="text-ink">Telefonul medicului M1</div>
            <div className="text-ink-3">{pub ? "Scanați de pe orice rețea" : "Scanați de pe același Wi-Fi"}</div>
            <div className="mt-1.5 text-[12px] break-all text-ink-2 tnum">
              {pub ? pub.replace(/^https:\/\//, "") : `${lan}:${port}`}/echipa/M1
            </div>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  )
}

/** incidentele deschise, întâi cele grave, apoi cele noi */
export function openIncidents(incidents: Record<string, Incident>): Incident[] {
  return Object.values(incidents)
    .filter((i) => !CLOSED.has(i.status))
    .sort((a, b) => b.sev - a.sev || b.ts - a.ts)
}

/** clopoțelul: câte incidente sunt deschise; deschide primul */
export function BellButton() {
  const open = useStore((s) => openIncidents(s.incidents).length)
  const label = open === 0 ? "Nicio alertă deschisă" : open === 1 ? "1 alertă deschisă" : `${open} alerte deschise`
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <button
          type="button"
          aria-label={open ? `${label}. Deschide prima` : label}
          className={ROUND}
          onClick={() => {
            const s = useStore.getState()
            const first = openIncidents(s.incidents)[0]
            if (!first) {
              toast("Nicio alertă deschisă")
              return
            }
            useUI.getState().setCctv(null)
            useUI.getState().setJournal(false)
            if (s.camFocus) s.setCamFocus(null)
            s.setFocus(first.id)
          }}
        >
          <BellIcon className="size-[18px]" />
          {open > 0 && (
            <span className="absolute -top-0.5 -right-0.5 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-crit px-1 text-[10.5px] leading-none font-medium text-white tnum">
              <NumberFlow value={open} />
            </span>
          )}
        </button>
      </TooltipTrigger>
      <TooltipContent>{label}</TooltipContent>
    </Tooltip>
  )
}

/** avatarul operatorului: viteza ceasului, resetarea demo-ului, jurnalul */
export function OperatorMenu() {
  const live = useStore((s) => s.mode === "live")
  const speed = useStore((s) => String(s.scenario?.speed ?? 1))
  const reset = useStore((s) => s.reset)
  return (
    <DropdownMenu>
      <Tooltip>
        <TooltipTrigger asChild>
          <DropdownMenuTrigger asChild>
            <button
              type="button"
              aria-label="Meniul operatorului"
              className="pill-on grid size-[38px] shrink-0 place-items-center text-[13px] font-medium text-ink transition-[filter] duration-150 hover:brightness-125"
            >
              OP
            </button>
          </DropdownMenuTrigger>
        </TooltipTrigger>
        <TooltipContent>Operator</TooltipContent>
      </Tooltip>
      <DropdownMenuContent align="end" sideOffset={8} className={cn(MENU, "w-64")}>
        <DropdownMenuLabel className="px-2.5 pt-2 pb-2">
          <div className="text-[13.5px] font-normal text-ink">Operator</div>
          <div className="text-[12px] font-normal text-ink-3">Centrul de comandă · Beach, Please!</div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator className="mx-1 bg-white/8" />
        {!live && (
          <>
            <DropdownMenuLabel className={MENU_LABEL}>Viteza ceasului</DropdownMenuLabel>
            <DropdownMenuRadioGroup value={speed} onValueChange={(v) => post("/api/scenario", { speed: Number(v) })}>
              {["1", "20", "60"].map((v) => (
                <DropdownMenuRadioItem key={v} value={v} className={cn(MENU_ITEM, "tnum")}>
                  <GaugeIcon className="size-4 text-ink-3" />
                  {v}× {v === "1" ? "timp real" : "accelerat"}
                </DropdownMenuRadioItem>
              ))}
            </DropdownMenuRadioGroup>
            <DropdownMenuSeparator className="mx-1 bg-white/8" />
            <DropdownMenuItem
              className={MENU_ITEM}
              onSelect={async () => {
                await post("/api/reset")
                reset()
                toast("Demo resetat. Ora 22:15, echipele la bază")
              }}
            >
              <ArrowCounterClockwiseIcon className="size-4 text-ink-3" />
              Resetează demo
            </DropdownMenuItem>
          </>
        )}
        <DropdownMenuItem className={MENU_ITEM} onSelect={() => useUI.getState().setJournal(true)}>
          <NotebookIcon className="size-4 text-ink-3" />
          Jurnalul de evenimente
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

/** pastila deschisă de sub titlu: „⚠ Incident de test ›” cu lista incidentelor de test */
export function IncidentMenu() {
  const zones = useStore((s) => s.graph!.zones)
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <TitlePill icon={<WarningIcon className="size-4" />}>Incident de test</TitlePill>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" sideOffset={8} className={cn(MENU, "w-72")}>
        <DropdownMenuLabel className={MENU_LABEL}>Declanșează pe camera zonei</DropdownMenuLabel>
        <DropdownMenuGroup>
          {SIMS.map(([t, z]) => (
            <DropdownMenuItem key={t + z} className={MENU_ITEM} onSelect={() => post("/api/simulate", { type: t, zone: z })}>
              <span className={cn("size-2 rounded-full", TYPE_TONE[t] === "crit" ? "bg-crit" : "bg-warn")} />
              {TYPE_LABEL[t]}
              <span className="ml-auto text-ink-3">{zones[z]?.name}</span>
            </DropdownMenuItem>
          ))}
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

/** pastila deschisă, ca „TR-114 · T3 ›” din referință */
export function TitlePill({
  icon,
  children,
  className,
  ...props
}: { icon: ReactNode; children: ReactNode } & React.ComponentProps<"button">) {
  return (
    <button
      type="button"
      {...props}
      className={cn(
        "pill-on flex h-10 shrink-0 items-center gap-2.5 pr-3.5 pl-4 text-[13.5px] whitespace-nowrap text-ink backdrop-blur-md transition-[filter] duration-150 hover:brightness-125",
        className,
      )}
    >
      <span className="flex text-ink-2">{icon}</span>
      {children}
      <CaretRightIcon className="size-3.5 text-ink-2" />
    </button>
  )
}
