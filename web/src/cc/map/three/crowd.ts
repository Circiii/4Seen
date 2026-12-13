// Mulțimea în 3D: oameni instanțiați în fiecare zonă a grafului. Câți se văd vine din densitatea trimisă
// de server (pers/m²), iar culoarea din riscul zonei: neutru când e liniște, chihlimbar ridicat, roșu critic.
// La scene publicul sare pe ritm; pe alei rămâne loc de trecere, ca traseele echipelor să se vadă.
import * as THREE from "three"
import type { Graph, Pt } from "@/lib/types"
import { g2l, inPoly, polyArea, rng, segDist, UNIT_M } from "./coords"
import type { Obstacle, Shared, StageInfo } from "./festival"
import { MOON } from "./look"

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
const BUDGET = 46000
const MAXZ = 16

function personGeometry() {
  const body = new THREE.BoxGeometry(0.44, 1.36, 0.26).translate(0, 0.68, 0)
  const head = new THREE.BoxGeometry(0.22, 0.24, 0.22).translate(0, 1.5, 0)
  // marcăm capul (pentru telefoane și piele) într-un atribut
  const mark = (g: THREE.BufferGeometry, v: number) => g.setAttribute("aPart", new THREE.Float32BufferAttribute(new Array(g.attributes.position.count).fill(v), 1))
  mark(body, 0)
  mark(head, 1)
  const merged = new THREE.BufferGeometry()
  const parts = [body, head]
  const attr = (name: string, size: number) => {
    const out: number[] = []
    for (const p of parts) out.push(...Array.from(p.attributes[name].array as ArrayLike<number>))
    merged.setAttribute(name, new THREE.Float32BufferAttribute(out, size))
  }
  attr("position", 3)
  attr("normal", 3)
  attr("aPart", 1)
  const idx: number[] = []
  let off = 0
  for (const p of parts) {
    const ia = p.index!.array
    for (let i = 0; i < ia.length; i++) idx.push(ia[i] + off)
    off += p.attributes.position.count
  }
  merged.setIndex(idx)
  return merged
}

