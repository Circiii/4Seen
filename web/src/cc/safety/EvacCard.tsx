// Planul de evacuare în coloana stângă: cât durează golirea, unde e blocajul, cum se împarte fiecare zonă pe ieșiri
// și ce scriem pe ecrane și le spunem stewarzilor. Pe hartă, fluxurile teal (EvacLayer). Cifre orientative.
import { useState } from "react"
import { AnimatePresence, motion } from "motion/react"
import NumberFlow from "@number-flow/react"
import { CaretRightIcon, MonitorIcon, PersonSimpleRunIcon, UserSoundIcon, XIcon } from "@phosphor-icons/react"
import { useStore } from "@/lib/store"
import { cn } from "@/lib/utils"
import type { Egress, EgressZone } from "@/lib/types"
import { clearTone, minutes, people, slowestFirst, useSafety } from "./store"

const TONE = { ink: "text-ink", warn: "text-warn", crit: "text-crit" } as const
const LOS_TONE: Record<EgressZone["los"], string> = {
  A: "border-white/15 text-ink-2",
  B: "border-white/15 text-ink-2",
  C: "border-white/15 text-ink-2",
  D: "border-warn/40 text-warn",
  E: "border-warn/40 text-warn",
  F: "border-crit/45 text-crit",
}
const SHOWN = 5

export function EvacCard() {
  const on = useSafety((s) => s.evac)
  const eg = useStore((s) => s.risk?.egress)
  return <AnimatePresence initial={false}>{on && eg && <Card key="evac" e={eg} />}</AnimatePresence>
}

