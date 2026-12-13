// Festivalul în 3D, construit din graful serverului (zone, noduri, muchii, scene): scenele cu lumini,
// gardul și porțile, barurile, food court-ul, toaletele, corturile medicale, campingul și stâlpii de lumină.
// Nimic nu stă pe o alee: fiecare obiect își verifică distanța față de muchiile grafului, ca rutele să rămână libere.
import * as THREE from "three"
import type { Graph, Pt } from "@/lib/types"
import { FENCE } from "../geo"
import { alongOf, g2l, inPoly, l2g, rng, segDist, UNIT_M, yawOf } from "./coords"
import { AMBER, box, glow, INK, lam, poolMaterial, RED, TEAL } from "./look"
import { container, flag, gateSign, makeFireworks, makeSearchlights, makeWheel } from "./props"
import { beam, makeStage, type Show, type StageBuilt } from "./stage"
import { boxUV, texMat } from "./textures"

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

export interface Shared {
  uTime: { value: number }
  uBeat: { value: number }
  uCam: { value: THREE.Vector3 }
}

const U2M = UNIT_M

/** distanța minimă (unități) de la un punct la muchiile și nodurile grafului */
function clearanceOf(g: Graph) {
  const segs: [Pt, Pt][] = []
  for (const e of g.edges) {
    const a = g.nodes[e.a]
    const b = g.nodes[e.b]
    if (a && b) segs.push([[a.x, a.y], [b.x, b.y]])
  }
  const nodes: Pt[] = Object.values(g.nodes).map((n) => [n.x, n.y])
  return (x: number, y: number) => {
    let d = 1e9
    for (const [a, b] of segs) d = Math.min(d, segDist(x, y, a, b))
    for (const n of nodes) d = Math.min(d, Math.hypot(x - n[0], y - n[1]))
    return d
  }
}

/** pune un obiect construit în metri (fața spre +z) la un punct din graf, privind pe direcția (dx, dy) */
function place(o: THREE.Object3D, x: number, y: number, yaw: number) {
  const [lx, lz] = g2l(x, y)
  o.position.set(lx, 0, lz)
  o.rotation.y = yaw
  o.updateMatrix()
  o.matrixAutoUpdate = false
  return o
}

// ---------- elementele mici ----------
function canopy(w: number, d: number, h: number, roofHex: number, stripHex: number) {
  const g = new THREE.Group()
  const post = lam(0x2a2a2e)
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) g.add(box(0.15, h, 0.15, post, sx * (w / 2 - 0.1), 0, sz * (d / 2 - 0.1)))
  g.add(box(w + 0.4, 0.25, d + 0.4, lam(roofHex), 0, h, 0))
  g.add(box(w, 0.08, 0.08, glow(stripHex, 1.1), 0, h - 0.1, d / 2 + 0.2))
  return g
}

function bar(w: number, d: number) {
  const g = canopy(w, d, 3.4, 0x2b2a2d, AMBER)
  const counter = texMat("wood", 0x7d756c)
  const tb = (bw: number, bh: number, bd: number, m: THREE.Material, x: number, z: number) => {
    const o = new THREE.Mesh(boxUV(bw, bh, bd, 1.6).translate(0, bh / 2, 0), m)
    o.position.set(x, 0, z)
    g.add(o)
  }
  tb(w, 1.1, 0.7, counter, 0, d / 2 - 0.4)
  tb(0.7, 1.1, d - 1, counter, -w / 2 + 0.4, 0)
  tb(0.7, 1.1, d - 1, counter, w / 2 - 0.4, 0)
  tb(w, 3.3, 0.15, texMat("metal", 0x6a6c70), 0, -d / 2 - 0.1)
  g.add(box(w - 1.4, 0.05, 0.5, glow(AMBER, 0.9), 0, 1.12, d / 2 - 0.4))
  // frigiderele din spate, luminate
  g.add(box(w - 2, 2, 0.6, glow(0xd8e2ea, 0.32), 0, 0, -d / 2 + 0.5))
  return g
}

