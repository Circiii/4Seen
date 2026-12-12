import type { ReactNode } from "react"
import { Digits } from "@/components/digits"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { useStore } from "@/lib/store"
import { mmss, nf } from "@/lib/format"

const KIND: Record<string, string> = { alert: "text-crit", warn: "text-warn", ok: "text-go", dispatch: "text-ink", info: "text-ink-3" }

export function AuditSheet({ children }: { children: ReactNode }) {
  const audit = useStore((s) => s.audit)
  const kpi = useStore((s) => s.kpi)
  const meta = useStore((s) => s.risk?.meta)

  return (
    <Sheet>
      <SheetTrigger asChild>{children}</SheetTrigger>
      <SheetContent className="flex w-[440px] flex-col gap-0 border-edge-2 bg-s1 p-0 sm:max-w-[440px]">
        <SheetHeader className="border-b border-edge p-4">
          <SheetTitle className="font-display text-[32px] font-normal uppercase">Jurnal</SheetTitle>
          <SheetDescription>Fiecare detecție, alocare și confirmare, cu ora exactă.</SheetDescription>
        </SheetHeader>

        <dl className="grid grid-cols-3 gap-px border-b border-edge bg-edge">
          <Kpi k="Detecție → echipă" v={kpi?.detect_to_assign == null ? "–" : kpi.detect_to_assign < 1 ? "<1 s" : `${Math.round(kpi.detect_to_assign)} s`} />
          <Kpi k="ETA mediu" v={mmss(kpi?.eta_mediu)} />
          <Kpi k="Câștig rută" v={kpi?.castig_ruta == null ? "–" : mmss(kpi.castig_ruta)} />
        </dl>

        <ScrollArea className="min-h-0 flex-1">
          <ol className="px-4 py-2">
            {audit.length === 0 && <li className="py-3 text-[13px] text-ink-3">Nimic încă. Simulează un incident.</li>}
            {audit.map((e, k) => (
              <li key={`${e.ts}-${k}`} className="flex gap-3 border-b border-edge py-2.5 text-[13px] last:border-0">
                <time className="shrink-0 font-mono text-[12px] text-ink-3 tnum">{e.clock}</time>
                <span className={KIND[e.kind] ?? "text-ink-2"}>{e.msg}</span>
              </li>
            ))}
          </ol>
        </ScrollArea>

        {meta?.n_train ? (
          <p className="border-t border-edge p-4 text-[12px] leading-relaxed text-ink-3">
            Model de risc: LightGBM (Poisson) pe {meta.n_train.toLocaleString("ro-RO")} rânduri sintetice, calibrate pe cifre publice. AUC{" "}
            {nf(meta.auc_model ?? 0, 2)} față de {nf(meta.auc_baseline ?? 0, 2)} pentru media pe oră. Harta e o schemă orientativă.
          </p>
        ) : null}
      </SheetContent>
    </Sheet>
  )
}

function Kpi({ k, v }: { k: string; v: string }) {
  return (
    <div className="bg-s1 px-4 py-3">
      <dt className="text-[12px] text-ink-3">{k}</dt>
      <dd className="mt-1 font-display text-[30px] leading-none">
        <Digits s={v} />
      </dd>
    </div>
  )
}
