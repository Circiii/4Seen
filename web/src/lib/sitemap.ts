// Harta vie (centru de comandă + telefon). Coordonate în metri; marea la nord, intrarea la sud.
// Straturi: mare și plajă · perimetru · căldura riscului · zone · scene · mulțime · camere · rute · incidente · echipe.
import type { CamState, Graph, Incident, Pt, RiskZone, Team } from "./types"
import { TONE_HEX, TYPE_TONE } from "./format"

const NS = "http://www.w3.org/2000/svg"
const NOW_COL = ["#ffc94d", "#ffc94d", "#ffc94d", "#ff453a"]
const NOW_OP = [0, 0.07, 0.13, 0.2]
const NEXT_COL = "#e24cf8"
const NEXT_OP = [0, 0.1, 0.18, 0.26]
const hexA = (h: string, a: number) => h + Math.round(a * 255).toString(16).padStart(2, "0")

// unde e montată camera fiecărei zone (stâlp de lumini, turn de sunet, poartă)
const CAM_MOUNT: Record<string, Pt> = {
  foh: [486, 46], main: [190, 128], entr: [438, 406], s2: [660, 244], food: [236, 318], barw: [134, 140],
  bare: [574, 236], toilw: [90, 252], toile: [624, 290], camp: [116, 150],
}

type Attrs = Record<string, string | number>
function el<K extends keyof SVGElementTagNameMap>(tag: K, attrs: Attrs = {}, parent?: Element): SVGElementTagNameMap[K] {
  const e = document.createElementNS(NS, tag)
  for (const k in attrs) e.setAttribute(k, String(attrs[k]))
  if (parent) parent.appendChild(e)
  return e
}
const shoreY = (x: number) => -46 + 5 * Math.sin(x / 85) + 2.5 * Math.sin(x / 31 + 1)
function inPoly(x: number, y: number, poly: Pt[]) {
  let c = false
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i], [xj, yj] = poly[j]
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c
  }
  return c
}
const polyArea = (p: Pt[]) => Math.abs(p.reduce((a, q, i) => { const r = p[(i + 1) % p.length]; return a + q[0] * r[1] - r[0] * q[1] }, 0) / 2)
export const centroid = (p: Pt[]): Pt => p.reduce<Pt>((a, q) => [a[0] + q[0] / p.length, a[1] + q[1] / p.length], [0, 0])
/** unde e montată camera unei zone (coordonate hartă) */
export function camMount(g: Graph, zone: string): Pt {
  const z = g.zones[zone]
  if (!z) return [0, 0]
  const [tx, ty] = centroid(z.poly)
  return CAM_MOUNT[zone] || [tx, ty - 40]
}
export interface MapLeader { from: Pt; to: Pt; hot: boolean }

interface ZoneEl {
  p: SVGPolygonElement; v: SVGTextElement; t: SVGTextElement
  poly: Pt[]; area: number; type: string; level: number; target: number
  parts: { x: number; y: number; vx: number; vy: number; ph: number }[]
}
export interface MapRoute { path: string[]; start?: Pt; end?: Pt | null; cls?: "naive" }
export interface MapOpts { viewBox?: string; par?: string; compact?: boolean }

export class SiteMap {
  svg: SVGSVGElement
  g: Graph
  opts: MapOpts
  private lBase: SVGGElement; private lZones: SVGGElement; private lStages: SVGGElement
  private lCrowd: SVGGElement; private lCams: SVGGElement; private lLeads: SVGGElement; private lLabels: SVGGElement; private lRoutes: SVGGElement
  private lInc: SVGGElement; private lTeams: SVGGElement
  private zoneEls: Record<string, ZoneEl> = {}
  private teamEls: Record<string, SVGGElement> = {}
  private incEls: Record<string, SVGGElement> = {}
  private camEls: Record<string, SVGGElement> = {}
  private paths: SVGPathElement[] = []
  private last = 0
  private raf = 0
  private nowZones: Record<string, RiskZone> = {}
  private future: Record<string, number> | null = null

  constructor(svg: SVGSVGElement, graph: Graph, opts: MapOpts = {}) {
    this.svg = svg; this.g = graph; this.opts = opts
    svg.classList.add("map")
    svg.setAttribute("viewBox", opts.viewBox || "0 0 700 420")
    svg.setAttribute("preserveAspectRatio", opts.par || "xMidYMid meet")
    svg.innerHTML = `<defs>
      <linearGradient id="fsSea" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#0e1a1f"/><stop offset=".3" stop-color="#081014"/><stop offset="1" stop-color="#050708"/></linearGradient>
</defs>`
    const L = (n: string) => el("g", { class: n }, svg)
    this.lBase = L("base"); this.lZones = L("zones"); this.lStages = L("stages")
    this.lCrowd = L("crowd-l"); this.lCams = L("cams-l"); this.lLeads = L("leads"); this.lLabels = L("labels"); this.lRoutes = L("routes")
    this.lInc = L("incs"); this.lTeams = L("teams")
    this.drawBase()
    this.drawSite()
    this.initCrowd()
  }

