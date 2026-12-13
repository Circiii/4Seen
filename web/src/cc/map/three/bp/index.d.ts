// Tipurile pentru modulul JS bp/index.js (conținutul festivalului Beach, Please! portat din replica bp3d).
import type * as THREE from "three"

export interface BPShared {
  uTime: { value: number }
  uBeat: { value: number }
  /** poziția camerei în coordonatele lumii (același spațiu ca modelMatrix * position) */
  uCam: { value: THREE.Vector3 }
}

export interface BPStats {
  drawCalls: number
  instances: number
  tents: number
  cars: number
  bulbs: number
  trees: number
  palms: number
  merged: { merged: number; meshes: number }
  /** gardul campingului (panouri), mobilierul aleilor, triunghiurile vegetației */
  terrain: { campingFence: number; furniture: Record<string, number>; vegetationTris: number }
}

export interface BP {
  /** tot ce stă culcat pe sol: depthTest/depthWrite false, ordonat prin renderOrder (1…9) */
  ground: THREE.Group
  /** toate obiectele 3D în picioare; top.userData.stats: BPStats */
  top: THREE.Group
  /** t secunde, beat 0..1 la 126 BPM, bar = indexul măsurii, drop 0/1 */
  update(t: number, beat: number, bar: number, drop: number): void
  /** [x, z, rază] în metri locali */
  footprints: [number, number, number][]
}

export function makeBP(shared: BPShared): BP
