// Scenele, cu spectacolul de lumini: structura în V din cuburi de schele cu LED (ca scena principală reală),
// ecrane cu imagini animate și logo, moving heads, lasere în evantai, stroboscoape, jeturi de CO₂,
// pasarela și scena B în mijlocul publicului. Paleta rămâne a hărții: alb, chihlimbar, teal.
import * as THREE from "three"
import type { Shared } from "./festival"
import { AMBER, box, glow, INK, lam, poolMaterial, TEAL } from "./look"
import { boxUV, texMat } from "./textures"

export interface Show {
  /** timpul în bătăi (126 BPM), bătaia curentă, măsura, intensitatea secțiunii (0 calm … 1 drop) */
  t: number
  beat: number
  bar: number
  drop: number
}

const PAL = [new THREE.Color(INK), new THREE.Color(AMBER), new THREE.Color(TEAL)]

// ---------- materiale ----------
let trussTex: THREE.CanvasTexture | null = null
function trussTexture() {
  if (trussTex) return trussTex
  const c = document.createElement("canvas")
  c.width = c.height = 64
  const g = c.getContext("2d")!
  g.fillStyle = "#000"
  g.fillRect(0, 0, 64, 64)
  g.strokeStyle = "#fff"
  g.lineWidth = 6
  g.strokeRect(3, -4, 58, 72)
  g.lineWidth = 3.5
  g.beginPath()
  g.moveTo(3, 0)
  g.lineTo(61, 64)
  g.moveTo(61, 0)
  g.lineTo(3, 64)
  g.stroke()
  trussTex = new THREE.CanvasTexture(c)
  trussTex.wrapS = trussTex.wrapT = THREE.RepeatWrapping
  return trussTex
}
const trussMats = new Map<number, THREE.MeshLambertMaterial>()
function trussMat(hex = 0x6d7178) {
  let m = trussMats.get(hex)
  if (!m) {
    m = new THREE.MeshLambertMaterial({ color: hex, alphaMap: trussTexture(), alphaTest: 0.5, side: THREE.DoubleSide })
    trussMats.set(hex, m)
  }
  return m
}
/** grindă de schelă: cutie cu zăbrele repetate pe latura lungă */
function truss(w: number, h: number, d: number, mat = trussMat()) {
  const geo = new THREE.BoxGeometry(w, h, d)
  const L = Math.max(w, h, d)
  const n = Math.max(1, Math.round((L / Math.min(w, h, d)) * 0.5))
  const uv = geo.attributes.uv
  for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * (h === L ? 1 : n), uv.getY(i) * (h === L ? n : 1))
  const m = new THREE.Mesh(geo, mat)
  return m
}

const logoCache = new Map<string, THREE.CanvasTexture>()
/** textul alb pe transparent (logo pe ecrane, firme) */
export function textTexture(text: string, sub = "", w = 1024, h = 512) {
  const key = `${text}|${sub}|${w}x${h}`
  const hit = logoCache.get(key)
  if (hit) return hit
  const c = document.createElement("canvas")
  c.width = w
  c.height = h
  const g = c.getContext("2d")!
  g.textAlign = "center"
  g.textBaseline = "middle"
  g.fillStyle = "#fff"
  const words = text.split(" ")
  const fs = Math.round(h * 0.26)
  g.font = `900 ${fs}px "Figtree Variable", "Arial Black", system-ui, sans-serif`
  if (words.length > 1 && h > w * 0.4) {
    g.fillText(words[0], w / 2, h * (sub ? 0.33 : 0.38))
    g.fillText(words.slice(1).join(" "), w / 2, h * (sub ? 0.6 : 0.66))
  } else {
    g.font = `900 ${Math.round(h * 0.62)}px "Figtree Variable", "Arial Black", system-ui, sans-serif`
    g.fillText(text, w / 2, h * 0.52)
  }
  if (sub) {
    g.font = `700 ${Math.round(h * 0.11)}px "Figtree Variable", system-ui, sans-serif`
    g.fillText(sub, w / 2, h * 0.84)
  }
  const t = new THREE.CanvasTexture(c)
  t.colorSpace = THREE.SRGBColorSpace
  t.anisotropy = 4
  logoCache.set(key, t)
  return t
}

