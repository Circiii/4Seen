// Pathfinding-ul în 3D: ruta aleasă de server (Dijkstra cu viteza din densitate, Weidmann) ca un culoar de
// navigație care plutește deasupra capetelor: margini albe, miez translucid, săgeți care curg spre incident și
// un puls care pleacă de la echipă. Sub el, urma pe sol și o perdea de lumină care le leagă. Drumul scurt prin
// mulțime, pe care l-am evitat, roșu punctat, mai jos. Lățimea crește cu distanța camerei, ca ruta să se vadă
// și de departe; fiecare rută se desenează și estompat „prin” obiecte, ca să nu dispară în spatele scenei.
import * as THREE from "three"
import type { Pt } from "@/lib/types"
import type { RouteLine } from "../model"
import { g2l } from "./coords"
import type { Shared } from "./site"
import { INK, RED } from "./look"

/** înălțimea culoarului: peste capetele mulțimii și peste tarabe */
const LIFT = { go: 4.2, naive: 3.2, move: 0.5 } as const

/** linia de centru cu normale „miter”; lățimea o pune shaderul (aSide · aSign · uW / 2) */
function ribbon(pts: Pt[], y: number) {
  const L = pts.map((p) => g2l(p[0], p[1]))
  const P: Pt[] = []
  for (const p of L) if (!P.length || Math.hypot(p[0] - P[P.length - 1][0], p[1] - P[P.length - 1][1]) > 0.3) P.push(p)
  if (P.length < 2) return null
  const pos: number[] = []
  const side: number[] = []
  const sign: number[] = []
  const uv: number[] = []
  const idx: number[] = []
  let s = 0
  for (let i = 0; i < P.length; i++) {
    const a = P[Math.max(0, i - 1)]
    const b = P[Math.min(P.length - 1, i + 1)]
    let dx = b[0] - a[0]
    let dz = b[1] - a[1]
    const l = Math.hypot(dx, dz) || 1
    dx /= l
    dz /= l
    let nx = -dz
    let nz = dx
    if (i > 0 && i < P.length - 1) {
      const ux = P[i][0] - P[i - 1][0]
      const uz = P[i][1] - P[i - 1][1]
      const ul = Math.hypot(ux, uz) || 1
      const cos = Math.max(0.4, (-uz / ul) * nx + (ux / ul) * nz)
      nx /= cos
      nz /= cos
    }
    if (i > 0) s += Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])
    const [x, z] = P[i]
    pos.push(x, y, z, x, y, z)
    side.push(nx, nz, nx, nz)
    sign.push(-1, 1)
    uv.push(s, 0, s, 1)
    if (i > 0) {
      const k = i * 2
      idx.push(k - 2, k, k - 1, k - 1, k, k + 1)
    }
  }
  const g = new THREE.BufferGeometry()
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3))
  g.setAttribute("aSide", new THREE.Float32BufferAttribute(side, 2))
  g.setAttribute("aSign", new THREE.Float32BufferAttribute(sign, 1))
  g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2))
  g.setIndex(idx)
  return { geo: g, len: s, pts: P }
}

/** perdeaua dintre urma de pe sol și culoarul ridicat */
function curtain(P: Pt[], y0: number, y1: number) {
  const pos: number[] = []
  const uv: number[] = []
  const idx: number[] = []
  let s = 0
  P.forEach((p, i) => {
    if (i > 0) s += Math.hypot(p[0] - P[i - 1][0], p[1] - P[i - 1][1])
    pos.push(p[0], y0, p[1], p[0], y1, p[1])
    uv.push(s, 0, s, 1)
    if (i > 0) {
      const k = i * 2
      idx.push(k - 2, k, k - 1, k - 1, k, k + 1)
    }
  })
  const g = new THREE.BufferGeometry()
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3))
  g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2))
  g.setIndex(idx)
  return g
}

const RIBBON_VS = /* glsl */ `uniform float uW; attribute vec2 aSide; attribute float aSign; varying vec2 vUv;
  void main(){
    vUv = uv;
    vec3 p = position + vec3(aSide.x, 0., aSide.y) * aSign * uW * .5;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.);
  }`

