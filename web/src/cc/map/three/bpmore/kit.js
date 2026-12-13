// Trusa de construcție pentru bpmore: geometrie unită pe material (culori pe vârf), atlas de text pe canvas,
// materiale partajate. Totul în metri locali (x = est, z = sud, y = sus). Fără lumini, fără fog, fără umbre.
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

export const TAU = Math.PI * 2;
export const FONT = "'Figtree Variable', Figtree, system-ui, sans-serif";
/** fața obiectului (axa locală +z) spre azimutul f (0 = N, 90 = E) */
export const facingRot = (f) => Math.PI - (f * Math.PI) / 180;

export function rng(seed = 1) {
  let s = seed >>> 0 || 1;
  return () => (s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296;
}

export function pip(x, z, poly) {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, zi] = poly[i], [xj, zj] = poly[j];
    if ((zi > z) !== (zj > z) && x < ((xj - xi) * (z - zi)) / (zj - zi) + xi) inside = !inside;
  }
  return inside;
}

/** distanța de la un punct la marginea poligonului */
export function edgeDist(x, z, poly) {
  let best = Infinity;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [ax, az] = poly[j], [bx, bz] = poly[i];
    const dx = bx - ax, dz = bz - az, L2 = dx * dx + dz * dz || 1;
    const t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / L2));
    best = Math.min(best, Math.hypot(x - ax - dx * t, z - az - dz * t));
  }
  return best;
}

// ---------------- materiale (cache după cheie, ca gazda să poată uni pe material) ----------------
const MATS = new Map();
let ATLAS = null;
let COKE = null;

function material(key) {
  if (MATS.has(key)) return MATS.get(key);
  let m;
  const base = { fog: false, vertexColors: true };
  switch (key) {
    case "solid": m = new THREE.MeshLambertMaterial(base); break;
    case "solid2": m = new THREE.MeshLambertMaterial({ ...base, side: THREE.DoubleSide }); break;
    case "glow": m = new THREE.MeshBasicMaterial(base); break;
    case "glow2": m = new THREE.MeshBasicMaterial({ ...base, side: THREE.DoubleSide }); break;
    case "sign": m = new THREE.MeshBasicMaterial({ ...base, map: atlas().tex }); break;
    case "cut": m = new THREE.MeshBasicMaterial({ ...base, map: atlas().tex, alphaTest: 0.45 }); break;
    case "coke": m = new THREE.MeshLambertMaterial({ ...base, map: cokeTex() }); break;
    case "g": m = new THREE.MeshBasicMaterial({ ...base, depthTest: false, depthWrite: false }); break;
    case "gsign": m = new THREE.MeshBasicMaterial({ ...base, map: atlas().tex, depthTest: false, depthWrite: false, alphaTest: 0.45 }); break;
    default: throw new Error("material necunoscut " + key);
  }
  m.name = "bpmore:" + key;
  MATS.set(key, m);
  return m;
}
const GROUND_ORDER = { g: 6, gsign: 7 };

// ---------------- geometrii unitare ----------------
const UNITS = {};
function flat(g) { const n = g.toNonIndexed(); n.computeVertexNormals(); return n; }
function unit(name) {
  if (UNITS[name]) return UNITS[name];
  let g;
  switch (name) {
    case "box": g = new THREE.BoxGeometry(1, 1, 1).toNonIndexed(); break;
    case "cyl": g = new THREE.CylinderGeometry(1, 1, 1, 10).toNonIndexed(); break;
    case "cyl16": g = new THREE.CylinderGeometry(1, 1, 1, 18).toNonIndexed(); break;
    case "cyl3": g = new THREE.CylinderGeometry(1, 1, 1, 5).toNonIndexed(); break;
    case "cone4": g = flat(new THREE.ConeGeometry(1, 1, 4, 1).rotateY(Math.PI / 4)); break;
    case "cone": g = new THREE.ConeGeometry(1, 1, 12, 1).toNonIndexed(); break;
    case "sph": g = new THREE.SphereGeometry(1, 14, 10).toNonIndexed(); break;
    case "hemi": g = flat(new THREE.SphereGeometry(1, 10, 5, 0, TAU, 0, Math.PI / 2)); break;
    case "plane": g = new THREE.PlaneGeometry(1, 1).toNonIndexed(); break;
    case "gplane": g = new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2).toNonIndexed(); break;
    default: throw new Error(name);
  }
  UNITS[name] = g;
  return g;
}

