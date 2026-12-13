// Tipurile pentru builderele din terrain.js folosite și în afara festivalului.
import type * as THREE from "three"

/** copaci instanțiați pe specii: [x, z, specia?] în metri locali; specia: round | tall | young | pine */
export function makeTrees(pts: [number, number, string?][], seed?: number): THREE.Group
