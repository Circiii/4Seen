// Geometria în relief a festivalului: scenele, roata, domul, barurile, food-courtul, toaletele, porțile, gardul și campingul,
// ca volume (fill-extrusion) așezate pe schema din graf. Totul se calculează o dată, din graf; înălțimile sunt în metri,
// pozițiile în unitățile locale ale grafului (1 u = VENUE.metersPerUnit m).
import type { Feature, FeatureCollection, Polygon } from "geojson"
import type { Graph, Pt, Stage } from "@/lib/types"
import { bbox, centroid, FENCE, FENCE_CENTER, inPoly, ll, rng, VENUE } from "./geo"

/** ce fel de volum e: dă culoarea (vezi layers3d) */
export type Part = "deck" | "truss" | "roof" | "screen" | "pa" | "tent" | "kiosk" | "cabin" | "med" | "gate" | "camp"

export interface Box {
  part: Part
  /** colțurile, în unități locale */
  poly: Pt[]
  /** de la ce înălțime pornește și până unde urcă (m) */
  base: number
  top: number
}

const box = (part: Part, x0: number, y0: number, x1: number, y1: number, base: number, top: number): Box => ({
  part,
  poly: [
    [x0, y0],
    [x1, y0],
    [x1, y1],
    [x0, y1],
  ],
  base,
  top,
})

/** un metru în unități locale */
const M = 1 / VENUE.metersPerUnit

/** cadrul unei scene: a = metri pe lățime față de centru, b = metri din spate (0) spre public */
type Frame = { wm: number; dm: number; at: (a: number, b: number) => Pt }

function stageFrame(s: Stage): Frame {
  const [x, y, w, h] = s.rect
  const c: Pt = [x + w / 2, y + h / 2]
  const dx = FENCE_CENTER[0] - c[0]
  const dy = FENCE_CENTER[1] - c[1]
  // direcția spre public: axa dominantă dintre scenă și centrul incintei
  let O: Pt, U: Pt, V: Pt, W: number, D: number
  if (Math.abs(dy) >= Math.abs(dx)) {
    if (dy > 0) [O, U, V, W, D] = [[x, y], [1, 0], [0, 1], w, h]
    else [O, U, V, W, D] = [[x + w, y + h], [-1, 0], [0, -1], w, h]
  } else if (dx < 0) [O, U, V, W, D] = [[x + w, y], [0, 1], [-1, 0], h, w]
  else [O, U, V, W, D] = [[x, y + h], [0, -1], [1, 0], h, w]
  const at = (a: number, b: number): Pt => {
    const u = W / 2 + a * M
    const v = b * M
    return [O[0] + U[0] * u + V[0] * v, O[1] + U[1] * u + V[1] * v]
  }
  return { wm: W / M, dm: D / M, at }
}

/** un volum dreptunghiular în cadrul scenei, centrat în (a, b), rotit cu `ang` (radiani, spre centru) */
function fbox(f: Frame, part: Part, a: number, b: number, sa: number, sb: number, base: number, top: number, ang = 0): Box {
  const c = Math.cos(ang)
  const s = Math.sin(ang)
  const pt = (da: number, db: number) => f.at(a + da * c + db * s, b - da * s + db * c)
  return { part, poly: [pt(-sa / 2, -sb / 2), pt(sa / 2, -sb / 2), pt(sa / 2, sb / 2), pt(-sa / 2, sb / 2)], base, top }
}

/**
 * Scena principală ca la Beach, Please! 2025: miezul cu acoperiș arcuit pe patru turnuri, ecranul LED din spate,
 * sunetul atârnat și aripile în V din cuburi de schele cu fețe LED, tot mai joase spre margini.
 * Scena mică: platformă, acoperiș plat, ecran în spate și două ecrane laterale pe picioare.
 */
