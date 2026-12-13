// Geometria hărții: unitățile locale ale grafului (≈ metri, x spre dreapta, y în jos)
// așezate peste amplasarea reală Beach, Please! de la Costinești.
import type { Graph, Pt } from "@/lib/types"
import { MAP_PADDING } from "@/cc/layout"

export type Padding = { top: number; bottom: number; left: number; right: number }

/**
 * Unde stă schema pe pământ. lat/lon = punctul local (0, 0) al grafului.
 * Incinta reală NIBIRU, unde are loc Beach, Please! (între Costinești și Tuzla). Așezarea vine dintr-o potrivire
 * prin cele mai mici pătrate (robustă) a schemei peste amplasarea oficială 2026: scenele (poziție și fața spre public)
 * contează cel mai mult, apoi intrările, apoi barurile, mâncarea, toaletele și spitalul de campanie.
 * MAIN STAGE cade pe scena Beach, Please! din sud-vest, cu fața spre nord-nord-est, iar SCENA 2 pe Nibiru Arena,
 * în sud; zonele „foh” și „main” ajung în fața scenei mari. Pe schemă, privind de pe scena mare spre public,
 * Scena 2 e în stânga; pe teren Nibiru Arena e în dreapta, așa că `mirror` întoarce axa x a grafului:
 * −y merge spre `bearing`, +x spre bearing − 90°, +y spre bearing + 180°. `metersPerUnit` pune scenele la distanța
 * lor reală. Porțile, campingul și marginile gardului schemei nu au corespondent exact pe teren: zonele rămân
 * schematice („Amplasare orientativă”).
 */
export const VENUE = { lat: 43.965302, lon: 28.638597, bearing: 231.7, metersPerUnit: 0.692, mirror: true } as const

/** gardul schemei (unități locale) */
export const FENCE = { x0: 6, y0: -4, x1: 710, y1: 422 } as const
export const FENCE_CENTER: Pt = [(FENCE.x0 + FENCE.x1) / 2, (FENCE.y0 + FENCE.y1) / 2]

const RAD = Math.PI / 180
const PHI = VENUE.lat * RAD
// metri pe grad la latitudinea locului
const M_LAT = 111132.92 - 559.82 * Math.cos(2 * PHI)
const M_LON = 111412.84 * Math.cos(PHI) - 93.5 * Math.cos(3 * PHI)
const COS_B = Math.cos(VENUE.bearing * RAD)
const SIN_B = Math.sin(VENUE.bearing * RAD)
/** schema e în oglindă față de teren: x al grafului se întoarce înainte de rotație */
const MX = VENUE.mirror ? -1 : 1

/** din unități locale în [lon, lat] */
export function toLngLat(x: number, y: number): [number, number] {
  const s = VENUE.metersPerUnit
  const xm = MX * x
  const east = s * (xm * COS_B - y * SIN_B)
  const north = s * (-xm * SIN_B - y * COS_B)
  return [VENUE.lon + east / M_LON, VENUE.lat + north / M_LAT]
}

export const ll = (p: Pt) => toLngLat(p[0], p[1])

/** inel închis pentru poligoane GeoJSON */
export function ring(poly: Pt[]): [number, number][] {
  const r = poly.map(ll)
  r.push(r[0])
  return r
}

export const rectPoly = (x: number, y: number, w: number, h: number): Pt[] => [
  [x, y],
  [x + w, y],
  [x + w, y + h],
  [x, y + h],
]

export const centroid = (p: Pt[]): Pt => p.reduce<Pt>((a, q) => [a[0] + q[0] / p.length, a[1] + q[1] / p.length], [0, 0])

export function bbox(p: Pt[]) {
  const xs = p.map((q) => q[0])
  const ys = p.map((q) => q[1])
  return { x0: Math.min(...xs), y0: Math.min(...ys), x1: Math.max(...xs), y1: Math.max(...ys) }
}

export function inPoly(x: number, y: number, poly: Pt[]) {
  let c = false
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i]
    const [xj, yj] = poly[j]
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c
  }
  return c
}

/** conul de vedere al unei camere: din m spre t, deschidere 2·half grade, lungime R (unități locale) */
export function cone(m: Pt, t: Pt, R: number, half = 33): [number, number][] {
  const a = Math.atan2(t[1] - m[1], t[0] - m[0])
  const h = half * RAD
  const out: [number, number][] = [ll(m)]
  const n = 14
  for (let k = 0; k <= n; k++) {
    const u = a - h + (2 * h * k) / n
    out.push(toLngLat(m[0] + R * Math.cos(u), m[1] + R * Math.sin(u)))
  }
  out.push(ll(m))
  return out
}

