// Lumea din jurul festivalului, noaptea: clădirile reale din Costinești (OpenStreetMap) ridicate în 3D,
// cu ferestre aprinse, copacii din parcuri și păduri, sclipirea lunii pe mare și spuma de la mal.
import * as THREE from "three"
import type { Pt } from "@/lib/types"
import { SEA_RING } from "../geo"
import { fromLngLat, inPoly, rng } from "./coords"
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js"
import { glow, lam, MOON } from "./look"
import OSM from "./osm.json"

type Osm = { origin: [number, number]; kx: number; kz: number; buildings: number[][]; green: number[][] }
const D = OSM as unknown as Osm

/** metrii locali ai extrasului OSM (origine proprie) → metrii scenei */
function osmPt(x: number, z: number): Pt {
  const [lat0, lon0] = D.origin
  return fromLngLat(lon0 + x / D.kx, lat0 - z / D.kz)
}

// ---------- clădirile ----------
// vile tencuite deschis și țiglă (noaptea, sub lună, ies mate și reci)
const WALLS = [0x4f4c48, 0x47443f, 0x57534e, 0x423f3b, 0x4b4744, 0x3b3a38]
const ROOFS = [0x3f261f, 0x48291d, 0x37221c, 0x4c2e24, 0x2b2d31, 0x323336]

