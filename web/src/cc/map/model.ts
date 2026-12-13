// Ce arată harta din starea serverului: incidentul activ, camerele în alertă, rutele echipelor.
import { levelOf } from "@/lib/format"
import { CLOSED, type CamState, type Graph, type Incident, type Pt, type Risk, type Team } from "@/lib/types"
import type { CamPlace } from "./geo"

/** deschis = nici rezolvat, nici fals pozitiv, nici anulat */
export const isOpen = (i: Incident) => !CLOSED.has(i.status)

/** incidentul pe care îl urmărește operatorul: cel selectat dacă e deschis, altfel cel mai nou deschis */
export function activeIncident(incidents: Record<string, Incident>, focus: string | null): Incident | null {
  const f = focus ? incidents[focus] : undefined
  if (f && isOpen(f)) return f
  let best: Incident | null = null
  for (const i of Object.values(incidents)) if (isOpen(i) && (!best || i.ts > best.ts)) best = i
  return best
}

/** id-ul celui mai nou incident deschis (selector stabil: un șir) */
export function newestOpenId(incidents: Record<string, Incident>): string | null {
  let best: Incident | null = null
  for (const i of Object.values(incidents)) if (isOpen(i) && (!best || i.ts > best.ts)) best = i
  return best?.id ?? null
}

/** camerele cu un incident deschis recent (sub un minut) sau cu incidentul activ */
export function alertCams(incidents: Record<string, Incident>, active: Incident | null, now: number): Set<string> {
  const out = new Set<string>()
  for (const i of Object.values(incidents)) {
    if (!i.camera || !isOpen(i)) continue
    if (i.id === active?.id || now - i.ts < 60) out.add(i.camera)
  }
  return out
}

export type RouteKind = "go" | "move" | "naive"
export interface RouteLine {
  kind: RouteKind
  pts: Pt[]
}

/**
 * Rutele de pe ecran: echipa activă spre incidentul activ (animată), echipele care se repoziționează
 * (statice) și, cât timp incidentul așteaptă confirmarea, drumul scurt prin mulțime pe care l-am evitat.
 */
export function routeLines(g: Graph, teams: Record<string, Team>, incidents: Record<string, Incident>, active: Incident | null): RouteLine[] {
  const out: RouteLine[] = []
  const node = (n: string): Pt | null => (g.nodes[n] ? [g.nodes[n].x, g.nodes[n].y] : null)
  for (const t of Object.values(teams)) {
    if (!t.path || t.status === "la fața locului") continue
    const inc = t.incident ? incidents[t.incident] : undefined
    if (inc && active && inc.id !== active.id) continue // o singură rută de incident pe ecran: cea activă
    const moving = t.status === "în drum" || t.status === "repoziționare"
    const rest = moving ? t.path.slice((t.leg_i || 0) + 1) : t.path.slice(1)
    const pts: Pt[] = [[t.x, t.y], ...rest.map(node).filter((p): p is Pt => !!p)]
    if (inc) pts.push([inc.x, inc.y])
    if (pts.length >= 2) out.push({ kind: inc ? "go" : "move", pts })
  }
  if (active?.naive_path && active.status === "alocat" && (active.naive_eta ?? 0) - (active.eta ?? 0) > 10) {
    const pts = active.naive_path.map(node).filter((p): p is Pt => !!p)
    pts.push([active.x, active.y])
    if (pts.length >= 2) out.push({ kind: "naive", pts })
  }
  return out
}

// ---------- camere: cheie stabilă (zona, tipul, starea, poziția de la server) ----------
type CamLite = Pick<CamState, "zone" | "kind" | "status" | "pos" | "heading" | "fov">

/** șir care se schimbă doar când se mută sau se reorientează o cameră, nu la fiecare cadru */
export function camKeyOf(cams: Record<string, CamLite>): string {
  return Object.entries(cams)
    .map(([id, c]) => {
      const pos = c.pos ? `${Math.round(c.pos[0])},${Math.round(c.pos[1])}` : ""
      return `${id}|${c.zone}|${c.kind ?? "demo"}|${c.status === "live" ? 1 : 0}|${pos}|${c.heading == null ? "" : Math.round(c.heading)}|${c.fov == null ? "" : Math.round(c.fov)}`
    })
    .sort()
    .join(";")
}

export function parseCamKey(key: string): Record<string, CamPlace & { live: boolean }> {
  const out: Record<string, CamPlace & { live: boolean }> = {}
  if (!key) return out
  for (const part of key.split(";")) {
    const [id, zone, kind, live, pos, heading, fov] = part.split("|")
    const xy = pos ? (pos.split(",").map(Number) as Pt) : null
    out[id] = { zone, kind, live: live === "1", pos: xy, heading: heading ? Number(heading) : null, fov: fov ? Number(fov) : null }
  }
  return out
}

// ---------- riscul pe zone ----------
/** densitatea tipică pe tip de zonă (p/m²), când serverul nu trimite una */
export const DEF_DENS: Record<string, number> = { stage_front: 3.2, stage_crowd: 1.6, food: 0.6, bar: 1.2, entrance: 0.9, toilets: 0.8, camping: 0.15 }
/** prognoza se arată doar dacă există (în Live nu există) */
export const isFuture = (view: string, fcStep: number, risk: Risk | null | undefined) =>
  view === "next" && fcStep > 0 && risk?.forecast_available !== false

/**
 * Nivelul de risc al unei zone: în prognoză din model, acum din nivelul trimis de server
 * (sau din λ, dacă lipsește). null = fără date (în Live, zonă fără cameră).
 */
export function zoneRisk(risk: Risk | null | undefined, id: string, future: boolean, fcStep: number): { lv: 0 | 1 | 2 | 3 | null; val: number | null } {
  if (future) {
    const v = risk?.forecast[id]?.[fcStep] ?? 0
    return { lv: levelOf(v), val: v }
  }
  const r = risk?.zones[id]
  if (!r) return { lv: 0, val: null }
  if (r.covered === false) return { lv: null, val: null }
  if (r.level != null) return { lv: r.level, val: r.lam }
  if (r.lam != null) return { lv: levelOf(r.lam), val: r.lam }
  return { lv: null, val: null }
}

// ---------- echipa în drum ----------
/** secunde rămase până ajunge echipa și progresul pe traseu (0–1); leg_t = secunde parcurse pe pasul curent */
export function teamProgress(i: Incident | undefined, t: Team): { left: number | null; frac: number } {
  if (!i) return { left: null, frac: 0 }
  if (t.status === "la fața locului" || i.status === "la fața locului") return { left: 0, frac: 1 }
  if (i.eta == null) return { left: null, frac: 0 }
  if (t.status !== "în drum" || !i.route) return { left: i.eta, frac: 0 }
  const legs = i.route.legs
  const k = Math.min(t.leg_i ?? 0, legs.length)
  let done = t.leg_t ?? 0
  for (let j = 0; j < k; j++) done += legs[j].secs
  return { left: Math.max(0, i.eta - done), frac: i.eta > 0 ? Math.min(1, done / i.eta) : 1 }
}
