// Pathfinding-ul în 3D: ruta aleasă de server (Dijkstra cu viteza din densitate, Weidmann) ca o panglică albă
// cu săgeți care curg spre incident și un perete de lumină deasupra ei; drumul scurt prin mulțime, pe care
// l-am evitat, roșu punctat. Fiecare rută se desenează de două ori: normal și, estompat, „prin” obiecte,
// ca să nu dispară când trece în spatele scenei.
import * as THREE from "three"
import type { Pt } from "@/lib/types"
import type { RouteLine } from "../model"
import { g2l } from "./coords"
import type { Shared } from "./festival"
import { INK, RED } from "./look"

const KIND = { go: 0, naive: 1, move: 2 } as const

function ribbon(pts: Pt[], width: number, y: number) {
  const L = pts.map((p) => g2l(p[0], p[1]))
  // scoatem punctele dublate
  const P: Pt[] = []
  for (const p of L) if (!P.length || Math.hypot(p[0] - P[P.length - 1][0], p[1] - P[P.length - 1][1]) > 0.3) P.push(p)
  if (P.length < 2) return null
  const pos: number[] = []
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
    // normala cu îmbinare „miter”, limitată la colțuri strânse
    let nx = -dz
    let nz = dx
    if (i > 0 && i < P.length - 1) {
      const ux = P[i][0] - P[i - 1][0]
      const uz = P[i][1] - P[i - 1][1]
      const ul = Math.hypot(ux, uz) || 1
      const cos = Math.max(0.35, (-uz / ul) * nx + (ux / ul) * nz)
      nx /= cos
      nz /= cos
    }
    if (i > 0) s += Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])
    const [x, z] = P[i]
    const h = width / 2
    pos.push(x - nx * h, y, z - nz * h, x + nx * h, y, z + nz * h)
    uv.push(s, 0, s, 1)
    if (i > 0) {
      const k = i * 2
      idx.push(k - 2, k, k - 1, k - 1, k, k + 1)
    }
  }
  const g = new THREE.BufferGeometry()
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3))
  g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2))
  g.setIndex(idx)
  g.computeBoundingSphere()
  return { geo: g, len: s, pts: P }
}

