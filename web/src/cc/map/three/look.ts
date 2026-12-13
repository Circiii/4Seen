// Aspectul scenei 3D, pe tokenurile 4seen: noapte, neutre reci-calde, lumina albă și chihlimbar,
// roșul doar pentru alerte. Materialele se refolosesc (un singur program WebGL pe culoare).
import * as THREE from "three"

export const INK = 0xf3f2f2
export const AMBER = 0xe0a743
export const RED = 0xe5534b
export const GREEN = 0x62cf73
export const TEAL = 0x7fd4c1

/** luna: dinspre mare (est-sud-est), sus pe cer; în metri locali x = est, z = sud */
export const MOON = new THREE.Vector3(0.62, 0.62, 0.3).normalize()

const lamCache = new Map<string, THREE.MeshLambertMaterial>()
/** suprafață mată luminată de lună */
export function lam(hex: number, emissive = 0, k = 1): THREE.MeshLambertMaterial {
  const key = `${hex}|${emissive}|${k}`
  let m = lamCache.get(key)
  if (!m) {
    m = new THREE.MeshLambertMaterial({ color: hex, fog: false })
    if (emissive) {
      m.emissive = new THREE.Color(emissive)
      m.emissiveIntensity = k
    }
    lamCache.set(key, m)
  }
  return m
}

const glowCache = new Map<string, THREE.MeshBasicMaterial>()
/** sursă de lumină: nu primește lumină, doar strălucește */
export function glow(hex: number, k = 1, opacity = 1, additive = false): THREE.MeshBasicMaterial {
  const key = `${hex}|${k}|${opacity}|${additive}`
  let m = glowCache.get(key)
  if (!m) {
    m = new THREE.MeshBasicMaterial({
      color: new THREE.Color(hex).multiplyScalar(k),
      fog: false,
      transparent: opacity < 1 || additive,
      opacity,
      depthWrite: !(opacity < 1 || additive),
      blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending,
    })
    glowCache.set(key, m)
  }
  return m
}

/** pată de lumină pe sol (aditivă): disc moale, culoarea scade spre margine */
export function poolMaterial(hex: number, strength = 0.5) {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms: { uCol: { value: new THREE.Color(hex) }, uK: { value: strength }, uTime: { value: 0 }, uBeat: { value: 0 } },
    vertexShader: /* glsl */ `varying vec2 vUv;
      void main(){ vUv = uv * 2. - 1.; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,
    fragmentShader: /* glsl */ `uniform vec3 uCol; uniform float uK; uniform float uBeat; varying vec2 vUv;
      void main(){
        float r = length(vUv);
        // centru plat, margine moale: o pată de lumină, nu un punct
        float f = max(0., 1. - r * r);
        float a = f * f * uK * (1. + uBeat * .25);
        gl_FragColor = vec4(uCol * a, a);
        #include <colorspace_fragment>
      }`,
  })
}

/** cutia de bază (1×1×1, cu baza la y = 0), scalată la nevoie */
export const BOX = new THREE.BoxGeometry(1, 1, 1).translate(0, 0.5, 0)

export function box(w: number, h: number, d: number, mat: THREE.Material, x = 0, y = 0, z = 0) {
  const m = new THREE.Mesh(BOX, mat)
  m.scale.set(w, h, d)
  m.position.set(x, y, z)
  m.matrixAutoUpdate = false
  m.updateMatrix()
  return m
}