/** uStyle: 0 culoarul echipei, 1 urma lui pe sol, 2 drumul evitat prin mulțime, 3 repoziționare */
function ribbonMaterial(shared: Shared, uW: { value: number }, style: number, len: number, hex: number, xray: boolean) {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    depthTest: !xray,
    side: THREE.DoubleSide,
    blending: style === 1 ? THREE.AdditiveBlending : THREE.NormalBlending,
    uniforms: {
      uTime: shared.uTime,
      uW,
      uStyle: { value: style },
      uLen: { value: len },
      uX: { value: xray ? 1 : 0 },
      uCol: { value: new THREE.Color(hex) },
    },
    vertexShader: RIBBON_VS,
    fragmentShader: /* glsl */ `uniform float uTime; uniform float uW; uniform float uStyle; uniform float uLen; uniform float uX; uniform vec3 uCol;
      varying vec2 vUv;
      void main(){
        float s = vUv.x, v = abs(vUv.y - .5) * 2.;
        float aa = fwidth(v) * 1.5 + .002;
        vec3 c = uCol;
        float a;
        if (uStyle < .5) {
          // marginile culoarului, miezul translucid
          float edge = smoothstep(.72 - aa, .72, v) * (1. - smoothstep(1. - aa, 1., v));
          float fill = (1. - smoothstep(.72 - aa, .72, v)) * .26;
          // săgeți (chevroane) la distanță proporțională cu lățimea, care curg spre incident
          float per = uW * 1.7;
          float d = fract((s - uTime * uW * 1.25) / per);
          float x = d - v * .28;
          float arrow = smoothstep(.0, .02, x) * (1. - smoothstep(.16, .18, x)) * (1. - smoothstep(.62 - aa, .62, v));
          // un puls care pleacă de la echipă și ajunge la incident în ~2,4 s
          float p = fract(uTime / 2.4) * (uLen + 40.) - 20.;
          float pulse = exp(-abs(s - p) / max(4., uW * .9));
          // capătul de la incident se aprinde
          float tip = smoothstep(uLen - uW * 3., uLen, s);
          a = max(max(edge, arrow * .95), fill + pulse * .45) + tip * .25 * (1. - v);
          c = mix(uCol, vec3(1.), pulse * .5);
        } else if (uStyle < 1.5) {
          // urma de pe sol: o dâră moale de lumină
          a = exp(-v * v * 3.2) * .38;
          c = uCol * a;
        } else if (uStyle < 2.5) {
          float core = 1. - smoothstep(.5 - aa, .5, v);
          float rim = smoothstep(.62 - aa, .62, v) * (1. - smoothstep(1. - aa, 1., v));
          float dash = step(fract(s / max(4., uW * 2.2)), .55);
          a = (core * .85 + rim * .5) * dash * (.75 + .25 * sin(uTime * 5.));
        } else {
          a = (1. - smoothstep(.6, 1., v)) * step(fract(s / 4.), .55) * .6;
        }
        a = min(a, 1.) * mix(1., .38, uX);
        gl_FragColor = vec4(c, a);
        #include <colorspace_fragment>
      }`,
  })
}

function curtainMaterial(shared: Shared, len: number) {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    uniforms: { uTime: shared.uTime, uLen: { value: len } },
    vertexShader: /* glsl */ `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,
    fragmentShader: /* glsl */ `uniform float uTime; uniform float uLen; varying vec2 vUv;
      void main(){
        // mai luminoasă jos și sus (unde atinge solul și culoarul), cu dungi verticale rare
        float y = vUv.y;
        float k = .05 + .16 * pow(1. - y, 3.) + .1 * pow(y, 6.);
        float p = fract(uTime / 2.4) * (uLen + 40.) - 20.;
        k += exp(-abs(vUv.x - p) * .14) * .22 * (1. - y * .5);
        k *= .75 + .25 * step(fract(vUv.x / 3.), .5);
        vec3 c = vec3(.95, .95, .97) * k;
        gl_FragColor = vec4(c, k);
        #include <colorspace_fragment>
      }`,
  })
}

/** coloană de lumină (incident sau echipă) */
function beaconMaterial(hex: number, k: number) {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    uniforms: { uCol: { value: new THREE.Color(hex) }, uK: { value: k } },
    vertexShader: /* glsl */ `varying float vT; void main(){ vT = uv.y; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,
    fragmentShader: /* glsl */ `uniform vec3 uCol; uniform float uK; varying float vT;
      void main(){ float a = pow(1. - vT, 2.) * uK; gl_FragColor = vec4(uCol * a, a);
        #include <colorspace_fragment>
      }`,
  })
}

