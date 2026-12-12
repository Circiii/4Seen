import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { AnimatePresence, motion } from "motion/react"
import { toast } from "sonner"
import NumberFlow from "@number-flow/react"
import { CaretDownIcon, CaretUpIcon, ChartLineUpIcon, CheckCircleIcon, ShieldCheckIcon, SparkleIcon, type Icon } from "@phosphor-icons/react"
import { cn } from "@/lib/utils"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { post, useStore } from "@/lib/store"
import { useNow } from "@/lib/hooks"
import { addMin, mmss, nf, ROLE } from "@/lib/format"
import type { IncType, Incident } from "@/lib/types"
import { AlertCard } from "./AlertCard"
import { Bang, isCrit, PILL_PRIMARY, Scroll } from "./bits"
import { agoText, byQueue, closedAt, EASE, GROUP_LABEL, headline, isOpen, statusLabel, TYPE_ICON } from "./lib"

type Group = { k: IncType | "closed"; items: Incident[] }

/** cardul „Alerte live”: grupuri pliabile pe tipuri, alerta aleasă deschisă, restul rânduri compacte */
export function AlertsCard({ className }: { className?: string }) {
  const incidents = useStore((s) => s.incidents)
  const focus = useStore((s) => s.focus)
  const setFocus = useStore((s) => s.setFocus)
  const view = useStore((s) => s.view)
  // alerta restrânsă de operator (altfel prima deschisă se desface singură)
  const [shut, setShut] = useState<string | null>(null)
  const [folded, setFolded] = useState<Record<string, boolean>>({ closed: true })

  const { open, groups } = useMemo(() => {
    const all = Object.values(incidents)
    const open = all.filter(isOpen).sort(byQueue)
    const groups: Group[] = []
    for (const i of open) {
      let g = groups.find((x) => x.k === i.type)
      if (!g) groups.push((g = { k: i.type, items: [] }))
      g.items.push(i)
    }
    const closed = all
      .filter((i) => !isOpen(i))
      .sort((a, b) => (closedAt(b) ?? b.ts) - (closedAt(a) ?? a.ts))
      .slice(0, 10)
    if (closed.length) groups.push({ k: "closed", items: closed })
    return { open, groups }
  }, [incidents])

  // o alertă închisă rămâne desfăcută doar dacă operatorul a ales-o din „Închise”
  const [picked, setPicked] = useState<string | null>(null)
  const f = focus ? incidents[focus] : undefined
  const expanded = f && (isOpen(f) || picked === f.id) ? f.id : open[0] && open[0].id !== shut ? open[0].id : null

  // incidentul ales pe hartă sau unul nou: grupul lui se desface
  useEffect(
    () =>
      useStore.subscribe((s, p) => {
        const i = s.focus && s.focus !== p.focus ? s.incidents[s.focus] : undefined
        if (!i || !isOpen(i)) return
        setFolded((f) => (f[i.type] ? { ...f, [i.type]: false } : f))
      }),
    []
  )

  // în prognoză, recomandarea e primul lucru din listă
  const listRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (view === "next") listRef.current?.closest<HTMLElement>("[data-slot=scroll-area-viewport]")?.scrollTo({ top: 0, behavior: "smooth" })
  }, [view])

  const collapse = (id: string) => {
    setShut(id)
    if (focus === id) setFocus(null)
  }
  const expand = (id: string) => {
    setShut(null)
    setPicked(id)
    setFocus(id)
  }

  return (
    <section className={cn("glass flex min-h-0 flex-col overflow-hidden", className)} aria-label="Alerte live">
      <header className="flex h-[52px] shrink-0 items-center justify-between px-4 pt-1">
        <h2 className="text-[16px] text-ink">Alerte live</h2>
        <span className="text-[13px] text-ink-2 tnum">
          <NumberFlow value={open.length} /> {open.length === 1 ? "deschisă" : "deschise"}
        </span>
      </header>

      <Scroll>
        <div ref={listRef} className="flex flex-col gap-1 px-1.5 pb-1.5">
          {view === "next" && (
            <GroupBox icon={ChartLineUpIcon} label="Prognoză" sub="următoarea oră" open={!folded.fc} onOpenChange={(o) => setFolded((f) => ({ ...f, fc: !o }))} tone="next">
              <ForecastRec />
            </GroupBox>
          )}

          {open.length === 0 && <Calm />}

          {groups.map((g) => {
            const zones = new Set(g.items.map((i) => i.zone)).size
            const sub =
              g.k === "closed"
                ? String(g.items.length)
                : g.items.length === 1
                  ? g.items[0].zone_name
                  : g.k === "DENSITATE"
                    ? `${zones} ${zones === 1 ? "zonă" : "zone"}`
                    : `${g.items.length} alerte`
            return (
              <GroupBox
                key={g.k}
                icon={g.k === "closed" ? CheckCircleIcon : TYPE_ICON[g.k]}
                label={g.k === "closed" ? "Închise" : GROUP_LABEL[g.k]}
                sub={sub}
                open={!folded[g.k]}
                onOpenChange={(o) => setFolded((f) => ({ ...f, [g.k]: !o }))}
              >
                <ul className="flex flex-col gap-1.5">
                  <AnimatePresence initial={false}>
                    {g.items.map((i) => (
                      <motion.li
                        key={i.id}
                        layout="position"
                        initial={{ opacity: 0, y: -6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, transition: { duration: 0.15 } }}
                        transition={{ duration: 0.22, ease: EASE, layout: { duration: 0.25, ease: EASE } }}
                      >
                        {i.id === expanded ? <Expanded i={i} onCollapse={() => collapse(i.id)} /> : <Row i={i} onOpen={() => expand(i.id)} />}
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>
              </GroupBox>
            )
          })}
        </div>
      </Scroll>
    </section>
  )
}

/** alerta desfăcută; când e aleasă pe hartă, coloana o aduce în vedere */
function Expanded({ i, onCollapse }: { i: Incident; onCollapse: () => void }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const t = setTimeout(() => {
      const el = ref.current
      const vp = el?.closest<HTMLElement>("[data-slot=scroll-area-viewport]")
      if (!el || !vp) return
      // doar zona derulabilă a cardului; sus rămâne vizibil și capul grupului
      const top = el.getBoundingClientRect().top - vp.getBoundingClientRect().top + vp.scrollTop - 48
      vp.scrollTo({ top: Math.max(0, top), behavior: "smooth" })
    }, 60)
    return () => clearTimeout(t)
  }, [i.id])
  return (
    <div ref={ref}>
      <AlertCard i={i} onCollapse={onCollapse} />
    </div>
  )
}

