// Scena 3D în contextul WebGL al hărții (două straturi „custom” MapLibre, un singur renderer three.js):
// - solul (alei, incinta) se desenează SUB zonele, căldura și rutele lui MapLibre;
// - restul (oraș, festival, mulțime, rutele 3D) deasupra tuturor straturilor plate, cu adâncimea curățată:
//   un obiect în picioare nu poate acoperi greșit solul din fața lui, deci ordinea e corectă din orice unghi.
import * as THREE from "three"
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js"
import type { CustomLayerInterface, CustomRenderMethodInput, Map as MlMap } from "maplibre-gl"
import type { Graph, Pt } from "@/lib/types"
import { FENCE, SEA_RING } from "../geo"
import type { RouteLine } from "../model"
import { fromLngLat, g2l, inPoly, MPU, ORIGIN } from "./coords"
import { makeCrowd } from "./crowd"
import { makeFestival, type Shared } from "./festival"
import { makeGround } from "./ground"
import { MOON } from "./look"
import { makeRoutes } from "./routes"
import { makeBuildings, makeSea, makeTrees } from "./world"

export interface Engine {
  ground: CustomLayerInterface
  top: CustomLayerInterface
  setVisible: (on: boolean) => void
  setCrowd: (state: Record<string, { dens: number | null; lvl: number }>, on: boolean) => void
  setRoutes: (routes: RouteLine[], active: { x: number; y: number } | null, team: Pt | null, others: Pt[]) => void
  dispose: () => void
}

/** comasează obiectele statice cu același material într-o singură geometrie (sute de apeluri de desen → câteva) */
function bake(root: THREE.Object3D) {
  root.updateMatrixWorld(true)
  const inv = root.matrixWorld.clone().invert()
  const groups = new Map<THREE.Material, THREE.BufferGeometry[]>()
  const drop: THREE.Mesh[] = []
  const animated = new Set<THREE.Object3D>()
  root.traverse((o) => {
    if (o.userData.animated) o.traverse((c) => animated.add(c))
  })
  root.traverse((o) => {
    const m = o as THREE.Mesh
    if (!m.isMesh || (m as unknown as THREE.InstancedMesh).isInstancedMesh || animated.has(m)) return
    const mat = m.material as THREE.Material
    if (Array.isArray(mat) || (mat as THREE.ShaderMaterial).isShaderMaterial || mat.transparent) return
    const g = m.geometry.index ? m.geometry.clone() : m.geometry.clone()
    for (const k of Object.keys(g.attributes)) if (k !== "position" && k !== "normal" && k !== "uv") g.deleteAttribute(k)
    g.applyMatrix4(new THREE.Matrix4().multiplyMatrices(inv, m.matrixWorld))
    if (!groups.has(mat)) groups.set(mat, [])
    groups.get(mat)!.push(g.index ? g : g)
    drop.push(m)
  })
  for (const m of drop) m.parent?.remove(m)
  for (const [mat, list] of groups) {
    const indexed = list.filter((g) => g.index)
    const plain = list.filter((g) => !g.index)
    for (const set of [indexed, plain]) {
      if (!set.length) continue
      const merged = mergeGeometries(set, false)
      set.forEach((g) => g.dispose())
      if (!merged) continue
      const mesh = new THREE.Mesh(merged, mat)
      mesh.matrixAutoUpdate = false
      mesh.frustumCulled = false
      root.add(mesh)
    }
  }
}

/** materialele aditive se scriu premultiplicat (culoare × alfa o singură dată) */
function premultiplyAdditive(root: THREE.Object3D) {
  root.traverse((o) => {
    const m = (o as THREE.Mesh).material as THREE.Material | undefined
    if (m && !Array.isArray(m) && m.blending === THREE.AdditiveBlending) m.premultipliedAlpha = true
    o.frustumCulled = false
  })
}

