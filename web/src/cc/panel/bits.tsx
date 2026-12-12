import { useState, type ReactNode } from "react"
import { toast } from "sonner"
import NumberFlow, { NumberFlowGroup } from "@number-flow/react"
import { CaretLeftIcon, UsersIcon } from "@phosphor-icons/react"
import { cn } from "@/lib/utils"
import { ScrollArea } from "@/components/ui/scroll-area"
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { useStore } from "@/lib/store"
import { STEPS, stepIndex, TYPE_TONE } from "@/lib/format"
import type { IncStatus, IncType, TeamType } from "@/lib/types"
import { LiveImg } from "@/cc/LiveImg"
import { send, statusLabel, TEAM_ICON, TYPE_ICON } from "./lib"

/** zonă derulabilă; textul trunchiat rămâne trunchiat (Radix pune altfel display:table pe conținut) */
export function Scroll({ className, children }: { className?: string; children: ReactNode }) {
  return <ScrollArea className={cn("min-h-0 flex-1 [&_[data-slot=scroll-area-viewport]>div]:block!", className)}>{children}</ScrollArea>
}

/** bara de sus a unui detaliu: înapoi la listă + ce mai e de spus în dreapta */
export function PanelBar({ back, onBack, children }: { back: string; onBack: () => void; children?: ReactNode }) {
  return (
    <div className="flex h-11 shrink-0 items-center gap-2 border-b border-edge pr-3 pl-1.5">
      <button
        type="button"
        onClick={onBack}
        className="flex h-8 items-center gap-1 rounded-[6px] pr-2 pl-1.5 text-[13px] font-medium text-ink-2 transition-colors duration-150 hover:bg-s2 hover:text-ink"
      >
        <CaretLeftIcon weight="bold" className="size-3.5" />
        {back}
      </button>
      <div className="ml-auto flex min-w-0 items-center gap-2">{children}</div>
    </div>
  )
}

export function SectionLabel({ children, right, className }: { children: ReactNode; right?: ReactNode; className?: string }) {
  return (
    <div className={cn("flex h-8 items-end justify-between px-4 pb-1.5 text-[12px] font-semibold text-ink-3", className)}>
      <span>{children}</span>
      {right != null && <span className="font-normal tnum">{right}</span>}
    </div>
  )
}

/** numărătoare inversă m:ss cu cifre animate */
export function Countdown({ s, className }: { s: number; className?: string }) {
  const v = Math.max(0, Math.round(s))
  return (
    <NumberFlowGroup>
      <span className={cn("inline-flex items-baseline tnum [--number-flow-mask-height:0.1em]", className)}>
        <NumberFlow value={Math.floor(v / 60)} trend={-1} />
        <NumberFlow value={v % 60} prefix=":" trend={-1} digits={{ 1: { max: 5 } }} format={{ minimumIntegerDigits: 2 }} />
      </span>
    </NumberFlowGroup>
  )
}

/** cele 5 etape ale unui incident, în miniatură */
export function StepBar({ status }: { status: string }) {
  const k = stepIndex(status as IncStatus)
  const stuck = status === "fără echipă liberă"
  const off = status === "fals pozitiv" || status === "anulat"
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <span className="flex gap-[3px]" aria-label={statusLabel(status)}>
          {STEPS.map((s, j) => (
            <span
              key={s.key}
              className={cn(
                "h-[3px] w-2.5 rounded-[1px] transition-colors duration-200",
                off ? "bg-s3" : stuck && j === 1 ? "bg-crit" : j < k ? "bg-ink-2" : j === k ? "bg-ink" : "bg-s3"
              )}
            />
          ))}
        </span>
      </TooltipTrigger>
      <TooltipContent side="left">{statusLabel(status)}</TooltipContent>
    </Tooltip>
  )
}

export function TypeIcon({ type, muted, className }: { type: IncType; muted?: boolean; className?: string }) {
  const I = TYPE_ICON[type]
  return (
    <I
      weight="fill"
      aria-hidden
      className={cn("shrink-0", muted ? "text-ink-3" : TYPE_TONE[type] === "crit" ? "text-crit" : "text-warn", className)}
    />
  )
}