/** grup pliabil: iconiță, nume, (detaliu), săgeată */
function GroupBox({
  icon: I,
  label,
  sub,
  open,
  onOpenChange,
  tone,
  children,
}: {
  icon: Icon
  label: string
  sub?: string
  open: boolean
  onOpenChange: (o: boolean) => void
  tone?: "next"
  children: ReactNode
}) {
  return (
    <Collapsible open={open} onOpenChange={onOpenChange}>
      <CollapsibleTrigger className="flex h-11 w-full items-center gap-2.5 rounded-[14px] px-2.5 text-left transition-colors duration-150 hover:bg-white/[0.04]">
        <I className={cn("size-[18px] shrink-0", tone === "next" ? "text-next" : "text-ink-2")} aria-hidden />
        <span className="min-w-0 flex-1 truncate text-[15px] text-ink">
          {label}
          {sub && <span className="text-ink-3"> ({sub})</span>}
        </span>
        <CaretUpIcon weight="bold" className={cn("size-3.5 shrink-0 text-ink-2 transition-transform duration-200", !open && "rotate-180")} />
      </CollapsibleTrigger>
      <CollapsibleContent className="pb-1 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:slide-in-from-top-1">{children}</CollapsibleContent>
    </Collapsible>
  )
}

/** rând compact: chihlimbar pentru atenție, roșcat pentru critic, gri pentru închise */
function Row({ i, onOpen }: { i: Incident; onOpen: () => void }) {
  const nowS = useNow(5000)
  const team = useStore((s) => (i.team ? s.teams[i.team] : undefined))
  const done = !isOpen(i)
  const crit = isCrit(i.type)
  const stuck = i.status === "fără echipă liberă"
  return (
    <button
      type="button"
      onClick={onOpen}
      className={cn(
        "flex w-full items-start gap-3 rounded-[16px] border px-3 py-2.5 text-left transition-[filter,background-color] duration-150 hover:brightness-110",
        done
          ? "border-white/6 bg-white/[0.03]"
          : crit
            ? "border-crit/20 bg-[linear-gradient(180deg,rgb(70_38_34/0.78),rgb(46_27_25/0.84))]"
            : "border-warn/20 bg-[linear-gradient(180deg,rgb(74_63_36/0.74),rgb(48_42_27/0.82))]"
      )}
    >
      <Bang tone={done ? "off" : crit ? "crit" : "warn"} className="mt-px" />
      <span className="min-w-0 flex-1">
        <span className={cn("block truncate text-[14.5px] leading-snug", done ? "text-ink-2" : "text-ink")}>{headline(i)}</span>
        <span className="mt-0.5 block truncate text-[12.5px] text-ink-3">
          {agoText(nowS, done ? (closedAt(i) ?? i.ts) : i.t_detect)} · {i.zone_name}
          {team && ` · ${team.id}`}
          <span className={stuck ? "text-crit" : i.status === "alocat" ? "text-warn" : undefined}> · {statusLabel(i.status)}</span>
        </span>
      </span>
      <CaretDownIcon weight="bold" className="mt-1 size-3.5 shrink-0 text-ink-2" aria-hidden />
    </button>
  )
}