const _M = new THREE.Matrix4(), _T = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(0, 0, 0, "YXZ");
const _p = new THREE.Vector3(), _s = new THREE.Vector3(), _c = new THREE.Color();

/**
 * Colectează geometrie în „găleți” pe material; build() întoarce câte un Mesh pe material.
 * frame(x, z, f) stabilește un reper local (fața +z spre azimutul f); coordonatele din add/box/... sunt în acel reper.
 */
export class Kit {
  constructor() { this.b = new Map(); this.F = new THREE.Matrix4(); this.tris = 0; }

  frame(x = 0, z = 0, f = 180, y = 0) { this.F.makeRotationY(facingRot(f)).setPosition(x, y, z); return this; }
  frameRot(x, z, ry, y = 0) { this.F.makeRotationY(ry).setPosition(x, y, z); return this; }

  /** geometrie arbitrară: poziție (x,y,z), rotație (ry, rx, rz), scară (sx,sy,sz) */
  add(bucket, geo, color, x, y, z, ry = 0, rx = 0, rz = 0, sx = 1, sy = 1, sz = 1, uv = null) {
    _e.set(rx, ry, rz, "YXZ"); _q.setFromEuler(_e);
    _T.compose(_p.set(x, y, z), _q, _s.set(sx, sy, sz));
    _M.multiplyMatrices(this.F, _T);
    const g = geo.clone(); g.applyMatrix4(_M);
    const n = g.attributes.position.count;
    if (!g.attributes.uv) g.setAttribute("uv", new THREE.Float32BufferAttribute(new Float32Array(n * 2), 2));
    if (!g.attributes.normal) g.computeVertexNormals();
    if (uv) { const a = g.attributes.uv; for (let i = 0; i < n; i++) a.setXY(i, uv[0] + a.getX(i) * (uv[2] - uv[0]), uv[1] + a.getY(i) * (uv[3] - uv[1])); }
    _c.set(color);
    const c = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) { c[i * 3] = _c.r; c[i * 3 + 1] = _c.g; c[i * 3 + 2] = _c.b; }
    g.setAttribute("color", new THREE.BufferAttribute(c, 3));
    for (const k of Object.keys(g.attributes)) if (!["position", "normal", "uv", "color"].includes(k)) g.deleteAttribute(k);
    g.morphAttributes = {};
    if (!this.b.has(bucket)) this.b.set(bucket, []);
    this.b.get(bucket).push(g);
    this.tris += n / 3;
    return this;
  }

  /** cutie cu centrul bazei la (x, y, z) */
  box(color, w, h, d, x, y, z, ry = 0, bucket = "solid", rx = 0, rz = 0) {
    if (rx || rz) return this.add(bucket, unit("box"), color, x, y + h / 2, z, ry, rx, rz, w, h, d);
    return this.add(bucket, unit("box"), color, x, y + h / 2, z, ry, 0, 0, w, h, d);
  }
  /** bară între două puncte (pentru zăbrele, lanțuri, cabluri) */
  bar(color, a, b, t = 0.1, bucket = "solid") {
    const dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2], L = Math.hypot(dx, dy, dz) || 1e-3;
    const ry = Math.atan2(dx, dz), rx = -Math.asin(dy / L) + Math.PI / 2;
    // cilindru pe axa y, rotit ca să ajungă de-a lungul a→b
    return this.add(bucket, unit("cyl3"), color, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2, ry, rx, 0, t, L, t);
  }
  cyl(color, r, h, x, y, z, bucket = "solid", rTop = null, seg = "cyl") {
    if (rTop != null && rTop !== r) {
      const g = new THREE.CylinderGeometry(rTop, r, 1, seg === "cyl16" ? 18 : 10).toNonIndexed();
      return this.add(bucket, g, color, x, y + h / 2, z, 0, 0, 0, 1, h, 1);
    }
    return this.add(bucket, unit(seg), color, x, y + h / 2, z, 0, 0, 0, r, h, r);
  }
  cone(color, r, h, x, y, z, bucket = "solid", four = false, ry = 0) {
    return this.add(bucket, unit(four ? "cone4" : "cone"), color, x, y + h / 2, z, ry, 0, 0, r, h, r);
  }
  sphere(color, r, x, y, z, bucket = "solid", sy = 1) { return this.add(bucket, unit("sph"), color, x, y, z, 0, 0, 0, r, r * sy, r); }
  hemi(color, r, x, y, z, bucket = "solid", sy = 1) { return this.add(bucket, unit("hemi"), color, x, y, z, 0, 0, 0, r, r * sy, r); }
  /** plan vertical, fața spre +z local (rotit cu ry) */
  plane(color, w, h, x, y, z, ry = 0, bucket = "glow", rx = 0) { return this.add(bucket, unit("plane"), color, x, y, z, ry, rx, 0, w, h, 1); }
  /** panou de text din atlas (fața spre +z local); tint < 1 = mai puțină lumină */
  sign(cell, w, h, x, y, z, ry = 0, tint = "#d9d9d9", bucket = "sign", rx = 0) {
    return this.add(bucket, unit("plane"), tint, x, y, z, ry, rx, 0, w, h, 1, cell.uv);
  }
  /** pe sol: dreptunghi orizontal */
  gquad(color, w, d, x, z, ry = 0, bucket = "g", y = 0.04) { return this.add(bucket, unit("gplane"), color, x, y, z, ry, 0, 0, w, 1, d); }
  /** poligon plat pe sol (puncte [x,z] în reperul curent) */
  gpoly(color, pts, bucket = "g", y = 0.04) {
    const sh = new THREE.Shape(pts.map(([x, z]) => new THREE.Vector2(x, -z)));
    const g = new THREE.ShapeGeometry(sh).rotateX(-Math.PI / 2).toNonIndexed();
    return this.add(bucket, g, color, 0, y, 0);
  }
  /** triunghiuri libere (pentru pânze de umbră) */
  tris3(color, pts, bucket = "solid2") {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(pts.flat(), 3));
    g.computeVertexNormals();
    return this.add(bucket, g, color, 0, 0, 0);
  }

  /** un Mesh pe material; ground = depthTest/depthWrite false */
  build() {
    const out = [];
    for (const [key, list] of this.b) {
      if (!list.length) continue;
      const geo = list.length === 1 ? list[0] : mergeGeometries(list, false);
      for (const g of list) if (g !== geo) g.dispose();
      const mesh = new THREE.Mesh(geo, material(key));
      mesh.frustumCulled = false;
      mesh.name = "bpmore:" + key;
      if (GROUND_ORDER[key]) mesh.renderOrder = GROUND_ORDER[key];
      mesh.updateMatrix();
      out.push(mesh);
    }
    this.b.clear();
    return out;
  }
}

