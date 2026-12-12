import NumberFlow from "@number-flow/react"
import {
  ArrowCounterClockwiseIcon,
  CaretDownIcon,
  DeviceMobileIcon,
  FlaskIcon,
  NotebookIcon,
  UsersThreeIcon,
  VideoCameraIcon,
  WarningIcon,
} from "@phosphor-icons/react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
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
import { Segmented } from "@/components/segmented"
import { Wordmark } from "@/components/wordmark"
import { Digits } from "@/components/digits"
import { post, useStore } from "@/lib/store"
import { TYPE_LABEL, TYPE_TONE } from "@/lib/format"
import { CLOSED, type IncType, type Mode } from "@/lib/types"
import { cn } from "@/lib/utils"
import { JournalSheet } from "./panel/Journal"
import { AddCamera } from "./AddCamera"

const SIMS: [IncType, string][] = [
  ["CĂDERE", "s2"],
  ["CĂDERE", "barw"],
  ["CONFLICT", "main"],
  ["CONFLICT", "bare"],
  ["TURBULENȚĂ", "foh"],
  ["CONTRA-FLUX", "entr"],
]


export function TopBar() {
  const mode = useStore((s) => s.mode)
  const setMode = useStore((s) => s.setMode)
  const view = useStore((s) => s.view)
  const setView = useStore((s) => s.setView)
  const forecast = useStore((s) => s.forecastAvailable)
  const live = mode === "live"

  return (
    <header className="relative z-20 flex items-center gap-4 border-b border-edge bg-bp-bg/95 px-4 backdrop-blur-sm">
      <div className="flex shrink-0 items-center gap-3 pr-1">
        <Wordmark className="h-[20px]" />
        <div className="flex flex-col leading-[1.15] max-[1360px]:hidden">
          <span className="text-[12px] font-semibold text-ink">Beach, Please!</span>
          <span className="text-[11px] whitespace-nowrap text-ink-3">Costinești · centru de comandă</span>
        </div>
      </div>

      <span className="h-6 w-px bg-edge" aria-hidden />
      <Clock />
      <span className="h-6 w-px bg-edge" aria-hidden />
      <Status />

      <div className="ml-auto flex items-center gap-2">
        {forecast && (
        <Segmented
          label="Ce arată harta"
          value={view}
          onChange={setView}
          options={[
            { value: "now", label: "Acum" },
            { value: "next", label: "Următoarea oră", tone: "next" },
          ]}
        />
        )}
        <Segmented<Mode>
          label="Sursa camerelor"
          value={mode}
          onChange={(m) => {
            setMode(m)
            toast(m === "live" ? "Mod Live: doar camerele voastre" : "Mod Demo: filmări de festival și incidente de test")
          }}
          options={[
            { value: "demo", label: "Demo" },
            {
              value: "live",
              tone: "crit",
              label: (
                <>
                  <span className={cn("size-1.5 rounded-[2px]", live ? "bg-white" : "bg-crit")} />
                  Live
                </>
              ),
            },
          ]}
        />

        <span className="mx-1 h-6 w-px bg-edge" aria-hidden />

        {live ? <AddCamera /> : <DemoMenu />}
        <PhoneButton />
        <JournalSheet>
          <Button variant="ghost" size="icon" aria-label="Jurnalul de evenimente" className="text-ink-2 hover:text-ink">
            <NotebookIcon weight="bold" className="size-[18px]" />
          </Button>
        </JournalSheet>
      </div>
    </header>
  )
}

function Clock() {
  const clock = useStore((s) => s.clock)
  const online = useStore((s) => s.online)
  const scenario = useStore((s) => s.scenario)
  const temp = scenario ? Math.round(scenario.day.tmax - (0.9 * scenario.t_min) / 60) : null
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <div className="flex shrink-0 items-center gap-2.5 whitespace-nowrap">
          <span className="relative flex size-2">
            <span className={cn("relative size-2 rounded-[2px]", online ? "bg-go" : "bg-warn")} />
          </span>
          <span className="font-display text-[26px] leading-none tracking-[0.01em]">
            <Digits s={clock} />
          </span>
          {temp != null && <span className="tnum text-[12px] font-medium text-ink-3">{temp}°C</span>}
        </div>
      </TooltipTrigger>
      <TooltipContent>{online ? "Ora festivalului. Conectat la server." : "Reconectare la server…"}</TooltipContent>
    </Tooltip>
  )
}

/** rezumatul care se citește dintr-o privire: camere, incidente deschise, echipe libere */
function Status() {
  const cams = useStore((s) => s.cams)
  const camIds = useStore((s) => s.camIds)
  const incidents = useStore((s) => s.incidents)
  const teams = useStore((s) => s.teams)
  const camsLive = camIds.filter((id) => cams[id]?.status === "live").length
  const open = Object.values(incidents).filter((i) => !CLOSED.has(i.status)).length
  const all = Object.values(teams)
  const free = all.filter((t) => t.status === "liber").length

  return (
    <dl className="flex items-center gap-5 max-[1360px]:gap-4">
      <Stat
        icon={<VideoCameraIcon weight="bold" />}
        label={camIds.length === 1 ? "cameră" : "camere"}
        value={camsLive}
        total={camIds.length}
        tip={`${camsLive} din ${camIds.length} camere transmit imagine.`}
        tone={camIds.length && camsLive < camIds.length ? "warn" : undefined}
      />
      <Stat
        icon={<WarningIcon weight={open ? "fill" : "bold"} />}
        label={open === 1 ? "incident deschis" : "incidente deschise"}
        value={open}
        tip={open ? "Incidente care așteaptă echipă sau rezolvare." : "Nicio alertă deschisă."}
        tone={open ? "crit" : undefined}
      />
      <Stat
        icon={<UsersThreeIcon weight="bold" />}
        label="echipe libere"
        value={free}
        total={all.length}
        tip={`${all.length - free} echipe în misiune.`}
        tone={free === 0 ? "warn" : undefined}
      />
    </dl>
  )
}

