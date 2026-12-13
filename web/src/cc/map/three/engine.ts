// Scena 3D în contextul WebGL al hărții (două straturi „custom” MapLibre, un singur renderer three.js):
// - solul (alei, incinta) se desenează SUB zonele, căldura și rutele lui MapLibre;
// - restul (oraș, festival, mulțime, rutele 3D) deasupra tuturor straturilor plate, cu adâncimea curățată:
//   un obiect în picioare nu poate acoperi greșit solul din fața lui, deci ordinea e corectă din orice unghi.
import * as THREE from "three"
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js"
import type { CustomLayerInterface, CustomRenderMethodInput, Map as MlMap } from "maplibre-gl"
import type { Graph, Pt } from "@/lib/types"
import { SEA_RING } from "../geo"
import type { RouteLine } from "../model"
import { fromLngLat, g2l, inPoly, l2g, MPU, ORIGIN, UNIT_M } from "./coords"
import { makeCrowd } from "./crowd"
import { makeGround } from "./ground"
import { MOON } from "./look"
import { BP_ORIGIN, CAMPING_POLYS, VENUE_POLY, WRECK_POLY } from "./incinta"
import { makeBP } from "./bp"
import { makeMore } from "./bpmore"
import { makeRoutes } from "./routes"
import { hotSpots, stageInfos, type Obstacle, type Shared } from "./site"
import { LAMPS } from "./lampi"
import { makeBuildings, makeLamps, makeSea, makeTrees, makeWreck } from "./world"

export interface Engine {
  ground: CustomLayerInterface
  top: CustomLayerInterface
  setVisible: (on: boolean) => void
  setCrowd: (state: Record<string, { dens: number | null; lvl: number }>, on: boolean) => void
  setRoutes: (routes: RouteLine[], active: { x: number; y: number } | null, team: Pt | null, others: Pt[]) => void
  dispose: () => void
}

const isPhone = () => matchMedia("(max-width: 767.98px)").matches
/** pauza dintre cadrele animației (ms): ~30 de cadre pe secundă, ~20 pe telefon (ecran mic, baterie) */
const frameMs = () => (isPhone() ? 1000 / 20 : 1000 / 30)
/** câți oameni are mulțimea plină: la zoomul hărții un om are câțiva pixeli, deci nu trebuie mai mulți */
const crowdBudget = () => (isPhone() ? 9000 : 24000)
/** lasă pagina să respire între etapele construcției (fiecare etapă e o sarcină scurtă, nu o înghețare lungă) */
const breathe = () => new Promise<void>((r) => setTimeout(r, 0))
/** construcția oprită la jumătate (harta s-a închis): nu e o eroare */
export const STOPPED = "3d-oprit"

/** comasează obiectele statice cu același material într-o singură geometrie (sute de apeluri de desen → câteva) */
function bake(root: THREE.Object3D) {
  root.updateMatrixWorld(true)
  const inv = root.matrixWorld.clone().invert()
  // grupăm pe material și pe setul de atribute: mergeGeometries cere aceleași atribute peste tot
  const groups = new Map<string, { mat: THREE.Material; list: THREE.BufferGeometry[] }>()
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
    const g = m.geometry.clone()
    const keep = ["position", "normal", "uv", ...((mat as THREE.MeshBasicMaterial).vertexColors ? ["color"] : [])]
    for (const k of Object.keys(g.attributes)) if (!keep.includes(k)) g.deleteAttribute(k)
    g.applyMatrix4(new THREE.Matrix4().multiplyMatrices(inv, m.matrixWorld))
    const key = `${mat.uuid}|${Object.keys(g.attributes).sort().join(",")}|${g.index ? 1 : 0}`
    if (!groups.has(key)) groups.set(key, { mat, list: [] })
    groups.get(key)!.list.push(g)
    drop.push(m)
  })
  for (const m of drop) m.parent?.remove(m)
  for (const { mat, list } of groups.values()) {
    const merged = mergeGeometries(list, false)
    list.forEach((g) => g.dispose())
    if (!merged) continue
    const mesh = new THREE.Mesh(merged, mat)
    mesh.matrixAutoUpdate = false
    mesh.frustumCulled = false
    root.add(mesh)
  }
}

