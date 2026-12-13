// Utilitare portate din bp3d/src/util.js, adaptate pentru stratul MapLibre (fără fog, fără Points, culori de noapte).
import * as THREE from "three";

export const TAU = Math.PI * 2;
export const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

export const FONT = "'Figtree Variable', Figtree, system-ui, 'Arial Black', sans-serif";
export const font = (weight, px) => `${weight} ${px}px ${FONT}`;

/** generator determinist (aceeași hartă la fiecare încărcare) */
export function rng(seed = 1) {
  let s = seed >>> 0 || 1;
  return () => ((s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296);
}

export function pip(x, z, poly) {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, zi] = poly[i], [xj, zj] = poly[j];
    if ((zi > z) !== (zj > z) && x < ((xj - xi) * (z - zi)) / (zj - zi) + xi) inside = !inside;
  }
  return inside;
}

export function bbox(poly) {
  let x0 = Infinity, z0 = Infinity, x1 = -Infinity, z1 = -Infinity;
  for (const [x, z] of poly) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (z < z0) z0 = z; if (z > z1) z1 = z; }
  return { x0, z0, x1, z1 };
}

export function polyArea(p) {
  let s = 0;
  for (let i = 0; i < p.length; i++) { const [x1, z1] = p[i], [x2, z2] = p[(i + 1) % p.length]; s += x1 * z2 - x2 * z1; }
  return s / 2;
}

/** triunghiuri pentru un poligon plat (XZ) la înălțimea y */
export function fillPoly(poly, y, out) {
  if (poly.length < 3) return;
  const tris = THREE.ShapeUtils.triangulateShape(poly.map(([x, z]) => new THREE.Vector2(x, z)), []);
  for (const t of tris) for (const i of t) out.push(poly[i][0], y, poly[i][1]);
}

export function disc(x, z, r, y, out, seg = 10) {
  for (let i = 0; i < seg; i++) {
    const a = (i / seg) * TAU, b = ((i + 1) / seg) * TAU;
    out.push(x, y, z, x + Math.cos(b) * r, y, z + Math.sin(b) * r, x + Math.cos(a) * r, y, z + Math.sin(a) * r);
  }
}

/** panglică de lățime w de-a lungul unei polilinii */
export function ribbon(pts, w, y, out, caps = true) {
  const n = pts.length;
  if (n < 2) return;
  const h = w / 2, L = [], R = [];
  for (let i = 0; i < n; i++) {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(n - 1, i + 1)], p = pts[i];
    let dx = b[0] - a[0], dz = b[1] - a[1];
    const l = Math.hypot(dx, dz) || 1; dx /= l; dz /= l;
    let m = 1;
    if (i > 0 && i < n - 1) {
      const ex = p[0] - a[0], ez = p[1] - a[1], el = Math.hypot(ex, ez) || 1;
      m = 1 / Math.max(0.4, (-ez / el) * -dz + (ex / el) * dx);
    }
    L.push([p[0] - dz * h * m, p[1] + dx * h * m]);
    R.push([p[0] + dz * h * m, p[1] - dx * h * m]);
  }
  for (let i = 0; i < n - 1; i++) {
    out.push(L[i][0], y, L[i][1], R[i][0], y, R[i][1], L[i + 1][0], y, L[i + 1][1]);
    out.push(R[i][0], y, R[i][1], R[i + 1][0], y, R[i + 1][1], L[i + 1][0], y, L[i + 1][1]);
  }
  if (caps && w > 3) for (let i = 0; i < n; i++) disc(pts[i][0], pts[i][1], h, y, out, 8);
}

export function geom(positions) {
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  return g;
}

/** culoare de noapte: puțin desaturată, opțional mai întunecată */
export function nightColor(hex, desat = 0.18, k = 1) {
  const c = new THREE.Color(hex), hsl = { h: 0, s: 0, l: 0 };
  c.getHSL(hsl);
  c.setHSL(hsl.h, hsl.s * (1 - desat), hsl.l);
  return c.multiplyScalar(k);
}

// ---------- texturi cu text: redesenate când se încarcă fontul Figtree ----------
const TEXTS = [];
let fontHooked = false;
function drawText(e) {
  const { c, text, weight, px, pad } = e, g = c.getContext("2d");
  g.clearRect(0, 0, c.width, c.height);
  g.font = font(weight, px);
  const w = g.measureText(text).width, avail = c.width - pad * 2;
  g.save();
  g.translate(c.width / 2, c.height / 2);
  if (w > avail) g.scale(avail / w, 1);
  g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = "#fff";
  g.fillText(text, 0, 0);
  g.restore();
}
function hookFont() {
  if (fontHooked || typeof document === "undefined" || !document.fonts) return;
  fontHooked = true;
  const redraw = () => { for (const e of TEXTS) { drawText(e); e.tex.needsUpdate = true; } };
  Promise.all([font(900, 96), font(800, 72)].map(f => document.fonts.load(f))).then(redraw, () => {});
  document.fonts.ready.then(redraw, () => {});
}

/** textură alb-pe-transparent cu un rând de text; întoarce { tex, aspect } */
export function textTexture(text, weight = 800, px = 72, pad = 12) {
  const c = document.createElement("canvas"), g = c.getContext("2d");
  g.font = font(weight, px);
  c.width = Math.ceil(g.measureText(text).width * 1.06 + pad * 2);
  c.height = Math.ceil(px * 1.3 + pad);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  const e = { c, text, weight, px, pad, tex };
  drawText(e);
  TEXTS.push(e);
  hookFont();
  return { tex, aspect: c.width / c.height };
}

export function canvasTex(c) {
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

/** textură alfa de grindă cu zăbrele (truss) */
let TRUSS = null;
export function trussTexture() {
  if (TRUSS) return TRUSS;
  const c = document.createElement("canvas"); c.width = 64; c.height = 64;
  const g = c.getContext("2d");
  g.fillStyle = "#000"; g.fillRect(0, 0, 64, 64);
  g.strokeStyle = "#fff"; g.lineWidth = 6;
  g.strokeRect(3, -4, 58, 72);
  g.lineWidth = 3.5;
  g.beginPath(); g.moveTo(3, 0); g.lineTo(61, 64); g.moveTo(61, 0); g.lineTo(3, 64); g.stroke();
  TRUSS = new THREE.CanvasTexture(c);
  TRUSS.wrapS = TRUSS.wrapT = THREE.RepeatWrapping;
  TRUSS.anisotropy = 4;
  return TRUSS;
}

export function radialTexture(stops, size = 128) {
  const c = document.createElement("canvas"); c.width = c.height = size;
  const g = c.getContext("2d"), gr = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  for (const [o, col] of stops) gr.addColorStop(o, col);
  g.fillStyle = gr; g.fillRect(0, 0, size, size);
  return new THREE.CanvasTexture(c);
}

/** marchează un obiect (și tot ce e sub el) ca animat: gazda nu-l unește și nu-i îngheață matricea */
export function animated(o) {
  o.traverse(c => { c.userData.animated = true; c.matrixAutoUpdate = true; c.frustumCulled = false; });
  return o;
}