// unde e montată camera demo a fiecărei zone (stâlp de lumini, turn de sunet, poartă)
const CAM_MOUNT: Record<string, Pt> = {
  foh: [486, 46], main: [190, 128], entr: [438, 406], s2: [660, 244], food: [236, 318], barw: [134, 140],
  bare: [574, 236], toilw: [90, 252], toile: [624, 290], camp: [116, 150],
}

export interface CamGeo {
  /** punctul de montaj */
  m: Pt
  /** spre ce privește */
  t: Pt
  R: number
  /** jumătate din unghiul de vedere, în grade */
  half: number
}

export interface CamPlace {
  zone: string
  kind?: string
  /** poziția trimisă de server (unități locale) */
  pos?: Pt | null
  /** direcția în grade: 0 = spre dreapta (est pe schemă), în sensul acelor de ceas */
  heading?: number | null
  /** unghiul de vedere în grade */
  fov?: number | null
}

/**
 * Poziția fiecărei camere. Dacă serverul trimite pos / heading / fov, le folosim. Altfel: camerele demo stau pe
 * stâlpul cunoscut al zonei; camerele live pe marginea dinspre mare a zonei, distribuite pe lățime.
 */
export function camGeometry(g: Graph, cams: Record<string, CamPlace>): Record<string, CamGeo> {
  const out: Record<string, CamGeo> = {}
  const liveByZone: Record<string, string[]> = {}
  for (const [id, c] of Object.entries(cams)) {
    const z = g.zones[c.zone]
    const half = (c.fov ?? ((c.kind ?? "demo") === "demo" ? 44 : 65)) / 2
    if (c.pos) {
      const m = c.pos
      if (c.heading != null) {
        const a = c.heading * RAD
        out[id] = { m, t: [m[0] + Math.cos(a), m[1] + Math.sin(a)], R: 60, half }
      } else {
        const t = z ? centroid(z.poly) : ([m[0], m[1] + 1] as Pt)
        out[id] = { m, t, R: Math.max(40, Math.min(80, Math.hypot(t[0] - m[0], t[1] - m[1]) * 0.8)), half }
      }
      continue
    }
    if (!z) continue
    if ((c.kind ?? "demo") === "demo" && CAM_MOUNT[c.zone]) {
      const t = centroid(z.poly)
      const m = CAM_MOUNT[c.zone]
      out[id] = { m, t, R: Math.max(40, Math.min(80, Math.hypot(t[0] - m[0], t[1] - m[1]) * 0.8)), half }
    } else {
      ;(liveByZone[c.zone] ||= []).push(id)
    }
  }
  for (const [zone, ids] of Object.entries(liveByZone)) {
    const poly = g.zones[zone].poly
    const t = centroid(poly)
    const b = bbox(poly)
    const step = Math.min(24, (b.x1 - b.x0 - 12) / Math.max(1, ids.length))
    ids.sort().forEach((id, k) => {
      const m: Pt = [t[0] + (k - (ids.length - 1) / 2) * step, b.y0 + 3]
      out[id] = { m, t, R: Math.max(40, Math.min(70, (t[1] - m[1]) * 1.1)), half: (cams[id].fov ?? 65) / 2 }
    })
  }
  return out
}