/** cât din saturația culorilor păstrează macheta: aproape monocromă, culoarea rămâne pentru date (risc, rute) */
const MODEL_SAT = 0.14
const hsl = { h: 0, s: 0, l: 0 }
const mute = (c: THREE.Color) => {
  c.getHSL(hsl)
  c.setHSL(hsl.h, hsl.s * MODEL_SAT, hsl.l)
}
const muteAttr = (a: THREE.BufferAttribute | THREE.InterleavedBufferAttribute) => {
  const c = new THREE.Color()
  for (let i = 0; i < a.count; i++) {
    mute(c.setRGB(a.getX(i), a.getY(i), a.getZ(i)))
    a.setXYZ(i, c.r, c.g, c.b)
  }
  a.needsUpdate = true
}
/**
 * aspectul de centru de comandă: festivalul și orașul devin o machetă neutră (culorile de spectacol se sting),
 * iar ce rămâne colorat pe hartă e informația. Se trece o dată, la construcție; `skip` rămân cum sunt.
 */
function muteModel(root: THREE.Object3D, skip: Set<THREE.Object3D>) {
  const seen = new Set<object>()
  const walk = (o: THREE.Object3D) => {
    if (skip.has(o)) return
    const m = o as THREE.Mesh
    const im = o as THREE.InstancedMesh
    if (im.isInstancedMesh && im.instanceColor && !seen.has(im.instanceColor)) {
      seen.add(im.instanceColor)
      muteAttr(im.instanceColor)
    }
    const col = m.geometry?.attributes?.color
    if (col && !seen.has(col)) {
      seen.add(col)
      muteAttr(col)
    }
    const mats = m.material ? (Array.isArray(m.material) ? m.material : [m.material]) : []
    for (const mat of mats) {
      if (seen.has(mat)) continue
      seen.add(mat)
      const mm = mat as THREE.MeshLambertMaterial
      if (mm.color?.isColor) mute(mm.color)
      if (mm.emissive?.isColor) mute(mm.emissive)
      const u = (mat as THREE.ShaderMaterial).uniforms
      if (u) for (const k in u) if ((u[k].value as THREE.Color)?.isColor) mute(u[k].value as THREE.Color)
    }
    o.children.forEach(walk)
  }
  walk(root)
}

/** materialele aditive se scriu premultiplicat (culoare × alfa o singură dată) */
function premultiplyAdditive(root: THREE.Object3D) {
  root.traverse((o) => {
    const m = (o as THREE.Mesh).material as THREE.Material | undefined
    if (m && !Array.isArray(m) && m.blending === THREE.AdditiveBlending) m.premultipliedAlpha = true
    o.frustumCulled = false
  })
}

