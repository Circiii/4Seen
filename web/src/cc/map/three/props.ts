// Recuzita festivalului: roata mare cu LED-uri, focurile de artificii de pe drop, reflectoarele care mătură
// cerul, steagurile, containerele din spatele scenei și firma de la intrare. Construite în metri, cu fața spre +z.
import * as THREE from "three"
import type { Shared } from "./festival"
import { AMBER, box, glow, INK, lam, TEAL } from "./look"
import { beam, textTexture, type Show } from "./stage"
import { boxUV, texMat } from "./textures"

const TAU = Math.PI * 2

// ================= ROATA MARE =================
export function makeWheel(R = 15) {
  const g = new THREE.Group()
  const metal = lam(0xb9bdc4)
  const hubY = R + 3.2
  // picioarele în A, de o parte și de alta a roții
  for (const sz of [-1, 1])
    for (const sx of [-1, 1]) {
      const L = Math.hypot(hubY, R * 0.5)
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.42, L, 6), metal)
      leg.position.set((sx * R * 0.25) / 1, hubY / 2, sz * 2.1)
      leg.rotation.z = -sx * Math.atan2(R * 0.5, hubY)
      g.add(leg)
    }
  g.add(box(R * 1.4, 0.5, 6, lam(0x2a2b2f), 0, 0, 0))
  const rot = new THREE.Group()
  rot.position.y = hubY
  rot.userData.animated = true
  g.add(rot)
  for (const off of [-1.1, 1.1]) {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(R, 0.22, 6, 72), metal)
    ring.position.z = off
    rot.add(ring)
  }
  const spokes: THREE.BufferGeometry[] = []
  for (let i = 0; i < 24; i++) spokes.push(new THREE.BoxGeometry(0.12, R, 0.12).translate(0, R / 2, 0).rotateZ((i / 24) * TAU))
  rot.add(new THREE.Mesh(mergeAll(spokes), metal))
  rot.add(new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.1, 2.6, 16).rotateX(Math.PI / 2), lam(0x2a2b2f)))
  // becurile de pe cerc: o lumină care aleargă, alb și chihlimbar
  const N = 192
  const bulbs = new THREE.InstancedMesh(new THREE.SphereGeometry(0.2, 6, 4), new THREE.MeshBasicMaterial({ color: 0xffffff }), N)
  const M = new THREE.Matrix4()
  for (let i = 0; i < N; i++) {
    const a = (i / N) * TAU
    M.makeTranslation(Math.cos(a) * R, Math.sin(a) * R, i % 2 ? 1.3 : -1.3)
    bulbs.setMatrixAt(i, M)
    bulbs.setColorAt(i, new THREE.Color(INK))
  }
  bulbs.frustumCulled = false
  rot.add(bulbs)
  // cabinele rămân drepte cât se învârte roata
  const cabins: THREE.Mesh[] = []
  const cabMat = lam(0xd9dce1, 0xffcf8a, 0.35)
  const cabGroup = new THREE.Group()
  cabGroup.userData.animated = true
  g.add(cabGroup)
  for (let i = 0; i < 16; i++) {
    const c = new THREE.Mesh(new THREE.BoxGeometry(1.8, 2, 2.2), cabMat)
    cabGroup.add(c)
    cabins.push(c)
  }
  const ca = new THREE.Color(INK)
  const cb = new THREE.Color(AMBER)
  const cc = new THREE.Color()
  return {
    group: g,
    update(s: Show) {
      const a0 = s.t * 0.05
      rot.rotation.z = a0
      rot.updateMatrix()
      cabins.forEach((c, i) => {
        const a = (i / cabins.length) * TAU + a0
        c.position.set(Math.cos(a) * R, hubY + Math.sin(a) * R - 1.6, 0)
        c.updateMatrix()
      })
      for (let i = 0; i < N; i++) {
        const k = (i / N) * 6 - s.t * 0.5
        const f = k - Math.floor(k)
        const chase = Math.pow(1 - f, 6)
        cc.copy(i % 12 < 6 ? ca : cb).multiplyScalar(0.35 + 1.4 * chase + s.drop * s.beat * 0.6)
        bulbs.setColorAt(i, cc)
      }
      bulbs.instanceColor!.needsUpdate = true
    },
  }
}

function mergeAll(list: THREE.BufferGeometry[]) {
  // îmbinare simplă (toate au aceleași atribute)
  const pos: number[] = []
  const nor: number[] = []
  const idx: number[] = []
  let off = 0
  for (const g of list) {
    const p = g.attributes.position
    const n = g.attributes.normal
    for (let i = 0; i < p.count; i++) {
      pos.push(p.getX(i), p.getY(i), p.getZ(i))
      nor.push(n.getX(i), n.getY(i), n.getZ(i))
    }
    const ia = g.index!.array
    for (let i = 0; i < ia.length; i++) idx.push(ia[i] + off)
    off += p.count
  }
  const out = new THREE.BufferGeometry()
  out.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3))
  out.setAttribute("normal", new THREE.Float32BufferAttribute(nor, 3))
  out.setIndex(idx)
  return out
}

