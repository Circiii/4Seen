import { useEffect, useRef, useState } from "react"
import { ArrowRight, Trash2, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useStore } from "@/lib/store"
import { ago, TYPE_LABEL, TYPE_TONE } from "@/lib/format"
import { LiveImg } from "./Cameras"

const KIND: Record<string, string> = { demo: "Clip demo", phone: "Telefon", webcam: "Camera laptopului", link: "Stream" }
const HIST = 120 // ultimele 2 minute, o valoare pe secundă

/** ce scoate sistemul dintr-o cameră: oameni, densitate, turbulență, sensul de mers, alerte */
export function CameraPanel({ id }: { id: string }) {
  const c = useStore((s) => s.cams[id])
  const zones = useStore((s) => s.graph!.zones)
  const incidents = useStore((s) => s.incidents)
  const setCamFocus = useStore((s) => s.setCamFocus)
  const setFocus = useStore((s) => s.setFocus)
  const hist = useHistory(id)
  if (!c) return null

  const live = c.status === "live"
  const n = c.count || c.persons
  const dens = c.density ?? 0
  const [densWord, densTone] = dens >= 4 ? ["periculoasă", "text-crit"] : dens >= 2 ? ["aglomerată", "text-warn"] : ["normală", "text-ink-2"]
  const turbHigh = c.turb >= 3
  const alerts = Object.values(incidents)
    .filter((i) => i.camera === id)
    .sort((a, b) => b.ts - a.ts)
    .slice(0, 6)
  const removable = c.kind && c.kind !== "demo"

  return (
    <section className="flex min-h-0 flex-1 flex-col overflow-y-auto" aria-label={`Camera ${id.toUpperCase()}`}>
      <header className="flex items-start gap-2 px-4 pt-3 pb-2">
        <div className="min-w-0">
          <h2 className="font-display text-[32px] leading-[0.9] uppercase">{id}</h2>
          <p className="mt-1 text-[13px] text-ink-2">
            {zones[c.zone]?.name}{" "}
            <span className="text-ink-3">
              · {c.kind === "demo" || !c.label ? KIND[c.kind ?? "demo"] : c.label}
              {live && ` · ${c.fps.toFixed(1)} cadre/s`}
            </span>
          </p>
        </div>
        <span className={`mt-1 ml-auto flex shrink-0 items-center gap-1.5 text-[12px] ${live ? "text-go" : "text-ink-3"}`}>
          <span className={`size-1.5 rounded-full ${live ? "bg-go" : "bg-ink-3"}`} />
          {live ? "Live" : c.status === "pauză" ? "Pauză" : "Fără semnal"}
        </span>
        <Button size="icon-sm" variant="ghost" onClick={() => setCamFocus(null)} aria-label="Închide datele camerei">
          <X />
        </Button>
      </header>

      <div className="mx-4 aspect-video overflow-hidden rounded-[10px] bg-s2 ring-1 ring-edge">
        <LiveImg id={id} alt={`Imaginea camerei ${id.toUpperCase()}`} className={`size-full object-cover ${live ? "" : "invisible"}`} />
      </div>

      <dl className="mx-4 mt-3 grid grid-cols-2 gap-px overflow-hidden rounded-[10px] bg-edge">
        <Stat k="Oameni în cadru" v={n ? String(n) : "0"} sub={c.count ? `${c.persons} urmăriți individual` : "urmăriți individual"} />
        <Stat k="Densitate" v={dens.toFixed(1)} unit="pers/m²" sub={densWord} tone={densTone} />
        <Stat k="Turbulență" v={`×${c.turb.toFixed(1)}`} sub={turbHigh ? "peste prag" : "sub prag (×3)"} tone={turbHigh ? "text-warn" : "text-ink-2"} />
        <Stat k="Sens de mers" v={<Flow deg={c.flow} />} sub={flowWord(c.flow)} />
      </dl>

      <div className="mx-4 mt-3">
        <div className="flex items-baseline justify-between text-[12px] text-ink-3">
          <span>Oameni în cadru, ultimele 2 minute</span>
          <span className="font-mono tnum">max {Math.max(0, ...hist)}</span>
        </div>
        <Spark data={hist} />
      </div>

      <div className="mx-4 mt-4 mb-4">
        <h3 className="text-[13px] font-semibold">Alerte de la această cameră</h3>
        {alerts.length === 0 ? (
          <p className="mt-1 text-[13px] text-ink-3">Niciuna. Căderile, conflictele, contra-fluxul și turbulența apar aici.</p>
        ) : (
          <ul className="mt-2 grid gap-1">
            {alerts.map((i) => (
              <li key={i.id}>
                <button
                  onClick={() => {
                    setCamFocus(null)
                    setFocus(i.id)
                  }}
                  className="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-[13px] hover:bg-s2"
                >
                  <span className={`size-2 rounded-full ${TYPE_TONE[i.type] === "crit" ? "bg-crit" : "bg-warn"}`} />
                  {TYPE_LABEL[i.type]}
                  <span className="text-ink-3">{i.status}</span>
                  <span className="ml-auto font-mono text-[12px] text-ink-3 tnum">{ago(i.ts)}</span>
                </button>
              </li>
            ))}
          </ul>
        )}
        {removable && (
          <Button
            variant="ghost"
            className="mt-4 gap-2 text-ink-2"
            onClick={async () => {
              await fetch(`/api/cams/${id}`, { method: "DELETE" })
              setCamFocus(null)
            }}
          >
            <Trash2 />
            Scoate camera
          </Button>
        )}
      </div>
    </section>
  )
}

