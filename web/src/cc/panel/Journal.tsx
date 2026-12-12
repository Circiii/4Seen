import { useMemo, useState, type ReactNode } from "react"
import NumberFlow from "@number-flow/react"
import { ArrowUpRightIcon, DownloadSimpleIcon } from "@phosphor-icons/react"
import { cn } from "@/lib/utils"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Segmented } from "@/components/segmented"
import { useStore } from "@/lib/store"
import { mmss, nf } from "@/lib/format"
import type { AuditEntry } from "@/lib/types"
import { NoteInput, Scroll } from "./bits"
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

type Entry = AuditEntry & { id?: number }

/** jurnalul evenimentelor: fiecare detecție, alocare și confirmare, cu ora exactă; doar se adaugă, nu se editează */
export function JournalSheet({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false)
  const [filter, setFilter] = useState<Filter>("all")
  // jurnalul complet de pe server (la deschidere); în store sunt doar ultimele intrări
  const [full, setFull] = useState<Entry[] | null>(null)
  const audit = useStore((s) => s.audit) as Entry[]
  const kpi = useStore((s) => s.kpi)
  const meta = useStore((s) => s.risk?.meta)
  const rows = useMemo(() => {
    let all: Entry[] = audit
    if (full?.length) {
      const top = full[0].id ?? 0
      all = [...audit.filter((e) => (e.id ?? 0) > top), ...full]
    }
    return all.filter((e) => IN[filter](e.kind))
  }, [audit, full, filter])

  const onOpenChange = async (o: boolean) => {
    setOpen(o)
    if (!o) return
    try {
      const r = await fetch("/api/log")
      if (r.ok) {
        const j = await r.json()
        if (Array.isArray(j.entries)) setFull([...j.entries].reverse())
      }
    } catch {
      // server fără /api/log: rămânem la intrările din store
    }
  }

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetTrigger asChild>{children}</SheetTrigger>
      <SheetContent onOpenAutoFocus={(e) => e.preventDefault()} className="flex flex-col gap-0 border-edge-2 bg-s1 p-0 data-[side=right]:w-[480px] data-[side=right]:sm:max-w-[480px]">
        <SheetHeader className="gap-1 border-b border-edge px-5 pt-5 pb-4">
          <SheetTitle className="font-display text-[32px] leading-none font-normal uppercase">Jurnal</SheetTitle>
          <SheetDescription className="text-[13px] text-ink-3">Fiecare detecție, alocare și confirmare, cu ora exactă. Intrările nu se modifică.</SheetDescription>
        </SheetHeader>

        <dl className="grid grid-cols-3 divide-x divide-edge border-b border-edge">
          <Kpi k="Până la alocare">
            {kpi?.detect_to_assign == null ? "–" : kpi.detect_to_assign < 1 ? "<1 s" : <NumberFlow value={Math.round(kpi.detect_to_assign)} suffix=" s" />}
          </Kpi>
          <Kpi k="ETA mediu">{mmss(kpi?.eta_mediu)}</Kpi>
          <Kpi k="Câștig rută">{kpi?.castig_ruta == null ? "–" : mmss(kpi.castig_ruta)}</Kpi>
        </dl>

        <div className="flex items-center justify-between px-5 py-2.5">
          <Segmented
            label="Filtru"
            value={filter}
            onChange={setFilter}
            className="h-7"
            options={[
              { value: "all", label: "Toate" },
              { value: "alerts", label: "Alerte" },
              { value: "ops", label: "Dispecerat" },
            ]}
          />
          <span className="flex items-center gap-3 text-[12px] whitespace-nowrap text-ink-3 tnum">
            {rows.length} intrări
            <a
              href="/api/log.csv"
              download
              className="flex h-7 items-center gap-1 rounded-[6px] px-1.5 font-semibold text-ink-2 transition-colors duration-150 hover:bg-s2 hover:text-ink"
            >
              <DownloadSimpleIcon weight="bold" className="size-3.5" />
              CSV
            </a>
          </span>
        </div>

        <div className="grid grid-cols-[64px_88px_1fr] gap-3 border-y border-edge px-5 py-1.5 text-[11.5px] font-semibold text-ink-3">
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
                <li key={e.id ?? `${e.ts}-${k}`} className="grid grid-cols-[64px_88px_1fr] gap-3 border-b border-edge px-5 py-2 text-[12.5px] leading-snug">
                  <time className="text-ink-3 tnum">{e.clock}</time>
                  <span className="flex items-center gap-1.5 self-start pt-px text-[12px] text-ink-2">
                    <span className={cn("size-1.5 shrink-0 rounded-[2px]", kind.dot)} />
                    {kind.label}
                  </span>
                  <span className={kind.text}>
                    {e.msg}
                    {e.ref && (
                      <button
                        type="button"
                        onClick={() => {
                          setOpen(false)
                          openIncident(e.ref!)
                        }}
                        className="ml-1.5 inline-flex items-center gap-0.5 rounded-[4px] px-1 text-[11.5px] font-semibold text-ink-3 tnum transition-colors duration-150 hover:bg-s2 hover:text-ink"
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

        <div className="border-t border-edge px-5 py-3">
          <NoteInput />
        </div>

        {meta?.n_train ? (
          <p className="border-t border-edge px-5 py-3 text-[11.5px] leading-relaxed text-ink-3">
            Model de risc: LightGBM (Poisson) pe {meta.n_train.toLocaleString("ro-RO")} rânduri sintetice, calibrate pe cifre publice. AUC{" "}
            {nf(meta.auc_model ?? 0, 2)} față de {nf(meta.auc_baseline ?? 0, 2)} pentru media pe oră. Harta e o schemă orientativă.
          </p>
        ) : null}
      </SheetContent>
    </Sheet>
  )
}

function Kpi({ k, children }: { k: string; children: ReactNode }) {
  return (
    <div className="px-5 py-3">
      <dt className="truncate text-[11.5px] text-ink-3">{k}</dt>
      <dd className="mt-1 font-display text-[30px] leading-none tnum">{children}</dd>
    </div>
  )
}
