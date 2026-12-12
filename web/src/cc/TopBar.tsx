import {
  ChevronDown,
  RotateCcw,
  ScrollText,
  Smartphone,
  TriangleAlert,
} from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { post, useStore } from "@/lib/store"
import { TYPE_LABEL, TYPE_TONE } from "@/lib/format"
import type { IncType } from "@/lib/types"
import { AuditSheet } from "./AuditSheet"
import { Wordmark } from "@/components/wordmark"
import { Digits } from "@/components/digits"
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
  const clock = useStore((s) => s.clock)
  const scenario = useStore((s) => s.scenario)
  const online = useStore((s) => s.online)
  const zones = useStore((s) => s.graph!.zones)
  const reset = useStore((s) => s.reset)
  const view = useStore((s) => s.view)
  const setView = useStore((s) => s.setView)
  const mode = useStore((s) => s.mode)
  const setMode = useStore((s) => s.setMode)
  const live = mode === "live"

  const temp = scenario
    ? Math.round(scenario.day.tmax - (0.9 * scenario.t_min) / 60)
    : null
  const speed = String(scenario?.speed ?? 1)

  return (
    <header className="flex items-center gap-5 border-b border-edge bg-bp-bg px-4">
      <div className="flex items-center gap-3">
        <Wordmark className="h-[22px]" />
        <span className="text-[13px] text-ink-2">
          Beach, Please! <span className="text-ink-3">Costinești</span>
        </span>
      </div>

      <ToggleGroup
        type="single"
        variant="outline"
        spacing={0}
        value={mode}
        onValueChange={(v) => v && v !== mode && setMode(v as "demo" | "live")}
        aria-label="Mod"
      >
        <ToggleGroupItem
          value="demo"
          className="h-8 px-3 text-[13px] data-[state=on]:bg-ink data-[state=on]:text-black"
        >
          Demo
        </ToggleGroupItem>
        <ToggleGroupItem
          value="live"
          className="h-8 gap-1.5 px-3 text-[13px] data-[state=on]:bg-crit data-[state=on]:text-black"
        >
          <span
            className={`size-1.5 rounded-full ${live ? "bg-black" : "bg-crit"}`}
          />
          Live
        </ToggleGroupItem>
      </ToggleGroup>

      <span className="h-5 w-px bg-edge" />

      <div className="flex items-center gap-4">
        <Tooltip>
          <TooltipTrigger asChild>
            <div className="flex items-baseline gap-2">
              <span
                className={`size-1.5 -translate-y-1 rounded-full ${online ? "bg-go" : "animate-pulse bg-warn"}`}
              />
              <span className="font-display text-[28px] leading-none">
                <Digits s={clock} />
              </span>
              {temp != null && (
                <span className="tnum text-[13px] text-ink-3">{temp}°C</span>
              )}
            </div>
          </TooltipTrigger>
          <TooltipContent>
            {online
              ? "Ora festivalului. Conectat la server."
              : "Reconectare la server…"}
          </TooltipContent>
        </Tooltip>
        <ToggleGroup
          type="single"
          variant="outline"
          spacing={0}
          value={view}
          onValueChange={(v) => v && setView(v as "now" | "next")}
          aria-label="Ce arată harta"
        >
          <ToggleGroupItem
            value="now"
            className="h-8 px-3 text-[13px] data-[state=on]:bg-ink data-[state=on]:text-black"
          >
            Acum
          </ToggleGroupItem>
          <ToggleGroupItem
            value="next"
            className="h-8 gap-1.5 px-3 text-[13px] data-[state=on]:bg-next data-[state=on]:text-black"
          >
            Următoarea oră
          </ToggleGroupItem>
        </ToggleGroup>
        {!live && (
          <ToggleGroup
            type="single"
            size="sm"
            variant="outline"
            spacing={0}
            value={speed}
            onValueChange={(v) =>
              v && post("/api/scenario", { speed: Number(v) })
            }
            aria-label="Viteza ceasului"
          >
            {["1", "20", "60"].map((v) => (
              <ToggleGroupItem
                key={v}
                value={v}
                className="h-7 px-2.5 font-mono text-xs data-[state=on]:bg-ink data-[state=on]:text-black"
              >
                {v}×
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
        )}
      </div>

      <div className="ml-auto flex items-center gap-1.5">
        {live ? (
          <AddCamera />
        ) : (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="gap-2">
                <TriangleAlert />
                Incident de test
                <ChevronDown className="opacity-60" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-64">
              <DropdownMenuGroup>
                {SIMS.map(([t, z]) => (
                  <DropdownMenuItem
                    key={t + z}
                    onSelect={() => post("/api/simulate", { type: t, zone: z })}
                  >
                    <span
                      className={`size-2 rounded-full ${TYPE_TONE[t] === "crit" ? "bg-crit" : "bg-warn"}`}
                    />
                    {TYPE_LABEL[t]}
                    <span className="ml-auto text-ink-3">{zones[z]?.name}</span>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuGroup>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                onSelect={async () => {
                  await post("/api/reset")
                  reset()
                  toast("Demo resetat. Ora 22:15, echipele la bază.")
                }}
              >
                <RotateCcw />
                Resetează demo
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        )}
        <PhoneButton />
        <AuditSheet>
          <Button variant="ghost" className="gap-2">
            <ScrollText />
            Jurnal
          </Button>
        </AuditSheet>
      </div>
    </header>
  )
}

/** codul QR pentru telefonul medicului M1 (aceeași rețea Wi-Fi) */
function PhoneButton() {
  const lan = useStore((s) => s.lan)
  const port = useStore((s) => s.port)
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="ghost" className="gap-2">
          <Smartphone />
          Telefon
        </Button>
      </PopoverTrigger>
      <PopoverContent align="end" className="w-60">
        <div className="flex flex-col items-center gap-3 text-center">
          <img
            src="/qr.svg?team=M1"
            alt="Cod QR pentru telefonul echipei M1"
            width={168}
            height={168}
            className="size-[168px] rounded-md bg-white p-2"
          />
          <div className="text-[13px] leading-snug">
            <div className="font-semibold">Telefonul medicului M1</div>
            <div className="text-ink-3">Scanați de pe același Wi-Fi.</div>
            <div className="mt-1 font-mono text-[12px] break-all text-ink-2">
              {lan}:{port}/echipa/M1
            </div>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  )
}
