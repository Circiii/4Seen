import { useEffect, useMemo, useState, type ReactElement, type ReactNode } from "react"
import { Slot } from "radix-ui"
import NumberFlow from "@number-flow/react"
import { ArrowUpRightIcon, DownloadSimpleIcon, XIcon } from "@phosphor-icons/react"
import { cn } from "@/lib/utils"
import AnimatedTabs from "@/components/ui/animated-tabs"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import { useStore } from "@/lib/store"
import { mmss, nf } from "@/lib/format"
import type { AuditEntry } from "@/lib/types"
import { useUI } from "@/cc/ui"
import { NoteInput, RoundButton, Scroll } from "./bits"
import { openIncident } from "./lib"

const KIND: Record<string, { label: string; dot: string; text: string }> = {
  alert: { label: "Alertă", dot: "bg-crit", text: "text-ink" },
  warn: { label: "Atenție", dot: "bg-warn", text: "text-warn" },
  dispatch: { label: "Alocare", dot: "bg-ink", text: "text-ink" },
  ok: { label: "Confirmat", dot: "bg-go", text: "text-ink-2" },
  note: { label: "Notă", dot: "bg-ink-2", text: "text-ink" },
  info: { label: "Sistem", dot: "bg-ink-3", text: "text-ink-3" },
}

type Filter = "all" | "alerts" | "ops"
const IN: Record<Filter, (k: string) => boolean> = {
  all: () => true,
  alerts: (k) => k === "alert" || k === "warn",
  ops: (k) => k === "dispatch" || k === "ok" || k === "note",
}

/** un buton care deschide jurnalul (pentru bara de sus); jurnalul însuși e `Journal`, montat o singură dată */
export function JournalSheet({ children }: { children: ReactElement }) {
  const setJournal = useUI((s) => s.setJournal)
  return <Slot.Root onClick={() => setJournal(true)}>{children}</Slot.Root>
}