/** disc pe sol: inel care se lărgește, centru plin și (opțional) o țintă cu reticul */
function ringMaterial(hex: number, target = false) {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    depthTest: false,
    blending: THREE.AdditiveBlending,
    uniforms: { uCol: { value: new THREE.Color(hex) }, uP: { value: 0 }, uK: { value: 1 }, uT: { value: target ? 1 : 0 } },
    vertexShader: /* glsl */ `varying vec2 vUv; void main(){ vUv = uv * 2. - 1.; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,
    fragmentShader: /* glsl */ `uniform vec3 uCol; uniform float uP; uniform float uK; uniform float uT; varying vec2 vUv;
      void main(){
        float r = length(vUv);
        float aa = fwidth(r) * 1.5;
        float ring = exp(-abs(r - uP) * 26.) * (1. - uP);
        float disc = (1. - smoothstep(.0, .28, r)) * .45;
        float a = ring + disc;
        if (uT > .5) {
          // țintă: două cercuri fixe și patru repere
          a += (smoothstep(.36 - aa, .36, r) - smoothstep(.39, .39 + aa, r)) * .8;
          a += (smoothstep(.6 - aa, .6, r) - smoothstep(.615, .615 + aa, r)) * .45;
          float tick = step(min(abs(vUv.x), abs(vUv.y)), .012) * step(.44, r) * step(r, .56);
          a += tick * .9;
        }
        a *= uK * (1. - smoothstep(.96, 1., r));
        gl_FragColor = vec4(uCol * a, a);
        #include <colorspace_fragment>
      }`,
  })
}

export function makeRoutes(shared: Shared) {
  const group = new THREE.Group()
  const lines = new THREE.Group()
  group.add(lines)
  let key = ""
  // lățimea culoarului, comună tuturor rutelor; o recalculăm din distanța camerei la fiecare cadru
  const uW = { value: 9 }
  const uWn = { value: 4 }
  const center = new THREE.Vector3()
  let hasGo = false

  const beamGeo = new THREE.CylinderGeometry(1, 1, 1, 20, 1, true).translate(0, 0.5, 0)
  const discGeo = new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2)

  // incidentul urmărit: coloană roșie, țintă pe sol și un inel care se lărgește
  const inc = new THREE.Group()
  const incBeam = new THREE.Mesh(beamGeo, beaconMaterial(RED, 0.6))
  incBeam.scale.set(1.6, 70, 1.6)
  const incRing = new THREE.Mesh(discGeo, ringMaterial(RED, true))
  incRing.scale.set(44, 1, 44)
  incRing.position.y = 0.4
  incRing.renderOrder = 40
  inc.add(incBeam, incRing)
  inc.visible = false
  group.add(inc)

  // echipa trimisă: coloană albă, inel și o săgeată care plutește deasupra, orientată pe direcția de mers
  const team = new THREE.Group()
  const teamBeam = new THREE.Mesh(beamGeo, beaconMaterial(INK, 0.5))
  teamBeam.scale.set(0.8, 40, 0.8)
  const teamRing = new THREE.Mesh(discGeo, ringMaterial(INK))
  teamRing.scale.set(18, 1, 18)
  teamRing.position.y = 0.4
  teamRing.renderOrder = 40
  const arrowShape = new THREE.Shape()
  arrowShape.moveTo(0, 1.6)
  arrowShape.lineTo(1.2, -1)
  arrowShape.lineTo(0, -0.35)
  arrowShape.lineTo(-1.2, -1)
  arrowShape.closePath()
  const arrowGeo = new THREE.ExtrudeGeometry(arrowShape, { depth: 0.35, bevelEnabled: false }).rotateX(Math.PI / 2)
  const arrow = new THREE.Mesh(arrowGeo, new THREE.MeshBasicMaterial({ color: INK, fog: false }))
  arrow.position.y = LIFT.go + 3
  const head = new THREE.Group()
  head.add(arrow)
  team.add(teamBeam, teamRing, head)
  team.visible = false
  group.add(team)
  const teamAt = new THREE.Vector3()
  const teamTo = new THREE.Vector3()
  let heading = 0
  let headingTo = 0

  // celelalte incidente deschise: doar o pată roșie slabă
  const others = new THREE.Group()
  group.add(others)
  const otherMat = ringMaterial(RED)
  otherMat.uniforms.uK.value = 0.5

  const dispose = (o: THREE.Object3D) =>
    o.traverse((m) => {
      const mesh = m as THREE.Mesh
      if (mesh.isMesh && mesh.geometry !== beamGeo && mesh.geometry !== discGeo) {
        mesh.geometry.dispose()
        ;(mesh.material as THREE.Material).dispose()
      }
    })

  const add = (geo: THREE.BufferGeometry, mat: THREE.Material, order: number) => {
    const m = new THREE.Mesh(geo, mat)
    m.renderOrder = order
    m.frustumCulled = false
    lines.add(m)
    return m
  }

  return {
    group,
    set(routes: RouteLine[], active: { x: number; y: number } | null, teamPos: Pt | null, otherInc: Pt[]) {
      const k = routes.map((l) => `${l.kind}:${l.pts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ")}`).join("|")
      if (k !== key) {
        key = k
        dispose(lines)
        lines.clear()
        hasGo = false
        const box = new THREE.Box3()
        for (const l of routes) {
          const y = LIFT[l.kind]
          const rb = ribbon(l.pts, y)
          if (!rb) continue
          for (const [x, z] of rb.pts) box.expandByPoint(new THREE.Vector3(x, y, z))
          if (l.kind === "go") {
            hasGo = true
            // culoarul ridicat, urma lui pe sol și perdeaua dintre ele
            add(rb.geo, ribbonMaterial(shared, uW, 0, rb.len, INK, false), 26)
            add(rb.geo.clone(), ribbonMaterial(shared, uW, 0, rb.len, INK, true), 36)
            const low = ribbon(l.pts, 0.35)
            if (low) add(low.geo, ribbonMaterial(shared, uW, 1, low.len, INK, false), 22)
            add(curtain(rb.pts, 0.35, y), curtainMaterial(shared, rb.len), 21)
            // direcția de plecare a echipei
            const [a, b] = rb.pts
            headingTo = Math.atan2(b[0] - a[0], b[1] - a[1])
          } else if (l.kind === "naive") {
            add(rb.geo, ribbonMaterial(shared, uWn, 2, rb.len, RED, false), 24)
            add(rb.geo.clone(), ribbonMaterial(shared, uWn, 2, rb.len, RED, true), 34)
          } else {
            add(rb.geo, ribbonMaterial(shared, uWn, 3, rb.len, INK, false), 23)
          }
        }
        if (!box.isEmpty()) box.getCenter(center)
      }
      if (active) {
        const [x, z] = g2l(active.x, active.y)
        inc.position.set(x, 0, z)
        inc.visible = true
      } else inc.visible = false
      if (teamPos) {
        const [x, z] = g2l(teamPos[0], teamPos[1])
        teamTo.set(x, 0, z)
        if (!team.visible || teamAt.distanceTo(teamTo) > 80) teamAt.copy(teamTo)
        team.visible = true
      } else team.visible = false
      head.visible = hasGo
      others.clear()
      for (const p of otherInc) {
        const [x, z] = g2l(p[0], p[1])
        const d = new THREE.Mesh(discGeo, otherMat)
        d.scale.set(18, 1, 18)
        d.position.set(x, 0.25, z)
        d.renderOrder = 39
        others.add(d)
      }
    },
    update(t: number, dt: number) {
      // lățimea: cel puțin 7 m, apoi proporțională cu distanța camerei (≈ aceeași grosime pe ecran)
      const d = shared.uCam.value.distanceTo(center)
      uW.value = Math.max(7, d * 0.016)
      uWn.value = uW.value * 0.42
      const p = (t * 0.55) % 1
      ;(incRing.material as THREE.ShaderMaterial).uniforms.uP.value = p
      ;(teamRing.material as THREE.ShaderMaterial).uniforms.uP.value = (t * 0.7) % 1
      otherMat.uniforms.uP.value = (t * 0.4) % 1
      // poziția echipei alunecă spre cea primită (serverul trimite la 250 ms)
      const prev = teamAt.clone()
      teamAt.lerp(teamTo, Math.min(1, dt * 4))
      team.position.copy(teamAt)
      const mv = teamTo.clone().sub(prev)
      if (mv.lengthSq() > 0.04) headingTo = Math.atan2(mv.x, mv.z)
      let dh = headingTo - heading
      dh = Math.atan2(Math.sin(dh), Math.cos(dh))
      heading += dh * Math.min(1, dt * 5)
      head.rotation.y = heading
      // săgeata echipei: proporțională cu culoarul și ușor săltată
      const s = uW.value / 5
      arrow.scale.set(s, s, s)
      arrow.position.y = LIFT.go + 2 + s * 1.2 + Math.sin(t * 3) * 0.4 * s
    },
  }
}
