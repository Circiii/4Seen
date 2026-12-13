// Texturile materialelor (Poly Haven, CC0, reduse la 512 px; vezi tex/SURSE.md).
// Se încarcă o singură dată și se repetă pe suprafață; până se încarcă, materialul are doar culoarea lui.
import * as THREE from "three"
import asfaltUrl from "./tex/asfalt.jpg"
import iarbaUrl from "./tex/iarba.jpg"
import nisipUrl from "./tex/nisip.jpg"
import scanduriUrl from "./tex/scanduri.jpg"
import tablaUrl from "./tex/tabla.jpg"

const loader = new THREE.TextureLoader()
const cache = new Map<string, THREE.Texture>()

function load(url: string) {
  let t = cache.get(url)
  if (!t) {
    t = loader.load(url)
    t.wrapS = t.wrapT = THREE.RepeatWrapping
    t.colorSpace = THREE.SRGBColorSpace
    t.anisotropy = 8
    cache.set(url, t)
  }
  return t
}

export const texGrass = () => load(iarbaUrl)
export const texSand = () => load(nisipUrl)
export const texAsphalt = () => load(asfaltUrl)
export const texWood = () => load(scanduriUrl)
export const texMetal = () => load(tablaUrl)

/** material mat cu textură, repetată la `rep` metri (UV-urile geometriei sunt în metri) */
const matCache = new Map<string, THREE.MeshLambertMaterial>()
export function texMat(kind: "wood" | "metal", hex: number) {
  const key = `${kind}|${hex}`
  let m = matCache.get(key)
  if (!m) {
    m = new THREE.MeshLambertMaterial({ map: kind === "wood" ? texWood() : texMetal(), color: hex })
    matCache.set(key, m)
  }
  return m
}

/** cutie centrată cu UV-uri în metri (împărțite la `rep`), ca textura să nu se întindă pe fețele mari */
export function boxUV(w: number, h: number, d: number, rep = 3) {
  const g = new THREE.BoxGeometry(w, h, d)
  const uv = g.attributes.uv
  // ordinea fețelor: +x, -x, +y, -y, +z, -z (câte 4 vârfuri)
  const dims: [number, number][] = [
    [d, h],
    [d, h],
    [w, d],
    [w, d],
    [w, h],
    [w, h],
  ]
  for (let f = 0; f < 6; f++)
    for (let k = 0; k < 4; k++) {
      const i = f * 4 + k
      uv.setXY(i, (uv.getX(i) * dims[f][0]) / rep, (uv.getY(i) * dims[f][1]) / rep)
    }
  return g
}
