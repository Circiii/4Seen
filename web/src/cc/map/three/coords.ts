// Coordonatele scenei 3D: metri locali în jurul centrului gardului, x spre est, z spre sud, y în sus.
// Totul trece prin toLngLat din ../geo, deci obiectele 3D stau exact unde pune serverul zonele, nodurile și echipele.
import type { Pt } from "@/lib/types"
import { FENCE_CENTER, toLngLat } from "../geo"

// Mercator ca în MapLibre (lumea = pătratul [0, 1]), calculat aici ca biblioteca hărții să rămână încărcată la cerere
const mx = (lon: number) => (180 + lon) / 360
const my = (lat: number) => (180 - (180 / Math.PI) * Math.log(Math.tan(Math.PI / 4 + (lat * Math.PI) / 360))) / 360
const [OLON, OLAT] = toLngLat(FENCE_CENTER[0], FENCE_CENTER[1])
/** originea scenei (centrul gardului) în coordonate Mercator, la sol */
export const ORIGIN = { x: mx(OLON), y: my(OLAT), z: 0 }
/** câte unități Mercator are un metru la originea scenei */
export const MPU = 1 / (2 * Math.PI * 6371008.8) / Math.cos((OLAT * Math.PI) / 180)

/** [lon, lat] → [x, z] în metri locali */
export function fromLngLat(lon: number, lat: number): Pt {
  return [(mx(lon) - ORIGIN.x) / MPU, (my(lat) - ORIGIN.y) / MPU]
}

// unitățile grafului se transformă liniar (rotație + scară); o calculăm o dată
const O = fromLngLat(...toLngLat(0, 0))
const X = fromLngLat(...toLngLat(1000, 0))
const Y = fromLngLat(...toLngLat(0, 1000))
const AX: Pt = [(X[0] - O[0]) / 1000, (X[1] - O[1]) / 1000]
const AY: Pt = [(Y[0] - O[0]) / 1000, (Y[1] - O[1]) / 1000]

/** metri pe o unitate a grafului (~0,72) */
export const UNIT_M = Math.hypot(AX[0], AX[1])

/** unități ale grafului → metri locali [x, z] */
export const g2l = (x: number, y: number): Pt => [O[0] + AX[0] * x + AY[0] * y, O[1] + AX[1] * x + AY[1] * y]
export const gp = (p: Pt): Pt => g2l(p[0], p[1])

/**
 * Rotația în jurul lui y pentru un obiect construit cu fața spre +z local,
 * ca să privească pe direcția (dx, dy) din graf.
 */
export function yawOf(dx: number, dy: number) {
  const vx = AX[0] * dx + AY[0] * dy
  const vz = AX[1] * dx + AY[1] * dy
  return Math.atan2(vx, vz)
}

/** rotația care aliniază axa +x a obiectului cu direcția (dx, dy) din graf */
export const alongOf = (dx: number, dy: number) => yawOf(dx, dy) - Math.PI / 2

// ---------- geometrie în unitățile grafului ----------
export function segDist(px: number, py: number, a: Pt, b: Pt) {
  const dx = b[0] - a[0]
  const dy = b[1] - a[1]
  const L = dx * dx + dy * dy || 1
  const t = Math.max(0, Math.min(1, ((px - a[0]) * dx + (py - a[1]) * dy) / L))
  return Math.hypot(px - a[0] - t * dx, py - a[1] - t * dy)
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

export function polyArea(p: Pt[]) {
  let a = 0
  for (let i = 0; i < p.length; i++) {
    const [x1, y1] = p[i]
    const [x2, y2] = p[(i + 1) % p.length]
    a += x1 * y2 - x2 * y1
  }
  return Math.abs(a) / 2
}

/** generator determinist (mulberry32) */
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

// inversul lui g2l: metri locali → unități ale grafului
const DET = AX[0] * AY[1] - AY[0] * AX[1]
export const l2g = (x: number, z: number): Pt => {
  const dx = x - O[0]
  const dz = z - O[1]
  return [(dx * AY[1] - AY[0] * dz) / DET, (AX[0] * dz - dx * AX[1]) / DET]
}

/** zgomot de valoare 2D, neted, în [0, 1] (pentru pâlcuri de oameni și petice de iarbă bătătorită) */
function hash2(x: number, y: number) {
  const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453
  return s - Math.floor(s)
}
export function noise2(x: number, y: number) {
  const ix = Math.floor(x)
  const iy = Math.floor(y)
  const fx = x - ix
  const fy = y - iy
  const ux = fx * fx * (3 - 2 * fx)
  const uy = fy * fy * (3 - 2 * fy)
  const a = hash2(ix, iy)
  const b = hash2(ix + 1, iy)
  const c = hash2(ix, iy + 1)
  const d = hash2(ix + 1, iy + 1)
  return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy
}
export const fbm = (x: number, y: number) => noise2(x, y) * 0.55 + noise2(x * 2.1 + 7, y * 2.1 + 3) * 0.3 + noise2(x * 4.3 + 1, y * 4.3 + 9) * 0.15
