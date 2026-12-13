// Solul festivalului, desenat SUB suprapunerile hărții (zone, căldura mulțimii, rute): incinta puțin mai
// închisă decât satelitul, aleile din pământ bătătorit și drumul tehnic asfaltat, pe muchiile grafului.
import * as THREE from "three"
import type { Graph, Pt } from "@/lib/types"
import { FENCE } from "../geo"
import { g2l } from "./coords"

function strip(a: Pt, b: Pt, w: number, out: { pos: number[]; uv: number[]; idx: number[] }, len0: number) {
  const [ax, az] = g2l(a[0], a[1])
  const [bx, bz] = g2l(b[0], b[1])
  const dx = bx - ax
  const dz = bz - az
  const L = Math.hypot(dx, dz) || 1
  const nx = (-dz / L) * (w / 2)
  const nz = (dx / L) * (w / 2)
  // capetele se prelungesc puțin, ca îmbinările din noduri să nu aibă goluri
  const ex = (dx / L) * (w / 2)
  const ez = (dz / L) * (w / 2)
  const k = out.pos.length / 3
  out.pos.push(ax - nx - ex, 0, az - nz - ez, ax + nx - ex, 0, az + nz - ez, bx - nx + ex, 0, bz - nz + ez, bx + nx + ex, 0, bz + nz + ez)
  out.uv.push(len0, 0, len0, 1, len0 + L, 0, len0 + L, 1)
  out.idx.push(k, k + 2, k + 1, k + 1, k + 2, k + 3)
  return L
}

function pathMaterial(hex: number, opacity: number, dashed: boolean) {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    depthTest: false,
    side: THREE.DoubleSide,
    uniforms: { uCol: { value: new THREE.Color(hex) }, uA: { value: opacity }, uDash: { value: dashed ? 1 : 0 } },
    vertexShader: /* glsl */ `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,
    fragmentShader: /* glsl */ `uniform vec3 uCol; uniform float uA; uniform float uDash; varying vec2 vUv;
      void main(){
        float v = abs(vUv.y - .5) * 2.;
        float a = uA * (1. - smoothstep(.7, 1., v));
        vec3 c = uCol;
        // marcajul din mijlocul drumului tehnic
        if (uDash > .5) c += vec3(.5, .36, .12) * step(v, .07) * step(fract(vUv.x / 6.), .45);
        gl_FragColor = vec4(c, a);
        #include <colorspace_fragment>
      }`,
  })
}

export function makeGround(g: Graph) {
  const group = new THREE.Group()
  // incinta: un văl închis peste satelit, cu marginea moale
  const [x0, z0] = g2l(FENCE.x0, FENCE.y0)
  void x0
  void z0
  const corners: Pt[] = [
    [FENCE.x0, FENCE.y0],
    [FENCE.x1, FENCE.y0],
    [FENCE.x1, FENCE.y1],
    [FENCE.x0, FENCE.y1],
  ]
  const pos: number[] = []
  for (const c of corners) {
    const [x, z] = g2l(c[0], c[1])
    pos.push(x, 0, z)
  }
  const vg = new THREE.BufferGeometry()
  vg.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3))
  vg.setAttribute("uv", new THREE.Float32BufferAttribute([0, 0, 1, 0, 1, 1, 0, 1], 2))
  vg.setIndex([0, 1, 2, 0, 2, 3])
  const veil = new THREE.Mesh(
    vg,
    new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      depthTest: false,
      side: THREE.DoubleSide,
      vertexShader: /* glsl */ `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,
      fragmentShader: /* glsl */ `varying vec2 vUv;
        void main(){
          vec2 e = min(vUv, 1. - vUv);
          float a = .42 * smoothstep(0., .03, min(e.x, e.y));
          gl_FragColor = vec4(vec3(.035, .04, .038), a);
          #include <colorspace_fragment>
        }`,
    })
  )
  veil.renderOrder = 0
  group.add(veil)

  const crowd = { pos: [] as number[], uv: [] as number[], idx: [] as number[] }
  const svc = { pos: [] as number[], uv: [] as number[], idx: [] as number[] }
  for (const e of g.edges) {
    const a = g.nodes[e.a]
    const b = g.nodes[e.b]
    if (!a || !b) continue
    if (e.zone == null) strip([a.x, a.y], [b.x, b.y], 6.5, svc, 0)
    else strip([a.x, a.y], [b.x, b.y], 4.6, crowd, 0)
  }
  const mk = (d: typeof crowd, mat: THREE.Material, order: number) => {
    const geo = new THREE.BufferGeometry()
    geo.setAttribute("position", new THREE.Float32BufferAttribute(d.pos, 3))
    geo.setAttribute("uv", new THREE.Float32BufferAttribute(d.uv, 2))
    geo.setIndex(d.idx)
    const m = new THREE.Mesh(geo, mat)
    m.renderOrder = order
    m.frustumCulled = false
    return m
  }
  group.add(mk(crowd, pathMaterial(0x3d3832, 0.34, false), 1))
  group.add(mk(svc, pathMaterial(0x17181b, 0.85, true), 2))
  return group
}