/** construiește scena pe etape; `dead` oprește construcția dacă harta a dispărut între timp */
export async function createEngine(map: MlMap, graph: Graph, dead: () => boolean): Promise<Engine> {
  const step = async () => {
    await breathe()
    if (dead()) throw new Error(STOPPED)
  }
  const shared: Shared = { uTime: { value: 0 }, uBeat: { value: 0 }, uDrop: { value: 0 }, uCam: { value: new THREE.Vector3(0, 400, 400) } }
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

  // replica festivalului e în metri echirectangulari în jurul punctului 43,9643 N / 28,6431 E; aici trecem în metrii scenei
  const [bx, bz] = fromLngLat(BP_ORIGIN.lon, BP_ORIGIN.lat)
  // (metrul de longitudine al replicii: 111320·cos φ; al scenei: 111195·cos φ, la o latitudine practic egală)
  const KX = 111195.08 / 111320
  const KZ = 111195.08 / 110574
  const toBP = (x: number, z: number): Pt => [(x - bx) / KX, (z - bz) / KZ]

  // ce nu are voie să stea în incintă, în camping, sub zonele serverului sau în mare (clădirile și copacii OSM)
  const zonePolys = Object.values(graph.zones).map((zn) => zn.poly.map(([x, y]) => g2l(x, y)))
  const seaRing = SEA_RING.map(([lon, lat]) => fromLngLat(lon, lat))
  const avoid = (x: number, z: number) => {
    const [px, pz] = toBP(x, z)
    return (
      inPoly(px, pz, VENUE_POLY) ||
      CAMPING_POLYS.some((c) => inPoly(px, pz, c)) ||
      zonePolys.some((zp) => inPoly(x, z, zp)) ||
      inPoly(x, z, seaRing)
    )
  }

  // ---- solul ----
  const ground = makeGround(graph)
  const sea = makeSea()
  groundScene.add(sea.group, ground)
  premultiplyAdditive(groundScene)

  // ---- deasupra ----
  const city = makeBuildings(avoid)
  const trees = makeTrees(avoid)
  await step()
  // festivalul real, la coordonatele lui: scenele, magazinele, barurile, roata, campingul, parcarea
  const bp = makeBP(shared)
  await step()
  // ce mai e pe harta oficială: standurile cu nume, partenerii, facilitățile, arcada, atracțiile, gardul
  const more = makeMore(shared)
  await step()
  for (const grp of [bp.ground, bp.top, more.ground, more.top]) {
    grp.position.set(bx, 0, bz)
    grp.scale.set(KX, 1, KZ)
    grp.updateMatrix()
  }
  for (const grp of [bp.ground, more.ground])
    grp.traverse((o) => {
      const m = (o as THREE.Mesh).material as THREE.Material | undefined
      if (m && !Array.isArray(m)) {
        m.depthTest = false
        m.depthWrite = false
      }
    })
  groundScene.add(bp.ground, more.ground)
  premultiplyAdditive(groundScene)
  bake(bp.top)
  bake(more.top)
  await step()
  // structurile festivalului țin mulțimea departe (în unitățile grafului)
  const obstacles: Obstacle[] = [...bp.footprints, ...more.footprints].map(([x, z, r]) => {
    const [gx, gy] = l2g(bx + x * KX, bz + z * KZ)
    return { x: gx, y: gy, r: r / UNIT_M }
  })
  const crowd = makeCrowd(graph, shared, obstacles, stageInfos(graph), hotSpots(graph), crowdBudget())
  await step()
  const routes = makeRoutes(shared)
  const wreck = makeWreck(WRECK_POLY.map(([x, z]): Pt => [bx + x * KX, bz + z * KZ]))
  // stâlpii de pe străzile din jur, cu petele lor de lumină pe carosabil
  const lampPts: [number, number, number][] = []
  for (let i = 0; i + 2 < LAMPS.length; i += 3) lampPts.push([bx + LAMPS[i] * KX, bz + LAMPS[i + 1] * KZ, LAMPS[i + 2]])
  const lamps = makeLamps(lampPts)
  groundScene.add(lamps.ground)
  scene.add(city.mesh, trees, wreck, lamps.top, bp.top, more.top, crowd.mesh, routes.group)
  premultiplyAdditive(scene)
  // marea rămâne a ei (reperul geografic); mulțimea (culoarea riscului) și rutele sunt date
  muteModel(scene, new Set<THREE.Object3D>([crowd.mesh, routes.group]))
  muteModel(groundScene, new Set<THREE.Object3D>([sea.group]))
  groundScene.updateMatrixWorld(true)

  let renderer: THREE.WebGLRenderer | null = null
  let visible = true
  // animația (mulțimea, luminile scenelor) cere cadre noi la ~30 pe secundă, nu la fiecare cadru al ecranului:
  // pe același laptop rulează detecția pe camere, care are nevoie de placa video
  let pending = 0
  const nextFrame = () => {
    if (pending || !visible) return
    pending = window.setTimeout(() => {
      pending = 0
      map.triggerRepaint()
    }, frameMs())
  }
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
      // fără pulsul muzicii: publicul stă, luminile nu bat în ritm (aspect de centru de comandă, nu de concert)
      shared.uBeat.value = 0
      city.mat.uniforms.uTime.value = t
      for (const m of sea.mats) m.uniforms.uTime.value = t
      // ecranele scenelor își schimbă rar imaginea (la câteva zeci de secunde)
      const bar = Math.floor((t * 126) / 60 / 4)
      shared.uDrop.value = 0
      bp.update(t, shared.uBeat.value, bar, shared.uDrop.value)
      more.update(t, shared.uBeat.value, bar, shared.uDrop.value)
      routes.update(t, dt)
      crowd.tick(dt)
      crowd.mesh.visible = crowdOn
      project(opts)
      r.resetState()
      r.clearDepth()
      scene.updateMatrixWorld()
      r.render(scene, camera)
      nextFrame()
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
      // mulțimea se dă la o parte pe ruta echipei
      const go = lines.find((l) => l.kind === "go")
      crowd.route(go ? go.pts.map((p) => g2l(p[0], p[1])) : null)
    },
    dispose() {
      window.clearTimeout(pending)
      pending = 0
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