function Card({ e }: { e: Egress }) {
  const sel = useSafety((s) => s.zone)
  const setZone = useSafety((s) => s.setZone)
  const [all, setAll] = useState(false)
  const rows = slowestFirst(e)
  const shown = all ? rows : rows.slice(0, SHOWN)
  const mins = e.total_s == null ? null : Math.max(1, Math.ceil(e.total_s / 60))
  const extra = e.baseline_s != null && e.total_s != null ? e.total_s - e.baseline_s : 0
  const avoid = [...new Set(e.dangers.map((d) => d.zone_name).filter(Boolean))].join(", ")
  const picked = sel ? e.zones[sel] : null

  return (
    <motion.section
      aria-label="Plan de evacuare"
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 6 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className="glass px-4 pt-3.5 pb-3"
    >
      <div className="flex items-center gap-2 text-[14px] text-ink">
        <PersonSimpleRunIcon className="size-4 text-[var(--bp-magenta)]" aria-hidden />
        Evacuare
        <span className="text-[12px] text-ink-3">{e.mode === "live" ? "din camere" : "scenariul serii"}</span>
        <button
          type="button"
          onClick={() => useSafety.getState().setEvac(false)}
          aria-label="Ascunde planul de evacuare"
          className="-mr-1.5 ml-auto grid size-7 place-items-center rounded-full text-ink-2 transition-colors duration-150 hover:bg-white/10 hover:text-ink"
        >
          <XIcon className="size-3.5" />
        </button>
      </div>

      <div className="mt-1 flex items-baseline gap-2">
        {mins == null ? (
          <span className="text-[28px] leading-[1.1] font-light text-crit">fără traseu</span>
        ) : (
          <>
            <NumberFlow value={mins} className={cn("text-[28px] leading-[1.1] font-light tnum", TONE[clearTone(e.total_s)])} />
            <span className="text-[13px] text-ink-2">min golire completă</span>
          </>
        )}
      </div>
      <p className="mt-0.5 text-[12px] leading-snug text-ink-3">
        {people(e.people)} oameni · {Object.values(e.exits).filter((x) => x.open).length} ieșiri
        {e.bottleneck && (
          <>
            {" "}· blocaj <span className="text-ink-2">{e.bottleneck.name}</span>
          </>
        )}
      </p>
      {e.dangers.length > 0 && (
        <p className="mt-1.5 text-[12px] leading-snug text-warn">
          Ocolește {avoid || "zona incidentului"}
          {extra >= 60 ? ` · +${Math.ceil(extra / 60)} min față de fără incident` : ""}
          {e.changed && e.changed.length > 0 ? ` · ${e.changed.length} ${e.changed.length === 1 ? "zonă și-a" : "zone și-au"} schimbat ieșirea` : ""}
        </p>
      )}

      <ul className="mt-3 grid gap-1" aria-label="Zonele, de la cea mai lentă">
        {shown.map(([zid, z]) => (
          <li key={zid}>
            <button
              type="button"
              onClick={() => setZone(sel === zid ? null : zid)}
              aria-pressed={sel === zid}
              className={cn(
                "grid w-full grid-cols-[1fr_auto_auto] items-center gap-x-2.5 rounded-[12px] px-2.5 py-1.5 text-left transition-colors duration-150",
                sel === zid ? "bg-white/10" : "hover:bg-white/6",
              )}
            >
              <span className="min-w-0">
                <span className="flex items-center gap-1.5 truncate text-[13px] text-ink">
                  {z.in_danger && <span className="size-1.5 shrink-0 rounded-full bg-crit" aria-label="în raza incidentului" />}
                  {e.changed?.includes(zid) && !z.in_danger && <span className="size-1.5 shrink-0 rounded-full bg-[var(--bp-magenta)]" aria-label="ieșire schimbată" />}
                  <span className="truncate">{z.name}</span>
                </span>
                <span className="block truncate text-[11.5px] text-ink-3">
                  {z.splits.length ? z.splits.map((s) => (z.splits.length > 1 ? `${Math.round(s.share * 100)}% ${s.exit_name}` : `→ ${s.exit_name}`)).join(" · ") : "fără traseu sigur"}
                </span>
              </span>
              <span className={cn("rounded-full border px-1.5 text-[10.5px] leading-[16px] tnum", LOS_TONE[z.los])} title={`Nivel de serviciu Fruin ${z.los} (${z.dens.toLocaleString("ro-RO")} pers/m²)`}>
                {z.los}
              </span>
              <span className={cn("w-[46px] text-right text-[13px] tnum", TONE[clearTone(z.clearance_s)])}>{minutes(z.clearance_s)}</span>
            </button>
          </li>
        ))}
      </ul>
      {rows.length > SHOWN && (
        <button
          type="button"
          onClick={() => setAll((v) => !v)}
          className="mt-1 flex items-center gap-1 rounded-full py-1 pl-2.5 text-[12.5px] text-ink-2 transition-colors duration-150 hover:text-ink"
        >
          {all ? "Mai puține" : `Toate zonele (${rows.length})`}
          <CaretRightIcon className={cn("size-3 transition-transform duration-200", all && "rotate-90")} />
        </button>
      )}

      <AnimatePresence initial={false}>
        {picked && (
          <motion.div
            key={sel}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <div className="glass-inset mt-2 grid gap-2 px-3 py-2.5 text-[12.5px] leading-snug">
              <Msg icon={MonitorIcon} label="Ecrane LED">
                {picked.led}
              </Msg>
              <Msg icon={UserSoundIcon} label="Stewarzi">
                {picked.steward}
              </Msg>
              <p className="text-[11.5px] text-ink-3 tnum">
                {picked.walk_s != null && `Mers ${minutes(picked.walk_s)} + coadă ${minutes(picked.queue_s)}`}
                {picked.bottleneck && ` · ${picked.bottleneck.name}`}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <p className="mt-2.5 text-[11px] leading-snug text-ink-3">
        Orientativ: {e.flow_ppm} pers/m/min (Green Guide), mers Weidmann, lățimi presupuse. Pentru 8 min ar trebui ~{e.need_width_m} m de ieșiri; schema are {e.width_m} m.
      </p>
    </motion.section>
  )
}

function Msg({ icon: I, label, children }: { icon: typeof MonitorIcon; label: string; children: string }) {
  return (
    <div className="grid grid-cols-[16px_1fr] gap-2">
      <I className="mt-px size-4 text-ink-3" aria-hidden />
      <p>
        <span className="text-ink-3">{label}: </span>
        <span className="text-ink">{children}</span>
      </p>
    </div>
  )
}

/** pastila de sub titlu care arată sau ascunde planul de evacuare */
export function EvacToggle() {
  const on = useSafety((s) => s.evac)
  const total = useStore((s) => s.risk?.egress?.total_s ?? null)
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={() => useSafety.getState().setEvac(!on)}
      title="Planul de evacuare pe zone, din densitatea de acum"
      className={cn(
        "flex h-10 shrink-0 items-center gap-2 pr-4 pl-3.5 text-[13.5px] whitespace-nowrap text-ink backdrop-blur-md transition-[filter] duration-150 hover:brightness-125",
        on ? "pill-on" : "glass-pill",
      )}
    >
      <PersonSimpleRunIcon className={cn("size-4", on ? "text-[var(--bp-magenta)]" : "text-ink-2")} />
      Evacuare
      {on && total != null && <span className="text-ink-2 tnum">· {minutes(total)}</span>}
    </button>
  )
}