function wall(P: Pt[], h: number) {
  const pos: number[] = []
  const uv: number[] = []
  const idx: number[] = []
  let s = 0
  P.forEach((p, i) => {
    if (i > 0) s += Math.hypot(p[0] - P[i - 1][0], p[1] - P[i - 1][1])
    pos.push(p[0], 0.4, p[1], p[0], h, p[1])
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
  g.computeBoundingSphere()
  return g
}

function routeMaterial(shared: Shared, kind: number, len: number, xray: boolean) {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    depthTest: !xray,
    side: THREE.DoubleSide,
    uniforms: {
      uTime: shared.uTime,
      uKind: { value: kind },
      uLen: { value: len },
      uX: { value: xray ? 1 : 0 },
      uCol: { value: new THREE.Color(kind === KIND.naive ? RED : INK) },
    },
    vertexShader: /* glsl */ `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,
    fragmentShader: /* glsl */ `uniform float uTime; uniform float uKind; uniform float uLen; uniform float uX; uniform vec3 uCol; varying vec2 vUv;
      void main(){
        float s = vUv.x, v = abs(vUv.y - .5) * 2.;
        float core = 1. - smoothstep(.55, 1., v);
        float a;
        vec3 c = uCol;
        if (uKind < .5) {
          // miez alb continuu, un halou moale în jur și săgeți (chevroane) care curg spre incident
          float mid = 1. - smoothstep(.2, .34, v);
          float halo = exp(-v * v * 5.) * (1. - smoothstep(.8, 1., v));
          float d = fract((s - uTime * 10.) / 9.);
          float x = d - v * .22;
          float arrow = smoothstep(.0, .03, x) * (1. - smoothstep(.1, .15, x)) * (1. - smoothstep(.55, .75, v));
          a = mid * .95 + halo * .22 + arrow * .7;
          // capătul de la incident se aprinde
          a += smoothstep(uLen - 12., uLen, s) * .3 * halo;
        } else if (uKind < 1.5) {
          float dash = step(fract(s / 4.2), .55);
          a = core * dash * (.8 + .2 * sin(uTime * 5.));
        } else {
          a = core * step(fract(s / 4.), .55) * .6;
        }
        a = min(a, 1.) * mix(1., .4, uX);
        gl_FragColor = vec4(c, a);
        #include <colorspace_fragment>
      }`,
  })
}

function wallMaterial(shared: Shared, len: number) {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    uniforms: { uTime: shared.uTime, uLen: { value: len } },
    vertexShader: /* glsl */ `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,
    fragmentShader: /* glsl */ `uniform float uTime; uniform float uLen; varying vec2 vUv;
      void main(){
        float fade = pow(1. - vUv.y, 2.2);
        // un puls care pleacă de la echipă și ajunge la incident
        float p = fract(uTime * .35);
        float pulse = exp(-abs(vUv.x - p * uLen) * .12);
        float a = fade * (.13 + pulse * .42);
        vec3 c = vec3(.95, .95, .97) * a;
        gl_FragColor = vec4(c, a);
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

function ringMaterial(hex: number) {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms: { uCol: { value: new THREE.Color(hex) }, uP: { value: 0 }, uK: { value: 1 } },
    vertexShader: /* glsl */ `varying vec2 vUv; void main(){ vUv = uv * 2. - 1.; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,
    fragmentShader: /* glsl */ `uniform vec3 uCol; uniform float uP; uniform float uK; varying vec2 vUv;
      void main(){
        float r = length(vUv);
        float ring = exp(-abs(r - uP) * 26.) * (1. - uP);
        float disc = (1. - smoothstep(.0, .3, r)) * .5;
        float a = (ring + disc) * uK;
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

  const beamGeo = new THREE.CylinderGeometry(1, 1, 1, 20, 1, true).translate(0, 0.5, 0)
  const discGeo = new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2)

  // incidentul urmărit: coloană roșie și un inel care se lărgește
  const inc = new THREE.Group()
  const incBeam = new THREE.Mesh(beamGeo, beaconMaterial(RED, 0.55))
  incBeam.scale.set(1.4, 48, 1.4)
  const incRing = new THREE.Mesh(discGeo, ringMaterial(RED))
  incRing.scale.set(36, 1, 36)
  incRing.position.y = 0.3
  inc.add(incBeam, incRing)
  inc.visible = false
  group.add(inc)

  // echipa trimisă: coloană albă mai subțire, care o urmărește
  const team = new THREE.Group()
  const teamBeam = new THREE.Mesh(beamGeo, beaconMaterial(INK, 0.45))
  teamBeam.scale.set(0.7, 34, 0.7)
  const teamRing = new THREE.Mesh(discGeo, ringMaterial(INK))
  teamRing.scale.set(14, 1, 14)
  teamRing.position.y = 0.3
  team.add(teamBeam, teamRing)
  team.visible = false
  group.add(team)
  const teamAt = new THREE.Vector3()
  const teamTo = new THREE.Vector3()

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

  return {
    group,
    set(routes: RouteLine[], active: { x: number; y: number } | null, teamPos: Pt | null, otherInc: Pt[]) {
      const k = routes.map((l) => `${l.kind}:${l.pts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ")}`).join("|")
      if (k !== key) {
        key = k
        dispose(lines)
        lines.clear()
        // ruta bună deasupra celei evitate
        const order = [...routes].sort((a, b) => (a.kind === "go" ? 1 : 0) - (b.kind === "go" ? 1 : 0))
        for (const l of order) {
          const kind = KIND[l.kind]
          const w = l.kind === "go" ? 10 : l.kind === "naive" ? 2.6 : 1.6
          const y = l.kind === "go" ? 0.55 : 0.45
          const rb = ribbon(l.pts, w, y)
          if (!rb) continue
          const solid = new THREE.Mesh(rb.geo, routeMaterial(shared, kind, rb.len, false))
          solid.renderOrder = 20 + kind
          const ghost = new THREE.Mesh(rb.geo.clone(), routeMaterial(shared, kind, rb.len, true))
          ghost.renderOrder = 30 + kind
          lines.add(solid, ghost)
          if (l.kind === "go") {
            const wl = new THREE.Mesh(wall(rb.pts, 9), wallMaterial(shared, rb.len))
            wl.renderOrder = 19
            lines.add(wl)
          }
        }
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
      others.clear()
      for (const p of otherInc) {
        const [x, z] = g2l(p[0], p[1])
        const d = new THREE.Mesh(discGeo, otherMat)
        d.scale.set(18, 1, 18)
        d.position.set(x, 0.25, z)
        others.add(d)
      }
    },
    update(t: number, dt: number) {
      const p = (t * 0.55) % 1
      ;(incRing.material as THREE.ShaderMaterial).uniforms.uP.value = p
      ;(teamRing.material as THREE.ShaderMaterial).uniforms.uP.value = (t * 0.7) % 1
      otherMat.uniforms.uP.value = (t * 0.4) % 1
      // poziția echipei alunecă spre cea primită (serverul trimite la 250 ms)
      teamAt.lerp(teamTo, Math.min(1, dt * 4))
      team.position.copy(teamAt)
    },
  }
}
