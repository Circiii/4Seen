import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react"
import { AnimatePresence, motion } from "motion/react"
import { BellRing, Check, CctvOff, CircleAlert, MapPin, WifiOff } from "lucide-react"
import { SiteMap } from "@/lib/sitemap"
import { useStore } from "@/lib/store"
import { ACK_WINDOW, ago, mmss, ROLE, TYPE_HINT, TYPE_LABEL, TYPE_TONE } from "@/lib/format"
import { useNow } from "@/lib/hooks"
import type { Graph, Incident, IncStatus, Team } from "@/lib/types"

// /echipa/M1 în producție; ?t=M1 pe serverul de dezvoltare
const TID = (
  new URLSearchParams(location.search).get("t") ||
  decodeURIComponent(location.pathname.split("/").filter(Boolean).pop() || "")
).toUpperCase()
const SITE = { x0: -20, y0: -10, x1: 720, y1: 430 }
const EASE = [0.16, 1, 0.3, 1] as const

/** acțiunea următoare pentru fiecare stare: endpoint + text pe buton */
const NEXT: Partial<Record<IncStatus, [string, string]>> = {
  alocat: ["preiau", "Preiau"],
  "în drum": ["ajuns", "Am ajuns"],
  "la fața locului": ["rezolvat", "Rezolvat"],
}
const STATUS: Partial<Record<IncStatus, string>> = {
  alocat: "Alertă nouă",
  "în drum": "În drum",
  "la fața locului": "La fața locului",
}

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v))
/** trimite acțiunea și spune dacă serverul a primit-o; fără răspuns în 6 s o considerăm netrimisă */
const act = (a: string) =>
  fetch(`/api/team/${TID}/${a}`, { method: "POST", signal: AbortSignal.timeout?.(6000) })
    .then(async (r) => r.ok && (await r.json().catch(() => ({}))).ok !== false)
    .catch(() => false)

/** pașii unei alerte, ca echipa să vadă unde se află */
const STEPS: [IncStatus, string][] = [
  ["alocat", "Alocat"],
  ["în drum", "În drum"],
  ["la fața locului", "Pe loc"],
  ["rezolvat", "Rezolvat"],
]

function Steps({ status, tone }: { status: IncStatus; tone: string }) {
  const at = Math.max(0, STEPS.findIndex(([k]) => k === status))
  return (
    <ol className="grid grid-cols-4 gap-1.5" aria-label="Pașii alertei">
      {STEPS.map(([k, label], n) => (
        <li key={k} aria-current={n === at ? "step" : undefined} className="flex flex-col gap-1.5">
          <span className={`h-1 rounded-full ${n < at ? "bg-go/60" : n === at ? (at === 0 ? tone : "bg-go") : "bg-s3"}`} />
          <span className={`text-[12px] font-semibold ${n === at ? "text-ink" : n < at ? "text-ink-2" : "text-ink-3"}`}>{label}</span>
        </li>
      ))}
    </ol>
  )
}
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)

/** cifre cu lățime fixă, ca timpul să nu sară când se schimbă (League Gothic nu are tnum) */
function Digits({ s }: { s: string }) {
  return [...s].map((c, k) => (
    <span key={k} className={c === ":" ? "team-digit colon" : /\d/.test(c) ? "team-digit" : undefined}>
      {c}
    </span>
  ))
}

function myInc(teams: Record<string, Team>, incs: Record<string, Incident>): Incident | null {
  const t = teams[TID]
  const a = t?.incident ? incs[t.incident] : undefined
  if (a && a.team === TID && a.status !== "rezolvat") return a
  return Object.values(incs).filter((i) => i.team === TID && i.status !== "rezolvat").sort((x, y) => y.ts - x.ts)[0] ?? null
}