function foodTruck(r: () => number) {
  const g = new THREE.Group()
  const body = texMat("metal", [0x5b5e63, 0x655a52, 0x4f5a5c, 0x6b6760][Math.floor(r() * 4)])
  const bodyM = new THREE.Mesh(boxUV(6, 2.7, 2.4, 1.8).translate(0, 1.35 + 0.45, 0), body)
  g.add(bodyM)
  g.add(box(1.8, 2, 2.3, lam(0x232326), 3.8, 0.45, 0))
  // trapa deschisă cu lumină caldă
  g.add(box(3.6, 1.1, 0.06, glow(0xffd9a0, 0.85), -0.6, 1.6, 1.23))
  g.add(box(3.8, 0.08, 1.1, lam(0x3a393d), -0.6, 2.75, 1.75))
  g.add(box(0.5, 0.45, 0.5, lam(0x111112), 2.2, 0, 1.1))
  return g
}

function toiletRow(n: number) {
  const g = new THREE.Group()
  const shell = lam(0x2c3437)
  for (let i = 0; i < n; i++) {
    const x = (i - (n - 1) / 2) * 1.45
    g.add(box(1.25, 2.3, 1.25, shell, x, 0, 0))
    g.add(box(0.5, 0.08, 0.05, glow(i % 3 === 0 ? 0x62cf73 : 0xd8e2ea, 0.8), x, 1.9, 0.64))
  }
  return g
}

function medTent() {
  const g = new THREE.Group()
  const cloth = lam(0x9c9a96)
  g.add(box(8, 2.6, 6, cloth, 0, 0, 0))
  const roof = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 5.6, 1.6, 4, 1).rotateY(Math.PI / 4).scale(1.4, 1, 1.05).translate(0, 3.4, 0), cloth)
  g.add(roof)
  // crucea roșie pe acoperiș și pe față
  g.add(box(2.6, 0.06, 0.7, glow(RED, 1.2), 0, 4.25, 0))
  g.add(box(0.7, 0.06, 2.6, glow(RED, 1.2), 0, 4.25, 0))
  g.add(box(1.6, 0.4, 0.05, glow(RED, 1.1), 0, 1.6, 3.02))
  g.add(box(0.4, 1.6, 0.05, glow(RED, 1.1), 0, 1, 3.02))
  return g
}

function tent(r: () => number) {
  const tones = [0x3a3b3e, 0x323436, 0x434241, 0x2e3033, 0x48484a, 0x3d3a38]
  const w = 2 + r() * 1.4
  const geo = new THREE.CylinderGeometry(0.02, 1, 1, 4, 1).rotateY(Math.PI / 4).scale(w * 0.75, 1.3 + r() * 0.4, w * 0.55).translate(0, 0.65, 0)
  return new THREE.Mesh(geo, lam(tones[Math.floor(r() * tones.length)]))
}

function lightPole(h = 9) {
  const g = new THREE.Group()
  g.add(box(0.22, h, 0.22, lam(0x2d2d31), 0, 0, 0))
  g.add(box(1.2, 0.25, 0.5, lam(0x2d2d31), 0, h, 0))
  g.add(box(1, 0.1, 0.4, glow(0xfff0d8, 1.6), 0, h - 0.08, 0))
  return g
}