function stage(s: Stage): Box[] {
  const f = stageFrame(s)
  const main = f.wm > 60
  const { dm } = f
  const h = main ? 24 : 15
  const core = main ? Math.min(46, f.wm * 0.55) : Math.min(30, f.wm * 0.75)
  const tw = main ? 2.4 : 1.7
  const out: Box[] = []
  const B = (part: Part, a: number, b: number, sa: number, sb: number, base: number, top: number, ang = 0) =>
    out.push(fbox(f, part, a, b, sa, sb, base, top, ang))

  // platforma de scânduri
  B("deck", 0, dm * 0.55, core, dm * 0.9, 0, main ? 2.2 : 1.6)
  // turnurile
  for (const sa of [-1, 1]) for (const sb of [-1, 1]) B("truss", sa * core * 0.46, dm / 2 + sb * dm * 0.42, tw, tw, 0, h)
  // acoperișul: la scena mare arcuit (trei trepte), la cea mică plat
  if (main) {
    B("roof", 0, dm / 2, core * 1.02, dm * 0.92, h, h + 0.8)
    B("roof", 0, dm / 2, core * 1.02, dm * 0.56, h + 0.8, h + 1.8)
    B("roof", 0, dm / 2, core * 1.02, dm * 0.24, h + 1.8, h + 2.4)
  } else B("roof", 0, dm / 2, core * 1.02, dm * 0.95, h + tw * 0.4, h + tw * 0.4 + 0.6)
  // ecranul din spate, cu rama neagră
  const bgW = core * 0.66
  const bgH = (h - 4) * 0.74
  B("pa", 0, dm * 0.1 - 0.45, bgW + 1, 0.6, 2.7, 3.7 + bgH)
  B("screen", 0, dm * 0.1, bgW, 0.4, 3.2, 3.2 + bgH)
  // sunetul atârnat, în fața turnurilor
  for (const sa of [-1, 1]) B("pa", sa * core * 0.4, dm * 0.94, 1.5, 1.3, h - 10.2, h - 1.8)

  if (main) {
    // aripile în V: cuburi de schele cu LED, întoarse spre public, tot mai joase și mai retrase spre margini
    const n = Math.max(2, Math.min(4, Math.floor((f.wm / 2 - core / 2 + 8) / 7)))
    for (const sa of [-1, 1])
      for (let k = 0; k < n; k++) {
        const sz = 6.6
        const ch = 20 - k * 2.4
        const a = sa * (core / 2 + 4.2 + k * 7)
        const b = dm / 2 - 2 - k * 3.6
        const ang = -sa * 0.5
        B("truss", a, b, sz, sz, 0, ch, ang)
        // fața LED, puțin în fața cubului
        B("screen", a - Math.sin(ang) * (sz / 2 + 0.2), b + Math.cos(ang) * (sz / 2 + 0.2), sz - 1, 0.3, 0.7, ch - 0.7, ang)
      }
  } else {
    // ecranele laterale pe picioare, ușor întoarse spre public
    const sw = 5
    const sh = sw * 1.5
    const mid = h * 0.5 + 2
    for (const sa of [-1, 1]) {
      const a = sa * (core * 0.5 + sw * 0.62)
      const b = dm / 2 - dm * 0.1
      const ang = -sa * 0.18
      B("pa", a, b - 0.35, sw + 0.8, 0.5, mid - sh / 2 - 0.4, mid + sh / 2 + 0.4, ang)
      B("screen", a, b, sw, 0.3, mid - sh / 2, mid + sh / 2, ang)
      B("truss", a, b - 0.6, 1.3, 1.3, 0, mid - sh / 2, ang)
    }
  }
  return out
}

/**
 * Roata panoramică de lângă scena a doua (ca „GLO Belle View” de lângă Rapstalgia): obada, spițele și
 * picioarele în A, din segmente scurte în trepte, plus cabinele. Planul roții e pe axa x, cu fața spre intrare.
 */