/** jurnalul evenimentelor: fiecare detecție, alocare și confirmare, cu ora exactă; doar se adaugă, nu se editează */
export function Journal() {
  const open = useUI((s) => s.journal)
  const setJournal = useUI((s) => s.setJournal)
  const [filter, setFilter] = useState<Filter>("all")
  // jurnalul complet de pe server (la deschidere); în store sunt doar ultimele intrări
  const [full, setFull] = useState<AuditEntry[] | null>(null)
  const audit = useStore((s) => s.audit)
  const kpi = useStore((s) => s.kpi)
  const meta = useStore((s) => s.risk?.meta)

  useEffect(() => {
    if (!open) return
    let alive = true
    fetch("/api/log")
      .then((r) => (r.ok ? r.json() : null))
      .then((j) => {
        if (alive && Array.isArray(j?.entries)) setFull([...j.entries].reverse())
      })
      .catch(() => {
        // server fără /api/log: rămânem la intrările din store
      })
    return () => {
      alive = false
    }
  }, [open])

  const rows = useMemo(() => {
    let all = audit
    if (full?.length) {
      const top = full[0].id ?? 0
      all = [...audit.filter((e) => (e.id ?? 0) > top), ...full]
    }
    return all.filter((e) => IN[filter](e.kind))
  }, [audit, full, filter])

  return (
    <Sheet open={open} onOpenChange={setJournal}>
      <SheetContent
        showCloseButton={false}
        onOpenAutoFocus={(e) => e.preventDefault()}
        className="glass gap-0 overflow-hidden border-0 p-0 text-ink duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] data-closed:duration-200 data-[side=right]:inset-y-4 data-[side=right]:right-4 data-[side=right]:h-auto data-[side=right]:w-[min(480px,calc(100vw-2rem))] data-[side=right]:border-l-0 data-[side=right]:sm:max-w-[480px]"
      >
        <SheetHeader className="flex-row items-start gap-3 px-5 pt-5 pb-4">
          <div className="min-w-0 flex-1">
            <SheetTitle className="text-[30px] leading-none font-light text-ink">Jurnal</SheetTitle>
            <SheetDescription className="mt-2 text-[12.5px] leading-snug text-ink-3">
              Fiecare detecție, alocare și confirmare, cu ora exactă. Intrările nu se modifică
            </SheetDescription>
          </div>
          <RoundButton label="Închide jurnalul" onClick={() => setJournal(false)}>
            <XIcon weight="bold" className="size-3.5" />
          </RoundButton>
        </SheetHeader>

        <dl className="glass-inset mx-4 grid grid-cols-3 divide-x divide-white/8">
          <Kpi k="Până la alocare">
            {kpi?.detect_to_assign == null ? "–" : kpi.detect_to_assign < 1 ? "<1 s" : <NumberFlow value={Math.round(kpi.detect_to_assign)} suffix=" s" />}
          </Kpi>
          <Kpi k="ETA mediu">{mmss(kpi?.eta_mediu)}</Kpi>
          <Kpi k="Câștig rută">{kpi?.castig_ruta == null ? "–" : mmss(kpi.castig_ruta)}</Kpi>
        </dl>

        <div className="flex items-center justify-between gap-3 px-4 pt-4 pb-3">
          <AnimatedTabs
            variant="segment"
            aria-label="Filtru"
            activeTab={filter}
            onChange={setFilter}
            tabClassName="px-3 py-1 text-[12.5px]"
            tabs={[
              { id: "all", label: "Toate" },
              { id: "alerts", label: "Alerte" },
              { id: "ops", label: "Dispecerat" },
            ]}
          />
          <span className="flex items-center gap-2 text-[12.5px] whitespace-nowrap text-ink-3 tnum">
            {rows.length} intrări
            <a
              href="/api/log.csv"
              download
              className="glass-pill flex h-8 items-center gap-1.5 px-3 text-ink-2 transition-colors duration-150 hover:text-ink"
            >
              <DownloadSimpleIcon className="size-3.5" aria-hidden />
              CSV
            </a>
          </span>
        </div>

        <div className="grid grid-cols-[60px_84px_1fr] gap-3 border-y border-white/8 px-5 py-1.5 text-[11.5px] text-ink-3">
          <span>Ora</span>
          <span>Tip</span>
          <span>Eveniment</span>
        </div>
        <Scroll>
          <ol>
            {rows.length === 0 && <li className="px-5 py-4 text-[13px] text-ink-3">Nicio intrare</li>}
            {rows.map((e, k) => {
              const kind = KIND[e.kind] ?? KIND.info
              return (
                <li key={e.id ?? `${e.ts}-${k}`} className="grid grid-cols-[60px_84px_1fr] gap-3 border-b border-white/6 px-5 py-2 text-[12.5px] leading-snug">
                  <time className="text-ink-3 tnum">{e.clock}</time>
                  <span className="flex items-center gap-1.5 self-start pt-px text-[12px] text-ink-2">
                    <span className={cn("size-1.5 shrink-0 rounded-full", kind.dot)} />
                    {kind.label}
                  </span>
                  <span className={kind.text}>
                    {e.msg}
                    {e.ref && (
                      <button
                        type="button"
                        onClick={() => {
                          setJournal(false)
                          openIncident(e.ref!)
                        }}
                        className="ml-1.5 inline-flex items-center gap-0.5 rounded-full px-1.5 text-[11.5px] text-ink-3 tnum transition-colors duration-150 hover:bg-white/8 hover:text-ink"
                      >
                        #{e.ref}
                        <ArrowUpRightIcon weight="bold" className="size-3" />
                      </button>
                    )}
                  </span>
                </li>
              )
            })}
          </ol>
        </Scroll>

        <div className="border-t border-white/8 px-4 py-3">
          <NoteInput />
        </div>

        {meta?.n_train ? (
          <p className="border-t border-white/8 px-5 py-3 text-[11.5px] leading-relaxed text-ink-3">
            Model de risc: LightGBM (Poisson) pe {meta.n_train.toLocaleString("ro-RO")} rânduri sintetice, calibrate pe cifre publice. AUC{" "}
            {nf(meta.auc_model ?? 0, 2)} față de {nf(meta.auc_baseline ?? 0, 2)} pentru media pe oră. Harta e o schemă orientativă
          </p>
        ) : null}
      </SheetContent>
    </Sheet>
  )
}

function Kpi({ k, children }: { k: string; children: ReactNode }) {
  return (
    <div className="min-w-0 px-4 py-3">
      <dt className="truncate text-[12px] text-ink-3">{k}</dt>
      <dd className="mt-1.5 text-[26px] leading-none font-light text-ink tnum">{children}</dd>
    </div>
  )
}