  destroy() { cancelAnimationFrame(this.raf); this.svg.innerHTML = "" }

  // ---------- fundal: Marea Neagră, plajă, perimetru, drum, parcare ----------
  private drawBase() {
    const b = this.lBase, xs: number[] = []
    for (let x = -3000; x <= 3000; x += 20) xs.push(x)
    const shore = (off = 0) => xs.map((x) => `${x},${(shoreY(x) + off).toFixed(1)}`).join(" ")
    el("path", { d: `M-3000,-3000 H3000 V${shoreY(3000)} L${xs.slice().reverse().map((x) => `${x},${shoreY(x).toFixed(1)}`).join(" L")} Z`, class: "sea" }, b)
    el("path", { d: `M${shore()} L3000,-4 L-3000,-4 Z`, class: "beach" }, b)
    for (const [k, off] of [[1, -9], [2, -21], [3, -36]]) el("polyline", { points: shore(off), class: `surf s${k}` }, b)
    el("polyline", { points: shore(1.5), class: "foam" }, b)
    el("text", { x: 578, y: -72, class: "sealabel", "text-anchor": "middle" }, b).textContent = "MAREA NEAGRĂ"
    el("rect", { x: 6, y: -4, width: 704, height: 426, rx: 18, class: "fence" }, b)
    el("line", { x1: -900, y1: 448, x2: 1600, y2: 448, class: "road" }, b)
    el("line", { x1: -900, y1: 448, x2: 1600, y2: 448, class: "roadmid" }, b)
    el("path", { d: "M0,482 v-4 M0,480 H50 M50,482 v-4 M25,481 v-2", class: "scale" }, b)
    el("text", { x: 58, y: 482.5, class: "maplabel" }, b).textContent = "50 m"
    el("path", { d: "M96,486 l4,-10 l4,10 l-4,-3 Z", fill: "rgba(255,255,255,.45)" }, b)
    el("text", { x: 100, y: 494, class: "maplabel", "text-anchor": "middle" }, b).textContent = "N"
  }

  private drawSite() {
    const g = this.g
    for (const e of g.edges) {
      if (e.zone) continue // aleile prin mulțime nu se desenează; drumul tehnic da
      const a = g.nodes[e.a], c = g.nodes[e.b]
      el("line", { x1: a.x, y1: a.y, x2: c.x, y2: c.y, class: "svc" }, this.lBase)
    }
    for (const [zid, z] of Object.entries(g.zones)) {
      const [cx, cy] = centroid(z.poly)
      const p = el("polygon", { points: z.poly.map((p) => p.join(",")).join(" "), class: "zone" }, this.lZones)
      const top = Math.min(...z.poly.map((p) => p[1]))
      const tall = z.type === "camping"
      const t = el("text", { x: cx, y: tall ? cy - 44 : top + 14, class: "zlabel", "text-anchor": "middle" }, this.lLabels)
      t.textContent = z.name
      const v = el("text", { x: cx, y: tall ? cy - 31 : top + 25, class: "zval", "text-anchor": "middle" }, this.lLabels)
      this.zoneEls[zid] = { p, v, t, poly: z.poly, area: polyArea(z.poly), type: z.type, level: 0, target: 0, parts: [] }
    }
    for (const s of g.stages) {
      const [x, y, w, h] = s.rect
      el("rect", { x, y, width: w, height: h, rx: 5, class: "stage" }, this.lStages)
      const t = el("text", { x: x + w / 2, y: y + h / 2 + 2.8, class: "stagelabel", "text-anchor": "middle" }, this.lStages)
      t.textContent = s.name.toUpperCase()
      if (h > w) t.setAttribute("transform", `rotate(90 ${x + w / 2} ${y + h / 2})`)
    }
    for (const id of ["PM1", "PM2", "G1", "G2"]) {
      const n = g.nodes[id]
      if (!n) continue
      if (id.startsWith("PM")) {
        el("rect", { x: n.x - 7.5, y: n.y - 7.5, width: 15, height: 15, rx: 4, class: "medpt" }, this.lLabels)
        el("path", { d: `M${n.x - 4} ${n.y} H${n.x + 4} M${n.x} ${n.y - 4} V${n.y + 4}`, class: "medx" }, this.lLabels)
      } else {
        el("path", { d: `M${n.x - 9},${n.y + 10} H${n.x + 9}`, class: "gate" }, this.lLabels)
        el("text", { x: n.x, y: n.y + 22, class: "nlabel", "text-anchor": "middle" }, this.lLabels).textContent = n.name
      }
    }
  }