export function createEngine(map: MlMap, graph: Graph): Engine {
  const shared: Shared = { uTime: { value: 0 }, uBeat: { value: 0 }, uCam: { value: new THREE.Vector3(0, 400, 400) } }
  const camera = new THREE.Camera()
  const groundScene = new THREE.Scene()
  const scene = new THREE.Scene()
  groundScene.matrixWorldAutoUpdate = false
  scene.matrixWorldAutoUpdate = false

  // lumina de noapte: cer rece de sus, lună dinspre mare, puțină lumină caldă de oraș de jos
  scene.add(new THREE.HemisphereLight(0x8d9ab8, 0x2a2018, 2.1))
  const moon = new THREE.DirectionalLight(0xc9d6ff, 2.4)
  moon.position.copy(MOON).multiplyScalar(500)
  scene.add(moon, moon.target)

  // ce nu are voie să stea în incintă sau în mare (clădirile și copacii OSM)
  const pad = 14
  const fence: Pt[] = [
    g2l(FENCE.x0 - pad, FENCE.y0 - pad),
    g2l(FENCE.x1 + pad, FENCE.y0 - pad),
    g2l(FENCE.x1 + pad, FENCE.y1 + pad),
    g2l(FENCE.x0 - pad, FENCE.y1 + pad),
  ]
  const seaRing = SEA_RING.map(([lon, lat]) => fromLngLat(lon, lat))
  const avoid = (x: number, z: number) => inPoly(x, z, fence) || inPoly(x, z, seaRing)

  // ---- solul ----
  const ground = makeGround(graph)
  const sea = makeSea()
  groundScene.add(sea.group, ground)
  premultiplyAdditive(groundScene)

  // ---- deasupra ----
  const city = makeBuildings(avoid)
  const trees = makeTrees(avoid)
  const fest = makeFestival(graph, shared)
  bake(fest.group)
  const crowd = makeCrowd(graph, shared, fest.obstacles, fest.stages)
  const routes = makeRoutes(shared)
  scene.add(city.mesh, trees, fest.group, crowd.mesh, routes.group)
  premultiplyAdditive(scene)
  groundScene.updateMatrixWorld(true)

  let renderer: THREE.WebGLRenderer | null = null
  let visible = true
  let crowdOn = true
  let last = performance.now()
  const t0 = last
  const P = new THREE.Matrix4()
  const L = new THREE.Matrix4().set(MPU, 0, 0, ORIGIN.x, 0, 0, MPU, ORIGIN.y, 0, MPU, 0, ORIGIN.z, 0, 0, 0, 1)
  const inv = new THREE.Matrix4()
  const v4 = new THREE.Vector4()

  const ensure = (gl: WebGLRenderingContext | WebGL2RenderingContext) => {
    if (renderer) return renderer
    renderer = new THREE.WebGLRenderer({ canvas: map.getCanvas(), context: gl as WebGL2RenderingContext, antialias: true })
    renderer.autoClear = false
    renderer.outputColorSpace = THREE.SRGBColorSpace
    return renderer
  }

  const project = (opts: CustomRenderMethodInput) => {
    P.fromArray(opts.defaultProjectionData.mainMatrix as unknown as number[]).multiply(L)
    camera.projectionMatrix.copy(P)
    camera.projectionMatrixInverse.copy(P).invert()
    // poziția camerei în metri locali: punctul care ajunge la w = 0 în spațiul de decupare
    inv.copy(P).invert()
    v4.set(0, 0, 1, 0).applyMatrix4(inv)
    if (Math.abs(v4.w) > 1e-9) shared.uCam.value.set(v4.x / v4.w, v4.y / v4.w, v4.z / v4.w)
  }

  const groundLayer: CustomLayerInterface = {
    id: "bp3d-ground",
    type: "custom",
    renderingMode: "2d",
    render(gl, opts) {
      if (!visible) return
      const r = ensure(gl)
      project(opts)
      r.resetState()
      r.render(groundScene, camera)
    },
  }

  const topLayer: CustomLayerInterface = {
    id: "bp3d-top",
    type: "custom",
    renderingMode: "3d",
    render(gl, opts) {
      if (!visible) return
      const r = ensure(gl)
      const now = performance.now()
      const dt = Math.min(0.1, (now - last) / 1000)
      last = now
      const t = (now - t0) / 1000
      shared.uTime.value = t
      // pulsul muzicii (~126 BPM), același cu săritul publicului
      shared.uBeat.value = Math.pow(Math.max(0, Math.sin(t * 13.19)), 3)
      city.mat.uniforms.uTime.value = t
      for (const m of sea.mats) m.uniforms.uTime.value = t
      // spectacolul: 126 BPM, câte 8 măsuri pe fiecare „look”; la 24 de măsuri, 8 sunt drop (lasere, strobe, CO₂, artificii)
      const bar = Math.floor((t * 126) / 60 / 4)
      fest.update({ t, beat: shared.uBeat.value, bar, drop: bar % 24 >= 16 ? 1 : 0 })
      routes.update(t, dt)
      crowd.mesh.visible = crowdOn
      project(opts)
      r.resetState()
      r.clearDepth()
      scene.updateMatrixWorld()
      r.render(scene, camera)
      map.triggerRepaint()
    },
  }

  return {
    ground: groundLayer,
    top: topLayer,
    setVisible(on) {
      visible = on
      map.triggerRepaint()
    },
    setCrowd(state, on) {
      crowd.set(state)
      crowdOn = on
    },
    setRoutes(lines, active, team, others) {
      routes.set(lines, active, team, others)
    },
    dispose() {
      const seen = new Set<object>()
      for (const sc of [scene, groundScene])
        sc.traverse((o) => {
          const m = o as THREE.Mesh
          if (m.geometry && !seen.has(m.geometry)) {
            seen.add(m.geometry)
            m.geometry.dispose()
          }
          const mat = m.material as THREE.Material | undefined
          if (mat && !Array.isArray(mat) && !seen.has(mat)) {
            seen.add(mat)
            mat.dispose()
          }
        })
      // contextul e al hărții: nu-l pierdem, doar eliberăm ce am creat noi
      renderer?.dispose()
      renderer = null
    },
  }
}
