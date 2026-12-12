import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react"
import { AnimatePresence, motion } from "motion/react"
import { BellRing, Cctv, Route as RouteIcon } from "lucide-react"
import { SiteMap } from "@/lib/sitemap"
import { useStore } from "@/lib/store"
import { ACK_WINDOW, mmss, ROLE, TYPE_HINT, TYPE_LABEL, TYPE_TONE } from "@/lib/format"
import { useNow } from "@/lib/hooks"
import type { Graph, Incident, Team } from "@/lib/types"

const TID = decodeURIComponent(location.pathname.split("/").filter(Boolean).pop() || "").toUpperCase()
const SITE = { x0: -20, y0: -10, x1: 720, y1: 430 }
const EASE = [0.16, 1, 0.3, 1] as const
const CTA: Record<string, [string, string]> = {
  alocat: ["preiau", "Preiau"],
  "în drum": ["ajuns", "Am ajuns"],
  "la fața locului": ["rezolvat", "Rezolvat"],
}
const STATUS_TXT: Record<string, string> = {
  liber: "liber",
  alocat: "alertă nouă",
  "în drum": "în drum",
  "la fața locului": "la fața locului",
  repoziționare: "se mută",
  offline: "fără conexiune",
}

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v))
const act = (a: string) => fetch(`/api/team/${TID}/${a}`, { method: "POST" }).catch(() => {})

function myInc(teams: Record<string, Team>, incs: Record<string, Incident>): Incident | null {
  const t = teams[TID]
  const a = t?.incident ? incs[t.incident] : undefined
  if (a && a.team === TID && a.status !== "rezolvat") return a
  return Object.values(incs).filter((i) => i.team === TID && i.status !== "rezolvat").sort((x, y) => y.ts - x.ts)[0] ?? null
}

function routePath(t: Team | undefined, i: Incident) {
  const p = t?.path || i.route?.path || []
  return t && t.status === "în drum" ? p.slice((t.leg_i || 0) + 1) : p
}

/** ETA și metri rămași, din poziția reală a echipei pe traseu */
function remaining(g: Graph, t: Team | undefined, i: Incident) {
  const r = i.route
  let secs = i.eta ?? null
  let m = r?.meters ?? null
  if (t && r && t.status === "în drum" && r.legs?.length) {
    const li = t.leg_i || 0
    let rs = 0, rm = 0
    if (li < r.legs.length) {
      const L = r.legs[li], a = g.nodes[L.a], b = g.nodes[L.b]
      if (a && b) {
        const f = clamp(Math.hypot(b.x - t.x, b.y - t.y) / (Math.hypot(b.x - a.x, b.y - a.y) || 1), 0, 1)
        rs = f * L.secs
        rm = f * L.m
        for (let k = li + 1; k < r.legs.length; k++) { rs += r.legs[k].secs; rm += r.legs[k].m }
      }
    }
    secs = rs * (r.secs && i.eta ? i.eta / r.secs : 1)
    m = rm
  }
  return { secs, m }
}

function buzz(p: number | number[]) {
  try {
    const ua = (navigator as Navigator & { userActivation?: { hasBeenActive: boolean } }).userActivation
    if (navigator.vibrate && (!ua || ua.hasBeenActive)) navigator.vibrate(p)
  } catch { /* fără vibrație */ }
}

let AC: AudioContext | null = null
function siren() {
  if (!AC) return
  try {
    for (let k = 0; k < 3; k++) {
      const o = AC.createOscillator(), g = AC.createGain()
      o.type = "square"; o.frequency.value = 990; o.connect(g); g.connect(AC.destination)
      const t0 = AC.currentTime + k * 0.35
      g.gain.setValueAtTime(0.18, t0); g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.25)
      o.start(t0); o.stop(t0 + 0.26)
    }
  } catch { /* fără sunet */ }
}