function Stat({
  icon,
  label,
  value,
  total,
  tip,
  tone,
}: {
  icon: React.ReactNode
  label: string
  value: number
  total?: number
  tip: string
  tone?: "crit" | "warn"
}) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <div className="flex shrink-0 items-center gap-2 whitespace-nowrap">
          <span
            className={cn(
              "grid size-7 place-items-center rounded-[7px] border text-[15px] transition-colors duration-300",
              tone === "crit"
                ? "border-crit/40 bg-crit/15 text-crit"
                : tone === "warn"
                  ? "border-warn/30 bg-warn/10 text-warn"
                  : "border-edge bg-s1 text-ink-2",
            )}
          >
            {icon}
          </span>
          <div className="flex flex-col leading-none">
            <dd className={cn("tnum text-[15px] font-semibold", tone === "crit" ? "text-crit" : "text-ink")}>
              <NumberFlow value={value} />
              {total != null && <span className="text-[12px] font-semibold text-ink-3">/{total}</span>}
            </dd>
            <dt className="mt-1 text-[10.5px] font-medium text-ink-3">{label}</dt>
          </div>
        </div>
      </TooltipTrigger>
      <TooltipContent>{tip}</TooltipContent>
    </Tooltip>
  )
}

/** uneltele de demo într-un singur meniu: incidente de test, viteza ceasului, resetare */
function DemoMenu() {
  const zones = useStore((s) => s.graph!.zones)
  const scenario = useStore((s) => s.scenario)
  const reset = useStore((s) => s.reset)
  const speed = String(scenario?.speed ?? 1)
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" className="h-8 gap-2 rounded-[8px] border-edge-2 bg-s1 px-3 text-[12.5px] font-semibold">
          <FlaskIcon weight="bold" className="size-4 text-warn" />
          Incident de test
          <CaretDownIcon weight="bold" className="size-3 opacity-60" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-72">
        <DropdownMenuLabel className="text-[11px] font-semibold text-ink-3">Declanșează pe camera zonei</DropdownMenuLabel>
        <DropdownMenuGroup>
          {SIMS.map(([t, z]) => (
            <DropdownMenuItem key={t + z} onSelect={() => post("/api/simulate", { type: t, zone: z })}>
              <span className={cn("size-2 rounded-[2px]", TYPE_TONE[t] === "crit" ? "bg-crit" : "bg-warn")} />
              {TYPE_LABEL[t]}
              <span className="ml-auto text-ink-3">{zones[z]?.name}</span>
            </DropdownMenuItem>
          ))}
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuLabel className="text-[11px] font-semibold text-ink-3">Viteza ceasului</DropdownMenuLabel>
        <DropdownMenuRadioGroup value={speed} onValueChange={(v) => post("/api/scenario", { speed: Number(v) })}>
          {["1", "20", "60"].map((v) => (
            <DropdownMenuRadioItem key={v} value={v} className="tnum">
              {v}× {v === "1" ? "timp real" : "accelerat"}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          onSelect={async () => {
            await post("/api/reset")
            reset()
            toast("Demo resetat. Ora 22:15, echipele la bază.")
          }}
        >
          <ArrowCounterClockwiseIcon weight="bold" />
          Resetează demo
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

/** codul QR pentru telefonul medicului M1 (aceeași rețea Wi-Fi) */
function PhoneButton() {
  const lan = useStore((s) => s.lan)
  const port = useStore((s) => s.port)
  return (
    <Popover>
      <Tooltip>
        <TooltipTrigger asChild>
          <PopoverTrigger asChild>
            <Button variant="ghost" size="icon" aria-label="Telefonul echipei" className="text-ink-2 hover:text-ink">
              <DeviceMobileIcon weight="bold" className="size-[18px]" />
            </Button>
          </PopoverTrigger>
        </TooltipTrigger>
        <TooltipContent>Telefonul echipei M1</TooltipContent>
      </Tooltip>
      <PopoverContent align="end" className="w-64">
        <div className="flex flex-col items-center gap-3 text-center">
          <img
            src="/qr.svg?team=M1"
            alt="Cod QR pentru telefonul echipei M1"
            width={176}
            height={176}
            className="size-[176px] rounded-[8px] bg-white p-2"
          />
          <div className="text-[13px] leading-snug">
            <div className="font-semibold">Telefonul medicului M1</div>
            <div className="text-ink-3">Scanați de pe același Wi-Fi.</div>
            <div className="mt-1.5 text-[12px] break-all text-ink-2 tnum">
              {lan}:{port}/echipa/M1
            </div>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  )
}