// ---------------- atlasul de text ----------------
const AW = 2048, AH = 2048;
function atlas() {
  if (ATLAS) return ATLAS;
  const cv = document.createElement("canvas");
  cv.width = AW; cv.height = AH;
  const ctx = cv.getContext("2d");
  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  tex.generateMipmaps = true;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  ATLAS = { cv, ctx, tex, x: 0, y: 0, rowH: 0, items: [], keys: new Map() };
  // redesenăm totul când se încarcă fontul aplicației
  if (typeof document !== "undefined" && document.fonts && document.fonts.load) {
    Promise.all([document.fonts.load(`800 40px ${FONT}`), document.fonts.load(`600 40px ${FONT}`)])
      .then(() => { ctx.clearRect(0, 0, AW, AH); for (const it of ATLAS.items) it.draw(); tex.needsUpdate = true; })
      .catch(() => {});
  }
  return ATLAS;
}

function fitFont(ctx, text, weight, maxPx, maxW) {
  let px = maxPx;
  ctx.font = `${weight} ${px}px ${FONT}`;
  while (px > 8 && ctx.measureText(text).width > maxW) { px -= 2; ctx.font = `${weight} ${px}px ${FONT}`; }
  return px;
}

/**
 * O celulă de text în atlas. style: { bg, fg, badge, badgeBg, badgeFg, sub, w, h, clear, stroke }
 * Întoarce { uv:[u0,v0,u1,v1], aspect }.
 */
