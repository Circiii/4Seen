// Tipurile pentru modulul JS bpmore/index.js: elementele hărții oficiale Beach, Please! 2026 care lipseau din replică
// (standuri cu nume, parteneri, facilități, intrări, atracții, FOH, backstage, gard, mobilier), în metri locali.
import type * as THREE from "three"

export interface BPMoreShared {
  uTime: { value: number }
  uBeat: { value: number }
  /** poziția camerei în coordonatele lumii */
  uCam: { value: THREE.Vector3 }
}

export interface BPMore {
  /** nisipul Arenei, piața Essence, marcajele Fast Lane: depthTest/depthWrite false, renderOrder 6 (suprafețe) și 7 (text) */
  ground: THREE.Group
  /** tot ce stă în picioare; top.userData.counts = câte elemente din fiecare fel */
  top: THREE.Group
  /** t secunde, beat 0..1, bar = indexul măsurii, drop 0/1 (rotesc doar star flyer-ul și pendulul) */
  update(t: number, beat: number, bar: number, drop: number): void
  /** [x, z, rază] în metri locali */
  footprints: [number, number, number][]
}

export function makeMore(shared: BPMoreShared): BPMore