export const toneText = (type: IncType) => (TYPE_TONE[type] === "crit" ? "text-crit" : "text-warn")

/** semnul unei echipe: plin verde când e în misiune */
export function TeamGlyph({ type, busy, className }: { type: TeamType; busy: boolean; className?: string }) {
  const I = TEAM_ICON[type]
  return (
    <span
      className={cn(
        "grid size-8 shrink-0 place-items-center rounded-[8px] transition-colors duration-200",
        busy ? "bg-go text-bp-bg" : "bg-s3 text-ink-2",
        className
      )}
    >
      <I weight="fill" className="size-[55%]" aria-hidden />
    </span>
  )
}

/** codul camerei; la hover arată imaginea live */
export function CamPeek({ id, className }: { id: string; className?: string }) {
  const c = useStore((s) => s.cams[id])
  const zone = useStore((s) => (c ? s.graph?.zones[c.zone]?.name : undefined))
  const label = <span className={cn("font-semibold text-ink-2", className)}>{id.toUpperCase()}</span>
  if (!c) return label
  const live = c.status === "live"
  return (
    <HoverCard openDelay={250} closeDelay={80}>
      <HoverCardTrigger asChild>
        <span className="cursor-default underline decoration-edge-2 decoration-dotted underline-offset-[3px]">{label}</span>
      </HoverCardTrigger>
      <HoverCardContent side="left" align="start" sideOffset={10} className="w-72 overflow-hidden rounded-[10px] border border-edge-2 p-0 ring-0">
        <div className="aspect-video bg-s3">
          {live ? (
            <LiveImg id={id} alt={`Camera ${id.toUpperCase()}`} className="size-full object-cover" />
          ) : (
            <div className="grid size-full place-items-center text-[12px] text-ink-3">{c.status === "pauză" ? "Pauză" : "Fără semnal"}</div>
          )}
        </div>
        <div className="flex items-center gap-2 px-3 py-2 text-[12px]">
          <span className={cn("size-1.5 rounded-[2px]", live ? "bg-go" : "bg-ink-3")} />
          <span className="font-semibold">{id.toUpperCase()}</span>
          <span className="min-w-0 truncate text-ink-3">{zone}</span>
          <span className="ml-auto flex items-center gap-1 text-ink-2 tnum">
            <UsersIcon weight="bold" className="size-3.5" />
            {c.count || c.persons}
          </span>
        </div>
      </HoverCardContent>
    </HoverCard>
  )
}

/** o intrare manuală în jurnal; Enter trimite */
export function NoteInput({ refId, className }: { refId?: string; className?: string }) {
  const [msg, setMsg] = useState("")
  const [busy, setBusy] = useState(false)
  const submit = async () => {
    const m = msg.trim()
    if (!m || busy) return
    setBusy(true)
    const err = await send("/api/log", refId ? { msg: m, ref: refId } : { msg: m })
    setBusy(false)
    if (err === null) setMsg("")
    else toast.error(err || "Nota nu a ajuns la server.")
  }
  return (
    <form
      className={cn("flex h-8 items-center gap-2 rounded-[8px] border border-edge bg-bp-bg/40 pr-1 pl-2.5 focus-within:border-edge-2", className)}
      onSubmit={(e) => {
        e.preventDefault()
        submit()
      }}
    >
      <input
        value={msg}
        onChange={(e) => setMsg(e.target.value)}
        maxLength={500}
        placeholder={refId ? "Notă la incident, ex. mesaj radio" : "Notă în jurnal, ex. mesaj radio"}
        aria-label="Notă în jurnal"
        className="min-w-0 flex-1 bg-transparent text-[12.5px] text-ink outline-none placeholder:text-ink-3"
      />
      <button
        type="submit"
        disabled={!msg.trim() || busy}
        className="h-6 rounded-[6px] px-2 text-[12px] font-semibold text-ink-2 transition-colors duration-150 hover:bg-s2 hover:text-ink disabled:opacity-40"
      >
        Adaugă
      </button>
    </form>
  )
}