function wheel(cx: number, cy: number): Box[] {
  const R = 15
  const hc = R + 2.5
  const out: Box[] = []
  // segment între două puncte din planul roții (x în metri față de centru, z înălțimea), cu grosimea t
  const seg = (part: Part, x0: number, z0: number, x1: number, z1: number, t: number, d = 0, depth = t) =>
    out.push(
      box(
        part,
        cx + (Math.min(x0, x1) - t / 2) * M,
        cy + (d - depth / 2) * M,
        cx + (Math.max(x0, x1) + t / 2) * M,
        cy + (d + depth / 2) * M,
        Math.max(0, Math.min(z0, z1) - t / 2),
        Math.max(z0, z1) + t / 2
      )
    )
  const N = 48
  for (let i = 0; i < N; i++) {
    const a0 = (2 * Math.PI * i) / N
    const a1 = (2 * Math.PI * (i + 1)) / N
    seg("gate", R * Math.cos(a0), hc + R * Math.sin(a0), R * Math.cos(a1), hc + R * Math.sin(a1), 0.6)
  }
  for (let k = 0; k < 12; k++) {
    const a = (2 * Math.PI * k) / 12
    for (let j = 0; j < 6; j++) {
      const t0 = (j / 6) * R
      const t1 = ((j + 1) / 6) * R
      seg("truss", t0 * Math.cos(a), hc + t0 * Math.sin(a), t1 * Math.cos(a), hc + t1 * Math.sin(a), 0.25)
    }
  }
  seg("pa", -0.7, hc - 0.7, 0.7, hc + 0.7, 0.2, 0, 1.8)
  // picioarele în A, de o parte și de alta a roții
  for (const d of [-1.4, 1.4])
    for (const sx of [-1, 1])
      for (let j = 0; j < 8; j++) {
        const x0 = sx * 7 * (1 - j / 8)
        const x1 = sx * 7 * (1 - (j + 1) / 8)
        seg("truss", x0, (hc * j) / 8, x1, (hc * (j + 1)) / 8, 0.5, d, 0.5)
      }
  // cabinele atârnă sub obadă
  for (let k = 0; k < 16; k++) {
    const a = (2 * Math.PI * k) / 16 + 0.1
    const x = R * Math.cos(a)
    const z = hc + R * Math.sin(a)
    out.push(box("med", cx + (x - 0.8) * M, cy - 0.7 * M, cx + (x + 0.8) * M, cy + 0.7 * M, Math.max(0.2, z - 2.2), Math.max(1.4, z - 0.4)))
  }
  out.push(box("deck", cx - 9 * M, cy - 3.5 * M, cx + 9 * M, cy + 3.5 * M, 0, 0.6))
  return out
}

/** domul instalației de artă: inele tot mai mici, ca o cupolă în trepte */
function dome(cx: number, cy: number, R: number): Box[] {
  const out: Box[] = []
  const bands = 7
  for (let i = 0; i < bands; i++) {
    const p0 = (i / bands) * (Math.PI / 2)
    const p1 = ((i + 1) / bands) * (Math.PI / 2)
    const r = R * Math.cos(p0) * M
    const poly: Pt[] = Array.from({ length: 20 }, (_, k): Pt => [cx + r * Math.cos((k / 20) * 2 * Math.PI), cy + r * Math.sin((k / 20) * 2 * Math.PI)])
    out.push({ part: i % 2 ? "tent" : "gate", poly, base: R * Math.sin(p0), top: R * Math.sin(p1) })
  }
  return out
}

/** distanța (unități) de la un punct la cea mai apropiată muchie a grafului: nimic nu stă pe o alee */
function clearance(g: Graph) {
  const segs: [Pt, Pt][] = []
  for (const e of g.edges) {
    const a = g.nodes[e.a]
    const b = g.nodes[e.b]
    if (a && b) segs.push([[a.x, a.y], [b.x, b.y]])
  }
  return (x: number, y: number) => {
    let best = Infinity
    for (const [a, b] of segs) {
      const vx = b[0] - a[0]
      const vy = b[1] - a[1]
      const t = Math.max(0, Math.min(1, ((x - a[0]) * vx + (y - a[1]) * vy) / (vx * vx + vy * vy || 1)))
      best = Math.min(best, Math.hypot(x - a[0] - t * vx, y - a[1] - t * vy))
    }
    return best
  }
}