/** generator pseudo-aleator determinist (mulberry32): aceleași puncte la fiecare randare */
export function rng(seed: number) {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export interface CrowdPt {
  x: number
  y: number
  zone: string
  /** grupurile de oameni (0,45–1,45) și apropierea de scenă */
  k: number
}

/** zgomot lent (0…1): grupuri de oameni de ~30–60 u */
const clumps = (x: number, y: number) =>
  0.5 + 0.28 * Math.sin(x / 23 + 1.3) * Math.sin(y / 17 + 0.7) + 0.22 * Math.sin((x + 1.7 * y) / 41 + 2.1)

/** puncte pentru harta de căldură: o grilă cu zgomot, ~1 punct la 100 u², în fiecare zonă */
export function crowdPoints(g: Graph): CrowdPt[] {
  const r = rng(7)
  const out: CrowdPt[] = []
  const STEP = 10
  for (const [zid, z] of Object.entries(g.zones)) {
    const b = bbox(z.poly)
    const stage = z.type === "stage_front" || z.type === "stage_crowd"
    for (let y = b.y0 + STEP / 2; y < b.y1; y += STEP) {
      for (let x = b.x0 + STEP / 2; x < b.x1; x += STEP) {
        const px = x + (r() - 0.5) * STEP * 0.5
        const py = y + (r() - 0.5) * STEP * 0.5
        if (!inPoly(px, py, z.poly)) continue
        // publicul se strânge spre scenă (marea e sus, scenele la y mic) și în grupuri, nu uniform
        const toStage = stage ? 1.3 - 0.6 * ((py - b.y0) / Math.max(1, b.y1 - b.y0)) : 1
        out.push({ x: px, y: py, zone: zid, k: (0.45 + clumps(px, py)) * toStage })
      }
    }
  }
  return out
}

/**
 * Țărmul real (Marea Neagră) din imaginile satelitare, de la Tuzla spre Costinești, [lon, lat].
 * Fără internet, harta desenează marea din el, ca suprapunerile să rămână ancorate.
 */
const COAST: [number, number][] = [
  [28.674, 43.999], [28.67, 43.99], [28.66498, 43.98491], [28.66378, 43.98429], [28.66245, 43.98367],
  [28.66174, 43.98306], [28.66127, 43.98244], [28.66069, 43.98182], [28.65979, 43.9812], [28.6591, 43.98059],
  [28.65824, 43.97997], [28.65769, 43.97935], [28.65713, 43.97873], [28.65676, 43.97812], [28.65646, 43.9775],
  [28.65625, 43.97688], [28.65591, 43.97626], [28.65554, 43.97565], [28.65561, 43.97503], [28.65567, 43.97441],
  [28.6558, 43.97379], [28.65595, 43.97318], [28.65616, 43.97243], [28.65633, 43.97182], [28.65608, 43.9712],
  [28.65576, 43.97058], [28.65543, 43.96996], [28.65526, 43.96935], [28.65498, 43.96873], [28.65494, 43.96811],
  [28.65485, 43.96749], [28.65462, 43.96687], [28.65361, 43.96626], [28.65241, 43.96564], [28.65129, 43.96502],
  [28.65093, 43.9644], [28.64981, 43.96379], [28.64923, 43.96317], [28.6487, 43.96255], [28.64825, 43.96193],
  [28.64797, 43.96131], [28.64604, 43.96077], [28.6441, 43.95992], [28.64327, 43.95823], [28.64254, 43.95761],
  [28.6423, 43.95699], [28.64166, 43.95637], [28.64134, 43.95575], [28.64138, 43.95514], [28.64076, 43.95452],
  [28.64063, 43.9539], [28.64123, 43.95359], [28.6375, 43.945], [28.632, 43.93], [28.626, 43.91],
]
export const SEA_RING: [number, number][] = [...COAST, [28.8, 43.91], [28.8, 43.999], COAST[0]]

/** limitele în care se poate muta harta: Costinești – Tuzla */
export const MAX_BOUNDS: [number, number, number, number] = [28.59, 43.94, 28.73, 44.01]

/**
 * Vederea în relief: privim incinta dinspre intrare spre mare, înclinat, puțin rotit spre stânga ca scenele
 * să-și arate și o latură, nu doar fața. Marea rămâne în partea de sus a ecranului.
 */
export const VIEW_3D = { pitch: 54, turn: -24 } as const

/**
 * Camera care încadrează gardul în zona liberă dintre coloane (w × h px = tot ecranul), cu sus = spre mare.
 * Padding-ul (MAP_PADDING) rămâne pe cameră, deci și zborurile la incidente se centrează în zona liberă.
 * MapLibre: la zoom z lumea are 512·2^z px. În relief (view3d) aceeași încadrare, înclinată și rotită.
 */
export function venueCamera(w: number, h: number, view3d = false, pad: Padding = MAP_PADDING) {
  const s = VENUE.metersPerUnit
  const wm = (FENCE.x1 - FENCE.x0) * s
  const hm = (FENCE.y1 - FENCE.y0) * s
  // ecran mic: nu lăsăm zona liberă sub 240 px, ca harta să nu se micșoreze absurd
  const fw = Math.max(240, w - pad.left - pad.right)
  const fh = Math.max(200, h - pad.top - pad.bottom)
  const center = toLngLat(FENCE_CENTER[0], FENCE_CENTER[1])
  const zoomFor = (mpp: number) => Math.log2((40075016.686 * Math.cos(PHI)) / (512 * mpp))
  if (!view3d) return { center, zoom: zoomFor(Math.max(wm / fw, hm / fh) * 1.04), bearing: VENUE.bearing, pitch: 0, padding: pad }
  // în relief: dreptunghiul rotit, iar adâncimea se strânge cu înclinarea (aproximativ cos)
  const t = Math.abs(VIEW_3D.turn) * RAD
  const sw = wm * Math.cos(t) + hm * Math.sin(t)
  const sh = (wm * Math.sin(t) + hm * Math.cos(t)) * Math.cos(VIEW_3D.pitch * RAD)
  const zoom = zoomFor(Math.max(sw / fw, sh / fh) * 1.02)
  return { center, zoom, bearing: VENUE.bearing + VIEW_3D.turn, pitch: VIEW_3D.pitch, padding: pad }
}
