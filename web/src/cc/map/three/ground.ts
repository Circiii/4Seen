// Aleile rețelei pe care se calculează rutele echipelor, desenate SUB suprapunerile hărții (zone, căldura
// mulțimii, rute): pământ bătătorit pe aleile publicului, asfalt cu marcaj pe drumul tehnic.
import * as THREE from "three"
import type { Graph, Pt } from "@/lib/types"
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
