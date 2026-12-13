// Mulțimea în 3D: oameni instanțiați (picioare, trunchi, brațe, cap), așezați organic, nu pe grilă:
// la scene se strâng în evantai spre bariera din față și se răresc spre spate, la baruri, mâncare și toalete
// se adună în jurul centrului zonei, în rest stau în pâlcuri. Marginile zonelor sunt moi, aleile rămân libere.
// Câți se văd vine din densitatea trimisă de server (pers/m²): întâi se umplu locurile cele mai căutate.
// Culoarea vine din riscul zonei: neutru când e liniște, chihlimbar ridicat, roșu critic.
import * as THREE from "three"
import type { Graph, Pt } from "@/lib/types"
import { fbm, g2l, inPoly, polyArea, rng, segDist, UNIT_M } from "./coords"
import { MOON } from "./look"
import type { Hot, Obstacle, Shared, StageInfo } from "./site"

/** densitatea la care o zonă apare plină (pers/m²) */
export const CAP: Record<string, number> = {
  stage_front: 4.4,
  stage_crowd: 2.8,
  bar: 2.2,
  food: 1.4,
  entrance: 1.9,
  toilets: 1.4,
  camping: 0.4,
}
/** densitatea obișnuită, când serverul nu trimite una */
export const DEF_DENS: Record<string, number> = { stage_front: 3.2, stage_crowd: 1.6, food: 0.6, bar: 1.2, entrance: 0.9, toilets: 0.8, camping: 0.15 }
const MAXZ = 16

/**
 * un om: picioarele, trunchi îngust la talie, brațe pe lângă corp, capul (aPart: 0 corp, 1 cap, 2 braț).
 * La zoomul hărții un om are câțiva pixeli: ~64 de triunghiuri ajung (picioarele dintr-o bucată, capul octaedru).
 */
function personGeometry() {
  const parts: [THREE.BufferGeometry, number][] = []
  parts.push([new THREE.BoxGeometry(0.27, 0.82, 0.14).translate(0, 0.41, 0), 0])
  parts.push([new THREE.CylinderGeometry(0.2, 0.15, 0.6, 5).scale(1, 1, 0.62).translate(0, 1.11, 0), 0])
  for (const sx of [-1, 1]) parts.push([new THREE.BoxGeometry(0.075, 0.58, 0.085).translate(sx * 0.245, 1.12, 0), 2])
  parts.push([new THREE.OctahedronGeometry(0.125, 0).translate(0, 1.55, 0), 1])
  const pos: number[] = []
  const nor: number[] = []
  const part: number[] = []
  const idx: number[] = []
  let off = 0
  for (const [g, kind] of parts) {
    const p = g.attributes.position
    const n = g.attributes.normal
    for (let i = 0; i < p.count; i++) {
      pos.push(p.getX(i), p.getY(i), p.getZ(i))
      nor.push(n.getX(i), n.getY(i), n.getZ(i))
      part.push(kind)
    }
    if (g.index) {
      const ia = g.index.array
      for (let i = 0; i < ia.length; i++) idx.push(ia[i] + off)
    } else for (let i = 0; i < p.count; i++) idx.push(i + off)
    off += p.count
  }
  const out = new THREE.InstancedBufferGeometry()
  out.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3))
  out.setAttribute("normal", new THREE.Float32BufferAttribute(nor, 3))
  out.setAttribute("aPart", new THREE.Float32BufferAttribute(part, 1))
  out.setIndex(idx)
  return out
}

/** distanța cu semn până la marginea poligonului (pozitivă înăuntru), în unități */
function signedDist(x: number, y: number, poly: Pt[]) {
  let d = 1e9
  for (let i = 0; i < poly.length; i++) d = Math.min(d, segDist(x, y, poly[i], poly[(i + 1) % poly.length]))
  return inPoly(x, y, poly) ? d : -d
}

const smooth = (a: number, b: number, x: number) => {
  const t = Math.max(0, Math.min(1, (x - a) / (b - a)))
  return t * t * (3 - 2 * t)
}