export function makeCrowd(g: Graph, shared: Shared, obstacles: Obstacle[], stages: StageInfo[]) {
  const zones = Object.entries(g.zones).slice(0, MAXZ)
  const zoneIndex: Record<string, number> = {}
  zones.forEach(([id], i) => (zoneIndex[id] = i))
  const m2 = UNIT_M * UNIT_M
  const caps = zones.map(([, z]) => polyArea(z.poly) * m2 * (CAP[z.type] ?? 1.5))
  const total = caps.reduce((a, b) => a + b, 0)
  const f = Math.min(1, BUDGET / Math.max(1, total))

  const segs: { a: Pt; b: Pt; svc: boolean }[] = []
  for (const e of g.edges) {
    const a = g.nodes[e.a]
    const b = g.nodes[e.b]
    if (a && b) segs.push({ a: [a.x, a.y], b: [b.x, b.y], svc: e.zone == null })
  }
  const aisle = (x: number, y: number) => {
    let d = 1e9
    for (const s of segs) d = Math.min(d, segDist(x, y, s.a, s.b))
    return d
  }
  const blocked = (x: number, y: number) => obstacles.some((o) => (x - o.x) ** 2 + (y - o.y) ** 2 < o.r * o.r)

  const P: number[] = []
  const Q: number[] = []
  const r = rng(97)
  zones.forEach(([, z], zi) => {
    const n = Math.round(caps[zi] * f)
    if (n < 1) return
    const areaM = polyArea(z.poly) * m2
    const stepU = Math.sqrt(areaM / n) / UNIT_M
    const xs = z.poly.map((p) => p[0])
    const ys = z.poly.map((p) => p[1])
    const x0 = Math.min(...xs)
    const x1 = Math.max(...xs)
    const y0 = Math.min(...ys)
    const y1 = Math.max(...ys)
    const stage = z.type === "stage_front" || z.type === "stage_crowd"
    // scena cea mai apropiată: publicul se uită spre ea și se strânge în fața ei
    let st: StageInfo | null = null
    let sd = 1e9
    const cx = (x0 + x1) / 2
    const cy = (y0 + y1) / 2
    for (const s of stages) {
      const d = Math.hypot(s.front[0] - cx, s.front[1] - cy)
      if (d < sd) {
        sd = d
        st = s
      }
    }
    const span = Math.max(x1 - x0, y1 - y0)
    for (let y = y0 + stepU / 2; y < y1; y += stepU)
      for (let x = x0 + stepU / 2; x < x1; x += stepU) {
        const px = x + (r() - 0.5) * stepU * 0.9
        const py = y + (r() - 0.5) * stepU * 0.9
        if (!inPoly(px, py, z.poly) || blocked(px, py)) continue
        // pe alei rămâne un culoar (mai larg pe drumul tehnic), dar nu gol: oamenii trec și pe acolo
        const ad = aisle(px, py)
        if (ad < 2.4) continue
        if (ad < 4.6 && r() < 0.5) continue
        const [lx, lz] = g2l(px, py)
        let yaw = r() * Math.PI * 2
        let rank = r()
        if (stage && st) {
          const dx = st.front[0] - px
          const dy = st.front[1] - py
          const [ax, az] = g2l(px + dx * 0.01, py + dy * 0.01)
          yaw = Math.atan2(ax - lx, az - lz) + (r() - 0.5) * 0.7
          const near = Math.min(1, Math.hypot(dx, dy) / Math.max(40, span))
          rank = 0.55 * r() + 0.45 * near
        }
        P.push(lx, lz, yaw, 0.88 + r() * 0.24)
        Q.push(rank, zi, r() * 6.283, r())
      }
  })

  const geo = new THREE.InstancedBufferGeometry().copy(personGeometry() as unknown as THREE.InstancedBufferGeometry)
  geo.instanceCount = P.length / 4
  geo.setAttribute("aP", new THREE.InstancedBufferAttribute(new Float32Array(P), 4))
  geo.setAttribute("aQ", new THREE.InstancedBufferAttribute(new Float32Array(Q), 4))
  const st = stages.slice(0, 2)
  const stagePos = [0, 1].map((i) => {
    const s = st[i]
    if (!s) return new THREE.Vector4(0, 0, 0, 0)
    const [x, z] = g2l(s.front[0], s.front[1])
    return new THREE.Vector4(x, z, s.main ? 1 : 0.7, 0)
  })
  const uniforms = {
    uTime: shared.uTime,
    uBeat: shared.uBeat,
    uFrac: { value: new Array(MAXZ).fill(0) as number[] },
    uLvl: { value: new Array(MAXZ).fill(0) as number[] },
    uJump: { value: zones.map(([, z]) => (z.type === "stage_front" ? 1 : z.type === "stage_crowd" ? 0.6 : 0)).concat(new Array(MAXZ - zones.length).fill(0)) },
    uStage: { value: stagePos },
    uMoon: { value: MOON.clone() },
  }
  const mat = new THREE.ShaderMaterial({
    uniforms,
    vertexShader: /* glsl */ `
      #define MAXZ ${MAXZ}
      attribute vec4 aP; attribute vec4 aQ; attribute float aPart;
      uniform float uTime; uniform float uBeat; uniform float uFrac[MAXZ]; uniform float uLvl[MAXZ]; uniform float uJump[MAXZ];
      uniform vec4 uStage[2];
      varying vec3 vN; varying vec3 vW; varying float vLvl; varying float vHue; varying float vPart; varying float vPhone; varying float vJ;
      void main(){
        int zi = int(aQ.y + .5);
        if (aQ.x > uFrac[zi]) { gl_Position = vec4(0., 0., 2., 1.); return; }
        float j = uJump[zi];
        float hop = j * .3 * pow(max(0., sin(uTime * 13.19 + aQ.z)), 3.);
        float sway = (.06 + .1 * j) * sin(uTime * 2.1 + aQ.z);
        float a = aP.z + sway;
        float c = cos(a), s = sin(a);
        vec3 p = position * aP.w;
        // brațele sus la scenă: capul puțin mai sus pe ritm
        p.y += hop;
        vec3 w = vec3(c * p.x + s * p.z, p.y, -s * p.x + c * p.z) + vec3(aP.x, 0., aP.y);
        vN = vec3(c * normal.x + s * normal.z, normal.y, -s * normal.x + c * normal.z);
        vW = w; vLvl = uLvl[zi]; vHue = aQ.w; vPart = aPart; vJ = j;
        vPhone = step(.965, fract(aQ.w * 91.7)) * step(.5, j) * step(.5, aPart);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(w, 1.);
      }`,
    fragmentShader: /* glsl */ `
      uniform float uTime; uniform float uBeat; uniform vec4 uStage[2]; uniform vec3 uMoon;
      varying vec3 vN; varying vec3 vW; varying float vLvl; varying float vHue; varying float vPart; varying float vPhone; varying float vJ;
      void main(){
        // haine închise la culoare, câteva tonuri stinse; pielea pe cap
        vec3 cloth = vec3(.07, .07, .075);
        if (vHue > .55) cloth = vec3(.13, .13, .135);
        if (vHue > .78) cloth = vec3(.09, .1, .14);
        if (vHue > .9) cloth = vec3(.16, .12, .1);
        vec3 base = mix(cloth, vec3(.36, .27, .22), vPart);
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
          col += vec3(1., .9, .78) * k * .9;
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

  return {
    mesh,
    zoneIndex,
    count: P.length / 4,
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