/** cort cu acoperiș pe patru stâlpi și tejghea dedesubt (baruri, puncte medicale) */
function tent(part: Part, cx: number, cy: number, w: number, d: number, h: number, counter = true): Box[] {
  const x0 = cx - w / 2
  const y0 = cy - d / 2
  const x1 = cx + w / 2
  const y1 = cy + d / 2
  const p = 0.35 * M
  const out = [box(part, x0 - 0.6 * M, y0 - 0.6 * M, x1 + 0.6 * M, y1 + 0.6 * M, h, h + 0.7)]
  for (const x of [x0, x1 - p]) for (const y of [y0, y1 - p]) out.push(box("truss", x, y, x + p, y + p, 0, h))
  if (counter) out.push(box("kiosk", x0 + 0.8 * M, cy - 0.7 * M, x1 - 0.8 * M, cy + 0.7 * M, 0, 1.15))
  return out
}

/** rânduri de module identice de-a lungul unei laturi (food trucks, cabine de toaletă) */
function row(part: Part, x0: number, x1: number, y0: number, y1: number, size: number, gap: number, h: number): Box[] {
  const out: Box[] = []
  const n = Math.max(1, Math.floor((x1 - x0 + gap) / (size + gap)))
  const start = x0 + (x1 - x0 - (n * size + (n - 1) * gap)) / 2
  for (let k = 0; k < n; k++) {
    const a = start + k * (size + gap)
    out.push(box(part, a, y0, a + size, y1, 0, h))
  }
  return out
}

/** poarta de la gard: doi stâlpi și o grindă, plus culoarele de acces din fața ei */
function gate(cx: number, y: number, w: number, lanes: number): Box[] {
  const p = 1.2 * M
  const out = [
    box("gate", cx - w / 2 - p, y - p / 2, cx - w / 2, y + p / 2, 0, 7),
    box("gate", cx + w / 2, y - p / 2, cx + w / 2 + p, y + p / 2, 0, 7),
    box("gate", cx - w / 2 - p, y - p / 2, cx + w / 2 + p, y + p / 2, 6, 7.4),
  ]
  // gardurile mobile dintre culoare (doar spre interior)
  const span = w * 0.9
  for (let k = 0; k <= lanes; k++) {
    const x = cx - span / 2 + (span * k) / lanes
    out.push(box("kiosk", x - 0.25 * M, y - 26, x + 0.25 * M, y - 4, 0, 1.1))
  }
  return out
}

/** campingul: corturi mici, în rânduri ușor neregulate */
function camping(poly: Pt[], free: (x: number, y: number) => number): Box[] {
  const r = rng(11)
  const b = bbox(poly)
  const out: Box[] = []
  const step = 9
  for (let y = b.y0 + 6; y < b.y1 - 4; y += step) {
    for (let x = b.x0 + 6; x < b.x1 - 4; x += step) {
      if (r() < 0.18) continue // locuri libere și alei
      const px = x + (r() - 0.5) * 3
      const py = y + (r() - 0.5) * 3
      if (!inPoly(px, py, poly) || free(px, py) < 6) continue
      const w = 2.6 * M + r() * 1.4 * M
      const d = 3 * M + r() * 1.2 * M
      out.push(box("camp", px - w / 2, py - d / 2, px + w / 2, py + d / 2, 0, 1.1 + r() * 0.5))
    }
  }
  return out
}

/** gardul incintei, cu goluri la porți */
function fence(gates: number[]): Box[] {
  const t = 0.5 * M
  const h = 2.2
  const { x0, y0, x1, y1 } = FENCE
  const out = [box("gate", x0, y0, x1, y0 + t, 0, h), box("gate", x0, y0, x0 + t, y1, 0, h), box("gate", x1 - t, y0, x1, y1, 0, h)]
  // latura de jos: întreruptă la porți
  const cuts = [...gates].sort((a, b) => a - b)
  let a = x0
  for (const g of cuts) {
    out.push(box("gate", a, y1 - t, g - 22, y1, 0, h))
    a = g + 22
  }
  out.push(box("gate", a, y1 - t, x1, y1, 0, h))
  return out
}

