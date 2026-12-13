// Ce știe scena 3D despre graful serverului: tipurile comune (uniformele partajate, obstacolele mulțimii,
// scenele cu fața spre public, locurile care adună oameni) și cum se citesc din graf.
import type * as THREE from "three"
import type { Graph, Pt } from "@/lib/types"

/** uniformele comune tuturor materialelor animate */
export interface Shared {
  uTime: { value: number }
  uBeat: { value: number }
  /** 1 cât ține drop-ul (lasere, artificii, brațele sus) */
  uDrop: { value: number }
  /** poziția camerei, în metri locali */
  uCam: { value: THREE.Vector3 }
}

/** obstacol pentru mulțime, în unitățile grafului */
export interface Obstacle {
  x: number
  y: number
  r: number
}

export interface StageInfo {
  /** fața scenei (centrul marginii din față) și direcția spre public, în unitățile grafului */
  front: Pt
  dir: Pt
  /** lățimea scenei, în unități */
  w: number
  main: boolean
}

/** locuri care adună oameni în jurul lor (baruri, mâncare, toalete, porți), în unitățile grafului */
export interface Hot {
  x: number
  y: number
  r: number
}

const centroid = (poly: Pt[]): Pt => [poly.reduce((a, p) => a + p[0], 0) / poly.length, poly.reduce((a, p) => a + p[1], 0) / poly.length]

/** scenele din graf: publicul e spre zona „stage_front” cea mai apropiată */
export function stageInfos(g: Graph): StageInfo[] {
  return g.stages.map((s, i) => {
    const [x, y, w, h] = s.rect
    const cx = x + w / 2
    const cy = y + h / 2
    let best: Pt = [0, 1]
    let bd = 1e9
    for (const z of Object.values(g.zones)) {
      if (z.type !== "stage_front") continue
      const [zx, zy] = centroid(z.poly)
      const dd = Math.hypot(zx - cx, zy - cy)
      if (dd < bd) {
        bd = dd
        best = Math.abs(zx - cx) > Math.abs(zy - cy) ? [Math.sign(zx - cx), 0] : [0, Math.sign(zy - cy)]
      }
    }
    const across = best[0] !== 0 ? h : w
    const along = best[0] !== 0 ? w : h
    return { front: [cx + (best[0] * along) / 2, cy + (best[1] * along) / 2], dir: best, w: across, main: i === 0 }
  })
}

/** unde se strâng oamenii în zonele fără scenă: lângă centrul zonei și la porți */
export function hotSpots(g: Graph): Hot[] {
  const out: Hot[] = []
  for (const z of Object.values(g.zones)) {
    if (z.type === "stage_front" || z.type === "stage_crowd" || z.type === "camping") continue
    const [x, y] = centroid(z.poly)
    const xs = z.poly.map((p) => p[0])
    const ys = z.poly.map((p) => p[1])
    const size = Math.min(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys))
    out.push({ x, y, r: Math.max(10, size * 0.42) })
  }
  for (const id of ["G1", "G2"]) {
    const n = g.nodes[id]
    if (n) out.push({ x: n.x, y: n.y, r: 18 })
  }
  return out
}