  // ---------- mulțimea: un punct ≈ 30 de oameni, densitatea vine din model ----------
  private initCrowd() {
    const DEF: Record<string, number> = { stage_front: 3.2, stage_crowd: 1.6, food: 0.6, bar: 1.2, entrance: 0.9, toilets: 0.8, camping: 0.15 }
    for (const z of Object.values(this.zoneEls)) z.target = this.count(z, DEF[z.type] || 0.5)
    this.paths = [0, 1, 2, 3].map((l) => el("path", { class: `crowd l${l}` }, this.lCrowd))
    const loop = (ts: number) => {
      if (ts - this.last > 42) { this.last = ts; this.stepCrowd(ts / 1000) }
      this.raf = requestAnimationFrame(loop)
    }
    this.raf = requestAnimationFrame(loop)
  }
  private count(z: ZoneEl, dens: number) { return Math.max(6, Math.min(this.opts.compact ? 420 : 900, Math.round((z.area * dens) / 30))) }
  private spawn(z: ZoneEl) {
    const xs = z.poly.map((p) => p[0]), ys = z.poly.map((p) => p[1])
    for (let k = 0; k < 30; k++) {
      const x = Math.min(...xs) + Math.random() * (Math.max(...xs) - Math.min(...xs))
      const y = Math.min(...ys) + Math.random() * (Math.max(...ys) - Math.min(...ys))
      if (inPoly(x, y, z.poly)) return { x, y, vx: 0, vy: 0, ph: Math.random() * 6.28 }
    }
    return null
  }
  private stepCrowd(t: number) {
    const d = ["", "", "", ""]
    for (const z of Object.values(this.zoneEls)) {
      for (let k = 0; k < 12 && z.parts.length < z.target; k++) { const p = this.spawn(z); if (p) z.parts.push(p) }
      if (z.parts.length > z.target) z.parts.splice(0, Math.min(12, z.parts.length - z.target))
      const stage = z.type === "stage_front" || z.type === "stage_crowd"
      const agit = 0.05 + 0.04 * z.level
      let s = ""
      for (const p of z.parts) {
        p.vx = p.vx * 0.86 + (Math.random() - 0.5) * agit
        p.vy = p.vy * 0.86 + (Math.random() - 0.5) * agit
        const nx = p.x + p.vx, ny = p.y + p.vy
        if (inPoly(nx, ny, z.poly)) { p.x = nx; p.y = ny } else { p.vx = -p.vx; p.vy = -p.vy }
        const sx = stage ? Math.sin(t * 4.2 + p.ph + p.y * 0.05) * 0.7 : 0 // publicul din fața scenei se leagănă pe ritm
        s += `M${(p.x + sx).toFixed(1)} ${p.y.toFixed(1)}h.01`
      }
      d[z.level] += s
    }
    this.paths.forEach((p, i) => p.setAttribute("d", d[i]))
  }

  /** riscul de acum (din model, pe zone) */
  setRisk(zones: Record<string, RiskZone> | undefined) {
    this.nowZones = zones || {}
    for (const [zid, r] of Object.entries(this.nowZones)) {
      const z = this.zoneEls[zid]
      if (!z) continue
      z.level = r.level ?? 0
      if (r.dens != null) z.target = this.count(z, r.dens)
    }
    this.paintHeat()
  }

  /** prognoza pentru un moment din viitor; null = înapoi la „acum” */
  setFuture(lams: Record<string, number> | null) {
    this.future = lams
    this.paintHeat()
  }

  private paintHeat() {
    const fut = this.future
    for (const [zid, z] of Object.entries(this.zoneEls)) {
      const lam = fut ? fut[zid] ?? 0 : this.nowZones[zid]?.lam ?? 0
      const lv = lam < 0.5 ? 0 : lam < 1.2 ? 1 : lam < 2.5 ? 2 : 3
      const c = fut ? NEXT_COL : NOW_COL[lv]
      z.p.style.fill = lv ? hexA(c, (fut ? NEXT_OP : NOW_OP)[lv]) : ""
      z.p.style.stroke = lv >= 2 ? c : ""
      z.p.classList.toggle("fc", !!fut && lv >= 2)
      z.v.textContent = this.opts.compact || lv < 2 ? "" : `${lam.toFixed(1)} cazuri / 15 min`
      z.v.setAttribute("fill", c)
    }
  }