/** zonele (unități locale) unde nu punem coloane de mulțime: sub corturi și sub cabina FOH */
export interface Twin {
  boxes: Box[]
  fence: Box[]
  keepOut: { x0: number; y0: number; x1: number; y1: number }[]
}

/** tot amplasamentul în relief, din graf */
export function buildTwin(g: Graph): Twin {
  const boxes: Box[] = []
  const keepOut: Twin["keepOut"] = []
  const keep = (bs: Box[]) => {
    for (const b of bs) {
      const q = bbox(b.poly)
      keepOut.push({ x0: q.x0 - 1, y0: q.y0 - 1, x1: q.x1 + 1, y1: q.y1 + 1 })
    }
    return bs
  }
  const free = clearance(g)
  for (const s of g.stages) boxes.push(...stage(s))

  // roata panoramică lângă scena a doua, spre intrare (dacă locul e liber de alei)
  const second = g.stages.find((s) => s.rect[2] * VENUE.metersPerUnit <= 60)
  if (second) {
    const [x, y, w, h] = second.rect
    const wx = x + w / 2 - 20
    const wy = y + h + 53
    if (free(wx, wy) > 12) boxes.push(...keep(wheel(wx, wy)))
  }
  // instalația de artă (domul), între barul de vest și intrare
  if (free(205, 322) > 12) boxes.push(...keep(dome(205, 322, 7)))

  for (const z of Object.values(g.zones)) {
    const b = bbox(z.poly)
    const [cx, cy] = centroid(z.poly)
    const w = b.x1 - b.x0
    const h = b.y1 - b.y0
    switch (z.type) {
      case "bar":
        boxes.push(...keep(tent("tent", cx, cy, w * 0.62, h * 0.4, 3.6)))
        break
      case "food":
        // food trucks pe laturile de sus și de jos, mesele în mijloc rămân libere
        boxes.push(...keep(row("kiosk", b.x0 + 8, b.x1 - 8, b.y0 + 3, b.y0 + 3 + 3.2 * M, 6.5 * M, 3, 3.1)))
        boxes.push(...keep(row("kiosk", b.x0 + 8, b.x1 - 8, b.y1 - 3 - 3.2 * M, b.y1 - 3, 6.5 * M, 3, 3.1)))
        // mesele cu bănci dintre rânduri, fără să blocheze aleile
        for (let ty = b.y0 + 3 + 3.2 * M + 7; ty < b.y1 - 3 - 3.2 * M - 5; ty += 6)
          for (let tx = b.x0 + 12; tx < b.x1 - 10; tx += 6.5)
            if (free(tx, ty) > 5) boxes.push(...keep([box("kiosk", tx - 1.1 * M, ty - 0.8 * M, tx + 1.1 * M, ty + 0.8 * M, 0, 0.75)]))
        break
      case "toilets":
        boxes.push(...keep(row("cabin", b.x0 + 3, b.x1 - 3, b.y0 + 2, b.y0 + 2 + 1.5 * M, 1.5 * M, 0.6, 2.4)))
        boxes.push(...keep(row("cabin", b.x0 + 3, b.x1 - 3, b.y1 - 2 - 1.5 * M, b.y1 - 2, 1.5 * M, 0.6, 2.4)))
        break
      case "camping":
        boxes.push(...camping(z.poly, free))
        break
      case "stage_crowd": {
        // cabina FOH (regia de sunet) în mijlocul publicului, puțin în lateral față de axa scenei
        const fx = cx + w * 0.07
        const fy = b.y0 + h * 0.32
        boxes.push(...keep(tent("tent", fx, fy, 9 * M, 6 * M, 3.4, false)))
        boxes.push(...keep([box("kiosk", fx - 3.5 * M, fy - 2 * M, fx + 3.5 * M, fy + 2 * M, 0, 1.4)]))
        break
      }
    }
  }

  // punctele medicale: corturi albe
  for (const n of ["PM1", "PM2"]) {
    const p = g.nodes[n]
    if (p) boxes.push(...tent("med", p.x, p.y, 8 * M, 6 * M, 3.2, false))
  }

  // porțile din gard (nodurile G*)
  const gx: number[] = []
  for (const [id, n] of Object.entries(g.nodes)) {
    if (!/^G\d+$/.test(id)) continue
    gx.push(n.x)
    boxes.push(...gate(n.x, FENCE.y1 - 0.5 * M, id === "G1" ? 26 : 18, id === "G1" ? 6 : 3))
  }

  return { boxes, fence: fence(gx), keepOut }
}