export function cell(text, style = {}) {
  const A = atlas();
  const key = text + "|" + JSON.stringify(style);
  if (A.keys.has(key)) return A.keys.get(key);
  const w = style.w || 256, h = style.h || 64;
  if (A.x + w > AW) { A.x = 0; A.y += A.rowH; A.rowH = 0; }
  if (A.y + h > AH) { console.warn("bpmore: atlasul e plin"); return A.items[0].cell; }
  const x0 = A.x, y0 = A.y;
  A.x += w; A.rowH = Math.max(A.rowH, h);
  const c = { uv: [(x0 + 1) / AW, 1 - (y0 + h - 1) / AH, (x0 + w - 1) / AW, 1 - (y0 + 1) / AH], aspect: w / h };
  const draw = () => {
    const ctx = A.ctx;
    ctx.save();
    ctx.beginPath(); ctx.rect(x0, y0, w, h); ctx.clip();
    ctx.clearRect(x0, y0, w, h);
    if (!style.clear) { ctx.fillStyle = style.bg || "#111114"; ctx.fillRect(x0, y0, w, h); }
    if (style.frame) { ctx.strokeStyle = style.frame; ctx.lineWidth = Math.max(2, h * 0.06); ctx.strokeRect(x0 + 3, y0 + 3, w - 6, h - 6); }
    let tx = x0 + w / 2, maxW = w * 0.9;
    if (style.badge != null) {
      const r = h * 0.36, cx = x0 + h * 0.5, cy = y0 + h / 2;
      ctx.fillStyle = style.badgeBg || "#d21fd8";
      ctx.beginPath(); ctx.arc(cx, cy, r, 0, TAU); ctx.fill();
      ctx.fillStyle = style.badgeFg || "#ffffff";
      ctx.textAlign = "center"; ctx.textBaseline = "middle";
      fitFont(ctx, String(style.badge), 800, h * 0.42, r * 1.7);
      ctx.fillText(String(style.badge), cx, cy + 1);
      tx = x0 + h + (w - h) / 2; maxW = (w - h) * 0.92;
    }
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.fillStyle = style.fg || "#ffffff";
    const main = style.sub ? 0.5 : 0.62;
    fitFont(ctx, text, style.weight || 800, h * main, maxW);
    const ty = style.sub ? y0 + h * 0.38 : y0 + h / 2 + 2;
    if (style.stroke) { ctx.lineWidth = h * 0.08; ctx.strokeStyle = style.stroke; ctx.strokeText(text, tx, ty); }
    ctx.fillText(text, tx, ty);
    if (style.sub) {
      ctx.fillStyle = style.subFg || style.fg || "#ffffff";
      fitFont(ctx, style.sub, 600, h * 0.26, maxW);
      ctx.fillText(style.sub, tx, y0 + h * 0.76);
    }
    ctx.restore();
  };
  draw();
  A.items.push({ draw, cell: c });
  A.keys.set(key, c);
  A.tex.needsUpdate = true;
  return c;
}

/** textura sferei Coca-Cola: roșu cu buline albe și banda cu numele */
function cokeTex() {
  if (COKE) return COKE;
  const cv = document.createElement("canvas"); cv.width = 1024; cv.height = 512;
  const ctx = cv.getContext("2d");
  const paint = () => {
    ctx.fillStyle = "#c8102e"; ctx.fillRect(0, 0, 1024, 512);
    ctx.fillStyle = "#f4f1ec";
    const r = rng(7);
    for (let j = 0; j < 9; j++) for (let i = 0; i < 26; i++) {
      const x = (i + (j % 2) * 0.5) * (1024 / 26), y = 30 + j * 56;
      if (y > 200 && y < 320) continue;
      ctx.beginPath(); ctx.arc(x, y, 9 + r() * 4, 0, TAU); ctx.fill();
    }
    ctx.fillStyle = "#ffffff"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.font = `italic 800 92px ${FONT}`;
    for (const x of [256, 768]) ctx.fillText("Coca-Cola", x, 262);
  };
  paint();
  COKE = new THREE.CanvasTexture(cv);
  COKE.colorSpace = THREE.SRGBColorSpace;
  COKE.anisotropy = 4;
  if (document.fonts && document.fonts.load) document.fonts.load(`800 40px ${FONT}`).then(() => { paint(); COKE.needsUpdate = true; }).catch(() => {});
  return COKE;
}

/** marchează un obiect animat (și copiii lui) ca gazda să nu-l unească */
export function animated(o) {
  o.traverse((c) => { c.userData.animated = true; c.frustumCulled = false; });
  return o;
}