function buildingMaterial() {
  return new THREE.ShaderMaterial({
    uniforms: { uTime: { value: 0 } },
    vertexShader: /* glsl */ `
      attribute vec3 color; attribute vec3 aWin; attribute float aSeed;
      varying vec3 vCol; varying vec3 vWin; varying float vSeed;
      void main(){ vCol = color; vWin = aWin; vSeed = aSeed; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,
    fragmentShader: /* glsl */ `
      uniform float uTime; varying vec3 vCol; varying vec3 vWin; varying float vSeed;
      float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      void main(){
        vec3 c = vCol;
        if (vWin.z > .5) {
          // ferestre: o grilă de 3,2 × 2,9 m; ~30% aprinse, cald; parterul are vitrine mai late
          vec2 cell = vec2(vWin.x / 3.2, (vWin.y - .4) / 2.9);
          vec2 f = fract(cell), id = floor(cell);
          float ground = step(cell.y, 1.);
          float win = step(.24 - ground * .14, f.x) * step(f.x, .76 + ground * .14) * step(.28, f.y) * step(f.y, .8) * step(0., cell.y);
          float r = h(id + vSeed * 17.3);
          float lit = step(.7, r) * (.85 + .15 * sin(uTime * (.2 + r) + r * 40.));
          vec3 warm = mix(vec3(1., .66, .32), vec3(.98, .86, .66), h(id + 3.7));
          c = mix(c, c * .5 + vec3(.012, .016, .024), win);
          c += win * lit * warm * .9;
          // lumina străzii pe soclu
          c += vec3(.16, .1, .04) * exp(-vWin.y * 1.4) * .5;
        }
        gl_FragColor = vec4(c, 1.);
        #include <colorspace_fragment>
      }`,
  })
}

export function makeBuildings(avoid: (x: number, z: number) => boolean) {
  const pos: number[] = []
  const col: number[] = []
  const win: number[] = []
  const seed: number[] = []
  const idx: number[] = []
  const shade = new THREE.Color()
  const r = rng(11)
  let v = 0
  for (const b of D.buildings) {
    const h = Math.max(3.2, Math.min(40, b[0] || 6))
    const ring: Pt[] = []
    for (let i = 1; i + 1 < b.length; i += 2) ring.push(osmPt(b[i], b[i + 1]))
    if (ring.length > 3 && ring[0][0] === ring[ring.length - 1][0] && ring[0][1] === ring[ring.length - 1][1]) ring.pop()
    if (ring.length < 3) continue
    const cx = ring.reduce((a, p) => a + p[0], 0) / ring.length
    const cz = ring.reduce((a, p) => a + p[1], 0) / ring.length
    if (avoid(cx, cz)) continue
    // sensul inelului: vrem normalele pereților spre exterior
    let area = 0
    for (let i = 0; i < ring.length; i++) {
      const [x1, z1] = ring[i]
      const [x2, z2] = ring[(i + 1) % ring.length]
      area += x1 * z2 - x2 * z1
    }
    const cw = area > 0
    const s = r()
    const wall = new THREE.Color(WALLS[Math.floor(s * WALLS.length)])
    const roof = new THREE.Color(ROOFS[Math.floor(r() * ROOFS.length)])
    let u = 0
    for (let i = 0; i < ring.length; i++) {
      const a = ring[i]
      const c = ring[(i + 1) % ring.length]
      const len = Math.hypot(c[0] - a[0], c[1] - a[1])
      if (len < 0.2) continue
      // normala exterioară în planul xz
      let nx = (c[1] - a[1]) / len
      let nz = -(c[0] - a[0]) / len
      if (!cw) {
        nx = -nx
        nz = -nz
      }
      const lit = 0.42 + 0.75 * Math.max(0, nx * MOON.x + nz * MOON.z) + 0.08 * Math.max(0, -nz)
      shade.copy(wall).multiplyScalar(lit)
      pos.push(a[0], 0, a[1], c[0], 0, c[1], c[0], h, c[1], a[0], h, a[1])
      for (let k = 0; k < 4; k++) col.push(shade.r, shade.g, shade.b)
      win.push(u, 0, 1, u + len, 0, 1, u + len, h, 1, u, h, 1)
      seed.push(s, s, s, s)
      if (cw) idx.push(v, v + 2, v + 1, v, v + 3, v + 2)
      else idx.push(v, v + 1, v + 2, v, v + 2, v + 3)
      v += 4
      u += len
    }
    // acoperișul: vilele joase au acoperiș în două ape (dreptunghiuri) sau în patru ape (restul, dacă sunt mici);
    // blocurile și halele rămân plate
    const tri3 = (a: number[], b: number[], c: number[], col3: THREE.Color) => {
      // fața în sus și luminată după normala ei
      const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2]
      const vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2]
      let nx = uy * vz - uz * vy
      let ny = uz * vx - ux * vz
      let nz = ux * vy - uy * vx
      const nl = Math.hypot(nx, ny, nz) || 1
      nx /= nl
      ny /= nl
      nz /= nl
      let B = b
      let C = c
      if (ny < 0) {
        B = c
        C = b
        nx = -nx
        ny = -ny
        nz = -nz
      }
      const lit = 0.32 + 0.78 * Math.max(0, nx * MOON.x + ny * MOON.y + nz * MOON.z)
      shade.copy(col3).multiplyScalar(lit)
      for (const q of [a, B, C]) {
        pos.push(q[0], q[1], q[2])
        col.push(shade.r, shade.g, shade.b)
        win.push(0, 0, 0)
        seed.push(s)
      }
      idx.push(v, v + 1, v + 2)
      v += 3
    }
    const quad = (a: number[], b: number[], c: number[], d: number[], col3: THREE.Color) => {
      tri3(a, b, c, col3)
      tri3(a, c, d, col3)
    }
    let footprint = 0
    for (let i = 0; i < ring.length; i++) {
      const [x1, z1] = ring[i]
      const [x2, z2] = ring[(i + 1) % ring.length]
      footprint += (x1 * z2 - x2 * z1) / 2
    }
    footprint = Math.abs(footprint)
    const low = h <= 13 && footprint < 650
    if (low && ring.length === 4) {
      // două ape: coama pe latura lungă
      const [A, Bq, Cq, Dq] = ring
      const l1 = Math.hypot(Bq[0] - A[0], Bq[1] - A[1])
      const l2 = Math.hypot(Cq[0] - Bq[0], Cq[1] - Bq[1])
      const [p0, p1, p2, p3] = l1 >= l2 ? [A, Bq, Cq, Dq] : [Bq, Cq, Dq, A]
      const short = Math.min(l1, l2)
      const rh = Math.min(4.2, short * 0.38)
      const m = (a: Pt, b: Pt): number[] => [(a[0] + b[0]) / 2, h + rh, (a[1] + b[1]) / 2]
      const r0 = m(p3, p0)
      const r1 = m(p1, p2)
      const e = (q: Pt): number[] => [q[0], h, q[1]]
      quad(e(p0), e(p1), r1, r0, roof)
      quad(e(p2), e(p3), r0, r1, roof)
      // frontoanele: zidul continuă până sub coamă
      tri3(e(p1), e(p2), r1, wall)
      tri3(e(p3), e(p0), r0, wall)
    } else if (low && ring.length <= 10) {
      // patru ape: fiecare latură urcă spre un vârf deasupra centrului
      const rh = Math.min(4, Math.sqrt(footprint) * 0.3)
      const apex = [cx, h + rh, cz]
      for (let i = 0; i < ring.length; i++) {
        const a = ring[i]
        const b = ring[(i + 1) % ring.length]
        tri3([a[0], h, a[1]], [b[0], h, b[1]], apex, roof)
      }
    } else {
      const tri = THREE.ShapeUtils.triangulateShape(
        ring.map((p) => new THREE.Vector2(p[0], p[1])),
        []
      )
      shade.copy(roof).multiplyScalar(0.55 + 0.6 * MOON.y)
      const base = v
      for (const p of ring) {
        pos.push(p[0], h, p[1])
        col.push(shade.r, shade.g, shade.b)
        win.push(0, 0, 0)
        seed.push(s)
        v++
      }
      for (const t of tri) {
        const [i0, i1, i2] = t
        const ax = ring[i1][0] - ring[i0][0]
        const az = ring[i1][1] - ring[i0][1]
        const bx = ring[i2][0] - ring[i0][0]
        const bz = ring[i2][1] - ring[i0][1]
        const up = az * bx - ax * bz > 0
        if (up) idx.push(base + i0, base + i1, base + i2)
        else idx.push(base + i0, base + i2, base + i1)
      }
    }
  }
  const g = new THREE.BufferGeometry()
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3))
  g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3))
  g.setAttribute("aWin", new THREE.Float32BufferAttribute(win, 3))
  g.setAttribute("aSeed", new THREE.Float32BufferAttribute(seed, 1))
  g.setIndex(idx)
  g.computeBoundingSphere()
  const mat = buildingMaterial()
  const mesh = new THREE.Mesh(g, mat)
  mesh.matrixAutoUpdate = false
  return { mesh, mat }
}

// ---------- copacii ----------
export function makeTrees(avoid: (x: number, z: number) => boolean, extra: Pt[] = []) {
  const r = rng(23)
  const pts: [number, number, number][] = []
  for (const flat of D.green) {
    const poly: Pt[] = []
    for (let i = 0; i + 1 < flat.length; i += 2) poly.push(osmPt(flat[i], flat[i + 1]))
    const xs = poly.map((p) => p[0])
    const zs = poly.map((p) => p[1])
    const x0 = Math.min(...xs)
    const x1 = Math.max(...xs)
    const z0 = Math.min(...zs)
    const z1 = Math.max(...zs)
    const step = 9
    for (let z = z0; z < z1; z += step)
      for (let x = x0; x < x1; x += step) {
        const px = x + (r() - 0.5) * step * 0.9
        const pz = z + (r() - 0.5) * step * 0.9
        if (!inPoly(px, pz, poly) || avoid(px, pz)) continue
        if (pts.length > 2600) break
        pts.push([px, pz, 0.7 + r() * 0.7])
      }
  }
  for (const [x, z] of extra) pts.push([x, z, 0.8 + r() * 0.5])
  const crown = new THREE.IcosahedronGeometry(1, 0).scale(2.4, 2.9, 2.4).translate(0, 5.2, 0)
  const trunk = new THREE.CylinderGeometry(0.22, 0.3, 3, 5).translate(0, 1.5, 0)
  const mk = (geo: THREE.BufferGeometry, mat: THREE.Material) => {
    const m = new THREE.InstancedMesh(geo, mat, Math.max(1, pts.length))
    const M = new THREE.Matrix4()
    const q = new THREE.Quaternion()
    const c = new THREE.Color()
    pts.forEach(([x, z, s], i) => {
      q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), (x * 13.1 + z * 7.7) % 6.28)
      M.compose(new THREE.Vector3(x, 0, z), q, new THREE.Vector3(s, s * (0.9 + ((x * 3.3) % 0.3)), s))
      m.setMatrixAt(i, M)
      c.setHSL(0.3 + (Math.abs(x * 0.37) % 0.06), 0.14, 0.075 + (Math.abs(z * 0.71) % 0.04))
      m.setColorAt(i, c)
    })
    m.count = pts.length
    m.frustumCulled = false
    return m
  }
  const g = new THREE.Group()
  g.add(mk(crown, new THREE.MeshLambertMaterial({ color: 0xffffff, flatShading: true })))
  g.add(mk(trunk, new THREE.MeshLambertMaterial({ color: 0x2a2421 })))
  return g
}

// ---------- marea: sclipirea lunii și spuma de la mal ----------
export function makeSea() {
  const coast = SEA_RING.slice(0, SEA_RING.length - 3).map(([lon, lat]) => fromLngLat(lon, lat))
  const ring = SEA_RING.slice(0, SEA_RING.length - 1).map(([lon, lat]) => fromLngLat(lon, lat))
  const shape = new THREE.Shape(ring.map((p) => new THREE.Vector2(p[0], p[1])))
  const geo = new THREE.ShapeGeometry(shape)
  // ShapeGeometry e în planul xy; îl culcăm pe xz (y al formei devine z)
  const p = geo.attributes.position
  for (let i = 0; i < p.count; i++) p.setXYZ(i, p.getX(i), 0.02, p.getY(i))
  geo.computeBoundingSphere()
  const seaMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    uniforms: { uTime: { value: 0 } },
    vertexShader: /* glsl */ `varying vec2 vP; void main(){ vP = position.xz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,
    fragmentShader: /* glsl */ `uniform float uTime; varying vec2 vP;
      float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f);
        return mix(mix(h(i), h(i+vec2(1,0)), f.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), f.x), f.y); }
      void main(){
        // valuri lungi dinspre larg și sclipiri mici care apar și se sting
        vec2 q = vP * .045 + vec2(uTime * .05, -uTime * .02);
        float w = n(q) * .6 + n(q * 2.7 + 3.1) * .4;
        float sp = smoothstep(.86, 1., n(vP * .32 + vec2(uTime * .6, uTime * .25))) * smoothstep(.45, .75, w);
        float band = .5 + .5 * sin(vP.x * .012 - vP.y * .02 + uTime * .3);
        float a = sp * (.35 + .65 * band) * .55 + w * .03;
        gl_FragColor = vec4(vec3(.78, .84, .9) * a, a);
        #include <colorspace_fragment>
      }`,
  })
  const sea = new THREE.Mesh(geo, seaMat)
  sea.renderOrder = -10
  sea.frustumCulled = false

  // spuma: o panglică de 10 m spre larg, de-a lungul țărmului, care respiră
  const fp: number[] = []
  const fu: number[] = []
  const fi: number[] = []
  let s = 0
  for (let i = 0; i < coast.length; i++) {
    const a = coast[Math.max(0, i - 1)]
    const b = coast[Math.min(coast.length - 1, i + 1)]
    const dx = b[0] - a[0]
    const dz = b[1] - a[1]
    const L = Math.hypot(dx, dz) || 1
    // marea e la est de țărm: normala spre larg are x pozitiv
    let nx = dz / L
    let nz = -dx / L
    if (nx < 0) {
      nx = -nx
      nz = -nz
    }
    if (i > 0) s += Math.hypot(coast[i][0] - coast[i - 1][0], coast[i][1] - coast[i - 1][1])
    const [x, z] = coast[i]
    fp.push(x - nx * 1.5, 0.03, z - nz * 1.5, x + nx * 16, 0.03, z + nz * 16)
    fu.push(s, 0, s, 1)
    if (i > 0) {
      const k = i * 2
      fi.push(k - 2, k - 1, k, k - 1, k + 1, k)
    }
  }
  const fg = new THREE.BufferGeometry()
  fg.setAttribute("position", new THREE.Float32BufferAttribute(fp, 3))
  fg.setAttribute("uv", new THREE.Float32BufferAttribute(fu, 2))
  fg.setIndex(fi)
  const foamMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    uniforms: { uTime: { value: 0 } },
    vertexShader: /* glsl */ `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,
    fragmentShader: /* glsl */ `uniform float uTime; varying vec2 vUv;
      void main(){
        float t = uTime * .22 + sin(vUv.x * .013) * 1.7;
        float wave = fract(t);
        float edge = 1. - smoothstep(0., .08, abs(vUv.y - wave * .85));
        float shore = 1. - smoothstep(0., .25, vUv.y);
        float brk = .55 + .45 * sin(vUv.x * .09 + uTime * .7) * sin(vUv.x * .031 - uTime * .4);
        float a = (edge * (1. - wave) * .5 + shore * .22) * brk;
        gl_FragColor = vec4(vec3(.85, .9, .95) * a, a);
        #include <colorspace_fragment>
      }`,
  })
  const foam = new THREE.Mesh(fg, foamMat)
  foam.renderOrder = -9
  foam.frustumCulled = false
  const g = new THREE.Group()
  g.add(sea, foam)
  return { group: g, mats: [seaMat, foamMat] }
}

/**
 * Epava Evangelia, reperul Costineștiului: carena ruginită, înclinată și pe jumătate în apă,
 * cu suprastructura prăbușită spre pupă. Construită pe conturul OSM (metri locali).
 */
export function makeWreck(poly: Pt[]) {
  const g = new THREE.Group()
  if (poly.length < 3) return g
  // axa lungă: perechea de vârfuri cele mai depărtate
  let a = poly[0]
  let b = poly[1]
  let best = 0
  for (const p of poly)
    for (const q of poly) {
      const d = (p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2
      if (d > best) {
        best = d
        a = p
        b = q
      }
    }
  const L = Math.sqrt(best)
  const cx = (a[0] + b[0]) / 2
  const cz = (a[1] + b[1]) / 2
  const yaw = Math.atan2(b[0] - a[0], b[1] - a[1])
  // lățimea: cât se întinde conturul perpendicular pe axă
  const ux = (b[0] - a[0]) / L
  const uz = (b[1] - a[1]) / L
  let W = 0
  for (const p of poly) W = Math.max(W, Math.abs((p[0] - cx) * uz - (p[1] - cz) * ux) * 2)
  W = Math.max(8, Math.min(W, L * 0.2))
  const rust = new THREE.MeshLambertMaterial({ color: 0x5a3426 })
  const dark = new THREE.MeshLambertMaterial({ color: 0x2b211c })
  const pale = new THREE.MeshLambertMaterial({ color: 0x7b6a5c })
  // carena: profil de navă extrudat pe lungime, cu prova ascuțită
  const shape = new THREE.Shape()
  shape.moveTo(-L / 2, -W / 2)
  shape.lineTo(L / 2 - W * 0.9, -W / 2)
  shape.quadraticCurveTo(L / 2, -W * 0.1, L / 2 + W * 0.2, 0)
  shape.quadraticCurveTo(L / 2, W * 0.1, L / 2 - W * 0.9, W / 2)
  shape.lineTo(-L / 2, W / 2)
  shape.lineTo(-L / 2, -W / 2)
  const hull = new THREE.Mesh(new THREE.ExtrudeGeometry(shape, { depth: 7, bevelEnabled: false }).rotateX(-Math.PI / 2).translate(0, -2.2, 0), rust)
  const ship = new THREE.Group()
  ship.add(hull)
  // puntea și suprastructura de la pupă, ruptă și înclinată
  const deck = new THREE.Mesh(new THREE.BoxGeometry(L * 0.86, 0.4, W * 0.84), dark)
  deck.position.set(-L * 0.02, 4.9, 0)
  ship.add(deck)
  const bridge = new THREE.Mesh(new THREE.BoxGeometry(L * 0.16, 7, W * 0.7), pale)
  bridge.position.set(-L * 0.34, 8.2, 0)
  bridge.rotation.z = 0.12
  ship.add(bridge)
  const stack = new THREE.Mesh(new THREE.CylinderGeometry(1.4, 1.7, 7, 10), dark)
  stack.position.set(-L * 0.24, 10.5, 0)
  stack.rotation.z = -0.25
  ship.add(stack)
  for (const k of [-0.05, 0.22]) {
    const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.45, 13, 6), dark)
    mast.position.set(L * k, 11, 0)
    mast.rotation.z = 0.18
    ship.add(mast)
  }
  // înclinată spre larg, cu prova puțin ridicată
  ship.rotation.set(0.11, 0, 0.035)
  ship.rotation.order = "YXZ"
  ship.rotation.y = yaw - Math.PI / 2
  ship.position.set(cx, 0, cz)
  g.add(ship)
  g.traverse((o) => {
    o.frustumCulled = false
    o.updateMatrix()
    o.matrixAutoUpdate = false
  })
  return g
}

/**
 * Stâlpii de iluminat de pe străzile din jur: stâlp, braț și corp de iluminat cald, plus pata de lumină de pe
 * carosabil (în stratul de sol). Toate instanțiate: două apeluri de desen pentru stâlpi, unul pentru pete.
 */
export function makeLamps(pts: [number, number, number][]) {
  const top = new THREE.Group()
  const ground = new THREE.Group()
  const n = pts.length
  if (!n) return { top, ground }
  const pole = new THREE.CylinderGeometry(0.09, 0.13, 7.6, 6).translate(0, 3.8, 0)
  const arm = new THREE.BoxGeometry(0.08, 0.08, 1.7).translate(0, 7.45, 0.8)
  const steel = mergeGeometries([pole, arm])!
  const head = new THREE.BoxGeometry(0.34, 0.12, 0.72).translate(0, 7.36, 1.55)
  const poles = new THREE.InstancedMesh(steel, lam(0x3a3c40), n)
  const heads = new THREE.InstancedMesh(head, glow(0xffd7a0, 1.1), n)
  const poolGeo = new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2)
  const pools = new THREE.InstancedMesh(poolGeo, lampPoolMaterial(0xffc58a, 0.12), n)
  const m = new THREE.Matrix4()
  const q = new THREE.Quaternion()
  const up = new THREE.Vector3(0, 1, 0)
  const r = rng(29)
  pts.forEach(([x, z, yaw], i) => {
    q.setFromAxisAngle(up, yaw)
    m.compose(new THREE.Vector3(x, 0, z), q, new THREE.Vector3(1, 0.92 + r() * 0.16, 1))
    poles.setMatrixAt(i, m)
    heads.setMatrixAt(i, m)
    const s = 15 + r() * 5
    m.compose(new THREE.Vector3(x + Math.sin(yaw) * 1.6, 0.15, z + Math.cos(yaw) * 1.6), q, new THREE.Vector3(s, 1, s))
    pools.setMatrixAt(i, m)
  })
  for (const o of [poles, heads, pools]) {
    o.frustumCulled = false
    o.instanceMatrix.needsUpdate = true
  }
  pools.renderOrder = 8
  top.add(poles, heads)
  ground.add(pools)
  return { top, ground }
}

/** pata de lumină a unui stâlp, pentru instanțe (discul moale, aditiv) */
function lampPoolMaterial(hex: number, k: number) {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    depthTest: false,
    blending: THREE.AdditiveBlending,
    premultipliedAlpha: true,
    uniforms: { uCol: { value: new THREE.Color(hex) }, uK: { value: k } },
    vertexShader: /* glsl */ `varying vec2 vUv;
      void main(){ vUv = uv * 2. - 1.; gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.); }`,
    fragmentShader: /* glsl */ `uniform vec3 uCol; uniform float uK; varying vec2 vUv;
      void main(){
        float r = length(vUv);
        float a = uK * pow(max(0., 1. - r), 2.2);
        gl_FragColor = vec4(uCol * a, a);
        #include <colorspace_fragment>
      }`,
  })
}