/** ecran LED: imagini animate (valuri, tunel, bare, sclipiri), logo-ul peste, grila de pixeli */
function ledMaterial(shared: Shared, logo: THREE.Texture, res: [number, number], side = false, seed = 0) {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: shared.uTime,
      uBeat: shared.uBeat,
      uScene: { value: 0 },
      uDrop: { value: 0 },
      uLogo: { value: logo },
      uRes: { value: new THREE.Vector2(...res) },
      uSide: { value: side ? 1 : 0 },
      uSeed: { value: seed },
      uA: { value: PAL[0] },
      uB: { value: PAL[1] },
      uC: { value: PAL[2] },
    },
    vertexShader: /* glsl */ `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,
    fragmentShader: /* glsl */ `
      uniform float uTime, uBeat, uScene, uDrop, uSide, uSeed; uniform vec3 uA, uB, uC; uniform sampler2D uLogo; uniform vec2 uRes;
      varying vec2 vUv;
      void main(){
        vec2 uv = vUv; float t = uTime + uSeed * 3.;
        vec2 px = (floor(uv * uRes) + .5) / uRes;
        float s = mod(uScene + uSeed, 4.);
        vec3 col;
        if (s < 1.) {
          float k = sin(px.x * 9. + t * 2.) + sin(px.y * 7. - t * 1.3) + sin((px.x + px.y) * 5. + t);
          col = mix(uA * .5, uB, .5 + .5 * sin(k * 1.6)); col = mix(col, uC, smoothstep(.7, 1., sin(k * 3.1 + t)));
        } else if (s < 2.) {
          float r = length((px - .5) * vec2(uRes.x / uRes.y, 1.));
          col = mix(uB * .25, uA, step(.5, fract(r * 5. - t * 1.6))); col *= .45 + .55 * uBeat;
        } else if (s < 3.) {
          float b = step(.5, fract(px.x * 8. + t * .8 + sin(px.y * 3.) * .2));
          col = mix(uC * .15, uB, b); col += uA * pow(max(0., 1. - abs(px.y - fract(t * .5)) * 5.), 3.) * .8;
        } else {
          float n = fract(sin(dot(floor(px * vec2(16., 9.)) + floor(t * 6.), vec2(12.9, 78.2))) * 43758.5);
          col = mix(uA, uC, n) * step(.4, n);
        }
        // la drop: albul ia ecranul pe bătaie
        col = mix(col, vec3(1.), uDrop * uBeat * .55);
        vec4 logo = texture2D(uLogo, vec2((uv.x - .5) * 1.12 + .5, (uv.y - .5) * 1.5 + .5));
        float inLogo = step(abs(uv.x - .5), .45) * step(abs(uv.y - .5), .33) * (1. - uSide);
        col = mix(col * .5, vec3(1.), logo.a * inLogo);
        vec2 g = fract(uv * uRes);
        float dots = smoothstep(.02, .18, g.x) * smoothstep(.02, .18, g.y) * smoothstep(.98, .82, g.x) * smoothstep(.98, .82, g.y);
        col *= (.5 + .5 * dots) * (1.05 + uBeat * .6);
        gl_FragColor = vec4(col, 1.);
        #include <colorspace_fragment>
      }`,
  })
}

/** fascicul de lumină: con aditiv, mai moale spre margini și spre capăt */
const BEAM = new THREE.CylinderGeometry(0.16, 1, 1, 18, 1, true).translate(0, -0.5, 0).rotateX(-Math.PI / 2)
function beamMaterial(shared: Shared) {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    premultipliedAlpha: true,
    uniforms: { uCol: { value: new THREE.Color(INK) }, uInt: { value: 1 }, uCam: shared.uCam },
    vertexShader: /* glsl */ `varying float vT; varying vec3 vN; varying vec3 vW;
      void main(){ vT = uv.y; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; vN = normalize(mat3(modelMatrix) * normal);
        gl_Position = projectionMatrix * viewMatrix * w; }`,
    fragmentShader: /* glsl */ `uniform vec3 uCol; uniform float uInt; uniform vec3 uCam; varying float vT; varying vec3 vN; varying vec3 vW;
      void main(){
        float edge = pow(abs(dot(normalize(vN), normalize(uCam - vW))), 1.6);
        float v = clamp(vT, 0., 1.);
        float a = (pow(v, 2.4) * edge * .55 + pow(v, 24.) * 1.2) * uInt;
        gl_FragColor = vec4(uCol * a, a);
        #include <colorspace_fragment>
      }`,
  })
}
export function beam(shared: Shared, len: number, spread: number) {
  const m = new THREE.Mesh(BEAM, beamMaterial(shared))
  m.scale.set(spread, spread, len)
  m.frustumCulled = false
  return m
}

/** foaie de laser: evantai subțire și luminos, se vede ca în fum */
function laserFan(shared: Shared, len: number, half: number) {
  const n = 7
  const pos: number[] = [0, 0, 0]
  const uv: number[] = [0, 0]
  const idx: number[] = []
  for (let i = 0; i <= n; i++) {
    const a = -half + (2 * half * i) / n
    pos.push(Math.sin(a) * len, 0, Math.cos(a) * len)
    uv.push(i / n, 1)
    if (i > 0) idx.push(0, i, i + 1)
  }
  const geo = new THREE.BufferGeometry()
  geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3))
  geo.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2))
  geo.setIndex(idx)
  const mat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    premultipliedAlpha: true,
    uniforms: { uCol: { value: new THREE.Color(TEAL) }, uInt: { value: 0 }, uTime: shared.uTime, uN: { value: 7 } },
    vertexShader: /* glsl */ `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,
    fragmentShader: /* glsl */ `uniform vec3 uCol; uniform float uInt; uniform float uTime; uniform float uN; varying vec2 vUv;
      void main(){
        // raze subțiri în evantai (interpolarea pe u dă unghiul), care se sting spre capăt
        float r = vUv.y; float u = vUv.x / max(r, 1e-3);
        float rays = pow(abs(cos(u * 3.14159 * uN)), 60.);
        float a = (rays * .9 + .04) * (1. - smoothstep(.55, 1., r)) * uInt;
        gl_FragColor = vec4(uCol * a, a);
        #include <colorspace_fragment>
      }`,
  })
  const m = new THREE.Mesh(geo, mat)
  m.frustumCulled = false
  return { mesh: m, mat }
}