/** nodurile rămase din traseul echipei (spre incident sau spre noul post) */
function routePath(t: Team | undefined, i: Incident | null) {
  const p = t?.path || i?.route?.path || []
  return t && (t.status === "în drum" || t.status === "repoziționare") ? p.slice((t.leg_i || 0) + 1) : p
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
  const headRef = useRef<HTMLElement>(null)
  const phoneRef = useRef<HTMLElement>(null)
  const mapRef = useRef<SiteMap | null>(null)
  const [armed, setArmed] = useState(false)
  const [flash, setFlash] = useState(0)
  const [busy, setBusy] = useState(false)
  const [failed, setFailed] = useState(false)
  const [done, setDone] = useState<{ id: string; at: number } | null>(null)
  const lastInc = useRef<string | null>(null)

  const t = teams[TID]
  const i = myInc(teams, incs)
  const moving = !i && t?.status === "repoziționare"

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
    if (i && t && !here) m.setRoutes([{ path: routePath(t, i), start: [t.x, t.y], end: [i.x, i.y] }])
    else if (moving && t?.path) m.setRoutes([{ path: routePath(t, null), start: [t.x, t.y] }])
    else m.setRoutes([])
  }, [teams, i, t, here, moving])

  // încadrăm echipa + traseul în zona de hartă rămasă între antet și foaie
  const vb = useRef<number[] | null>(null)
  const vbT = useRef<number[]>([0, 0, 0, 0])
  const raf = useRef(0)
  const frame = useCallback(() => {
    const phone = phoneRef.current, sheet = sheetRef.current, head = headRef.current, svg = svgRef.current
    if (!phone || !sheet || !head || !svg || !graph) return
    const W = phone.clientWidth, H = phone.clientHeight
    if (!W || !H) return
    const top = head.offsetHeight, vis = Math.max(110, H - sheet.offsetHeight - top)
    const pts: [number, number][] = []
    if (t) pts.push([t.x, t.y])
    if (i) pts.push([i.x, i.y])
    if (t && ((i && !here) || moving)) for (const n of routePath(t, i)) { const nd = graph.nodes[n]; if (nd) pts.push([nd.x, nd.y]) }
    if (!pts.length) pts.push([350, 210])
    const focus = pts.length > 1
    const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1])
    const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys), pad = focus ? 40 : 0
    const bw = Math.max(x1 - x0 + 2 * pad, focus ? 190 : 300), bh = Math.max(y1 - y0 + 2 * pad, focus ? 140 : 300)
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
  }, [graph, t, i, here, moving])

  useLayoutEffect(() => { frame() })
  useEffect(() => {
    const ro = new ResizeObserver(() => frame())
    if (sheetRef.current) ro.observe(sheetRef.current)
    addEventListener("resize", frame)
    return () => { ro.disconnect(); removeEventListener("resize", frame) }
  }, [frame])

  async function send(a: string) {
    if (busy) return
    const id = i?.id
    setBusy(true)
    setFailed(false)
    buzz(30)
    const ok = await act(a)
    setBusy(false)
    if (!ok) {
      setFailed(true)
      buzz([60, 60, 60])
      return
    }
    if (a === "rezolvat" && id) setDone({ id, at: Date.now() })
  }
  useEffect(() => setFailed(false), [i?.id, i?.status])
  useEffect(() => {
    if (!done) return
    const k = setTimeout(() => setDone(null), 10000)
    return () => clearTimeout(k)
  }, [done])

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

  const tone = i ? TYPE_TONE[i.type] : "crit"
  const rem = i && graph ? remaining(graph, t, i) : { secs: null, m: null }
  const gain = i && i.naive_eta && i.eta != null ? i.naive_eta - i.eta : 0
  // ruta schimbată pe drum (incident nou pe traseu sau aglomerație): arătată un minut și jumătate
  const lastRr = i?.reroutes?.length ? i.reroutes[i.reroutes.length - 1] : null
  const rerouted = lastRr && nowS - lastRr.ts < 90 ? lastRr : null
  const [action, label] = i ? NEXT[i.status] ?? NEXT.alocat! : ["", ""]
  const ackLeft = i?.status === "alocat" && i.t_assign ? Math.max(0, ACK_WINDOW - (nowS - i.t_assign)) : null
  const post = t && graph?.nodes[t.node]?.name
  const dest = moving && t?.path?.length ? graph?.nodes[t.path[t.path.length - 1]]?.name : null

  const toneText = tone === "crit" ? "text-crit" : "text-warn"
  const statusText = i?.status === "alocat" ? toneText : "text-go"

  return (
    <div className="team-app flex h-dvh items-center justify-center bg-bp-bg">
      <main
        ref={phoneRef}
        className="relative h-dvh w-full max-w-[440px] overflow-hidden bg-bp-bg select-none sm:h-[min(calc(100dvh-40px),900px)] sm:rounded-2xl sm:border sm:border-edge-2"
      >
        <svg ref={svgRef} className="absolute inset-0 size-full" aria-hidden="true" />

        <header
          ref={headRef}
          className="absolute inset-x-0 top-0 z-10 flex h-[calc(52px+env(safe-area-inset-top))] items-center gap-2 border-b border-edge bg-bp-bg px-4 pt-[env(safe-area-inset-top)]"
        >
          <span className="team-title text-[26px] leading-none">{TID || "–"}</span>
          <span className="text-[14px] font-semibold">{t ? ROLE[t.type] : "Echipă"}</span>
          <span className="ml-auto flex items-center gap-1.5 text-[13px]">
            {online ? (
              <>
                <span className="size-1.5 rounded-full bg-go" />
                <span className="text-ink-2">Conectat</span>
              </>
            ) : (
              <>
                <WifiOff className="size-4 text-ink-2" />
                <span>Fără conexiune</span>
              </>
            )}
          </span>
        </header>

        <motion.section
          ref={sheetRef}
          layout
          transition={{ duration: 0.35, ease: EASE }}
          className="absolute inset-x-0 bottom-0 z-10 max-h-[calc(100%-52px-env(safe-area-inset-top))] overflow-y-auto rounded-t-[16px] border-t border-edge-2 bg-s1 px-4 pt-4 pb-[calc(16px+env(safe-area-inset-bottom))]"
        >
          <AnimatePresence mode="wait" initial={false}>
            {!ready || !t || !i ? (
              <motion.div
                key="idle"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 6 }}
                transition={{ duration: 0.22, ease: EASE }}
                className="flex flex-col gap-4"
              >
                <div>
                  <div className="flex items-center gap-2.5">
                    <span className={`size-2.5 shrink-0 rounded-full ${!ready || !t ? "bg-ink-3" : moving ? "bg-next" : "bg-go"}`} />
                    <h1 className="team-title text-[40px] leading-[0.9]">
                      {!ready ? "Se conectează" : !t ? "Echipă necunoscută" : moving ? "Te muți" : "Liber"}
                    </h1>
                    {ready && post && !moving && (
                      <span className="ml-auto flex min-w-0 items-center gap-1 text-[13px] text-ink-2">
                        <MapPin className="size-3.5 shrink-0" />
                        <span className="truncate">{post}</span>
                      </span>
                    )}
                  </div>
                  <p className="mt-2 text-[14px] leading-snug text-ink-2">
                    {!ready
                      ? "Se încarcă harta și echipa."
                      : !t
                        ? `Nu există echipa ${TID || "din link"}. Deschide linkul primit de la dispecer.`
                        : moving
                          ? <>Spre <span className="text-ink">{dest ?? "noul post"}</span>. Prognoza arată un vârf de cazuri acolo.</>
                          : "Alertele apar aici, cu locul exact și drumul cel mai rapid."}
                  </p>
                </div>
                {ready && t && done && !moving && (
                  <p className="flex items-center gap-2.5 rounded-[12px] border border-go/30 bg-go/10 px-3.5 py-3 text-[14px] font-semibold">
                    <Check className="size-5 shrink-0 text-go" />
                    <span>
                      Alerta <span className="tnum">{done.id}</span> e închisă. Mulțumim!
                    </span>
                  </p>
                )}
                {ready && t && (armed ? (
                  <p className="flex items-center gap-2 border-t border-edge pt-3 text-[13px] text-ink-2">
                    <Check className="size-4 text-go" />
                    Sunet și vibrație pornite
                  </p>
                ) : (
                  <button
                    onClick={arm}
                    className="flex h-14 items-center justify-center gap-2 rounded-[12px] border border-edge-2 bg-s2 text-[15px] font-semibold transition-transform active:scale-[0.98]"
                  >
                    <BellRing className="size-5" />
                    Pornește sunetul și vibrația
                  </button>
                ))}
              </motion.div>
            ) : (
              <motion.div
                key={i.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 6 }}
                transition={{ duration: 0.3, ease: EASE }}
                className="flex flex-col gap-3"
              >
                <p className="flex items-baseline gap-2 text-[13px]">
                  <span className={`font-semibold ${statusText}`}>{STATUS[i.status] ?? cap(i.status)}</span>
                  <span className="text-ink-3 tnum">{i.id}</span>
                  <span className="ml-auto text-ink-3 tnum">acum {ago(i.ts)}</span>
                </p>

                <Steps status={i.status} tone={tone === "crit" ? "bg-crit" : "bg-warn"} />

                <div>
                  <h1 className={`team-title text-[56px] leading-[0.86] ${toneText}`}>{TYPE_LABEL[i.type]}</h1>
                  <p className="mt-2 truncate text-[16px] font-semibold">{i.zone_name}</p>
                  <p className="mt-0.5 text-[14px] text-ink-2">{TYPE_HINT[i.type]}</p>
                </div>

                {i.clip || i.thumb ? (
                  <figure className="flex flex-col gap-1.5">
                    <div className="relative aspect-video max-h-[max(96px,min(26dvh,calc(100dvh-620px)))] overflow-hidden rounded-[10px] bg-s2">
                      {i.clip ? (
                        <video key={i.clip} src={i.clip} poster={i.thumb} autoPlay muted loop playsInline className="absolute inset-0 size-full object-cover" />
                      ) : (
                        <img src={i.thumb} alt="" className="absolute inset-0 size-full object-cover" />
                      )}
                    </div>
                    <figcaption className="text-[12px] text-ink-3">
                      {i.camera && <span className="font-semibold text-ink-2">{i.camera.toUpperCase()} · </span>}
                      Fețe pixelate, clip șters automat
                    </figcaption>
                  </figure>
                ) : (
                  <p className="flex items-center gap-2 text-[13px] text-ink-3">
                    <CctvOff className="size-4 shrink-0" />
                    {cap(i.clip_note || "se pregătește clipul")}
                  </p>
                )}
                {i.caption && <p className="line-clamp-2 text-[14px] leading-snug">„{i.caption}”</p>}

                {here ? (
                  <div className="flex h-[52px] items-center gap-2.5 border-y border-edge">
                    <Check className="size-5 text-go" />
                    <span className="text-[16px] font-semibold">
                      Pe loc{i.t_arrive ? <> de <span className="tnum">{mmss(nowS - i.t_arrive)}</span></> : null}
                    </span>
                    {i.t_arrive && (
                      <span className="ml-auto text-[13px] text-ink-3">
                        sosit în <span className="tnum">{mmss(i.t_arrive - i.t_detect)}</span>
                      </span>
                    )}
                  </div>
                ) : (
                  <div className="flex items-center gap-4 border-t border-edge pt-3">
                    <span className="team-title text-[64px] leading-[0.8]">
                      <Digits s={mmss(rem.secs)} />
                    </span>
                    <div className="flex min-w-0 flex-col gap-1">
                      {rem.m != null && (
                        <span className="text-[14px] text-ink-2">
                          <span className="font-semibold text-ink tnum">{Math.round(rem.m)} m</span> până acolo
                        </span>
                      )}
                      {gain > 10 && (
                        <span className="text-[13px] font-medium text-go">
                          <span className="tnum">{mmss(gain)}</span> câștigat ocolind mulțimea
                        </span>
                      )}
                      {rerouted && (
                        <span className="text-[13px] leading-snug font-medium text-warn">Rută nouă: {rerouted.why}</span>
                      )}
                    </div>
                  </div>
                )}

                <div className="flex flex-col gap-2 pt-1">
                  <div className="flex gap-2">
                    {action === "preiau" && (
                      <button
                        disabled={busy || !online}
                        onClick={() => send("refuz")}
                        className="h-[60px] w-[92px] shrink-0 rounded-[12px] border border-edge-2 bg-s2 text-[15px] font-semibold text-ink-2 transition-transform active:scale-[0.98] disabled:opacity-50"
                      >
                        Nu pot
                      </button>
                    )}
                    <button
                      disabled={busy || !online}
                      onClick={() => send(action)}
                      className="relative h-[60px] flex-1 overflow-hidden rounded-[12px] bg-go text-black transition-transform active:scale-[0.98] disabled:opacity-60"
                    >
                      {ackLeft != null && (
                        <span
                          aria-hidden="true"
                          className="absolute inset-y-0 right-0 bg-black/20 transition-[width] duration-1000 ease-linear"
                          style={{ width: `${(1 - ackLeft / ACK_WINDOW) * 100}%` }}
                        />
                      )}
                      <span className="relative text-[18px] font-bold">{busy ? "Se trimite…" : label}</span>
                      {ackLeft != null && (
                        <span className="absolute top-1/2 right-4 -translate-y-1/2 text-[15px] font-semibold text-black/70 tnum">
                          {mmss(ackLeft)}
                        </span>
                      )}
                    </button>
                  </div>
                  {failed ? (
                    <p role="alert" className="flex items-center justify-center gap-2 text-[13px] font-semibold text-crit">
                      <CircleAlert className="size-4 shrink-0" />
                      Nu s-a trimis. Verifică semnalul și apasă din nou.
                    </p>
                  ) : !online ? (
                    <p className="flex items-center justify-center gap-2 text-[13px] font-semibold text-warn">
                      <WifiOff className="size-4 shrink-0" />
                      Fără conexiune: butoanele revin când apare semnalul.
                    </p>
                  ) : ackLeft != null ? (
                    <p className="text-center text-[12px] text-ink-3">Fără confirmare, alerta trece la altă echipă.</p>
                  ) : null}
                </div>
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