/** `budget`: câți oameni are festivalul plin (mai puțini pe telefon) */
export function makeCrowd(g: Graph, shared: Shared, obstacles: Obstacle[], stages: StageInfo[], hot: Hot[], budget: number) {
  const zones = Object.entries(g.zones).slice(0, MAXZ)
  const zoneIndex: Record<string, number> = {}
  zones.forEach(([id], i) => (zoneIndex[id] = i))
  const m2 = UNIT_M * UNIT_M
  const caps = zones.map(([, z]) => polyArea(z.poly) * m2 * (CAP[z.type] ?? 1.5))
  const total = caps.reduce((a, b) => a + b, 0)
  const f = Math.min(1, budget / Math.max(1, total))

  const segs: { a: Pt; b: Pt; svc: boolean }[] = []
  for (const e of g.edges) {
    const a = g.nodes[e.a]
    const b = g.nodes[e.b]
    if (a && b) segs.push({ a: [a.x, a.y], b: [b.x, b.y], svc: e.zone == null })
  }
  // aleile: pe drumul tehnic nu stă nimeni, pe aleile publicului rămâne un culoar.
  // Contează doar aleile din câțiva pași (culoarul are sub 8 unități), deci le căutăm pe o grilă, nu pe toate.
  const CELL = 8
  const grid = new Map<number, typeof segs>()
  const key = (cx: number, cy: number) => cx * 100003 + cy
  for (const s of segs) {
    const cx0 = Math.floor(Math.min(s.a[0], s.b[0]) / CELL)
    const cx1 = Math.floor(Math.max(s.a[0], s.b[0]) / CELL)
    const cy0 = Math.floor(Math.min(s.a[1], s.b[1]) / CELL)
    const cy1 = Math.floor(Math.max(s.a[1], s.b[1]) / CELL)
    for (let cx = cx0; cx <= cx1; cx++)
      for (let cy = cy0; cy <= cy1; cy++) {
        const k = key(cx, cy)
        if (!grid.has(k)) grid.set(k, [])
        grid.get(k)!.push(s)
      }
  }
  const aisle = (x: number, y: number) => {
    let d = 1e9
    const cx = Math.floor(x / CELL)
    const cy = Math.floor(y / CELL)
    for (let i = -1; i <= 1; i++)
      for (let j = -1; j <= 1; j++)
        for (const s of grid.get(key(cx + i, cy + j)) ?? []) d = Math.min(d, segDist(x, y, s.a, s.b) - (s.svc ? 2.5 : 0))
    return d
  }
  const blocked = (x: number, y: number) => obstacles.some((o) => (x - o.x) ** 2 + (y - o.y) ** 2 < o.r * o.r)

  const P: number[] = []
  const Q: number[] = []
  const r = rng(97)
  zones.forEach(([, z], zi) => {
    const n = Math.round(caps[zi] * f)
    if (n < 1) return
    const xs = z.poly.map((p) => p[0])
    const ys = z.poly.map((p) => p[1])
    const pad = 9
    const x0 = Math.min(...xs) - pad
    const x1 = Math.max(...xs) + pad
    const y0 = Math.min(...ys) - pad
    const y1 = Math.max(...ys) + pad
    const stage = z.type === "stage_front" || z.type === "stage_crowd"
    const cx = (x0 + x1) / 2
    const cy = (y0 + y1) / 2
    // scena cea mai apropiată: publicul se uită spre ea și se strânge la bariera ei
    let st: StageInfo | null = null
    let sd = 1e9
    for (const s of stages) {
      const d = Math.hypot(s.front[0] - cx, s.front[1] - cy)
      if (d < sd) {
        sd = d
        st = s
      }
    }
    const near = hot.filter((h) => h.x > x0 - h.r && h.x < x1 + h.r && h.y > y0 - h.r && h.y < y1 + h.r)
    const field = (x: number, y: number) => {
      const e = signedDist(x, y, z.poly)
      // marginea zonei e moale și zimțată: oamenii trec peste ea, ca între zonele vecine să nu rămână o cusătură
      const wob = (fbm(x / 9 + 11, y / 9 - 5) - 0.5) * 10
      let v = smooth(-pad, 6, e + wob)
      if (v <= 0) return 0
      // aleile rămân libere doar cât să treacă o echipă, cu marginea neregulată
      v *= smooth(1.4, 3.6, aisle(x, y) + (fbm(x / 6, y / 6) - 0.5) * 2.4)
      if (v <= 0) return 0
      let base: number
      if (stage && st) {
        const dx = x - st.front[0]
        const dy = y - st.front[1]
        const d = Math.hypot(dx, dy) || 1
        const fan = smooth(-0.35, 0.55, (dx * st.dir[0] + dy * st.dir[1]) / d)
        base = (0.18 + 0.82 * Math.exp(-d / (st.main ? 95 : 60))) * (0.35 + 0.65 * fan)
      } else {
        base = z.type === "camping" ? 0.5 : 0.12
        for (const h of near) base = Math.max(base, Math.exp(-((x - h.x) ** 2 + (y - h.y) ** 2) / (h.r * h.r)))
      }
      // pâlcuri: zgomot lent peste tot câmpul
      return v * base * (0.45 + 0.9 * fbm(x / 26 + zi * 3.1, y / 26 - zi * 1.7))
    }
    const pts: { x: number; y: number; score: number }[] = []
    let tries = 0
    while (pts.length < n && tries < n * 14) {
      tries++
      const x = x0 + r() * (x1 - x0)
      const y = y0 + r() * (y1 - y0)
      const v = field(x, y)
      if (v <= 0 || r() > v || blocked(x, y)) continue
      pts.push({ x, y, score: v * 0.8 + r() * 0.2 })
    }
    // locurile cele mai căutate se umplu primele
    pts.sort((a, b) => b.score - a.score)
    pts.forEach((p, i) => {
      const [lx, lz] = g2l(p.x, p.y)
      let yaw = r() * Math.PI * 2
      let target: Pt | null = null
      if (stage && st) target = st.front
      else if (near.length && r() < 0.7) {
        let best = near[0]
        let bd = 1e9
        for (const h of near) {
          const d = (h.x - p.x) ** 2 + (h.y - p.y) ** 2
          if (d < bd) {
            bd = d
            best = h
          }
        }
        if (bd < best.r * best.r * 2.5) target = [best.x, best.y]
      }
      if (target) {
        const [ax, az] = g2l(target[0], target[1])
        yaw = Math.atan2(ax - lx, az - lz) + (r() - 0.5) * (stage ? 0.6 : 1.4)
      }
      P.push(lx, lz, yaw, 0.9 + r() * 0.2)
      Q.push(i / pts.length, zi, r() * 6.283, r())
    })
  })

  const geo = personGeometry()
  geo.instanceCount = P.length / 4
  geo.setAttribute("aP", new THREE.InstancedBufferAttribute(new Float32Array(P), 4))
  geo.setAttribute("aQ", new THREE.InstancedBufferAttribute(new Float32Array(Q), 4))
  // culoarul deschis de echipă: cât se dă fiecare om la o parte (x, z) și cum se întoarce spre ea
  const push = new THREE.InstancedBufferAttribute(new Float32Array((P.length / 4) * 3), 3)
  push.setUsage(THREE.DynamicDrawUsage)
  geo.setAttribute("aPush", push)
  const stagePos = [0, 1].map((i) => {
    const s = stages[i]
    if (!s) return new THREE.Vector4(0, 0, 0, 0)
    const [x, z] = g2l(s.front[0], s.front[1])
    return new THREE.Vector4(x, z, s.main ? 1 : 0.7, 0)
  })
  const uniforms = {
    uTime: shared.uTime,
    uBeat: shared.uBeat,
    uDrop: shared.uDrop,
    uFrac: { value: new Array(MAXZ).fill(0) as number[] },
    uLvl: { value: new Array(MAXZ).fill(0) as number[] },
    uJump: { value: zones.map(([, z]) => (z.type === "stage_front" ? 1 : z.type === "stage_crowd" ? 0.6 : 0)).concat(new Array(MAXZ - zones.length).fill(0)) },
    uStage: { value: stagePos },
    uMoon: { value: MOON.clone() },
    uOpen: { value: 0 },
  }
  const mat = new THREE.ShaderMaterial({
    uniforms,
    vertexShader: /* glsl */ `
      #define MAXZ ${MAXZ}
      attribute vec4 aP; attribute vec4 aQ; attribute float aPart; attribute vec3 aPush;
      uniform float uOpen; uniform float uTime; uniform float uBeat; uniform float uDrop; uniform float uFrac[MAXZ]; uniform float uLvl[MAXZ]; uniform float uJump[MAXZ];
      varying vec3 vN; varying vec3 vW; varying float vLvl; varying float vHue; varying float vPart; varying float vPhone;
      void main(){
        int zi = int(aQ.y + .5);
        if (aQ.x >= uFrac[zi]) { gl_Position = vec4(0., 0., 2., 1.); return; }
        float j = uJump[zi];
        float hop = j * (.1 + .14 * uDrop) * pow(max(0., sin(uTime * 13.19 + aQ.z)), 3.);
        float sway = (.05 + .08 * j) * sin(uTime * 2.1 + aQ.z);
        // pe culoar: pas lateral, cu fața spre echipa care trece
        float open = uOpen * smoothstep(0., .3, length(aPush.xy));
        float a = mix(aP.z + sway, aPush.z, open * .85);
        float c = cos(a), s = sin(a);
        vec3 p = position;
        // brațele sus la scenă: puțini oricând, mulți pe drop
        float up = step(fract(aQ.w * 37.1), j * (.08 + .5 * uDrop));
        if (aPart > 1.5 && up > .5) { p.y = 2. * 1.41 - p.y + .05; p.x *= 1.25; }
        p *= aP.w;
        p.y += hop;
        vec3 w = vec3(c * p.x + s * p.z, p.y, -s * p.x + c * p.z) + vec3(aP.x + aPush.x * uOpen, 0., aP.y + aPush.y * uOpen);
        vN = vec3(c * normal.x + s * normal.z, normal.y, -s * normal.x + c * normal.z);
        vW = w; vLvl = uLvl[zi]; vHue = aQ.w; vPart = aPart;
        vPhone = step(.955, fract(aQ.w * 91.7)) * step(.5, j) * step(.5, aPart) * step(aPart, 1.5);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(w, 1.);
      }`,
    fragmentShader: /* glsl */ `
      uniform float uTime; uniform float uBeat; uniform vec4 uStage[2]; uniform vec3 uMoon;
      varying vec3 vN; varying vec3 vW; varying float vLvl; varying float vHue; varying float vPart; varying float vPhone;
      void main(){
        // haine de vară, majoritatea închise, câteva tricouri deschise; pielea pe cap și pe brațe
        vec3 cloth = vec3(.06, .062, .068);
        if (vHue > .42) cloth = vec3(.12, .12, .125);
        if (vHue > .66) cloth = vec3(.08, .095, .13);
        if (vHue > .8) cloth = vec3(.3, .3, .29);
        if (vHue > .9) cloth = vec3(.17, .12, .09);
        vec3 skin = vec3(.42, .31, .25) * (.75 + .5 * fract(vHue * 13.7));
        vec3 base = vPart > .5 ? skin : cloth;
        if (vW.y < .8 && vPart < .5) base = vec3(.07, .075, .09) * (.8 + .6 * fract(vHue * 7.3));
        vec3 n = normalize(vN);
        float l = .3 + .55 * max(0., dot(n, uMoon)) + .12 * n.y;
        vec3 col = base * l;
        // lumina scenelor pe fețele întoarse spre ele
        for (int i = 0; i < 2; i++) {
          vec4 s = uStage[i];
          if (s.z <= 0.) continue;
          vec3 d = vec3(s.x - vW.x, 18., s.y - vW.z);
          float dist = length(d.xz);
          float k = s.z * exp(-dist / 70.) * (.55 + .45 * uBeat) * max(0., dot(n, normalize(d)));
          col += vec3(1., .9, .78) * k * .9 * (base + .08);
        }
        // riscul zonei: chihlimbar sau roșu care pulsează
        if (vLvl > 2.5) col = mix(col, vec3(.9, .33, .29), .38 + .2 * sin(uTime * 4.));
        else if (vLvl > 1.5) col = mix(col, vec3(.88, .65, .26), .3);
        // ecranele telefoanelor ridicate
        col += vec3(.9, .93, 1.) * vPhone * (.6 + .4 * sin(uTime * 3. + vHue * 50.)) * 1.4;
        gl_FragColor = vec4(col, 1.);
        #include <colorspace_fragment>
      }`,
  })
  const mesh = new THREE.Mesh(geo, mat)
  mesh.frustumCulled = false
  mesh.matrixAutoUpdate = false

  const N = P.length / 4
  let openTo = 0
  let routeKey = ""
  /** deschide culoarul pe ruta echipei (metri locali) sau îl închide (null) */
  const route = (pts: Pt[] | null) => {
    // primul punct e echipa, care se mișcă: culoarul rămâne deschis pe tot drumul, până ajunge
    const k = pts ? pts.slice(1).map((q) => `${q[0].toFixed(0)},${q[1].toFixed(0)}`).join(" ") : ""
    if (k === routeKey) return
    routeKey = k
    openTo = pts && pts.length > 1 ? 1 : 0
    if (!openTo) return
    const R = 3.2
    const arr = push.array as Float32Array
    for (let i = 0; i < N; i++) {
      const x = P[i * 4]
      const z = P[i * 4 + 1]
      let bd = 1e9
      let bx = 0
      let bz = 0
      let tx = 0
      let tz = 0
      for (let j = 1; j < pts!.length; j++) {
        const [ax, az] = pts![j - 1]
        const [cx, cz] = pts![j]
        const dx = cx - ax
        const dz = cz - az
        const L2 = dx * dx + dz * dz || 1
        const u = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / L2))
        const qx = ax + dx * u
        const qz = az + dz * u
        const d = (x - qx) ** 2 + (z - qz) ** 2
        if (d < bd) {
          bd = d
          bx = qx
          bz = qz
          tx = dx
          tz = dz
        }
      }
      const d = Math.sqrt(bd)
      if (d < R) {
        // în afara culoarului, pe partea pe care era deja; cei din mijloc aleg după normală
        let nx = x - bx
        let nz = z - bz
        if (d < 0.05) {
          nx = -tz
          nz = tx
        }
        const nl = Math.hypot(nx, nz) || 1
        const m = R - d + 0.25 + Q[i * 4 + 3] * 0.6
        arr[i * 3] = (nx / nl) * m
        arr[i * 3 + 1] = (nz / nl) * m
        arr[i * 3 + 2] = Math.atan2(-nx, -nz)
      } else {
        arr[i * 3] = 0
        arr[i * 3 + 1] = 0
        arr[i * 3 + 2] = 0
      }
    }
    push.needsUpdate = true
  }

  return {
    mesh,
    zoneIndex,
    count: N,
    route,
    tick(dt: number) {
      const u = uniforms.uOpen
      u.value += Math.sign(openTo - u.value) * Math.min(Math.abs(openTo - u.value), dt / 1.4)
    },
    /** dens: pers/m² pe zonă (null = fără date, nu arătăm pe nimeni); lvl: nivelul de risc 0–3 */
    set(state: Record<string, { dens: number | null; lvl: number }>) {
      zones.forEach(([id, z], i) => {
        const s = state[id]
        const d = s?.dens
        uniforms.uFrac.value[i] = d == null ? 0 : Math.min(1, d / (CAP[z.type] ?? 1.5))
        uniforms.uLvl.value[i] = s?.lvl ?? 0
      })
    },
  }
}
