import { useState, type ComponentProps, type ReactNode } from "react"
import { toast } from "sonner"
import NumberFlow, { NumberFlowGroup } from "@number-flow/react"
import { cn } from "@/lib/utils"
import { ScrollArea } from "@/components/ui/scroll-area"
import { useStore } from "@/lib/store"
import { useNow, useSteady } from "@/lib/hooks"
import { TYPE_TONE } from "@/lib/format"
import type { IncType } from "@/lib/types"
import { send, TYPE_ICON } from "./lib"

/** zonă derulabilă; textul trunchiat rămâne trunchiat (Radix pune altfel display:table pe conținut) */
export function Scroll({ className, children }: { className?: string; children: ReactNode }) {
  return <ScrollArea className={cn("min-h-0 flex-1 [&_[data-slot=scroll-area-viewport]>div]:block!", className)}>{children}</ScrollArea>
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

export const isCrit = (type: IncType) => TYPE_TONE[type] === "crit"

export function TypeIcon({ type, className }: { type: IncType; className?: string }) {
  const I = TYPE_ICON[type]
  return <I aria-hidden className={cn("shrink-0", className)} />
}

/** cercul cu „!” din alertele referinței: roșu pentru critic, chihlimbar pentru atenție, gri pentru închise */
export function Bang({ tone, className }: { tone: "crit" | "warn" | "off"; className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "grid size-5 shrink-0 place-items-center rounded-full text-[12px] leading-none font-semibold",
        tone === "crit" ? "bg-crit text-white" : tone === "warn" ? "bg-warn text-bp-bg" : "bg-s3 text-ink-2",
        className
      )}
    >
      !
    </span>
  )
}

/** butonul rotund de sticlă (închidere, meniu) */
export function RoundButton({ label, className, children, ...rest }: ComponentProps<"button"> & { label: string }) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      className={cn("glass-pill grid size-8 shrink-0 place-items-center text-ink-2 transition-colors duration-150 hover:text-ink", className)}
      {...rest}
    >
      {children}
    </button>
  )
}

/** ceasul de pe imaginea camerei: ora festivalului, cu secundele care curg */
export function useCamClock() {
  const clock = useStore((s) => s.clock)
  const nowS = useNow(1000)
  return `${clock}:${String(Math.floor(nowS) % 60).padStart(2, "0")}`
}

/**
 * Imaginea camerei cu suprapunerile din referință: „● REC · LIVE” sus-stânga, codul camerei sus-dreapta,
 * chenarul roșu cu eticheta lui, locul jos-stânga și ora jos-dreapta.
 */
export function Frame({
  children,
  rec,
  cam,
  box,
  place,
  time,
  big,
  onOpen,
  openLabel,
  className,
}: {
  children: ReactNode
  rec?: string
  cam?: string
  box?: string | null
  place?: string
  time?: string
  big?: boolean
  onOpen?: () => void
  openLabel?: string
  className?: string
}) {
  const txt = big ? "text-[12.5px]" : "text-[11px]"
  const body = (
    <>
      <div className="absolute inset-0 [&>canvas]:size-full [&>canvas]:object-cover [&>img]:size-full [&>img]:object-cover [&>video]:size-full [&>video]:object-cover [&>*]:saturate-[.55]">
        {children}
      </div>
      {/* linii de baleiaj și vignetă, ca la un monitor CCTV */}
      <span aria-hidden className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(0deg,rgb(255_255_255/0.035)_0_1px,transparent_1px_3px)]" />
      <span aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_55%,rgb(0_0_0/0.5))]" />
      {box && (
        <span aria-hidden className={cn("pointer-events-none absolute border border-crit/85", big ? "inset-[max(16%,60px)_22%_9%_18%]" : "inset-[max(30%,46px)_16%_9%_14%]")}>
          <span className={cn("absolute bottom-full -left-px mb-px rounded-[3px] bg-crit px-1.5 font-medium whitespace-nowrap text-white", big ? "h-6 text-[12.5px] leading-6" : "h-[18px] text-[10.5px] leading-[18px]")}>
            {box}
          </span>
        </span>
      )}
      {rec && (
        <span className={cn("absolute top-2.5 left-3 flex items-center gap-1.5 font-medium text-white/90 [text-shadow:0_1px_2px_rgb(0_0_0/0.7)]", txt)}>
          <span className="size-1.5 rounded-full bg-crit" />
          {rec}
        </span>
      )}
      {cam && <span className={cn("absolute top-2.5 right-3 font-medium text-white/90 [text-shadow:0_1px_2px_rgb(0_0_0/0.7)] tnum", txt)}>{cam}</span>}
      {place && <span className={cn("absolute bottom-2.5 left-3 max-w-[60%] truncate text-white/90 [text-shadow:0_1px_2px_rgb(0_0_0/0.7)]", txt)}>{place}</span>}
      {time && <span className={cn("absolute right-3 bottom-2.5 text-white/90 [text-shadow:0_1px_2px_rgb(0_0_0/0.7)] tnum", txt)}>{time}</span>}
    </>
  )
  const cls = cn("relative block w-full overflow-hidden bg-bp-bg ring-1 ring-white/10", big ? "rounded-[16px]" : "rounded-[12px]", className)
  if (!onOpen) return <div className={cls}>{body}</div>
  return (
    <button type="button" onClick={onOpen} aria-label={openLabel} className={cn(cls, "text-left transition-shadow duration-200 hover:ring-white/30")}>
      {body}
    </button>
  )
}

/** butonul principal, pastila deschisă din referință („Dispatch”) */
export const PILL_PRIMARY =
  "h-9 rounded-full bg-[linear-gradient(180deg,rgb(250_250_250),rgb(205_205_208))] px-4 text-[13.5px] font-medium whitespace-nowrap text-bp-bg shadow-[inset_0_1px_0_rgb(255_255_255/0.9),0_6px_16px_-6px_rgb(0_0_0/0.6)] transition-[filter] duration-150 hover:brightness-105 disabled:opacity-50"

/** fundal gol pentru o cameră fără imagine */
export function NoSignal({ children }: { children: ReactNode }) {
  return <div className="grid size-full place-items-center px-6 text-center text-[12.5px] text-ink-3">{children}</div>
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
    else toast.error(err || "Nota nu a ajuns la server")
  }
  return (
    <form
      className={cn("glass-pill flex h-9 items-center gap-2 pr-1 pl-3.5 focus-within:border-white/25", className)}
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
        className="min-w-0 flex-1 bg-transparent text-[13px] text-ink outline-none placeholder:text-ink-3"
      />
      <button
        type="submit"
        disabled={!msg.trim() || busy}
        className="h-7 rounded-full px-3 text-[12.5px] font-medium text-ink-2 transition-colors duration-150 hover:bg-white/10 hover:text-ink disabled:opacity-40"
      >
        Adaugă
      </button>
    </form>
  )
}

/** cifră animată care se schimbă cel mult o dată la 2 s, pentru valorile care vin de 4 ori pe secundă */
export function SteadyFlow({ value, ...rest }: ComponentProps<typeof NumberFlow>) {
  const shown = useSteady(value)
  return <NumberFlow value={shown} {...rest} />
}