  // ---------- camere: conul de vedere pe hartă ----------
  setCams(cams: Record<string, CamState>, alerts: Set<string>) {
    for (const [id, c] of Object.entries(cams || {})) {
      const z = this.g.zones[c.zone]
      if (!z) continue
      let e = this.camEls[id]
      if (!e) {
        const [tx, ty] = centroid(z.poly), [mx, my] = CAM_MOUNT[c.zone] || [tx, ty - 40]
        const a = Math.atan2(ty - my, tx - mx), R = Math.min(150, Math.hypot(tx - mx, ty - my) * 1.2), h = c.zone === "camp" ? 0.3 : 0.38
        e = el("g", { class: "cam" }, this.lCams)
        el("path", { d: `M${mx},${my} L${mx + R * Math.cos(a - h)},${my + R * Math.sin(a - h)} A${R},${R} 0 0 1 ${mx + R * Math.cos(a + h)},${my + R * Math.sin(a + h)} Z`, class: "cone" }, e)
        el("circle", { cx: mx, cy: my, r: 2.6, class: "camdot" }, e)
        this.camEls[id] = e
      }
      e.classList.toggle("alert", alerts.has(id))
      e.classList.toggle("off", c.status !== "live")
    }
  }

  /** liniile dintre fiecare cameră de pe hartă și imaginea ei live */
  setLeaders(lines: MapLeader[]) {
    this.lLeads.innerHTML = ""
    for (const l of lines) {
      el("line", { x1: l.from[0], y1: l.from[1], x2: l.to[0], y2: l.to[1], class: l.hot ? "lead hot" : "lead" }, this.lLeads)
      el("circle", { cx: l.to[0], cy: l.to[1], r: 2.4, class: l.hot ? "leadend hot" : "leadend" }, this.lLeads)
    }
  }

  setTeams(teams: Record<string, Team>, highlight: string | null) {
    for (const [tid, t] of Object.entries(teams)) {
      let e = this.teamEls[tid]
      if (!e) {
        e = el("g", { class: "team" }, this.lTeams)
        el("circle", { r: 10, class: "ring" }, e)
        el("text", { y: 2.9, "text-anchor": "middle", class: "tid" }, e).textContent = tid
        this.teamEls[tid] = e
      }
      e.setAttribute("transform", `translate(${t.x.toFixed(1)},${t.y.toFixed(1)})`)
      e.classList.toggle("busy", t.status !== "liber")
      e.classList.toggle("hl", tid === highlight)
    }
  }

  setIncidents(list: Incident[], focusId: string | null) {
    const keep = new Set<string>()
    for (const i of list) {
      if (i.status === "rezolvat") continue
      keep.add(i.id)
      let e = this.incEls[i.id]
      const c = TONE_HEX[TYPE_TONE[i.type] || "crit"]
      if (!e) {
        e = el("g", { class: "inc" }, this.lInc)
        el("circle", { r: 6, class: "pulse", stroke: c }, e)
        el("circle", { r: 6.5, fill: c, stroke: "#050505", "stroke-width": 2 }, e)
        this.incEls[i.id] = e
      }
      e.setAttribute("transform", `translate(${i.x.toFixed(1)},${i.y.toFixed(1)})`)
      e.style.opacity = !focusId || i.id === focusId ? "1" : "0.45"
    }
    for (const id in this.incEls) if (!keep.has(id)) { this.incEls[id].remove(); delete this.incEls[id] }
  }

  setRoutes(routes: MapRoute[]) {
    this.lRoutes.innerHTML = ""
    for (const r of routes) {
      if (!r.path || r.path.length < 1) continue
      const pts: Pt[] = r.path.filter((n) => this.g.nodes[n]).map((n) => [this.g.nodes[n].x, this.g.nodes[n].y])
      if (r.end) pts.push(r.end)
      if (r.start) pts.unshift(r.start)
      const points = pts.map((p) => p.join(",")).join(" ")
      if (r.cls === "naive") { el("polyline", { points, class: "route naive" }, this.lRoutes); continue }
      el("polyline", { points, class: "route-under" }, this.lRoutes)
      el("polyline", { points, class: "route" }, this.lRoutes)
      el("polyline", { points, class: "route-flow" }, this.lRoutes)
    }
  }
}
