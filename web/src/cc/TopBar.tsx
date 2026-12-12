import { ChevronDown, RotateCcw, ScrollText, Siren } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { post, useStore } from "@/lib/store"
import { TYPE_LABEL, TYPE_TONE } from "@/lib/format"
import type { IncType } from "@/lib/types"
import { AuditSheet } from "./AuditSheet"
import { Wordmark } from "@/components/wordmark"

const SIMS: [IncType, string][] = [
  ["CĂDERE", "foh"],
  ["CĂDERE", "barw"],
  ["CONFLICT", "main"],
  ["CONFLICT", "bare"],
  ["TURBULENȚĂ", "foh"],
  ["CONTRA-FLUX", "entr"],
]

export function TopBar() {
  const clock = useStore((s) => s.clock)
  const scenario = useStore((s) => s.scenario)
  const kpi = useStore((s) => s.kpi)
  const online = useStore((s) => s.online)
  const zones = useStore((s) => s.graph!.zones)
  const reset = useStore((s) => s.reset)

  const temp = scenario ? Math.round(scenario.day.tmax - (0.9 * scenario.t_min) / 60) : null
  const d2a = kpi?.detect_to_assign
  const speed = String(scenario?.speed ?? 1)

  return (
    <header className="flex items-center gap-6 border-b border-edge bg-bp-bg px-4">
      <div className="flex items-center gap-3">
        <Wordmark className="h-6" />
        <span className="h-4 w-px bg-edge-2" />
        <span className="text-[13px] text-ink-2">Beach, Please! · Costinești</span>
      </div>

      <div className="flex items-center gap-5">
        <Tooltip>
          <TooltipTrigger asChild>
            <div className="flex items-center gap-2">
              <span className={`size-2 rounded-full ${online ? "bg-go" : "animate-pulse bg-warn"}`} />
              <span className="font-display text-[26px] leading-none font-semibold tnum">{clock}</span>
            </div>
          </TooltipTrigger>
          <TooltipContent>{online ? "Ora festivalului. Conectat." : "Reconectare…"}</TooltipContent>
        </Tooltip>
        <ToggleGroup
          type="single"
          size="sm"
          variant="outline"
          spacing={0}
          value={speed}
          onValueChange={(v) => v && post("/api/scenario", { speed: Number(v) })}
          aria-label="Viteza ceasului"
        >
          {["1", "20", "60"].map((v) => (
            <ToggleGroupItem key={v} value={v} className="h-7 px-2.5 font-mono text-xs data-[state=on]:bg-ink data-[state=on]:text-black">
              {v}×
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
        {temp != null && <span className="font-mono text-[13px] text-ink-2 tnum">{temp}°C</span>}
      </div>

      <div className="ml-auto flex items-center gap-5">
        <Stat value={String(kpi?.active ?? 0)} label="active" hot={(kpi?.active ?? 0) > 0} />
        <Stat value={d2a == null ? "–" : d2a < 1 ? "<1 s" : `${Math.round(d2a)} s`} label="detecție → echipă" />
        <span className="h-6 w-px bg-edge" />
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="lg" className="gap-2">
              <Siren />
              Simulează
              <ChevronDown className="opacity-60" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-64">
            <DropdownMenuLabel className="text-ink-3">Incident de test</DropdownMenuLabel>
            <DropdownMenuGroup>
              {SIMS.map(([t, z]) => (
                <DropdownMenuItem key={t + z} onSelect={() => post("/api/simulate", { type: t, zone: z })}>
                  <span className={`size-2 rounded-full ${TYPE_TONE[t] === "crit" ? "bg-crit" : "bg-warn"}`} />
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
        <AuditSheet>
          <Button variant="ghost" size="lg" className="gap-2">
            <ScrollText />
            Jurnal
          </Button>
        </AuditSheet>
      </div>
    </header>
  )
}

function Stat({ value, label, hot }: { value: string; label: string; hot?: boolean }) {
  return (
    <div className="flex items-baseline gap-2">
      <span className={`font-display text-[22px] leading-none font-semibold tnum ${hot ? "text-crit" : ""}`}>{value}</span>
      <span className="text-[12px] text-ink-3">{label}</span>
    </div>
  )
}