export const boxesFC = (bs: Box[]): FeatureCollection<Polygon> => ({
  type: "FeatureCollection",
  features: bs.map(
    (b): Feature<Polygon> => ({
      type: "Feature",
      properties: { part: b.part, base: b.base, top: b.top },
      geometry: { type: "Polygon", coordinates: [[...b.poly.map(ll), ll(b.poly[0])]] },
    })
  ),
})

// ---------- mulțimea ca bare 3D: o grilă regulată pe fiecare zonă, înălțimea = densitatea măsurată ----------
export interface Column {
  zone: string
  /** grupurile de oameni și apropierea de scenă (0,45–1,9) */
  k: number
  poly: Pt[]
}

/** zgomot lent (0…1): grupuri de oameni de ~30–60 u */
const clumps = (x: number, y: number) => 0.5 + 0.28 * Math.sin(x / 23 + 1.3) * Math.sin(y / 17 + 0.7) + 0.22 * Math.sin((x + 1.7 * y) / 41 + 2.1)

export function crowdColumns(g: Graph, keepOut: Twin["keepOut"]): Column[] {
  const STEP = 8
  const S = 2 // jumătatea laturii unei bare (≈ 2,9 m); între bare rămâne o alee cât o bară
  const out: Column[] = []
  for (const [zid, z] of Object.entries(g.zones)) {
    if (z.type === "camping") continue // acolo sunt corturile
    const b = bbox(z.poly)
    const stage = z.type === "stage_front" || z.type === "stage_crowd"
    // grila e aliniată la origine, ca barele vecinilor să nu se calce între zone
    for (let y = Math.ceil(b.y0 / STEP) * STEP + STEP / 2; y < b.y1; y += STEP) {
      for (let x = Math.ceil(b.x0 / STEP) * STEP + STEP / 2; x < b.x1; x += STEP) {
        if (!inPoly(x, y, z.poly)) continue
        if (keepOut.some((r) => x > r.x0 - S && x < r.x1 + S && y > r.y0 - S && y < r.y1 + S)) continue
        const toStage = stage ? 1.3 - 0.6 * ((y - b.y0) / Math.max(1, b.y1 - b.y0)) : 1
        out.push({
          zone: zid,
          k: Math.round((0.45 + clumps(x, y)) * toStage * 100) / 100,
          poly: [
            [x - S, y - S],
            [x + S, y - S],
            [x + S, y + S],
            [x - S, y + S],
          ],
        })
      }
    }
  }
  return out
}

/** inelul unei zone (zid subțire pe contur), pentru zidurile de risc */
export function wallRing(poly: Pt[], t = 1.1): Pt[][] {
  const c = centroid(poly)
  const inner = poly.map(([x, y]): Pt => {
    const d = Math.hypot(x - c[0], y - c[1]) || 1
    const s = Math.max(0, 1 - (t * 1.4) / d)
    return [c[0] + (x - c[0]) * s, c[1] + (y - c[1]) * s]
  })
  return [poly, inner.reverse()]
}