// ================= FOCURI DE ARTIFICII =================
/** explozii deasupra scenei mari, doar pe drop; particulele sunt instanțe mici, aditive */
export function makeFireworks(origin: THREE.Vector3) {
  const PER = 140
  const B = 5
  const geo = new THREE.OctahedronGeometry(0.55, 0)
  const mat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false })
  const mesh = new THREE.InstancedMesh(geo, mat, PER * B)
  mesh.frustumCulled = false
  mesh.userData.animated = true
  const dirs: THREE.Vector3[] = []
  for (let i = 0; i < PER; i++) {
    const u = Math.random() * 2 - 1
    const a = Math.random() * TAU
    const s = Math.sqrt(1 - u * u)
    const sp = 0.8 + Math.random() * 0.2
    dirs.push(new THREE.Vector3(Math.cos(a) * s * sp, u * sp, Math.sin(a) * s * sp))
  }
  const bursts = Array.from({ length: B }, () => ({ t0: -99, o: new THREE.Vector3(), col: new THREE.Color(), r: 30 }))
  const pal = [new THREE.Color(INK), new THREE.Color(AMBER), new THREE.Color(TEAL)]
  const M = new THREE.Matrix4()
  const c = new THREE.Color()
  const v = new THREE.Vector3()
  let next = 0
  let k = 0
  for (let i = 0; i < PER * B; i++) {
    M.makeScale(0, 0, 0)
    mesh.setMatrixAt(i, M)
    mesh.setColorAt(i, c.setRGB(0, 0, 0))
  }
  return {
    mesh,
    update(s: Show) {
      const t = s.t
      if (s.drop > 0.5 && t > next) {
        const b = bursts[k++ % B]
        b.t0 = t
        b.o.set(origin.x + (Math.random() - 0.5) * 70, origin.y + 45 + Math.random() * 35, origin.z + (Math.random() - 0.5) * 40)
        b.col.copy(pal[Math.floor(Math.random() * pal.length)])
        b.r = 24 + Math.random() * 16
        next = t + 0.5 + Math.random() * 0.9
      }
      bursts.forEach((b, bi) => {
        const dt = t - b.t0
        const live = dt >= 0 && dt < 2.8
        const e = 1 - Math.exp(-dt * 2.4)
        const fade = live ? Math.max(0, 1 - dt / 2.8) : 0
        for (let i = 0; i < PER; i++) {
          const id = bi * PER + i
          if (!live) {
            M.makeScale(0, 0, 0)
          } else {
            v.copy(dirs[i]).multiplyScalar(b.r * e).add(b.o)
            v.y -= 4 * dt * dt
            const sc = 0.6 + fade
            M.makeScale(sc, sc, sc).setPosition(v)
          }
          mesh.setMatrixAt(id, M)
          const tw = 0.7 + 0.3 * Math.sin(t * 30 + i)
          mesh.setColorAt(id, c.copy(i % 7 === 0 ? pal[0] : b.col).multiplyScalar(fade * tw * 1.6))
        }
      })
      mesh.instanceMatrix.needsUpdate = true
      mesh.instanceColor!.needsUpdate = true
    },
  }
}

// ================= REFLECTOARE PE CER =================
export function makeSearchlights(shared: Shared, spots: THREE.Vector3[]) {
  const g = new THREE.Group()
  const list = spots.map((p, i) => {
    const base = new THREE.Group()
    base.position.copy(p)
    base.add(box(2.2, 1.6, 2.2, lam(0x26272b), 0, 0, 0))
    const piv = new THREE.Object3D()
    piv.position.set(0, 2, 0)
    piv.userData.animated = true
    const b = beam(shared, 420, 9)
    piv.add(b)
    piv.add(box(1.4, 1.4, 1.4, glow(INK, 1.4), 0, -0.7, 0))
    base.add(piv)
    g.add(base)
    const mat = b.material as THREE.ShaderMaterial
    mat.uniforms.uCol.value = new THREE.Color(i % 2 ? 0xdfe7ff : 0xfff1dc)
    return { piv, mat, i }
  })
  return {
    group: g,
    update(s: Show) {
      for (const l of list) {
        const ph = l.i * 1.9
        l.piv.rotation.set(-(Math.PI / 2 - (0.55 + 0.2 * Math.sin(s.t * 0.21 + ph))), s.t * 0.17 + ph, 0, "YXZ")
        l.piv.updateMatrix()
        l.mat.uniforms.uInt.value = 0.16 + 0.12 * s.drop
      }
    },
  }
}

// ================= STEAGURI =================
/** steag „feather” (pânză înaltă, curbată), luminat discret din spate */
const FLAG_GEO = (() => {
  const shape = new THREE.Shape()
  shape.moveTo(0, 0)
  shape.lineTo(0, 4.6)
  shape.quadraticCurveTo(1.4, 4.9, 1.25, 3.2)
  shape.quadraticCurveTo(1.05, 1.2, 0.9, 0)
  shape.lineTo(0, 0)
  return new THREE.ShapeGeometry(shape, 6).translate(0.06, 1.2, 0)
})()
const flagMats = new Map<number, THREE.MeshLambertMaterial>()
export function flag(hex: number) {
  const g = new THREE.Group()
  g.add(box(0.07, 5.9, 0.07, lam(0x3a3b3f), 0, 0, 0))
  let fm = flagMats.get(hex)
  if (!fm) {
    fm = new THREE.MeshLambertMaterial({ color: hex, emissive: hex, emissiveIntensity: 0.22, side: THREE.DoubleSide })
    flagMats.set(hex, fm)
  }
  const m = new THREE.Mesh(FLAG_GEO, fm)
  g.add(m)
  return g
}

// ================= CONTAINERE =================
export function container(hex: number) {
  const m = new THREE.Mesh(boxUV(12.2, 2.6, 2.45, 2.2).translate(0, 1.3, 0), texMat("metal", hex))
  return m
}

// ================= FIRMA DE LA INTRARE =================
export function gateSign(text: string, w: number) {
  const tex = textTexture(text, "", 2048, 256)
  const m = new THREE.Mesh(
    new THREE.PlaneGeometry(w, w / 8),
    new THREE.MeshBasicMaterial({ map: tex, color: new THREE.Color(INK).multiplyScalar(1.4), transparent: true, depthWrite: false, side: THREE.DoubleSide })
  )
  return m
}