/** fără alerte deschise: ce urmărește sistemul acum */
function Calm() {
  const cams = useStore((s) => s.cams)
  const camIds = useStore((s) => s.camIds)
  const teams = useStore((s) => s.teams)
  const audit = useStore((s) => s.audit)
  const mode = useStore((s) => s.mode)
  const live = camIds.map((id) => cams[id]).filter((c) => c?.status === "live")
  const tl = Object.values(teams)
  const free = tl.filter((t) => t.status === "liber").length
  const recent = audit.slice(0, 4)

  return (
    <div className="glass-inset mx-0.5 mb-1 px-3.5 py-3.5">
      <div className="flex items-start gap-3">
        <ShieldCheckIcon className="mt-0.5 size-5 shrink-0 text-go" aria-hidden />
        <div className="min-w-0">
          <div className="text-[15px] text-ink">Nicio alertă</div>
          <p className="mt-0.5 text-[12.5px] leading-snug text-ink-3">
            {live.length
              ? `${live.length} ${live.length === 1 ? "cameră urmărește" : "camere urmăresc"} mulțimea · ${free}/${tl.length} echipe libere`
              : mode === "live"
                ? "Nicio cameră live. Adăugați una din bara de sus"
                : "Nicio cameră conectată"}
          </p>
        </div>
      </div>
      {recent.length > 0 && (
        <ol className="mt-3 border-l border-white/15 pl-3">
          {recent.map((e, k) => (
            <li key={`${e.ts}-${k}`} className="grid grid-cols-[52px_1fr] gap-2 py-0.5 text-[12px] leading-snug">
              <time className="text-ink-3 tnum">{e.clock}</time>
              <span className="line-clamp-2 text-ink-2">{e.msg}</span>
            </li>
          ))}
        </ol>
      )}
    </div>
  )
}

/** prognoza: vârful din următoarea oră și mutarea recomandată a unui medic liber */
function ForecastRec() {
  const risk = useStore((s) => s.risk)
  const zones = useStore((s) => s.graph?.zones)
  const teams = useStore((s) => s.teams)
  const clock = useStore((s) => s.clock)
  const [busy, setBusy] = useState(false)
  const rec = risk?.recs?.[0]
  const steps = risk?.steps ?? Array.from({ length: 13 }, (_, k) => k * 5)

  // zona cu vârful cel mai mare în următoarea oră
  let peakZ: string | null = null
  let peak = 0
  let at = 0
  for (const [z, fc] of Object.entries(risk?.forecast ?? {})) {
    const m = Math.max(...fc)
    if (m > peak) {
      peak = m
      peakZ = z
      at = fc.indexOf(m)
    }
  }

  if (!risk || !zones) return <p className="px-2.5 pb-2 text-[12.5px] text-ink-3">Prognoza se calculează</p>

  const team = rec ? teams[rec.team] : undefined
  return (
    <div className="mx-0.5 rounded-[16px] border border-next/25 bg-[linear-gradient(180deg,rgb(38_62_58/0.6),rgb(24_38_36/0.7))] p-3">
      {peakZ && (
        <p className="text-[12.5px] text-ink-2">
          {peak < 1.2 ? "Risc scăzut în următoarea oră" : `Vârf ${at ? `la ${addMin(clock, steps[at])}` : "acum"} · ${zones[peakZ]?.name} · ${nf(peak)} cazuri / 15 min`}
        </p>
      )}
      <div className="mt-2.5 flex items-center gap-2 text-[14px] text-ink">
        <SparkleIcon className="size-3.5 text-next" aria-hidden />
        Recomandare
      </div>
      {rec ? (
        <>
          <p className="mt-0.5 pl-[22px] text-[12.5px] leading-snug text-ink-2">
            Mută {team ? `${ROLE[team.type]} ${rec.team}` : rec.team} spre {zones[rec.zone]?.name}. Pleacă acum, ajunge înainte de vârf · ETA {mmss(rec.eta_now)}
          </p>
          <div className="mt-3 pl-[22px]">
            <button
              type="button"
              disabled={busy}
              onClick={async () => {
                setBusy(true)
                try {
                  const r = await (await post(`/api/rec/${rec.id}`)).json()
                  if (r.ok) toast.success(`${rec.team} se mută spre ${zones[rec.zone]?.name}`)
                  else toast.error(`${rec.team} nu mai e liber. Recomandarea se recalculează`)
                } catch {
                  toast.error("Comanda nu a ajuns la server")
                }
                setBusy(false)
              }}
              className={PILL_PRIMARY}
            >
              Aprobă
            </button>
          </div>
        </>
      ) : (
        <p className="mt-0.5 pl-[22px] text-[12.5px] leading-snug text-ink-3">Acoperire bună: fiecare zonă cu risc are un medic la cel mult 2 minute</p>
      )}
    </div>
  )
}