/** jet de CO₂: coloană albă care țâșnește pe drop și se risipește */
function co2Material() {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    premultipliedAlpha: true,
    uniforms: { uK: { value: 0 } },
    vertexShader: /* glsl */ `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,
    fragmentShader: /* glsl */ `uniform float uK; varying vec2 vUv;
      void main(){ float a = (1. - vUv.y) * (.4 + .6 * vUv.y) * uK * .5; gl_FragColor = vec4(vec3(.9, .93, .96) * a, a);
        #include <colorspace_fragment>
      }`,
  })
}

type Beam = { piv: THREE.Object3D; mat: THREE.ShaderMaterial; k: number; n: number; group: number; phase: number }

export interface StageBuilt {
  group: THREE.Group
  /** zone fără public, în metri locali ai scenei (x în lateral, z spre public): [x, z, raza] */
  keepOut: [number, number, number][]
  /** cât intră pasarela în public (m), pentru mulțime */
  update: (s: Show) => void
}

export function makeStage(shared: Shared, opt: { w: number; d: number; main: boolean; seed: number; title: string; sub?: string }): StageBuilt {
  const { w, d, main, seed } = opt
  const g = new THREE.Group()
  const h = main ? 24 : 16
  const core = main ? Math.min(46, w * 0.55) : Math.min(30, w * 0.75)
  const metal = trussMat(main ? 0x777c84 : 0x6d7178)
  const black = lam(0x0c0d0f)
  const wood = texMat("wood", 0x8d8a86)
  const keepOut: [number, number, number][] = []
  const beams: Beam[] = []
  const screens: THREE.ShaderMaterial[] = []
  const lasers: { piv: THREE.Object3D; mat: THREE.ShaderMaterial; i: number }[] = []
  const strobes: THREE.MeshBasicMaterial[] = []
  const jets: { mesh: THREE.Mesh; mat: THREE.ShaderMaterial; i: number }[] = []
  const T = (o: THREE.Object3D, x: number, y: number, z: number) => {
    o.position.set(x, y, z)
    g.add(o)
    return o
  }

  // podeaua (scânduri) și fusta neagră
  T(new THREE.Mesh(boxUV(core, 2.2, d, 4), wood), 0, 1.1, 0)
  T(new THREE.Mesh(new THREE.BoxGeometry(core + 8, 1.6, d * 0.6), black), 0, 0.8, -d * 0.2)
  // turnurile și grila acoperișului
  const tw = main ? 2.4 : 1.7
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) T(truss(tw, h, tw, metal), sx * core * 0.46, h / 2, sz * d * 0.42)
  for (const sz of [-1, 0, 1]) T(truss(core * 0.96, tw, tw, metal), 0, h, sz * d * 0.42)
  for (const sx of [-1, -0.33, 0.33, 1]) T(truss(tw * 0.8, tw * 0.8, d * 0.86, metal), sx * core * 0.46, h, 0)
  if (main) {
    const roof = new THREE.Mesh(
      new THREE.CylinderGeometry(d * 0.75, d * 0.75, core * 1.02, 24, 1, true, Math.PI * 0.32, Math.PI * 0.36),
      new THREE.MeshLambertMaterial({ color: 0x111215, side: THREE.DoubleSide })
    )
    roof.rotation.z = Math.PI / 2
    T(roof, 0, h - d * 0.75 * Math.cos(Math.PI * 0.18) + 3.2, 0)
  } else T(new THREE.Mesh(new THREE.BoxGeometry(core * 1.02, 0.5, d * 0.95), lam(0x131417)), 0, h + tw * 0.6, 0)

  // ecranul din spate și ecranele laterale
  const logo = textTexture(opt.title, opt.sub ?? "")
  const bgW = core * 0.66
  const bgH = (h - 4) * 0.74
  const led = ledMaterial(shared, logo, [Math.round(bgW * 3), Math.round(bgH * 3)], false, seed)
  screens.push(led)
  T(new THREE.Mesh(new THREE.PlaneGeometry(bgW, bgH), led), 0, 3.2 + bgH / 2, -d * 0.4)
  T(new THREE.Mesh(new THREE.BoxGeometry(bgW + 1, bgH + 1, 0.6), black), 0, 3.2 + bgH / 2, -d * 0.4 - 0.45)
  const sideW = main ? 8 : 5
  const sideH = sideW * 1.5
  for (const sx of [-1, 1]) {
    const sm = ledMaterial(shared, logo, [sideW * 4, Math.round(sideH * 4)], true, seed + sx)
    screens.push(sm)
    const s = T(new THREE.Mesh(new THREE.PlaneGeometry(sideW, sideH), sm), sx * (core * 0.5 + sideW * 0.62), h * 0.5 + 2, -d * 0.1)
    s.rotation.y = -sx * 0.18
    const fr = T(new THREE.Mesh(new THREE.BoxGeometry(sideW + 0.8, sideH + 0.8, 0.5), black), s.position.x, s.position.y, s.position.z - 0.35)
    fr.rotation.y = s.rotation.y
    const legH = h * 0.5 + 2 - sideH / 2
    T(truss(1.3, legH, 1.3, metal), s.position.x, legH / 2, s.position.z - 0.6)
    // sunetul suspendat
    T(new THREE.Mesh(new THREE.BoxGeometry(1.5, 8.5, 1.3), black), sx * core * 0.4, h - 6, d * 0.44).rotation.x = 0.08
  }

  // aripile în V: cuburi de schele cu LED, din ce în ce mai joase spre margini (doar scena mare)
  const wingN = main ? Math.max(2, Math.min(4, Math.floor((w / 2 - core / 2 + 8) / 7))) : 0
  for (const sx of [-1, 1])
    for (let k = 0; k < wingN; k++) {
      const s = 6.6
      const ch = 20 - k * 2.4
      const cube = new THREE.Group()
      const fr = truss(s, ch, s, metal)
      fr.position.y = ch / 2
      cube.add(fr)
      const m = ledMaterial(shared, logo, [26, Math.round(ch * 3)], true, seed + k * 0.7 + sx)
      screens.push(m)
      const face = new THREE.Mesh(new THREE.PlaneGeometry(s - 1, ch - 1.4), m)
      face.position.set(0, ch / 2, s / 2 + 0.05)
      cube.add(face)
      cube.add(box(s, 0.22, s, glow(k % 2 ? AMBER : INK, 1.3), 0, ch, 0))
      cube.position.set(sx * (core / 2 + 4.2 + k * 7), 0, -2 - k * 3.6)
      cube.rotation.y = -sx * 0.5
      g.add(cube)
      keepOut.push([cube.position.x, cube.position.z, 6])
      const piv = new THREE.Object3D()
      piv.position.set(cube.position.x, ch + 0.7, cube.position.z + 1.5)
      piv.add(beam(shared, main ? 190 : 120, 6))
      g.add(piv)
      beams.push({ piv, mat: (piv.children[0] as THREE.Mesh).material as THREE.ShaderMaterial, k: k + (sx > 0 ? wingN : 0), n: wingN * 2, group: 2, phase: k * 1.3 + sx })
    }

  // firma de deasupra
  const signTex = textTexture(opt.title, "", 2048, 256)
  const sign = new THREE.Mesh(
    new THREE.PlaneGeometry(core * 0.8, core * 0.1),
    new THREE.MeshBasicMaterial({ map: signTex, color: new THREE.Color(INK).multiplyScalar(1.3), transparent: true, depthWrite: false, side: THREE.DoubleSide })
  )
  T(sign, 0, h + 3.6, d * 0.42)

  // bariera din fața scenei
  T(new THREE.Mesh(new THREE.BoxGeometry(core * 0.95, 1.2, 0.45), lam(0x55585e)), 0, 0.6, d / 2 + 3.2)
  keepOut.push([0, d / 2 + 1.6, 3])

  // pasarela și scena B în public (scena mare)
  if (main) {
    const runL = 34
    T(new THREE.Mesh(boxUV(4, 1.5, runL, 4), wood), 0, 0.75, d / 2 + runL / 2)
    T(new THREE.Mesh(new THREE.BoxGeometry(4.1, 0.1, runL), glow(INK, 0.9)), 0, 1.52, d / 2 + runL / 2)
    T(new THREE.Mesh(new THREE.CylinderGeometry(6, 6, 1.5, 32), black), 0, 0.75, d / 2 + runL + 5)
    const ring = T(new THREE.Mesh(new THREE.TorusGeometry(6.05, 0.1, 4, 64), glow(AMBER, 1.6)), 0, 1.5, d / 2 + runL + 5)
    ring.rotation.x = -Math.PI / 2
    for (let z = 0; z <= runL; z += 4) keepOut.push([0, d / 2 + z, 3.6])
    keepOut.push([0, d / 2 + runL + 5, 8])
  }

  // moving heads: pe grinda din față și pe podea
  const nTop = main ? 12 : 8
  const nFloor = main ? 8 : 4
  for (let i = 0; i < nTop + nFloor; i++) {
    const top = i < nTop
    const k = top ? i : i - nTop
    const n = top ? nTop : nFloor
    const piv = new THREE.Object3D()
    piv.position.set(((k + 0.5) / n - 0.5) * core * (top ? 0.86 : 0.74), top ? h - 1.4 : 2.7, top ? d * 0.42 : d * 0.46)
    const b = beam(shared, main ? 170 : 110, main ? 6.5 : 5)
    piv.add(b)
    piv.add(box(0.7, 0.8, 0.7, black, 0, -0.4, 0))
    g.add(piv)
    beams.push({ piv, mat: b.material as THREE.ShaderMaterial, k, n, group: top ? 0 : 1, phase: i * 0.7 })
  }

  // laserele: evantaie teal și albe din mijlocul grinzii
  const nL = main ? 6 : 3
  for (let i = 0; i < nL; i++) {
    const piv = new THREE.Object3D()
    piv.position.set(((i + 0.5) / nL - 0.5) * core * 0.5, h - 1, d * 0.44)
    const f = laserFan(shared, main ? 230 : 140, 0.42)
    f.mat.uniforms.uCol.value = new THREE.Color(i % 2 ? INK : TEAL)
    piv.add(f.mesh)
    g.add(piv)
    lasers.push({ piv, mat: f.mat, i })
  }

  // stroboscoapele de pe grindă
  for (let i = 0; i < (main ? 10 : 6); i++) {
    const m = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false })
    strobes.push(m)
    T(new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.5, 0.3), m), ((i + 0.5) / (main ? 10 : 6) - 0.5) * core * 0.9, h - 2.2, d * 0.45)
  }

  // jeturile de CO₂ de pe marginea scenei
  const jetGeo = new THREE.CylinderGeometry(1.8, 0.25, 1, 12, 1, true).translate(0, 0.5, 0)
  for (let i = 0; i < (main ? 6 : 3); i++) {
    const mat = co2Material()
    const mesh = new THREE.Mesh(jetGeo, mat)
    mesh.position.set(((i + 0.5) / (main ? 6 : 3) - 0.5) * core * 0.9, 2.2, d / 2 - 0.6)
    mesh.scale.set(1, 0.01, 1)
    g.add(mesh)
    jets.push({ mesh, mat, i })
  }

  // lumina scenei pe public
  const wash = new THREE.Mesh(new THREE.PlaneGeometry(core * 2.2, main ? 130 : 80).rotateX(-Math.PI / 2), poolMaterial(0xfff0dc, main ? 0.2 : 0.17))
  wash.position.set(0, 0.15, d / 2 + (main ? 58 : 36))
  wash.renderOrder = 2
  g.add(wash)
  const washMat = wash.material as THREE.ShaderMaterial

  g.traverse((o) => {
    o.updateMatrix()
    o.matrixAutoUpdate = false
  })
  for (const b of beams) {
    b.piv.userData.animated = true
    b.piv.matrixAutoUpdate = true
  }
  for (const l of lasers) {
    l.piv.userData.animated = true
    l.piv.matrixAutoUpdate = true
  }
  for (const j of jets) {
    j.mesh.userData.animated = true
    j.mesh.matrixAutoUpdate = true
  }

  const col = new THREE.Color()
  return {
    group: g,
    keepOut,
    update(s: Show) {
      const scene = Math.floor(s.bar / 8)
      const look = (scene + seed) % 4
      const t = s.t
      for (const b of beams) {
        const u = (b.k + 0.5) / b.n - 0.5
        let pan: number
        let tilt: number
        if (look === 0) {
          pan = Math.sin(t * 0.7 + b.phase) * 0.55
          tilt = 0.55 + Math.sin(t * 0.9 + b.phase * 1.3) * 0.25
        } else if (look === 1) {
          pan = u * 1.6 * Math.cos(t * 0.5)
          tilt = 0.9 - Math.abs(Math.sin(t * 1.2)) * 0.5
        } else if (look === 2) {
          pan = (b.group === 0 ? 1 : -1) * Math.sin(t * 1.1 + u * 3) * 0.7
          tilt = 0.45 + (b.group === 0 ? 0.25 : 0.05)
        } else {
          pan = u * 2.1
          tilt = 1.1 + Math.sin(t * 2.4 + u * 9) * 0.12
        }
        // pe drop: toate fasciculele în sus, în evantai, spre cer
        if (s.drop > 0.5) {
          pan = u * 1.4 + Math.sin(t * 1.7 + b.phase) * 0.25
          tilt = 0.2 + Math.abs(Math.sin(t * 0.8 + b.phase)) * 0.35
        }
        b.piv.rotation.set(-(Math.PI / 2 - tilt) + (b.group === 1 ? 0.25 : 0), pan, 0, "YXZ")
        b.piv.updateMatrix()
        col.copy(PAL[(b.k + scene) % 3])
        b.mat.uniforms.uCol.value.copy(col)
        const strobe = look === 3 || s.drop > 0.5 ? (Math.sin(t * 22 + b.k) > 0.2 ? 1 : 0.2) : 1
        b.mat.uniforms.uInt.value = (0.42 + s.beat * 0.5) * strobe * (0.8 + s.drop * 0.4)
      }
      const laserOn = s.drop > 0.5 || scene % 2 === 1
      for (const l of lasers) {
        l.piv.rotation.set(-0.06 - Math.abs(Math.sin(t * 0.6 + l.i)) * 0.18, ((l.i + 0.5) / lasers.length - 0.5) * 1.2 + Math.sin(t * 1.3 + l.i) * 0.35, 0, "YXZ")
        l.piv.updateMatrix()
        l.mat.uniforms.uInt.value = laserOn ? 0.85 + 0.3 * s.beat : 0
      }
      for (const m of strobes) m.opacity = s.drop > 0.5 && s.beat > 0.6 ? 1 : 0
      for (const j of jets) {
        // jetul pornește pe prima bătaie din fiecare măsură a dropului și ține ~1,5 s
        const k = s.drop > 0.5 ? Math.max(0, 1 - ((s.t * 2.1) % 4) / 3.2) : 0
        j.mesh.scale.set(1 + k * 0.6, Math.max(0.01, k * 11), 1 + k * 0.6)
        j.mesh.updateMatrix()
        j.mat.uniforms.uK.value = k
      }
      for (const m of screens) {
        m.uniforms.uScene.value = scene
        m.uniforms.uDrop.value = s.drop
      }
      washMat.uniforms.uBeat.value = s.beat * (0.6 + s.drop * 0.6)
    },
  }
}