function Stat({ k, v, unit, sub, tone = "text-ink-2" }: { k: string; v: React.ReactNode; unit?: string; sub: string; tone?: string }) {
  return (
    <div className="bg-s1 px-3 py-2.5">
      <dt className="text-[12px] text-ink-3">{k}</dt>
      <dd className="mt-1 flex items-baseline gap-1.5">
        <span className="font-display text-[30px] leading-none">{v}</span>
        {unit && <span className="text-[12px] text-ink-3">{unit}</span>}
      </dd>
      <dd className={`mt-0.5 text-[12px] ${tone}`}>{sub}</dd>
    </div>
  )
}

function Flow({ deg }: { deg?: number | null }) {
  if (deg == null) return <span className="text-ink-3">—</span>
  return <ArrowRight className="size-7" style={{ transform: `rotate(${deg}deg)` }} aria-hidden />
}

function flowWord(deg?: number | null) {
  if (deg == null) return "fără mișcare clară"
  const w = ["spre dreapta", "în jos, spre dreapta", "în jos", "în jos, spre stânga", "spre stânga", "în sus, spre stânga", "în sus", "în sus, spre dreapta"]
  return w[Math.round((((deg % 360) + 360) % 360) / 45) % 8]
}

/** istoricul numărului de oameni, ținut în browser cât e deschis panoul */
function useHistory(id: string) {
  const [hist, setHist] = useState<number[]>([])
  const ref = useRef<number[]>([])
  useEffect(() => {
    ref.current = []
    const t = setInterval(() => {
      const c = useStore.getState().cams[id]
      if (!c) return
      ref.current = [...ref.current, c.count || c.persons].slice(-HIST)
      setHist(ref.current)
    }, 1000)
    return () => clearInterval(t)
  }, [id])
  return hist
}

function Spark({ data }: { data: number[] }) {
  const W = 300
  const H = 56
  const max = Math.max(1, ...data)
  const pts = data.map((v, i) => `${(i / (HIST - 1)) * W},${H - 2 - (v / max) * (H - 6)}`).join(" ")
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="mt-1 h-14 w-full" preserveAspectRatio="none" role="img" aria-label="Evoluția numărului de oameni">
      <line x1="0" x2={W} y1={H - 1} y2={H - 1} stroke="rgb(255 255 255 / 0.09)" />
      {data.length > 1 && <polyline points={pts} fill="none" stroke="#fff" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />}
    </svg>
  )
}