// ---------- tot festivalul ----------
export function makeFestival(g: Graph, shared: Shared) {
  const root = new THREE.Group()
  const obstacles: Obstacle[] = []
  const stages: StageInfo[] = []
  const clear = clearanceOf(g)
  const r = rng(41)
  const pools: THREE.ShaderMaterial[] = []
  const built: StageBuilt[] = []
  const movers: { update: (s: Show) => void }[] = []
  const add = (o: THREE.Object3D) => {
    root.add(o)
    return o
  }
  const block = (x: number, y: number, rU: number) => obstacles.push({ x, y, r: rU })

  // --- scenele ---
  g.stages.forEach((s, i) => {
    const [x, y, w, h] = s.rect
    const cx = x + w / 2
    const cy = y + h / 2
    // publicul e spre zona „stage_front” cea mai apropiată
    let best: Pt = [0, 1]
    let bd = 1e9
    for (const z of Object.values(g.zones)) {
      if (z.type !== "stage_front") continue
      const zx = z.poly.reduce((a, p) => a + p[0], 0) / z.poly.length
      const zy = z.poly.reduce((a, p) => a + p[1], 0) / z.poly.length
      const dd = Math.hypot(zx - cx, zy - cy)
      if (dd < bd) {
        bd = dd
        best = Math.abs(zx - cx) > Math.abs(zy - cy) ? [Math.sign(zx - cx), 0] : [0, Math.sign(zy - cy)]
      }
    }
    const across = best[0] !== 0 ? h : w
    const along = best[0] !== 0 ? w : h
    const main = i === 0
    const sw = across * U2M
    const sd = along * U2M
    const st = makeStage(shared, { w: sw, d: sd, main, seed: i, title: main ? "BEACH, PLEASE!" : s.name.toUpperCase() })
    place(st.group, cx, cy, yawOf(best[0], best[1]))
    add(st.group)
    built.push(st)
    stages.push({ front: [cx + (best[0] * along) / 2, cy + (best[1] * along) / 2], dir: best, w: across, main })
    // aripile, pasarela și bariera nu primesc public
    st.group.updateMatrixWorld(true)
    for (const [kx, kz, kr] of st.keepOut) {
      const v = new THREE.Vector3(kx, 0, kz).applyMatrix4(st.group.matrix)
      const [gx, gy] = l2g(v.x, v.z)
      block(gx, gy, kr / U2M)
    }
    // scena și turnurile ei nu primesc public
    for (let k = -3; k <= 3; k++) {
      const px = cx + (best[1] !== 0 ? (k / 3) * (across / 2 + 6) : 0)
      const py = cy + (best[0] !== 0 ? (k / 3) * (across / 2 + 6) : 0)
      block(px, py, along / 2 + 4)
    }
  })

  // --- bariera din fața scenei mari (între groapă și public) ---
  const st0 = stages[0]
  if (st0 && st0.dir[1] !== 0) {
    const y = st0.front[1] + st0.dir[1] * 6
    const bars = new THREE.Group()
    const mat = lam(0x3a3b40)
    for (let x = st0.front[0] - st0.w * 0.36; x <= st0.front[0] + st0.w * 0.36; x += 2.2 / U2M) {
      if (clear(x, y) < 3) continue
      const [lx, lz] = g2l(x, y)
      const b = box(2.1, 1.15, 0.35, mat)
      b.position.set(lx, 0, lz)
      b.rotation.y = alongOf(1, 0)
      b.updateMatrix()
      bars.add(b)
      block(x, y - st0.dir[1] * 1.5, 2.6)
    }
    add(bars)
  }

  // --- gardul, cu porți ---
  const gates = ["G1", "G2"].map((id) => g.nodes[id]).filter(Boolean)
  const fence: Pt[] = [
    [FENCE.x0, FENCE.y0],
    [FENCE.x1, FENCE.y0],
    [FENCE.x1, FENCE.y1],
    [FENCE.x0, FENCE.y1],
  ]
  const panels: THREE.Matrix4[] = []
  const M = new THREE.Matrix4()
  const q = new THREE.Quaternion()
  const Y = new THREE.Vector3(0, 1, 0)
  for (let i = 0; i < 4; i++) {
    const a = fence[i]
    const b = fence[(i + 1) % 4]
    const len = Math.hypot(b[0] - a[0], b[1] - a[1])
    const step = 3.4 / U2M
    const yaw = alongOf(b[0] - a[0], b[1] - a[1])
    for (let s = step / 2; s < len; s += step) {
      const x = a[0] + ((b[0] - a[0]) * s) / len
      const y = a[1] + ((b[1] - a[1]) * s) / len
      if (gates.some((n) => Math.abs(n.x - x) < 15 && Math.abs(FENCE.y1 - y) < 2)) continue
      const [lx, lz] = g2l(x, y)
      q.setFromAxisAngle(Y, yaw)
      M.compose(new THREE.Vector3(lx, 0, lz), q, new THREE.Vector3(3.3, 2.3, 0.12))
      panels.push(M.clone())
    }
  }
  const fenceMesh = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1).translate(0, 0.5, 0), lam(0x232427), panels.length)
  panels.forEach((m, i) => fenceMesh.setMatrixAt(i, m))
  fenceMesh.frustumCulled = false
  add(fenceMesh)
  // porțile: arcadă cu bandă albă, spre exterior
  for (const n of gates) {
    const arch = new THREE.Group()
    const post = lam(0x2b2c30)
    arch.add(box(1.4, 7.5, 1.4, post, -9.5, 0, 0), box(1.4, 7.5, 1.4, post, 9.5, 0, 0), box(20.4, 1.6, 1.6, post, 0, 7.5, 0))
    arch.add(box(18, 0.12, 0.1, glow(AMBER, 0.9), 0, 7.65, 0.82))
    const sign = gateSign(n === g.nodes.G1 ? "BEACH, PLEASE!" : "INTRARE", 17)
    sign.position.set(0, 10.4, 0.9)
    arch.add(sign)
    arch.add(box(0.5, 3.4, 0.5, post, -9.5, 7.5, 0), box(0.5, 3.4, 0.5, post, 9.5, 7.5, 0))
    const pool = new THREE.Mesh(new THREE.PlaneGeometry(28, 28).rotateX(-Math.PI / 2), poolMaterial(0xfff2e0, 0.16))
    pool.position.y = 0.1
    pool.renderOrder = 2
    arch.add(pool)
    pools.push(pool.material as THREE.ShaderMaterial)
    place(arch, n.x, FENCE.y1, yawOf(0, 1))
    add(arch)
  }

  // --- benzile de check-in de la intrarea principală ---
  const pe = g.nodes.PE
  const g1 = g.nodes.G1
  if (pe && g1) {
    const lanes = new THREE.Group()
    const rail = lam(0x45464b)
    for (let k = 1; k <= 7; k++)
      for (const sx of [-1, 1]) {
        const x = g1.x + sx * (4 + k * 3.6)
        const y0 = pe.y + 10
        const y1 = g1.y - 2
        if (clear(x, (y0 + y1) / 2) < 2.5) continue
        const [lx, lz] = g2l(x, (y0 + y1) / 2)
        const b = box(0.12, 1.05, (y1 - y0) * U2M, rail)
        b.position.set(lx, 0, lz)
        b.rotation.y = yawOf(0, 1)
        b.updateMatrix()
        lanes.add(b)
        if (k % 2 === 1) {
          const c = canopy(3, 3, 2.6, 0x3a393c, INK)
          place(c, x + sx * 1.8, y0 + 3, yawOf(0, 1))
          lanes.add(c)
        }
      }
    add(lanes)
  }

  // --- zonele: baruri, food court, toalete, camping ---
  for (const z of Object.values(g.zones)) {
    const xs = z.poly.map((p) => p[0])
    const ys = z.poly.map((p) => p[1])
    const x0 = Math.min(...xs)
    const x1 = Math.max(...xs)
    const y0 = Math.min(...ys)
    const y1 = Math.max(...ys)
    const wide = x1 - x0 >= y1 - y0
    if (z.type === "bar") {
      // cel mai liber loc din zonă
      let bx = (x0 + x1) / 2
      let by = (y0 + y1) / 2
      let bc = -1
      for (let y = y0 + 8; y <= y1 - 8; y += 2)
        for (let x = x0 + 8; x <= x1 - 8; x += 2) {
          const c = Math.min(clear(x, y), clear(x - 7, y), clear(x + 7, y), clear(x, y - 5), clear(x, y + 5))
          if (c > bc) {
            bc = c
            bx = x
            by = y
          }
        }
      const b = bar(12, 6)
      place(b, bx, by, yawOf(0, 1))
      add(b)
      const pool = new THREE.Mesh(new THREE.PlaneGeometry(24, 24).rotateX(-Math.PI / 2), poolMaterial(AMBER, 0.14))
      pool.position.y = 0.1
      pool.renderOrder = 2
      place(pool, bx, by + 3, 0)
      add(pool)
      pools.push(pool.material as THREE.ShaderMaterial)
      block(bx, by, 11)
    } else if (z.type === "food") {
      // două rânduri de food truck-uri pe laturile lungi, cu fața spre curte
      const rowYs = wide ? [y0 + 6, y1 - 6] : []
      rowYs.forEach((ry, k) => {
        for (let x = x0 + 9; x <= x1 - 9; x += 10.5) {
          if (clear(x, ry) < 7.5 || !inPoly(x, ry, z.poly)) continue
          const t = foodTruck(r)
          place(t, x, ry, yawOf(0, k === 0 ? 1 : -1))
          add(t)
          block(x, ry, 6)
        }
      })
      // mese în curte, unde nu sunt alei
      const tables: THREE.Matrix4[] = []
      for (let y = y0 + 16; y <= y1 - 16; y += 5)
        for (let x = x0 + 10; x <= x1 - 10; x += 6) {
          if (clear(x, y) < 6 || r() < 0.35) continue
          const [lx, lz] = g2l(x, y)
          q.setFromAxisAngle(Y, alongOf(1, 0))
          M.compose(new THREE.Vector3(lx, 0, lz), q, new THREE.Vector3(2.2, 0.75, 0.9))
          tables.push(M.clone())
        }
      const tm = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1).translate(0, 0.5, 0), lam(0x3a3634), Math.max(1, tables.length))
      tables.forEach((m, i) => tm.setMatrixAt(i, m))
      tm.count = tables.length
      tm.frustumCulled = false
      add(tm)
      for (const [tx, ty] of [
        [x0 + 4, y0 + 4],
        [x1 - 4, y0 + 4],
        [x0 + 4, y1 - 4],
        [x1 - 4, y1 - 4],
      ] as Pt[])
        stringPoles.push([tx, ty])
    } else if (z.type === "toilets") {
      const along = wide ? [1, 0] : [0, 1]
      const ry = wide ? y0 + 5 : (y0 + y1) / 2
      const rx = wide ? (x0 + x1) / 2 : x0 + 5
      // rândul se taie în bucăți acolo unde trece o alee
      for (let s = -1; s <= 1; s += 2) {
        const cx = rx + along[0] * s * ((x1 - x0) / 4)
        const cy = ry + along[1] * s * ((y1 - y0) / 4)
        if (clear(cx, cy) < 7) continue
        const row = toiletRow(6)
        place(row, cx, cy, alongOf(along[0], along[1]))
        add(row)
        block(cx, cy, 7)
      }
    } else if (z.type === "camping") {
      const camp = new THREE.Group()
      for (let y = y0 + 6; y <= y1 - 6; y += 6.5)
        for (let x = x0 + 6; x <= x1 - 6; x += 6.5) {
          const px = x + (r() - 0.5) * 3
          const py = y + (r() - 0.5) * 3
          if (clear(px, py) < 6 || r() < 0.16) continue
          const t = tent(r)
          const [lx, lz] = g2l(px, py)
          t.position.set(lx, 0, lz)
          t.rotation.y = r() * Math.PI
          t.updateMatrix()
          t.matrixAutoUpdate = false
          camp.add(t)
          if (r() < 0.08) {
            const lan = box(0.3, 0.3, 0.3, glow(0xffc27a, 1.5))
            lan.position.set(lx + 1.6, 0.2, lz + 1)
            lan.updateMatrix()
            camp.add(lan)
          }
        }
      add(camp)
    }
  }

  // --- corturile medicale, lângă nodurile PM (echipele medicale stau pe nod) ---
  for (const id of ["PM1", "PM2"]) {
    const n = g.nodes[id]
    if (!n) continue
    let best: Pt = [n.x + 12, n.y]
    let bc = -1
    for (let a = 0; a < 16; a++) {
      const x = n.x + Math.cos((a / 16) * Math.PI * 2) * 14
      const y = n.y + Math.sin((a / 16) * Math.PI * 2) * 14
      if (x < FENCE.x0 + 6 || x > FENCE.x1 - 6 || y < FENCE.y0 + 6 || y > FENCE.y1 - 6) continue
      const c = clear(x, y)
      if (c > bc) {
        bc = c
        best = [x, y]
      }
    }
    const t = medTent()
    place(t, best[0], best[1], yawOf(n.x - best[0], n.y - best[1]))
    add(t)
    const pool = new THREE.Mesh(new THREE.PlaneGeometry(20, 20).rotateX(-Math.PI / 2), poolMaterial(0xf6f1ea, 0.16))
    pool.position.y = 0.1
    pool.renderOrder = 2
    place(pool, best[0], best[1], 0)
    add(pool)
    pools.push(pool.material as THREE.ShaderMaterial)
    block(best[0], best[1], 8)
  }

  // --- regia (FOH) și turnurile de întârziere în mulțimea de la scena mare ---
  if (st0 && st0.dir[1] !== 0) {
    const sgn = st0.dir[1]
    const spots: [number, number, string][] = [
      [st0.front[0] - 28, st0.front[1] + sgn * 86, "foh"],
      [st0.front[0] - 70, st0.front[1] + sgn * 146, "tower"],
      [st0.front[0] + 70, st0.front[1] + sgn * 146, "tower"],
    ]
    for (const [x, y, kind] of spots) {
      if (clear(x, y) < 9) continue
      const o = new THREE.Group()
      if (kind === "foh") {
        o.add(box(10, 0.8, 8, lam(0x222225)))
        o.add(canopy(10, 8, 4, 0x1e1e21, AMBER))
        o.add(box(7, 1.1, 1.2, lam(0x141415), 0, 0.8, 1))
        o.add(box(6, 0.05, 0.8, glow(0xbfd4ff, 0.5), 0, 1.95, 1))
        block(x, y, 10)
      } else {
        o.add(box(2, 14, 2, lam(0x2b2c31)))
        o.add(box(1.4, 5, 1.4, lam(0x18181a), 0, 8.5, 0.9))
        const piv = new THREE.Object3D()
        piv.position.set(0, 14.6, 0)
        piv.userData.animated = true
        const bm = beam(shared, 110, 5)
        piv.add(bm)
        o.add(piv)
        const mat = bm.material as THREE.ShaderMaterial
        const ph = x * 0.05
        movers.push({
          update(s: Show) {
            piv.rotation.set(-(Math.PI / 2 - (0.45 + 0.3 * Math.sin(s.t * 0.8 + ph))), Math.sin(s.t * 0.5 + ph) * 1.2, 0, "YXZ")
            piv.updateMatrix()
            mat.uniforms.uCol.value.setHex(Math.floor(s.bar / 8) % 2 ? AMBER : INK)
            mat.uniforms.uInt.value = (0.35 + 0.5 * s.beat) * (0.7 + 0.5 * s.drop)
          },
        })
        block(x, y, 4)
      }
      place(o, x, y, yawOf(0, -sgn))
      add(o)
    }
  }

  // --- camioanele din spatele scenei mari ---
  if (st0 && st0.dir[1] !== 0) {
    for (const dx of [-62, -40, 40, 62]) {
      const x = st0.front[0] + dx
      const y = st0.front[1] - st0.dir[1] * 47
      if (y < FENCE.y0 + 3 || clear(x, y) < 6) continue
      const t = new THREE.Group()
      t.add(box(12, 3.6, 2.5, lam(0x2a2b2f), 0, 0.5, 0), box(2.4, 2.8, 2.4, lam(0x1d1e21), 7.3, 0.5, 0))
      place(t, x, y, alongOf(1, 0))
      add(t)
    }
  }

  // --- stâlpii de lumină de-a lungul aleilor (nu pe ele) ---
  const poles: Pt[] = []
  for (const e of g.edges) {
    const a = g.nodes[e.a]
    const b = g.nodes[e.b]
    if (!a || !b) continue
    const len = Math.hypot(b.x - a.x, b.y - a.y)
    const nx = -(b.y - a.y) / len
    const ny = (b.x - a.x) / len
    for (let s = 30; s < len - 14; s += 78) {
      const x = a.x + ((b.x - a.x) * s) / len + nx * 5
      const y = a.y + ((b.y - a.y) * s) / len + ny * 5
      if (clear(x, y) < 3.5 || poles.some((p) => Math.hypot(p[0] - x, p[1] - y) < 50)) continue
      if (obstacles.some((o) => Math.hypot(o.x - x, o.y - y) < o.r)) continue
      poles.push([x, y])
    }
  }
  const poolGeo = new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2)
  const lampPool = poolMaterial(0xffe2b8, 0.06)
  pools.push(lampPool)
  for (const [x, y] of poles) {
    const p = lightPole(9)
    place(p, x, y, 0)
    add(p)
    const pool = new THREE.Mesh(poolGeo, lampPool)
    const [lx, lz] = g2l(x, y)
    pool.position.set(lx, 0.1, lz)
    pool.scale.set(16, 1, 16)
    pool.renderOrder = 2
    pool.updateMatrix()
    pool.matrixAutoUpdate = false
    add(pool)
    block(x, y, 1.5)
  }

  // --- ghirlande de becuri peste food court ---
  const bulbs: THREE.Matrix4[] = []
  for (let i = 0; i < stringPoles.length; i++) {
    for (let j = i + 1; j < stringPoles.length; j++) {
      const a = stringPoles[i]
      const b = stringPoles[j]
      const len = Math.hypot(b[0] - a[0], b[1] - a[1])
      if (len > 200) continue
      const [ax, az] = g2l(a[0], a[1])
      const [bx, bz] = g2l(b[0], b[1])
      const n = Math.floor((len * U2M) / 1.6)
      for (let k = 1; k < n; k++) {
        const t = k / n
        const sag = 4 * t * (1 - t) * Math.min(3, len * U2M * 0.025)
        M.makeTranslation(ax + (bx - ax) * t, 6.2 - sag, az + (bz - az) * t)
        bulbs.push(M.clone())
      }
    }
  }
  if (bulbs.length) {
    const bm = new THREE.InstancedMesh(new THREE.SphereGeometry(0.16, 6, 4), glow(0xffc982, 1.6), bulbs.length)
    bulbs.forEach((m, i) => bm.setMatrixAt(i, m))
    bm.frustumCulled = false
    add(bm)
    for (const [x, y] of stringPoles) {
      const p = box(0.18, 6.4, 0.18, lam(0x2d2d31))
      const [lx, lz] = g2l(x, y)
      p.position.set(lx, 0, lz)
      p.updateMatrix()
      add(p)
    }
  }
  stringPoles.length = 0

  // ================= recuzita și spectacolul =================
  const inFence = (x: number, y: number, m: number) => x > FENCE.x0 + m && x < FENCE.x1 - m && y > FENCE.y0 + m && y < FENCE.y1 - m
  const freeOf = (x: number, y: number, r0: number) => obstacles.every((o) => Math.hypot(o.x - x, o.y - y) > o.r + r0)
  const crowdZone = (x: number, y: number) =>
    Object.values(g.zones).some((z) => (z.type === "stage_front" || z.type === "stage_crowd" || z.type === "bar") && inPoly(x, y, z.poly))

  // --- roata mare, în cel mai liber loc din incintă, departe de public ---
  {
    let best: Pt | null = null
    let bc = 13
    for (let y = FENCE.y0 + 24; y <= FENCE.y1 - 24; y += 4)
      for (let x = FENCE.x0 + 24; x <= FENCE.x1 - 24; x += 4) {
        if (crowdZone(x, y) || !freeOf(x, y, 16)) continue
        const c = clear(x, y)
        if (c > bc) {
          bc = c
          best = [x, y]
        }
      }
    if (best) {
      const wheel = makeWheel(15)
      // roata se vede din lateral spre scena mare
      const st = stages[0]
      place(wheel.group, best[0], best[1], st ? alongOf(st.front[0] - best[0], st.front[1] - best[1]) : 0)
      add(wheel.group)
      movers.push(wheel)
      block(best[0], best[1], 16)
      const pool = new THREE.Mesh(new THREE.PlaneGeometry(40, 40).rotateX(-Math.PI / 2), poolMaterial(0xfff0dc, 0.12))
      pool.position.y = 0.1
      pool.renderOrder = 2
      place(pool, best[0], best[1], 0)
      add(pool)
      pools.push(pool.material as THREE.ShaderMaterial)
    }
  }

  // --- containerele și reflectoarele din spatele scenei mari, focurile de artificii deasupra ei ---
  if (st0) {
    const [dx, dy] = st0.dir
    const back = (k: number, side: number): Pt => [st0.front[0] - dx * k + dy * side, st0.front[1] - dy * k - dx * side]
    const cols = [0x3b4046, 0x4a3f36, 0x363a40, 0x2f3438]
    let ci = 0
    for (const side of [-118, -100, 100, 118]) {
      const [x, y] = back(44, side)
      if (!inFence(x, y, 4) || clear(x, y) < 7 || !freeOf(x, y, 4)) continue
      const c = container(cols[ci++ % cols.length])
      place(c, x, y, alongOf(dy, -dx))
      add(c)
      block(x, y, 9)
    }
    const spots: THREE.Vector3[] = []
    for (const side of [-90, 90]) {
      const [x, y] = back(36, side)
      if (!inFence(x, y, 2)) continue
      const [lx, lz] = g2l(x, y)
      spots.push(new THREE.Vector3(lx, 0, lz))
    }
    for (const [x, y] of [
      [FENCE.x0 + 10, FENCE.y1 - 10],
      [FENCE.x1 - 10, FENCE.y1 - 10],
    ] as Pt[]) {
      const [lx, lz] = g2l(x, y)
      spots.push(new THREE.Vector3(lx, 0, lz))
    }
    const sl = makeSearchlights(shared, spots)
    add(sl.group)
    movers.push(sl)
    const [ox, oz] = g2l(st0.front[0] - dx * 20, st0.front[1] - dy * 20)
    const fw = makeFireworks(new THREE.Vector3(ox, 0, oz))
    add(fw.mesh)
    movers.push(fw)
  }

  // --- steagurile de-a lungul aleilor publicului ---
  {
    const cols = [0xd9d6cf, AMBER, TEAL, 0x8d93a0]
    let n = 0
    for (const e of g.edges) {
      if (e.zone == null || n > 70) continue
      const a = g.nodes[e.a]
      const b = g.nodes[e.b]
      if (!a || !b) continue
      const len = Math.hypot(b.x - a.x, b.y - a.y)
      const nx = -(b.y - a.y) / len
      const ny = (b.x - a.x) / len
      for (let s2 = 16, k = 0; s2 < len - 10; s2 += 30, k++) {
        const side = k % 2 ? 1 : -1
        const x = a.x + ((b.x - a.x) * s2) / len + nx * 4.4 * side
        const y = a.y + ((b.y - a.y) * s2) / len + ny * 4.4 * side
        if (clear(x, y) < 3.6 || !freeOf(x, y, 1.5) || !inFence(x, y, 3)) continue
        const f = flag(cols[n % cols.length])
        place(f, x, y, alongOf(b.x - a.x, b.y - a.y))
        add(f)
        block(x, y, 1.2)
        n++
      }
    }
  }

  root.traverse((o) => {
    if (o.matrixAutoUpdate) {
      o.updateMatrix()
      o.matrixAutoUpdate = false
    }
  })
  // luminile, roata și artificiile își refac singure matricele la fiecare cadru

  return {
    group: root,
    obstacles,
    stages,
    update(s: Show) {
      for (const b of built) b.update(s)
      for (const m of movers) m.update(s)
      for (const p of pools) p.uniforms.uBeat.value = s.beat
    },
  }
}

/** stâlpii ghirlandelor (colțurile food court-ului), adunați cât se construiește zona */
const stringPoles: Pt[] = []