export function TeamApp() {
  const ready = useStore((s) => s.ready)
  const graph = useStore((s) => s.graph)
  const teams = useStore((s) => s.teams)
  const incs = useStore((s) => s.incidents)
  const risk = useStore((s) => s.risk)
  const online = useStore((s) => s.online)
  const nowS = useNow(1000)

  const svgRef = useRef<SVGSVGElement>(null)
  const sheetRef = useRef<HTMLElement>(null)
  const phoneRef = useRef<HTMLElement>(null)
  const mapRef = useRef<SiteMap | null>(null)
  const [armed, setArmed] = useState(false)
  const [flash, setFlash] = useState(0)
  const [busy, setBusy] = useState(false)
  const lastInc = useRef<string | null>(null)

  const t = teams[TID]
  const i = myInc(teams, incs)

  useEffect(() => {
    if (!graph) return
    const m = new SiteMap(svgRef.current!, graph, { viewBox: "-20 -10 740 440", par: "xMidYMin slice", compact: true })
    mapRef.current = m
    return () => m.destroy()
  }, [graph])

  useEffect(() => { mapRef.current?.setRisk(risk?.zones) }, [risk])

  // alertă nouă: contur roșu, vibrație, sirenă
  useEffect(() => {
    if (i && lastInc.current !== i.id) {
      lastInc.current = i.id
      setFlash((f) => f + 1)
      buzz([400, 150, 400, 150, 600])
      siren()
    }
    if (!i) lastInc.current = null
  }, [i])

  const here = i?.status === "la fața locului"
  useEffect(() => {
    const m = mapRef.current
    if (!m) return
    m.setTeams(teams, TID)
    m.setIncidents(i ? [i] : [], i?.id ?? null)
    if (!i || here || !t) m.setRoutes([])
    else m.setRoutes([{ path: routePath(t, i), start: [t.x, t.y], end: [i.x, i.y] }])
  }, [teams, i, t, here])

  // încadrăm echipa + traseul în zona rămasă liberă deasupra foii
  const vb = useRef<number[] | null>(null)
  const vbT = useRef<number[]>([0, 0, 0, 0])
  const raf = useRef(0)
  const frame = useCallback(() => {
    const phone = phoneRef.current, sheet = sheetRef.current, svg = svgRef.current
    if (!phone || !sheet || !svg || !graph) return
    const W = phone.clientWidth, H = phone.clientHeight
    if (!W || !H) return
    const top = 72, vis = Math.max(110, H - sheet.offsetHeight - top - 8)
    const pts: [number, number][] = []
    if (t) pts.push([t.x, t.y])
    if (i) {
      pts.push([i.x, i.y])
      if (t && !here) for (const n of routePath(t, i)) { const nd = graph.nodes[n]; if (nd) pts.push([nd.x, nd.y]) }
    }
    if (!pts.length) pts.push([350, 210])
    const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1])
    const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys), pad = i ? 46 : 0
    const bw = Math.max(x1 - x0 + 2 * pad, i ? 190 : 300), bh = Math.max(y1 - y0 + 2 * pad, i ? 140 : 300)
    const s = Math.min(W / bw, vis / bh), vw = W / s, vh = vis / s
    const fit = (c: number, a: number, b: number, v: number) => (v >= b - a ? (a + b) / 2 : clamp(c, a + v / 2, b - v / 2))
    const cx = fit((x0 + x1) / 2, SITE.x0, SITE.x1, vw), cy = fit((y0 + y1) / 2, SITE.y0, SITE.y1, vh)
    vbT.current = [cx - vw / 2, cy - vh / 2 - top / s, vw, H / s]
    const apply = () => svg.setAttribute("viewBox", vb.current!.map((v) => v.toFixed(1)).join(" "))
    if (!vb.current || document.hidden) { vb.current = vbT.current.slice(); apply(); return }
    if (raf.current) return
    let last = 0
    const ease = (ts: number) => {
      raf.current = 0
      const f = 1 - Math.exp(-Math.min(600, last ? ts - last : 16) / 130)
      last = ts
      let d = 0
      for (let k = 0; k < 4; k++) { const dv = vbT.current[k] - vb.current![k]; vb.current![k] += dv * f; d += Math.abs(dv) * (1 - f) }
      if (d < 0.4) vb.current = vbT.current.slice()
      else raf.current = requestAnimationFrame(ease)
      apply()
    }
    raf.current = requestAnimationFrame(ease)
  }, [graph, t, i, here])

  useLayoutEffect(() => { frame() })
  useEffect(() => {
    const ro = new ResizeObserver(() => frame())
    if (sheetRef.current) ro.observe(sheetRef.current)
    addEventListener("resize", frame)
    return () => { ro.disconnect(); removeEventListener("resize", frame) }
  }, [frame])

  const arm = () => {
    if (armed) return
    try { AC = AC || new AudioContext(); AC.resume?.() } catch { /* */ }
    setArmed(true)
    buzz(80)
  }
  useEffect(() => {
    const h = () => { try { AC = AC || new AudioContext(); AC.resume?.() } catch { /* */ } }
    addEventListener("pointerdown", h, { once: true })
    return () => removeEventListener("pointerdown", h)
  }, [])

  const status = !online ? "offline" : t?.status ?? "liber"
  const tone = i ? TYPE_TONE[i.type] : "crit"
  const toneCls = tone === "crit" ? "text-crit" : "text-warn"
  const rem = i && graph ? remaining(graph, t, i) : { secs: null, m: null }
  const gain = i && i.naive_eta && i.eta != null ? i.naive_eta - i.eta : 0
  const [action, label] = i ? CTA[i.status] ?? CTA.alocat : ["", ""]
  const ackLeft = i?.status === "alocat" && i.t_assign ? Math.max(0, ACK_WINDOW - (nowS - i.t_assign)) : null

  return (
    <div className="flex h-dvh items-center justify-center bg-bp-bg">
      <main
        ref={phoneRef}
        className="relative h-dvh w-full max-w-[440px] overflow-hidden bg-bp-bg select-none sm:h-[min(calc(100dvh-40px),900px)] sm:rounded-2xl sm:border sm:border-edge-2"
      >
        <svg ref={svgRef} className="absolute inset-0 size-full" aria-hidden="true" />

        <div className="absolute top-[calc(14px+env(safe-area-inset-top))] left-1/2 z-10 flex h-10 -translate-x-1/2 items-center gap-2.5 rounded-full border border-edge-2 bg-bp-bg/90 px-4 whitespace-nowrap backdrop-blur">
          <span className="font-mono text-[13px] font-semibold">{TID || "–"}</span>
          <span className="text-[14px] text-ink-2">{t ? ROLE[t.type] : "Echipă"}</span>
          <span className="h-3.5 w-px bg-edge-2" />
          <span className="flex items-center gap-1.5 text-[13px]">
            <span
              className={`size-2 rounded-full ${
                status === "offline" ? "bg-ink-3" : status === "alocat" ? "animate-pulse bg-crit" : status === "liber" ? "bg-ink-2" : "bg-go"
              }`}
            />
            <span className={status === "liber" || status === "offline" ? "text-ink-2" : "text-ink"}>{STATUS_TXT[status] ?? status}</span>
          </span>
        </div>

        <motion.section
          ref={sheetRef}
          layout
          transition={{ duration: 0.35, ease: EASE }}
          className="absolute inset-x-0 bottom-0 z-10 rounded-t-2xl border border-b-0 border-edge-2 bg-s1 px-5 pt-3 pb-[calc(16px+env(safe-area-inset-bottom))]"
        >
          <div className="mx-auto mb-3 h-1 w-9 rounded-full bg-s3" />
          <AnimatePresence mode="wait" initial={false}>
            {!ready || !i ? (
              <motion.div
                key="idle"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                transition={{ duration: 0.25, ease: EASE }}
                className="flex flex-col gap-4 pb-1"
              >
                <div>
                  <div className="font-display text-[34px] leading-none font-bold uppercase">Liber</div>
                  <p className="mt-2 text-[15px] text-ink-2">Alertele apar aici, cu locul exact și drumul cel mai rapid.</p>
                </div>
                {!armed && (
                  <button
                    onClick={arm}
                    className="flex h-14 items-center justify-center gap-2 rounded-xl border border-edge-2 bg-s2 text-[16px] font-semibold active:scale-[0.98]"
                  >
                    <BellRing className="size-5" />
                    Activează sunetul și vibrația
                  </button>
                )}
              </motion.div>
            ) : (
              <motion.div
                key={i.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                transition={{ duration: 0.35, ease: EASE }}
                className="flex flex-col gap-3"
              >
                <div>
                  <h1 className={`font-display text-[40px] leading-[0.9] font-bold uppercase ${toneCls}`}>{TYPE_LABEL[i.type]}</h1>
                  <p className="mt-2 truncate text-[16px] font-medium">{i.zone_name}</p>
                  <p className="text-[13px] text-ink-3">{TYPE_HINT[i.type]}</p>
                </div>

                <div className="relative aspect-video overflow-hidden rounded-xl border border-edge bg-s2 [@media(max-height:880px)]:aspect-[2/1] [@media(max-height:720px)]:aspect-[21/9]">
                  {i.clip ? (
                    <video key={i.clip} src={i.clip} poster={i.thumb} autoPlay muted loop playsInline className="absolute inset-0 size-full object-cover" />
                  ) : i.thumb ? (
                    <img src={i.thumb} alt="" className="absolute inset-0 size-full object-cover" />
                  ) : (
                    <div className="absolute inset-0 grid place-items-center px-6 text-center text-[13px] text-ink-3">
                      {i.clip_note ? i.clip_note.charAt(0).toUpperCase() + i.clip_note.slice(1) : "Se pregătește clipul"}
                    </div>
                  )}
                  {i.camera && (
                    <span className="absolute top-2 left-2 flex h-6 items-center gap-1 rounded-md bg-bp-bg/80 px-2 font-mono text-[11px] backdrop-blur">
                      <Cctv className="size-3.5" />
                      {i.camera.toUpperCase()}
                    </span>
                  )}
                </div>
                {i.caption && <p className="text-[14px] leading-snug">„{i.caption}”</p>}

                {here ? (
                  <div className="font-display text-[34px] leading-none font-bold text-go uppercase">Ai ajuns</div>
                ) : (
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-2">
                    <span className="font-display text-[68px] leading-[0.85] font-semibold tnum">{mmss(rem.secs)}</span>
                    {rem.m != null && <span className="font-mono text-[18px] text-ink-2 tnum">{Math.round(rem.m)} m</span>}
                    {gain > 10 && (
                      <span className="flex basis-full items-center gap-1.5 text-[13px] text-go">
                        <RouteIcon className="size-4" />
                        Cu {mmss(gain)} mai repede decât prin mulțime
                      </span>
                    )}
                  </div>
                )}

                {ackLeft != null && (
                  <div>
                    <div className="flex justify-between text-[12px] text-ink-2">
                      <span>Confirmă sau trece la următoarea echipă</span>
                      <span className="font-mono tnum">{mmss(ackLeft)}</span>
                    </div>
                    <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-s3">
                      <div className="h-full bg-warn transition-[width] duration-1000 ease-linear" style={{ width: `${(ackLeft / ACK_WINDOW) * 100}%` }} />
                    </div>
                  </div>
                )}

                <button
                  disabled={busy}
                  onClick={() => {
                    setBusy(true)
                    setTimeout(() => setBusy(false), 1200)
                    buzz(30)
                    act(action)
                  }}
                  className="h-16 rounded-xl bg-go font-display text-[24px] font-bold tracking-[0.04em] text-black uppercase transition-transform hover:bg-go-hi active:scale-[0.98] disabled:opacity-60"
                >
                  {label}
                </button>
                {action === "preiau" && (
                  <button onClick={() => act("refuz")} className="-mt-1 h-10 self-center rounded-full px-6 text-[15px] text-ink-2 active:bg-s2">
                    Nu pot
                  </button>
                )}
                <p className="text-center text-[11px] text-ink-3">Fețe pixelate. Clipul se șterge automat.</p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.section>

        <AnimatePresence>
          {flash > 0 && (
            <motion.div
              key={flash}
              className="pointer-events-none absolute inset-0 z-20 rounded-[inherit] border-4 border-crit"
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 1, 0.1, 1, 0.1, 0.9, 0] }}
              transition={{ duration: 1.4, ease: "easeOut" }}
            />
          )}
        </AnimatePresence>
      </main>
    </div>
  )
}
