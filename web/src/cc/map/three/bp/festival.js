// Festivalul (portat din bp3d/src/festival.js): scenele, roata, barurile, mâncarea, toaletele, porțile,
// stâlpii de lumină, solul incintei, corturile și mașinile. Adaptat pentru stratul MapLibre:
// fără fog/Points/bloom, fascicule mult mai puține și mai blânde, culori puțin desaturate pentru noapte.
// Structurile se construiesc cu trusa kit(): geometrie unită pe material, direct în tablouri (grinzi cu zăbrele,
// cutii, cilindri), iar panourile opace cu text stau într-un singur atlas → puține apeluri de desen.
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { pip, ribbon, fillPoly, geom, rng, textTexture, trussTexture, radialTexture, TAU, polyArea, bbox, nightColor, animated, font, canvasTex } from "./util.js";

const C = h => new THREE.Color(h);

/** context comun pentru o construcție makeBP: uniformele partajate, listele de animat și becurile */
export const CTX = { shared: null, U: [], bulbs: [] };

const MATS = new Map();
export const lam = (hex, opt = {}) => {
  const k = "l" + hex + JSON.stringify(opt);
  if (!MATS.has(k)) MATS.set(k, new THREE.MeshLambertMaterial({ color: nightColor(hex, 0.1), fog: false, ...opt }));
  return MATS.get(k);
};
/** material „luminos” fără bloom: culoarea plafonată sub 1, ca să nu se ardă în alb */
export const glow = (hex, mult = 2) => {
  const k = "g" + hex + mult;
  if (!MATS.has(k)) MATS.set(k, new THREE.MeshBasicMaterial({ color: nightColor(hex, 0.2, Math.min(0.92, 0.3 + mult * 0.28)), fog: false, toneMapped: false }));
  return MATS.get(k);
};

/** fața scenei: 0 = nord, 90 = est (gradele busolei) → rotația three.js */
export const facingRot = deg => Math.PI - (deg * Math.PI) / 180;
export const facingVec = deg => [Math.sin((deg * Math.PI) / 180), -Math.cos((deg * Math.PI) / 180)];

/** becuri (ghirlande, felinare, capete de stâlp): adunate și desenate la final ca un singur InstancedMesh */
export function addBulbs(obj, pts, color, size) {
  CTX.bulbs.push({ obj, pts, color, size });
}

export function trussMat(color = "#7c838b") {
  const k = "t" + color;
  if (!MATS.has(k)) MATS.set(k, new THREE.MeshLambertMaterial({ color: nightColor(color, 0.1), alphaMap: trussTexture(), alphaTest: 0.5, side: THREE.DoubleSide, fog: false }));
  return MATS.get(k);
}
export function trussBox(w, h, d, rep = 1) {
  const g = new THREE.BoxGeometry(w, h, d);
  const uv = g.attributes.uv;
  const L = Math.max(w, h, d), n = Math.max(1, Math.round(L / Math.min(w, h, d) * rep));
  for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * (h === L ? 1 : n), uv.getY(i) * (h === L ? n : 1));
  return g;
}

// ================= TRUSA: geometrie unită pe material =================
const _eu = new THREE.Euler(), _q = new THREE.Quaternion(), _pv = new THREE.Vector3(), _sv = new THREE.Vector3();
const T0 = new THREE.Vector3(), T1 = new THREE.Vector3(), T2 = new THREE.Vector3(), T3 = new THREE.Vector3();
const E1 = new THREE.Vector3(), E2 = new THREE.Vector3(), NN = new THREE.Vector3(), HH = new THREE.Vector3();

/**
 * Constructor de geometrie: at()/pop() pentru transformări locale, apoi box/beam/cyl/quad/tri/geo pe un material.
 * build() întoarce un grup cu câte o plasă (indexată) pe material; gazda le unește mai departe cu restul.
 */
export function kit() {
  const B = new Map(), stack = [];
  let M = new THREE.Matrix4();
  const bk = m => { let b = B.get(m); if (!b) B.set(m, (b = { p: [], n: [], u: [] })); return b; };
  const tp = (p, o) => o.set(p[0], p[1], p[2]).applyMatrix4(M);
  const emit = (b, v, n, u, w) => { b.p.push(v.x, v.y, v.z); b.n.push(n.x, n.y, n.z); b.u.push(u, w); };
  const K = {
    at(x, y, z, ry = 0, rx = 0, rz = 0, s = 1) {
      stack.push(M);
      _eu.set(rx, ry, rz, "YXZ"); _q.setFromEuler(_eu); _pv.set(x, y, z); _sv.set(s, s, s);
      M = M.clone().multiply(new THREE.Matrix4().compose(_pv, _q, _sv));
      return K;
    },
    pop() { M = stack.pop() || new THREE.Matrix4(); return K; },
    /** patrulater p0→p3 (trigonometric privit din față); hint = direcția spre exterior (local), opțional */
    quad(m, p0, p1, p2, p3, uv = [0, 0, 1, 1], hint) {
      tp(p0, T0); tp(p1, T1); tp(p2, T2); tp(p3, T3);
      E1.subVectors(T1, T0); E2.subVectors(T3, T0); NN.crossVectors(E1, E2);
      if (NN.lengthSq() < 1e-14) { E1.subVectors(T2, T0); NN.crossVectors(E1, E2); }
      NN.normalize();
      let flip = false;
      if (hint) { HH.set(hint[0], hint[1], hint[2]).transformDirection(M); flip = NN.dot(HH) < 0; }
      const b = bk(m), [u0, v0, u1, v1] = uv;
      if (flip) {
        NN.negate();
        emit(b, T0, NN, u0, v0); emit(b, T2, NN, u1, v1); emit(b, T1, NN, u1, v0);
        emit(b, T0, NN, u0, v0); emit(b, T3, NN, u0, v1); emit(b, T2, NN, u1, v1);
      } else {
        emit(b, T0, NN, u0, v0); emit(b, T1, NN, u1, v0); emit(b, T2, NN, u1, v1);
        emit(b, T0, NN, u0, v0); emit(b, T2, NN, u1, v1); emit(b, T3, NN, u0, v1);
      }
      return K;
    },
    tri(m, p0, p1, p2, hint) {
      tp(p0, T0); tp(p1, T1); tp(p2, T2);
      E1.subVectors(T1, T0); E2.subVectors(T2, T0); NN.crossVectors(E1, E2).normalize();
      const b = bk(m);
      if (hint && NN.dot(HH.set(hint[0], hint[1], hint[2]).transformDirection(M)) < 0) { NN.negate(); emit(b, T0, NN, 0, 0); emit(b, T2, NN, 0, 1); emit(b, T1, NN, 1, 0); }
      else { emit(b, T0, NN, 0, 0); emit(b, T1, NN, 1, 0); emit(b, T2, NN, 0, 1); }
      return K;
    },
    /** cutie centrată în (x, y, z), rotită ry; uv în metri */
    box(x, y, z, w, h, d, m, ry = 0) {
      if (ry) { K.at(x, y, z, ry); K.box(0, 0, 0, w, h, d, m); return K.pop(); }
      const a = w / 2, c = h / 2, e = d / 2;
      const P = (sx, sy, sz) => [x + sx * a, y + sy * c, z + sz * e];
      K.quad(m, P(-1, -1, 1), P(1, -1, 1), P(1, 1, 1), P(-1, 1, 1), [0, 0, w, h]);
      K.quad(m, P(1, -1, -1), P(-1, -1, -1), P(-1, 1, -1), P(1, 1, -1), [0, 0, w, h]);
      K.quad(m, P(1, -1, 1), P(1, -1, -1), P(1, 1, -1), P(1, 1, 1), [0, 0, d, h]);
      K.quad(m, P(-1, -1, -1), P(-1, -1, 1), P(-1, 1, 1), P(-1, 1, -1), [0, 0, d, h]);
      K.quad(m, P(-1, 1, 1), P(1, 1, 1), P(1, 1, -1), P(-1, 1, -1), [0, 0, w, d]);
      if (y - c > 0.02) K.quad(m, P(-1, -1, -1), P(1, -1, -1), P(1, -1, 1), P(-1, -1, 1), [0, 0, w, d]);
      return K;
    },
    /** bară cu secțiune pătrată între a și b (fără capace) */
    beam(a, b, t, m) {
      const ax = a[0], ay = a[1], az = a[2], dx = b[0] - ax, dy = b[1] - ay, dz = b[2] - az, L = Math.hypot(dx, dy, dz);
      if (L < 1e-4) return K;
      const D = [dx / L, dy / L, dz / L], up = Math.abs(D[1]) > 0.95 ? [1, 0, 0] : [0, 1, 0];
      let u = [D[1] * up[2] - D[2] * up[1], D[2] * up[0] - D[0] * up[2], D[0] * up[1] - D[1] * up[0]];
      const ul = Math.hypot(...u); u = u.map(k => k / ul);
      const v = [u[1] * D[2] - u[2] * D[1], u[2] * D[0] - u[0] * D[2], u[0] * D[1] - u[1] * D[0]];
      const h = t / 2, O = [[1, 1], [-1, 1], [-1, -1], [1, -1]].map(([i, j]) => [h * (i * u[0] + j * v[0]), h * (i * u[1] + j * v[1]), h * (i * u[2] + j * v[2])]);
      for (let f = 0; f < 4; f++) {
        const o0 = O[f], o1 = O[(f + 1) % 4];
        K.quad(m, [ax + o0[0], ay + o0[1], az + o0[2]], [ax + o1[0], ay + o1[1], az + o1[2]], [b[0] + o1[0], b[1] + o1[1], b[2] + o1[2]], [b[0] + o0[0], b[1] + o0[1], b[2] + o0[2]],
          [0, 0, t, L], [o0[0] + o1[0], o0[1] + o1[1], o0[2] + o1[2]]);
      }
      return K;
    },
    /** cilindru vertical de la y la y + h (raza r jos, r2 sus), cu capac sus */
    cyl(x, y, z, r, h, seg, m, r2 = r, cap = true) {
      for (let i = 0; i < seg; i++) {
        const a0 = (i / seg) * TAU, a1 = ((i + 1) / seg) * TAU, c0 = Math.cos(a0), s0 = Math.sin(a0), c1 = Math.cos(a1), s1 = Math.sin(a1);
        K.quad(m, [x + c0 * r, y, z + s0 * r], [x + c1 * r, y, z + s1 * r], [x + c1 * r2, y + h, z + s1 * r2], [x + c0 * r2, y + h, z + s0 * r2],
          [i / seg * TAU * r, 0, (i + 1) / seg * TAU * r, h], [c0 + c1, 0, s0 + s1]);
        if (cap && r2 > 0.001) K.tri(m, [x, y + h, z], [x + c0 * r2, y + h, z + s0 * r2], [x + c1 * r2, y + h, z + s1 * r2], [0, 1, 0]);
      }
      return K;
    },
    /** plan vertical cu fața spre +z (rotit ry), cu dreptunghi uv */
    plane(m, x, y, z, w, h, uv = [0, 0, 1, 1], ry = 0) {
      K.at(x, y, z, ry);
      K.quad(m, [-w / 2, -h / 2, 0], [w / 2, -h / 2, 0], [w / 2, h / 2, 0], [-w / 2, h / 2, 0], uv);
      return K.pop();
    },
    /** o geometrie three oarecare, transformată cu matricea curentă */
    geo(g, m) {
      const s = g.index ? g.toNonIndexed() : g, p = s.attributes.position, n = s.attributes.normal, uv = s.attributes.uv;
      const nm = new THREE.Matrix3().getNormalMatrix(M), b = bk(m);
      for (let i = 0; i < p.count; i++) {
        T0.fromBufferAttribute(p, i).applyMatrix4(M);
        if (n) NN.fromBufferAttribute(n, i).applyMatrix3(nm).normalize(); else NN.set(0, 1, 0);
        emit(b, T0, NN, uv ? uv.getX(i) : 0, uv ? uv.getY(i) : 0);
      }
      return K;
    },
    /** geometria strânsă pentru un singur material (pentru InstancedMesh) */
    geometry(m) {
      const b = B.get(m);
      const g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.Float32BufferAttribute(b.p, 3));
      g.setAttribute("normal", new THREE.Float32BufferAttribute(b.n, 3));
      g.setAttribute("uv", new THREE.Float32BufferAttribute(b.u, 2));
      return g;
    },
    build(into) {
      const grp = into || new THREE.Group();
      for (const [m, b] of B) {
        if (!b.p.length) continue;
        const g = K.geometry(m), n = b.p.length / 3, idx = n > 65535 ? new Uint32Array(n) : new Uint16Array(n);
        for (let i = 0; i < n; i++) idx[i] = i;
        g.setIndex(new THREE.BufferAttribute(idx, 1));
        grp.add(new THREE.Mesh(g, m));
      }
      B.clear();
      return grp;
    },
  };
  return K;
}

/** grindă pătrată cu zăbrele între a și b (latura s): 4 tălpi + diagonale în zigzag pe fiecare față */
export function truss(K, a, b, s, m, ends = true) {
  const A = new THREE.Vector3(...a), dir = new THREE.Vector3(...b).sub(A), L = dir.length();
  if (L < 0.05) return;
  dir.divideScalar(L);
  const up = Math.abs(dir.y) > 0.95 ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 1, 0);
  const u = new THREE.Vector3().crossVectors(dir, up).normalize(), v = new THREE.Vector3().crossVectors(u, dir).normalize();
  const h = s / 2, tc = Math.max(0.05, s * 0.12), tl = Math.max(0.035, s * 0.065);
  const cs = [[1, 1], [-1, 1], [-1, -1], [1, -1]].map(([i, j]) => u.clone().multiplyScalar(i * h).addScaledVector(v, j * h));
  const P = (t, c) => [A.x + dir.x * t + c.x, A.y + dir.y * t + c.y, A.z + dir.z * t + c.z];
  for (const c of cs) K.beam(P(0, c), P(L, c), tc, m);
  const n = Math.max(1, Math.round(L / (s * 1.15))), bay = L / n;
  for (let f = 0; f < 4; f++) {
    const c0 = cs[f], c1 = cs[(f + 1) % 4];
    for (let i = 0; i < n; i++) K.beam(P(i * bay, i % 2 ? c0 : c1), P((i + 1) * bay, i % 2 ? c1 : c0), tl, m);
  }
  if (ends) for (const t of [0.02, L - 0.02]) for (let f = 0; f < 4; f++) K.beam(P(t, cs[f]), P(t, cs[(f + 1) % 4]), tl, m);
}

// ---------- materiale comune ale structurilor ----------
let SM = null;
export function mats() {
  if (SM) return SM;
  SM = {
    steel: lam("#aab1ba"), steelD: lam("#6f767e"), alu: lam("#9aa1a8"), black: lam("#0c0d0f"), grille: lam("#22262b"),
    dark: lam("#17191d"), deck: lam("#2c2f34"), skirt: lam("#101113"), fabric: lam("#d3cfc5"), fabricD: lam("#a9a59b"),
    wood: lam("#6e5038"), woodL: lam("#9a7650"), woodD: lam("#3e2e22"), glass: lam("#1b2530"), rubber: lam("#141414"),
    white: lam("#d6d8db"), concrete: lam("#6d6e70"), red: lam("#a3242c"), yellow: lam("#d9b21f"),
  };
  return SM;
}

// ---------- textura de placare a portalurilor (print gri cu frunze tropicale, ca pe scena din 2026) ----------
let CLAD = null;
export function cladMat() {
  if (CLAD) return CLAD;
  const c = document.createElement("canvas"); c.width = c.height = 256;
  const g = c.getContext("2d"), r = rng(77);
  g.fillStyle = "#3b4045"; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 90; i++) {
    const x = r() * 256, y = r() * 256, L = 18 + r() * 46, a = r() * TAU;
    g.save(); g.translate(x, y); g.rotate(a);
    g.fillStyle = ["#2a2e33", "#4c5258", "#5a6066", "#24282c", "#33473b"][(r() * 5) | 0];
    g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(L * 0.5, -L * 0.36, L, 0); g.quadraticCurveTo(L * 0.5, L * 0.36, 0, 0); g.fill();
    g.strokeStyle = "rgba(18,20,22,.55)"; g.lineWidth = 1; g.beginPath(); g.moveTo(0, 0); g.lineTo(L, 0); g.stroke();
    g.restore();
  }
  g.strokeStyle = "rgba(8,9,10,.8)"; g.lineWidth = 3; g.strokeRect(0, 0, 256, 256);
  g.beginPath(); g.moveTo(0, 128); g.lineTo(256, 128); g.stroke();
  const t = canvasTex(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(0.25, 0.25);
  CLAD = new THREE.MeshLambertMaterial({ map: t, color: nightColor("#ffffff", 0.1, 0.92), fog: false });
  return CLAD;
}

// ---------- membrana acoperișului: PVC închis la culoare, cu cusături la ~2 m ----------
let ROOF = null;
function roofMat() {
  if (ROOF) return ROOF;
  const c = document.createElement("canvas"); c.width = c.height = 128;
  const g = c.getContext("2d"), gr = g.createLinearGradient(0, 0, 128, 0);
  gr.addColorStop(0, "#2b2e33"); gr.addColorStop(0.5, "#34383e"); gr.addColorStop(1, "#2b2e33");
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
  g.fillStyle = "#43484f"; for (let x = 0; x < 128; x += 64) g.fillRect(x, 0, 3, 128);
  g.fillStyle = "rgba(10,11,13,.5)"; g.fillRect(0, 0, 128, 2); g.fillRect(0, 64, 128, 1);
  const t = canvasTex(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(0.25, 0.25);
  ROOF = new THREE.MeshLambertMaterial({ map: t, color: nightColor("#ffffff", 0.1, 0.85), fog: false });
  return ROOF;
}

// ---------- atlasul panourilor opace (meniuri, firme, pictograme): o textură, un material, un apel de desen ----------
const ATL = { c: null, tex: null, mat: null, slots: new Map(), cx: 0, cy: 0, draws: [] };
const AW = 1024, SW = 256, SH = 128;
function atlas() {
  if (ATL.c) return ATL;
  ATL.c = document.createElement("canvas"); ATL.c.width = ATL.c.height = AW;
  ATL.tex = canvasTex(ATL.c);
  ATL.mat = new THREE.MeshBasicMaterial({ map: ATL.tex, color: new THREE.Color(0.78, 0.78, 0.78), fog: false, toneMapped: false });
  if (typeof document !== "undefined" && document.fonts) {
    const redraw = () => { for (const f of ATL.draws) f(); ATL.tex.needsUpdate = true; };
    Promise.all([font(900, 60), font(700, 30)].map(f => document.fonts.load(f))).then(redraw, () => {});
    document.fonts.ready.then(redraw, () => {});
  }
  return ATL;
}
export const atlasMat = () => atlas().mat;
/** un loc de cw×1 celule (256×128 px) în atlas, desenat de fn(ctx, w, h); întoarce dreptunghiul uv [u0, v0, u1, v1] */
export function atlasSlot(key, fn, cw = 1) {
  const A = atlas();
  if (A.slots.has(key)) return A.slots.get(key);
  if (A.cx + cw > AW / SW) { A.cx = 0; A.cy++; }
  const x = A.cx * SW, y = (A.cy % (AW / SH)) * SH, ww = cw * SW;
  A.cx += cw;
  const draw = () => {
    const g = A.c.getContext("2d");
    g.save(); g.translate(x, y); g.beginPath(); g.rect(0, 0, ww, SH); g.clip(); g.clearRect(0, 0, ww, SH);
    fn(g, ww, SH); g.restore();
  };
  draw(); A.draws.push(draw); A.tex.needsUpdate = true;
  const uv = [(x + 2) / AW, 1 - (y + SH - 2) / AW, (x + ww - 2) / AW, 1 - (y + 2) / AW];
  A.slots.set(key, uv);
  return uv;
}
/** panou cu titlu (și opțional rânduri de meniu), fundal închis, text deschis */
export function boardSlot(title, lines = [], bg = "#121418", fg = "#f2efe6", accent = "#ffb000") {
  return atlasSlot("b|" + title + "|" + lines.join("|") + bg + fg + accent, (g, w, h) => {
    g.fillStyle = bg; g.fillRect(0, 0, w, h);
    g.strokeStyle = accent; g.lineWidth = 4; g.strokeRect(4, 4, w - 8, h - 8);
    g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = fg;
    if (!lines.length) { g.font = font(900, 64); g.fillText(title, w / 2, h / 2 + 3, w - 24); return; }
    g.font = font(900, 34); g.fillStyle = accent; g.fillText(title, w / 2, 26, w - 20);
    g.font = font(700, 19); g.textAlign = "left"; g.fillStyle = fg;
    lines.slice(0, 4).forEach((l, i) => {
      const [a, b] = l.split("~");
      g.fillText(a, 16, 56 + i * 20, 170);
      if (b) { g.textAlign = "right"; g.fillText(b, w - 16, 56 + i * 20); g.textAlign = "left"; }
    });
  });
}

// ---------- ecran LED: imagini animate în culorile scenei, logo, grilă de pixeli ----------
/**
 * Un material pe scenă. Fiecare plan poartă atributul aLed = (coloane, rânduri, sămânță, mod), deci toate ecranele
 * unei scene se unesc într-un singur apel de desen. Mod: 0 = imagini + logo, 1 = doar imagini, 2 = cadru de cameră (IMAG).
 * Fără atribut, se folosesc uniformele uRes și uMode (compatibil cu planurile vechi).
 */
export function ledMaterial(pal, logoTex, mode = 0) {
  const m = new THREE.ShaderMaterial({
    fog: false,
    uniforms: {
      uTime: { value: 0 }, uBeat: { value: 0 }, uA: { value: nightColor(pal[0], 0.15) }, uB: { value: nightColor(pal[1], 0.15) }, uC: { value: nightColor(pal[2], 0.15) },
      uLogo: { value: logoTex }, uMode: { value: mode }, uScene: { value: 0 }, uRes: { value: new THREE.Vector2(160, 90) }, uOn: { value: 1 },
    },
    vertexShader: /* glsl */ `
      attribute vec4 aLed; uniform vec2 uRes; uniform float uMode; varying vec2 vUv; varying vec4 vL;
      void main(){ vUv = uv; vL = aLed.x > .5 ? aLed : vec4(uRes, 0., uMode); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,
    fragmentShader: /* glsl */ `
      uniform float uTime, uBeat, uScene, uOn; uniform vec3 uA, uB, uC; uniform sampler2D uLogo;
      varying vec2 vUv; varying vec4 vL;
      float h21(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
      vec3 pal3(float k){ k = fract(k) * 3.; return k < 1. ? mix(uA, uB, k) : k < 2. ? mix(uB, uC, k - 1.) : mix(uC, uA, k - 2.); }
      float seg(vec2 p, vec2 a, vec2 b){ vec2 pa = p - a, ba = b - a; return length(pa - ba * clamp(dot(pa, ba) / dot(ba, ba), 0., 1.)); }
      void main(){
        vec2 res = max(vL.xy, vec2(2.)); float seed = vL.z, mode = vL.w;
        vec2 cell = vUv * res, px = (floor(cell) + .5) / res;
        float asp = res.x / res.y, t = uTime + seed * 1.7, s = mod(uScene, 5.);
        vec2 q = (px - .5) * vec2(asp, 1.);
        vec3 col;
        if (mode > 1.5) {
          // IMAG: artistul în contralumină, fum colorat, capetele publicului jos
          vec2 c = (px - vec2(.5, .40)) * vec2(asp, 1.);
          col = mix(uB * .22, uA * .75, smoothstep(-.2, 1., px.y + sin(px.x * 4. + t * .5) * .08));
          col += vec3(.55) * pow(max(0., 1. - abs(c.x + sin(t * .7) * .05) * 2.6), 3.) * smoothstep(-.1, .6, c.y);
          float up = .24 + .05 * sin(t * 2.1);
          float sil = min(length(c - vec2(0., .17)) - .06, seg(c, vec2(0., .08), vec2(0., -.3)) - .075);
          sil = min(sil, min(seg(c, vec2(-.07, .07), vec2(-.19, up)), seg(c, vec2(.07, .07), vec2(.2, up - .1))) - .026);
          col = mix(col, vec3(.015), smoothstep(.008, -.008, sil));
          float crowd = .1 + .025 * sin(px.x * 70.) + .02 * sin(px.x * 23. + 1.) + .03 * h21(vec2(floor(px.x * 30.), 3.));
          col = mix(col, vec3(.01), step(px.y, crowd));
        } else if (s < 1.) {
          float k = sin(q.x * 3.1 + t * .8) + sin(q.y * 4.3 - t * .6 + sin(q.x * 1.7 + t * .3) * 1.6);
          col = pal3(k * .16 + t * .03) * (.45 + .55 * smoothstep(-1.6, 1.6, k));
        } else if (s < 2.) {
          float r = length(q) + .002, a = atan(q.y, q.x), z = .3 / r + t * 1.1;
          col = mix(uA, uB, step(.5, fract(z * 1.2))) * step(.3, fract(a * 1.273 + z * .1)) * smoothstep(0., .35, r);
          col += uC * pow(max(0., 1. - r * 2.5), 4.) * (.4 + uBeat);
        } else if (s < 3.) {
          float n = min(res.x, 40.), i = floor(px.x * n), lv = .12 + .78 * pow(h21(vec2(i + seed, floor(t * 7.))), 1.4) * (.65 + .35 * uBeat);
          col = mix(uA, uB, px.y) * step(px.y, lv) * step(.2, fract(px.x * n)) + uC * step(abs(px.y - lv - .03), .015) + uB * .06;
        } else if (s < 4.) {
          float d = (px.x * asp + px.y), b = fract(d * 2.5 - t * .7);
          col = mix(uC * .1, mix(uA, uB, step(.5, fract(d * 1.25 - t * .35))), smoothstep(0., .05, b) * smoothstep(.6, .5, b));
          col += vec3(.35) * pow(uBeat, 6.);
        } else {
          vec2 bl = floor(px * vec2(14., 8.) + vec2(0., floor(t * 3.)));
          float n = h21(bl + floor(t * 6.) + seed);
          col = mix(uA, uB, n) * step(.32, n); col = mix(col, uC, step(.93, n));
        }
        if (mode < .5 && (s < 1. || s > 3.5)) {
          float lw = asp > 2. ? 1.24 / asp : .86, lh = asp > 2. ? .62 : .43 * asp;
          vec2 lu = (vUv - .5) / vec2(lw, lh) + .5;
          float la = step(0., lu.x) * step(lu.x, 1.) * step(0., lu.y) * step(lu.y, 1.) * texture2D(uLogo, lu).a;
          col = mix(col * .55, vec3(.93), la);
        }
        vec2 g = fract(cell), fw = fwidth(cell);
        float vis = 1. - smoothstep(.18, .55, max(fw.x, fw.y));
        float dots = smoothstep(0., .22, g.x) * smoothstep(1., .78, g.x) * smoothstep(0., .22, g.y) * smoothstep(1., .78, g.y);
        col *= mix(1., .3 + .7 * dots, vis);
        col *= 1. - .3 * pow(length(vUv - .5) * 1.25, 3.);
        col *= (.64 + uBeat * .16) * uOn;
        float l = dot(col, vec3(.299, .587, .114));
        col = clamp(mix(vec3(l), col, .86), 0., 1.);
        gl_FragColor = vec4(col, 1.);
        #include <colorspace_fragment>
      }`,
  });
  m.defaultAttributeValues.aLed = [0, 0, 0, 1];
  CTX.U.push(m.uniforms);
  return m;
}
/** geometrie de ecran LED (plan w×h sau g dat) cu atributul aLed; ppm = pixeli pe metru */
export function ledGeo(w, h, mode = 0, seed = 0, ppm = 3.2, g0 = null) {
  const g = g0 || new THREE.PlaneGeometry(w, h);
  const n = g.attributes.position.count, a = new Float32Array(n * 4);
  const cols = Math.max(4, Math.round(w * ppm)), rows = Math.max(4, Math.round(h * ppm));
  for (let i = 0; i < n; i++) a.set([cols, rows, seed, mode], i * 4);
  g.setAttribute("aLed", new THREE.BufferAttribute(a, 4));
  return g;
}

// ---------- fascicul de lumină (con aditiv, moale la margini; poziția camerei vine din shared.uCam) ----------
const BEAM_GEO = (() => {
  const g = new THREE.CylinderGeometry(0.18, 1, 1, 16, 1, true);
  g.translate(0, -0.5, 0);
  g.rotateX(-Math.PI / 2);
  return g;
})();
export function beamMaterial(color) {
  return new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false,
    uniforms: { uCol: { value: nightColor(color, 0.2) }, uInt: { value: 0.3 }, uCam: CTX.shared.uCam },
    vertexShader: `uniform vec3 uCam; varying float vT; varying vec3 vN; varying vec3 vV;
      void main(){ vT = uv.y; vec4 wp = modelMatrix * vec4(position, 1.);
        vN = normalize(normalMatrix * normal); vV = normalize(uCam - wp.xyz);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,
    fragmentShader: `uniform vec3 uCol; uniform float uInt; varying float vT; varying vec3 vN; varying vec3 vV;
      void main(){ float edge = pow(abs(dot(normalize(vN), normalize(vV))), 1.8);
        float vt = clamp(vT, 0., 1.); float a = pow(vt, 2.2) * edge * uInt * .8 + pow(vt, 18.) * uInt;
        a = clamp(a, 0., 1.);
        gl_FragColor = vec4(uCol * a, a); }`,
  });
}
export function makeBeam(color, len = 150, spread = 9) {
  const m = new THREE.Mesh(BEAM_GEO, beamMaterial(color));
  m.scale.set(spread, spread, len);
  m.frustumCulled = false;
  return m;
}

const LOGO_CACHE = {};
export function logoTexture(text = "BEACH, PLEASE!", sub = "") {
  const key = text + sub;
  if (LOGO_CACHE[key]) return LOGO_CACHE[key];
  const c = document.createElement("canvas"); c.width = 1024; c.height = 512;
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  const draw = () => {
    const g = c.getContext("2d");
    g.clearRect(0, 0, 1024, 512);
    g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = "#fff";
    g.font = font(900, 128);
    const words = text.split(" ");
    if (words.length > 1) { g.fillText(words[0], 512, sub ? 170 : 200, 980); g.fillText(words.slice(1).join(" "), 512, sub ? 300 : 330, 980); }
    else g.fillText(text, 512, 256, 980);
    if (sub) { g.font = font(700, 56); g.fillText(sub, 512, 420, 980); }
    t.needsUpdate = true;
  };
  draw();
  if (typeof document !== "undefined" && document.fonts) document.fonts.load(font(900, 128)).then(draw, () => {});
  return (LOGO_CACHE[key] = t);
}

/** panou luminos cu text (firmă de bar, nume de scenă) */
export function signMesh(text, h, color = "#ffffff", k = 0.9, weight = 800) {
  const { tex, aspect } = textTexture(text, weight, weight >= 900 ? 96 : 72, 10);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(h * aspect, h), new THREE.MeshBasicMaterial({
    map: tex, color: nightColor(color, 0.15, Math.min(0.95, k)), transparent: true, depthWrite: false, side: THREE.DoubleSide, toneMapped: false, fog: false,
  }));
  return m;
}

// ================= PIESE DE SCENĂ (folosite și de extras.js) =================
/** line array suspendat: n boxe în curbă J, agățat în (x, y, z), cu fața spre +z, rotit ry */
export function lineArray(K, x, y, z, n, ry = 0, scale = 1) {
  const S = mats(), cw = 1.25 * scale, ch = 0.36 * scale, cd = 0.72 * scale;
  K.at(x, y, z, ry);
  K.box(0, -0.12, -cd / 2, cw * 1.1, 0.16, cd * 1.1, S.steelD);
  K.beam([-cw * 0.4, 0, -cd / 2], [-cw * 0.4, 3, -cd / 2], 0.04, S.steelD);
  K.beam([cw * 0.4, 0, -cd / 2], [cw * 0.4, 3, -cd / 2], 0.04, S.steelD);
  let hy = -0.2, hz = 0, ang = 0;
  for (let i = 0; i < n; i++) {
    ang += i < n * 0.4 ? 0.01 : i < n * 0.75 ? 0.035 : 0.07;
    K.at(0, hy, hz, 0, ang);
    K.box(0, -ch / 2, -cd / 2, cw, ch * 0.97, cd, S.black);
    K.box(0, -ch / 2, 0.012, cw * 0.92, ch * 0.78, 0.03, S.grille);
    K.pop();
    hy -= Math.cos(ang) * ch; hz -= Math.sin(ang) * ch;
  }
  K.pop();
}
/** stivă de subwoofere la sol */
export function subStack(K, x, z, nx, ny, ry = 0) {
  const S = mats();
  K.at(x, 0, z, ry);
  for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {
    const px = (i - (nx - 1) / 2) * 1.18;
    K.box(px, 0.46 + j * 0.9, 0, 1.14, 0.88, 0.95, S.black);
    K.box(px, 0.46 + j * 0.9, 0.48, 0.96, 0.7, 0.02, S.grille);
  }
  K.pop();
}
/** gard de presă (mojo) de la a la b; latura publicului spre +normală */
export function mojoLine(K, a, b) {
  const S = mats(), L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(L)), ry = Math.atan2(b[0] - a[0], b[1] - a[1]) - Math.PI / 2;
  for (let i = 0; i < n; i++) {
    const u = (i + 0.5) / n;
    K.at(a[0] + (b[0] - a[0]) * u, 0, a[1] + (b[1] - a[1]) * u, ry);
    K.box(0, 0.62, 0, L / n - 0.04, 1.16, 0.06, S.alu);
    K.box(0, 1.22, -0.06, L / n - 0.02, 0.07, 0.22, S.steel);
    K.box(0, 0.03, 0.5, L / n - 0.04, 0.06, 1.0, S.alu);
    K.box(0, 0.35, 0.25, 0.05, 0.6, 0.5, S.steelD);
    K.pop();
  }
}
/** barieră mobilă de 2,3 m (gard „bike rack”) de-a lungul unei linii */
export function rackLine(K, a, b, bars = 7) {
  const S = mats(), L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(L / 2.3)), ry = Math.atan2(b[0] - a[0], b[1] - a[1]);
  for (let i = 0; i < n; i++) {
    const u = (i + 0.5) / n, sl = L / n - 0.08;
    K.at(a[0] + (b[0] - a[0]) * u, 0, a[1] + (b[1] - a[1]) * u, ry);
    K.beam([0, 1.08, -sl / 2], [0, 1.08, sl / 2], 0.045, S.alu);
    K.beam([0, 0.14, -sl / 2], [0, 0.14, sl / 2], 0.045, S.alu);
    for (const e of [-1, 1]) { K.beam([0, 0.05, e * sl / 2], [0, 1.08, e * sl / 2], 0.05, S.alu); K.box(0, 0.02, e * (sl / 2 - 0.12), 0.55, 0.04, 0.06, S.steelD); }
    for (let k = 1; k <= bars; k++) { const zz = -sl / 2 + (k / (bars + 1)) * sl; K.beam([0, 0.14, zz], [0, 1.08, zz], 0.025, S.alu); }
    K.pop();
  }
}
/** cort pagodă (s × s2) cu vârf, pe 4 stâlpi; streașina la he, vârful la he + hp */
export function pagoda(K, x, z, s, s2, he, hp, m, ry = 0, legs = true) {
  const S = mats(), a = s / 2, b = s2 / 2;
  K.at(x, 0, z, ry);
  if (legs) for (const [px, pz] of [[-a, -b], [a, -b], [a, b], [-a, b]]) K.box(px * 0.97, he / 2, pz * 0.97, 0.08, he, 0.08, S.alu);
  const top = [0, he + hp, 0], c = [[-a, he, b], [a, he, b], [a, he, -b], [-a, he, -b]];
  for (let i = 0; i < 4; i++) K.tri(m, c[i], c[(i + 1) % 4], top, [c[i][0] + c[(i + 1) % 4][0], 0.5, c[i][2] + c[(i + 1) % 4][2]]);
  K.box(0, he - 0.15, b, s, 0.3, 0.03, m); K.box(0, he - 0.15, -b, s, 0.3, 0.03, m);
  K.box(a, he - 0.15, 0, 0.03, 0.3, s2, m); K.box(-a, he - 0.15, 0, 0.03, 0.3, s2, m);
  K.pop();
}
/** scară cu trepte de la sol la înălțimea h, urcând spre -z */
export function stairs(K, x, z, w, h, ry = 0, m) {
  const S = mats(), n = Math.max(2, Math.round(h / 0.19)), run = 0.28;
  K.at(x, 0, z, ry);
  for (let i = 0; i < n; i++) K.box(0, (i + 0.5) * (h / n), -i * run, w, h / n, run, m || S.steelD);
  for (const e of [-1, 1]) K.beam([e * w / 2, 1.0, 0.1], [e * w / 2, h + 1.0, -n * run], 0.05, S.alu);
  K.pop();
}
/** gardul unei platforme: balustradă pe un dreptunghi (lipsă pe latura „open”: 0 = +z) */
export function railing(K, x, y, z, w, d, open = -1) {
  const S = mats(), c = [[-w / 2, d / 2], [w / 2, d / 2], [w / 2, -d / 2], [-w / 2, -d / 2]];
  for (let i = 0; i < 4; i++) {
    if (i === open) continue;
    const a = c[i], b = c[(i + 1) % 4];
    K.beam([x + a[0], y + 1.05, z + a[1]], [x + b[0], y + 1.05, z + b[1]], 0.05, S.alu);
    K.beam([x + a[0], y + 0.5, z + a[1]], [x + b[0], y + 0.5, z + b[1]], 0.035, S.alu);
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(L / 1.5));
    for (let k = 0; k <= n; k++) { const u = k / n; K.beam([x + a[0] + (b[0] - a[0]) * u, y, z + a[1] + (b[1] - a[1]) * u], [x + a[0] + (b[0] - a[0]) * u, y + 1.05, z + a[1] + (b[1] - a[1]) * u], 0.045, S.alu); }
  }
}

// ================= SCENA =================
export function makeStage(spec) {
  const { w = 60, h = 22, d = 20, pal = ["#ff2d8a", "#ffb000", "#28d7ff"], kind = "main", name = "" } = spec;
  const main = kind === "main", small = kind === "small";
  const g = new THREE.Group();
  g.position.set(spec.x, 0, spec.z);
  g.rotation.y = facingRot(spec.facing);
  const ground = new THREE.Group();
  ground.position.copy(g.position); ground.rotation.copy(g.rotation);
  const S = mats(), K = kit();
  const steel = S.steel, black = S.black;
  const beams = [], lasers = [], screens = [];
  const ts = main ? 0.76 : small ? 0.4 : 0.52;          // latura grinzii
  const dh = main ? 2.2 : small ? 1.0 : 1.8;            // înălțimea podelei
  const sw = w * 0.86, tx = w * 0.43, tz = d * 0.42;    // podeaua, pozițiile turnurilor
  const seed = (spec.seed || 0) * 3.1;
  const ring = spec.ring || spec.id === "arena" || spec.logo === "NIBIRU";   // Nibiru Arena: inel, fără acoperiș

  // ---- podeaua pe schelă: blat, fustă neagră, aripi laterale, scări în spate ----
  K.box(0, dh - 0.1, 0, sw, 0.2, d, S.deck);
  K.box(0, (dh - 0.2) / 2, d / 2 - 0.05, sw, dh - 0.2, 0.1, S.skirt);
  K.box(0, (dh - 0.2) / 2, -d / 2 + 0.05, sw, dh - 0.2, 0.1, S.skirt);
  for (const sx of [-1, 1]) {
    K.box(sx * (sw / 2 - 0.05), (dh - 0.2) / 2, 0, 0.1, dh - 0.2, d, S.skirt);
    const ww = (w - sw) / 2 + (small ? 0.5 : 2.5);
    K.box(sx * (sw / 2 + ww / 2), dh * 0.36, -d * 0.18, ww, dh * 0.72, d * 0.62, S.dark);
    if (!small) stairs(K, sx * (sw / 2 - 2), -d / 2 - 0.2 + (Math.round(dh / 0.19) * 0.28), 1.4, dh, Math.PI, S.steelD);
  }
  for (let i = -3; i <= 3; i++) K.box(i * sw / 7, dh - 0.21, d / 2 - 0.4, 0.02, 0.02, 0.02, S.deck);
  // ---- turnurile de susținere (ground support) cu balast și mufe ----
  const towers = [[-tx, -tz], [tx, -tz], [-tx, tz], [tx, tz]];
  if (main) towers.push([0, -tz]);
  for (const [x, z] of towers) {
    truss(K, [x, 0.3, z], [x, h + ts * 0.5, z], ts, steel);
    K.box(x, 0.15, z, ts * 2.6, 0.3, ts * 2.6, S.steelD);
    K.box(x, h - ts * 0.3, z, ts * 1.5, ts * 1.6, ts * 1.5, S.steelD);
    K.box(x, h + ts * 1.3, z, ts * 0.9, ts * 1.2, ts * 0.9, S.black);
    if (!small) for (const e of [-1, 1]) K.box(x + e * ts * 1.6, 0.35, z, ts * 1.2, 0.7, ts * 1.2, S.concrete);
  }
  // ---- grila de acoperiș (la arenă doar grinzi scurte pe turnuri, cu lumini) ----
  const rx = tx + ts * 1.2;
  const xs = main ? [-tx, -tx / 3, tx / 3, tx] : small || ring ? [-tx, tx] : [-tx, 0, tx];
  if (!ring) for (const zz of [-tz, 0, tz]) truss(K, [-rx, h, zz], [rx, h, zz], ts, steel);
  else for (const sx of [-1, 1]) for (const zz of [-tz, tz]) truss(K, [sx * (tx - 3), h, zz], [sx * (tx + 3), h, zz], ts, steel);
  for (const xx of xs) truss(K, [xx, h, -tz - ts], [xx, h, tz + ts], ts * 0.85, steel, false);
  // ---- acoperișul: membrană neagră în două ape, cu streașină ----
  const roofM = roofMat();
  if (!ring) {
    const rw = rx * 2 + ts * 2, rd = tz * 2 + ts * 3, ry0 = h + ts * 0.6, rp = small ? 0.5 : main ? 3.2 : 1.6;
    K.quad(roofM, [-rw / 2, ry0, rd / 2], [rw / 2, ry0, rd / 2], [rw / 2, ry0 + rp, 0], [-rw / 2, ry0 + rp, 0], [0, 0, rw, rd / 2], [0, 1, 0.3]);
    K.quad(roofM, [rw / 2, ry0, -rd / 2], [-rw / 2, ry0, -rd / 2], [-rw / 2, ry0 + rp, 0], [rw / 2, ry0 + rp, 0], [0, 0, rw, rd / 2], [0, 1, -0.3]);
    for (const sx of [-1, 1]) K.tri(roofM, [sx * rw / 2, ry0, rd / 2], [sx * rw / 2, ry0, -rd / 2], [sx * rw / 2, ry0 + rp, 0], [sx, 0, 0]);
    if (!main) K.box(0, h - ts * 0.9, tz + ts * 0.7, rw, ts * 1.6, 0.08, black);
  }
  // ---- lumini fixe pe grinzi: capete mobile și blindere ----
  const nf = Math.round(rx * 2 / (small ? 1.6 : 1.9));
  for (const zz of [tz, 0]) for (let i = 0; i < nf; i++) {
    const x = -rx + (i + 0.5) * (rx * 2 / nf);
    if (ring && Math.abs(x) < tx - 3) continue;
    K.box(x, h - ts * 0.5 - 0.32, zz, 0.36, 0.28, 0.36, black);
    K.box(x, h - ts * 0.5 - 0.62, zz, 0.3, 0.34, 0.3, S.grille);
  }
  for (const xx of xs) for (let k = 0; k < 4; k++) K.box(xx, h - ts * 0.5 - 0.3, -tz + (k + 0.5) * (2 * tz / 4), 0.5, 0.3, 0.4, black);

  // ---- ecranul de fundal (un singur material LED pe scenă pentru toate ecranele) ----
  const logo = logoTexture(spec.logo || "BEACH, PLEASE!", spec.logoSub || "");
  const led = ledMaterial(pal, logo, 0);
  screens.push(led);
  const addLed = (gw, gh, mode, sd, x, y, z, ry = 0, g0 = null) => {
    const m = new THREE.Mesh(ledGeo(gw, gh, mode, sd + seed, main ? 7 : 9, g0), led);
    m.position.set(x, y, z); m.rotation.y = ry; g.add(m); return m;
  };
  const bgW = w * (main ? 0.62 : 0.66), bgH = (h - dh - 2) * 0.8, bgY = dh + 0.8 + bgH / 2, bgZ = -d * 0.4;
  if (ring) {
    // Nibiru Arena: inelul uriaș din spatele DJ-ului, cu ecran rotund și becuri pe ramă
    const R = (h - dh) * 0.58, cy = dh + 0.8 + R;
    addLed(R * 2, R * 2, 0, 0, 0, cy, bgZ + 0.4, 0, new THREE.CircleGeometry(R * 0.82, 64));
    K.at(0, cy, bgZ);
    K.geo(new THREE.TorusGeometry(R * 0.92, R * 0.1, 8, 64), lam("#4a4f57"));
    K.geo(new THREE.TorusGeometry(R * 1.02, R * 0.05, 6, 64), S.steelD);
    K.pop();
    const bulb = [];
    for (let i = 0; i < 36; i++) { const a = (i / 36) * TAU; bulb.push(Math.cos(a) * R * 0.92, cy + Math.sin(a) * R * 0.92, bgZ + R * 0.11); }
    addBulbs(g, bulb, pal[2], 0.28);
    // benzile LED orizontale în trepte, de o parte și de alta
    for (const sx of [-1, 1]) for (let k = 0; k < 2; k++) {
      const bw = w * (0.62 - k * 0.24), bh = 3.4 - k * 0.6, bx = sx * (R + bw / 2 + 0.5 + k * 1.5), by = dh + 2.4 + k * 4.4;
      addLed(bw, bh, 1, k + (sx > 0 ? 2 : 0), bx, by, bgZ + 2 + k * 0.4);
      K.box(bx, by, bgZ + 1.6 + k * 0.4, bw + 0.4, bh + 0.4, 0.5, black);
      K.box(bx, (by - bh / 2) / 2, bgZ + 1.6 + k * 0.4, 0.5, by - bh / 2, 0.5, S.steelD);
    }
  } else {
    addLed(bgW, bgH, 0, 0, 0, bgY, bgZ);
    K.box(0, bgY, bgZ - 0.45, bgW + 0.8, bgH + 0.8, 0.6, black);
  }
  // schela din spatele ecranului
  for (let i = 0; i <= Math.round(bgW / 2.5); i++) { const x = -bgW / 2 + i * 2.5; K.beam([x, dh, bgZ - 1.4], [x, dh + bgH + 1, bgZ - 1.4], 0.05, S.steelD); }
  for (let j = 0; j <= Math.round(bgH / 2); j++) K.beam([-bgW / 2, dh + j * 2, bgZ - 1.4], [bgW / 2, dh + j * 2, bgZ - 1.4], 0.05, S.steelD);
  // ---- ecrane laterale (IMAG), pe grinzi proprii (la scena mare, IMAG-ul e în primele portaluri) ----
  if (kind === "second") {
    const sideW = main ? 9 : 6, sideH = sideW * 1.55, sy = h * 0.52 + 2;
    for (const sx of [-1, 1]) {
      const x = sx * (w * 0.5 + sideW * 0.6), z = -d * 0.1, ry = -sx * 0.18;
      addLed(sideW, sideH, 2, sx, x, sy, z, ry);
      K.box(x - Math.sin(ry) * 0.35, sy, z - Math.cos(ry) * 0.35, sideW + 0.8, sideH + 0.8, 0.5, black, ry);
      for (const e of [-1, 1]) truss(K, [x + e * (sideW / 2 + 0.2) * Math.cos(ry), 0.3, z - 0.9 + e * (sideW / 2) * -Math.sin(ry)], [x + e * (sideW / 2 + 0.2) * Math.cos(ry), sy + sideH / 2 + 0.8, z - 0.9 + e * (sideW / 2) * -Math.sin(ry)], ts * 0.7, steel);
      K.box(x, 0.2, z - 0.9, sideW + 2, 0.4, 2, S.steelD, ry);
    }
  }
  // ---- sunetul: line array-uri principale + laterale, subwoofere în fața scenei ----
  if (!small) {
    const nPa = main ? 16 : 11;
    for (const sx of [-1, 1]) {
      lineArray(K, sx * (bgW / 2 + (main ? 0.4 : 1.8)), h - ts, tz + 0.2, nPa, 0, main ? 1 : 0.85);
      lineArray(K, sx * (tx + ts * 0.2), h - ts, tz - 1.6, nPa - 4, sx * 0.5, main ? 1 : 0.85);
    }
    const nSub = main ? 7 : 4;
    for (const sx of [-1, 1]) for (let i = 0; i < nSub; i++) subStack(K, sx * (2.4 + i * (sw / 2 - 3) / nSub), d / 2 + 0.9, 1, main ? 2 : 1);
  } else {
    for (const sx of [-1, 1]) { subStack(K, sx * (sw / 2 - 0.6), d / 2 - 0.8, 1, 1); K.at(0, dh, 0); K.box(sx * (sw / 2 - 0.6), 0.45, d / 2 - 0.8, 0.6, 0.9, 0.5, black); K.pop(); }
  }
  // ---- pe scenă: riserul DJ, pupitrul, monitoarele, backline ----
  K.at(0, dh, 0);
  const rW = small ? 2.4 : main ? 9 : 6, rD = small ? 1.4 : main ? 4 : 3, rH = small ? 0.4 : 1.2;
  K.box(0, rH / 2, -d * 0.12, rW, rH, rD, S.dark);
  K.box(0, rH + 0.5, -d * 0.12 + rD * 0.25, Math.min(rW * 0.5, 3.6), 1.0, 0.9, black);
  K.box(0, rH + 1.02, -d * 0.12 + rD * 0.25, Math.min(rW * 0.5, 3.6) - 0.2, 0.06, 0.7, S.grille);
  for (let i = -2; i <= 2; i++) K.box(i * 0.62, rH + 1.1, -d * 0.12 + rD * 0.25, 0.4, 0.08, 0.45, black);
  for (let i = 0; i < (small ? 2 : 6); i++) {
    const x = ((i + 0.5) / (small ? 2 : 6) - 0.5) * sw * 0.8;
    K.at(x, 0, d / 2 - 1.1, 0, -0.45); K.box(0, 0.22, 0, 0.75, 0.42, 0.6, black); K.pop();
  }
  if (!small) for (const sx of [-1, 1]) { K.box(sx * sw * 0.3, 0.9, -d * 0.3, 2.2, 1.8, 1.2, black); K.box(sx * sw * 0.42, 0.6, -d * 0.18, 1.2, 1.2, 1.4, S.grille); }
  K.pop();
  const glowLine = glow(pal[0], 0.9);
  K.box(0, dh + rH - 0.15, -d * 0.12 + rD / 2 + 0.02, rW - 0.2, 0.12, 0.04, glowLine);
  K.box(0, dh - 0.25, d / 2 + 0.02, sw, 0.08, 0.04, glowLine);
  // ---- firma / logoul ----
  if (main) {
    // triunghiul inversat cu logoul, ca pe scena din 2026
    const tw2 = 12, th2 = 9.5, ty = h - ts - th2 / 2 - 0.4, tzz = tz + ts + 0.6;
    const tg = new THREE.BufferGeometry();
    tg.setAttribute("position", new THREE.Float32BufferAttribute([-tw2 / 2, th2 / 2, 0, 0, -th2 / 2, 0, tw2 / 2, th2 / 2, 0], 3));
    tg.setAttribute("uv", new THREE.Float32BufferAttribute([0, 1, 0.5, 0, 1, 1], 2));
    tg.setAttribute("normal", new THREE.Float32BufferAttribute([0, 0, 1, 0, 0, 1, 0, 0, 1], 3));
    const tri = new THREE.Mesh(tg, new THREE.MeshBasicMaterial({ map: triLogoTexture(spec.title || "BEACH, PLEASE!", pal[0]), color: new THREE.Color(0.85, 0.85, 0.85), fog: false, toneMapped: false }));
    tri.position.set(0, ty, tzz); g.add(tri);
    K.at(0, ty, tzz - 0.3);
    const tc = [[-tw2 / 2 - 0.5, th2 / 2 + 0.4, 0], [tw2 / 2 + 0.5, th2 / 2 + 0.4, 0], [0, -th2 / 2 - 0.7, 0]];
    for (let i = 0; i < 3; i++) K.beam(tc[i], tc[(i + 1) % 3], 0.55, lam("#2c3035"));
    for (let i = 0; i < 3; i++) K.beam([tc[i][0] * 1.02, tc[i][1] * 1.02, 0.3], [tc[(i + 1) % 3][0] * 1.02, tc[(i + 1) % 3][1] * 1.02, 0.3], 0.14, glow(pal[0], 1.2));
    K.pop();
    K.beam([-3, ty + th2 / 2 + 0.4, tzz - 0.3], [-3, h - ts / 2, tz], 0.04, S.steelD);
    K.beam([3, ty + th2 / 2 + 0.4, tzz - 0.3], [3, h - ts / 2, tz], 0.04, S.steelD);
  } else if (name && !ring) {
    const sign = signMesh(name.toUpperCase(), small ? 0.9 : 1.6, pal[0], 0.9, 800);
    sign.position.set(0, h - ts * 0.9, tz + ts * 0.7 + 0.06); g.add(sign);
  }
  // ---- baricada din fața scenei (mojo) + groapa foto ----
  const bz = d / 2 + (small ? 2 : 3.5), bw = small ? sw * 0.6 : sw * 0.55;
  mojoLine(K, [-bw, bz], [bw, bz]);
  if (!small) for (const sx of [-1, 1]) mojoLine(K, [sx * bw, bz], [sx * (bw + 4), d / 2 - 1]);

  // moving heads pe grinda din față → fasciculele (mult mai puține decât în replică)
  const nTop = main ? 4 : kind === "second" ? 4 : 2;
  const L = main ? 150 : kind === "second" ? 95 : 55;
  for (let i = 0; i < nTop; i++) {
    const piv = new THREE.Object3D();
    piv.position.set(ring ? (i < 2 ? -1 : 1) * (tx + (i % 2 ? 1.5 : -1.5)) : ((i + 0.5) / nTop - 0.5) * w * 0.82, h - 1.6, d * 0.42);
    const b = makeBeam(pal[i % 3], L, main ? 6 : 4.5);
    piv.add(b);
    const head = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.8, 0.7), black); piv.add(head);
    g.add(animated(piv));
    beams.push({ piv, mat: b.material, top: true, k: i, n: nTop, phase: i * 0.7 });
  }
  // lasere: doar scena mare, doar la drop
  if (main) {
    for (let i = 0; i < 4; i++) {
      const piv = new THREE.Object3D(); piv.position.set((i / 3 - 0.5) * w * 0.4, h - 0.8, d * 0.42);
      const lm = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 1, 4, 1, true).translate(0, 0.5, 0).rotateX(Math.PI / 2),
        new THREE.MeshBasicMaterial({ color: nightColor(i % 2 ? "#39ff7a" : "#3cf2ff", 0.2, 0.9), transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false, fog: false }));
      lm.scale.set(1, 1, 260); lm.frustumCulled = false; piv.add(lm); piv.visible = false; g.add(animated(piv));
      lasers.push({ piv, mat: lm.material, i });
    }
  }
  // lumina pe public: evantai aditiv pe sol (în grupul de sol)
  const washTex = radialTexture([[0, "rgba(255,255,255,1)"], [0.35, "rgba(255,255,255,.45)"], [1, "rgba(255,255,255,0)"]], 256);
  const washMat = new THREE.MeshBasicMaterial({ map: washTex, color: C(pal[0]), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, depthTest: false, toneMapped: false, fog: false });
  const wR = main ? 95 : kind === "second" ? 55 : 30;
  const wash = new THREE.Mesh(new THREE.PlaneGeometry(wR * 2, wR * 2.2), washMat);
  wash.rotation.x = -Math.PI / 2; wash.position.set(0, 0.25, d / 2 + wR * 0.75); wash.renderOrder = 9; ground.add(wash);

  // ---- FOH în mijlocul publicului: platformă pe două niveluri, cort, pupitre, gard ----
  // (FOH-ul scenei mari e construit de bpmore, la poziția lui de pe hartă)
  if (!small) {
    if (!main) foh(K, 0, d / 2 + 34, 0.8);
    else for (const sx of [-1, 1]) delayTower(K, sx * 38, d / 2 + 95);
    // macaraua camerei TV, lângă groapa foto
    craneCam(K, -bw - 2, bz + 2.5, main ? 1 : 0.75);
  }
  K.build(g);
  const fv = facingVec(spec.facing);
  return {
    group: g, ground, beams, lasers, screens, led, wash: washMat, pal: pal.map(p => nightColor(p, 0.2)), spec,
    front: [spec.x + fv[0] * (d / 2 + 4), spec.z + fv[1] * (d / 2 + 4)], dir: fv, w,
    top: new THREE.Vector3(spec.x, h + 8, spec.z),
  };
}

/** turnul de regie (FOH): nivelul de sunet jos, lumini sus, acoperiș, gard în jur */
export function foh(K, x, z, k = 1) {
  const S = mats(), W = 11 * k, D = 8 * k;
  K.at(x, 0, z);
  K.box(0, 0.45, 0, W, 0.9, D, S.dark);
  K.box(0, 2.1, -D * 0.3, W, 0.25, D * 0.4, S.deck);
  for (const [px, pz] of [[-1, -1], [1, -1], [-1, 1], [1, 1], [-1, 0], [1, 0]]) K.box(px * (W / 2 - 0.1), 2.2, pz * (D / 2 - 0.1), 0.12, 4.4, 0.12, S.alu);
  pagoda(K, 0, 0, W + 0.4, D + 0.4, 4.4, 1.2, lam("#1c1e22"), 0, false);
  // pupitre de sunet (jos, în față) și de lumini (sus, în spate)
  for (const [px, py, pz, pw] of [[-W * 0.2, 0.9, D * 0.22, 2.6], [W * 0.2, 0.9, D * 0.22, 2.2], [0, 2.22, -D * 0.28, 3.2]]) {
    K.box(px, py + 0.42, pz, pw, 0.84, 1.0, S.black);
    K.at(px, py + 0.9, pz, 0, -0.35); K.box(0, 0, 0, pw - 0.1, 0.08, 0.95, S.grille); K.pop();
    K.box(px, py + 1.2, pz - 0.45, pw * 0.7, 0.45, 0.05, glow("#8fb8ff", 0.45));
  }
  for (const e of [-1, 1]) K.box(e * W * 0.42, 1.6, D * 0.1, 0.6, 1.4, 0.6, S.black);
  railing(K, 0, 2.22, -D * 0.3, W - 0.2, D * 0.4 - 0.2, 0);
  K.pop();
  rackLine(K, [x - W / 2 - 1.5, z + D / 2 + 1.5], [x + W / 2 + 1.5, z + D / 2 + 1.5]);
  rackLine(K, [x - W / 2 - 1.5, z - D / 2 - 1.5], [x - W / 2 - 1.5, z + D / 2 + 1.5]);
  rackLine(K, [x + W / 2 + 1.5, z + D / 2 + 1.5], [x + W / 2 + 1.5, z - D / 2 - 1.5]);
}
/** turn de întârziere: grindă verticală pe balast, braț și line array scurt */
export function delayTower(K, x, z, h = 15) {
  const S = mats();
  K.box(x, 0.4, z, 3, 0.8, 3, S.concrete);
  truss(K, [x, 0.8, z], [x, h, z], 0.52, S.steel);
  truss(K, [x, h, z - 0.4], [x, h, z + 2.6], 0.4, S.steel, false);
  lineArray(K, x, h - 0.3, z + 2.8, 8, 0, 0.9);
  K.box(x, h + 0.6, z, 0.9, 0.9, 0.9, S.black);
}
/** macara de cameră TV: cărucior, stâlp, braț cu contragreutate */
export function craneCam(K, x, z, k = 1) {
  const S = mats();
  K.at(x, 0, z, 0.5);
  K.box(0, 0.25, 0, 1.6 * k, 0.3, 1.6 * k, S.steelD);
  K.cyl(0, 0.4, 0, 0.12, 2.2 * k, 6, S.black);
  const L = 9 * k, a = 0.32;
  K.beam([-L * 0.25 * Math.cos(a), 2.6 * k - L * 0.25 * Math.sin(a), 0], [L * 0.75 * Math.cos(a), 2.6 * k + L * 0.75 * Math.sin(a), 0], 0.22 * k, S.steelD);
  K.box(-L * 0.25 * Math.cos(a), 2.6 * k - L * 0.25 * Math.sin(a) - 0.2, 0, 0.6, 0.6, 0.5, S.black);
  K.box(L * 0.75 * Math.cos(a) + 0.2, 2.6 * k + L * 0.75 * Math.sin(a) - 0.35, 0, 0.5, 0.4, 0.35, S.black);
  K.pop();
}

/** triunghiul inversat cu logoul (canvas): margine verde, fundal întunecat, textul pe două rânduri */
function triLogoTexture(text, col) {
  const c = document.createElement("canvas"); c.width = 512; c.height = 512;
  const t = canvasTex(c);
  const draw = () => {
    const g = c.getContext("2d");
    const gr = g.createLinearGradient(0, 0, 0, 512); gr.addColorStop(0, "#2a1a3a"); gr.addColorStop(1, "#120c1c");
    g.fillStyle = gr; g.fillRect(0, 0, 512, 512);
    g.strokeStyle = col; g.lineWidth = 26;
    g.beginPath(); g.moveTo(20, 18); g.lineTo(492, 18); g.lineTo(256, 500); g.closePath(); g.stroke();
    g.fillStyle = col; g.beginPath(); g.moveTo(176, 70); g.lineTo(336, 70); g.lineTo(256, 132); g.closePath(); g.fill();
    g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = "#f4f4f4";
    const words = text.split(" ");
    g.save(); g.translate(256, 200); g.rotate(-0.1);
    g.font = font(900, 70); g.fillText(words[0], 0, 0, 330);
    g.font = font(900, 64); g.fillText(words.slice(1).join(" "), 4, 66, 300);
    g.restore();
    g.fillStyle = col; g.beginPath(); g.moveTo(226, 318); g.lineTo(286, 318); g.lineTo(256, 352); g.closePath(); g.fill();
    t.needsUpdate = true;
  };
  draw();
  if (typeof document !== "undefined" && document.fonts) document.fonts.load(font(900, 70)).then(draw, () => {});
  return t;
}

/** animația scenei: fasciculele se mișcă pe ritm, culorile se schimbă la fiecare 8 măsuri */
export function animateStage(st, t, beat, bar, energy = 1, drop = 0) {
  const scene = Math.floor(bar / 8);
  const pal = st.pal;
  const look = (scene + (st.spec.seed || 0)) % 4;
  const lift = drop > 0.5 ? 1.35 : 1;
  for (const b of st.beams) {
    const u = (b.k + 0.5) / b.n - 0.5;
    let pan, tilt;
    if (look === 0) { pan = Math.sin(t * 0.7 + b.phase) * 0.55; tilt = -0.55 + Math.sin(t * 0.9 + b.phase * 1.3) * 0.25; }
    else if (look === 1) { pan = u * 1.6 * Math.cos(t * 0.5); tilt = -0.9 + Math.abs(Math.sin(t * 1.2)) * 0.5; }
    else if (look === 2) { pan = (b.top ? 1 : -1) * Math.sin(t * 1.1 + u * 3) * 0.7; tilt = -0.35 - (b.top ? 0.3 : 0.1); }
    else { pan = u * 2.2; tilt = -1.15 + Math.sin(t * 2.4 + u * 9) * 0.12; }
    b.piv.rotation.set(-tilt - (b.top ? 0.12 : -0.35), pan, 0, "YXZ");
    b.piv.updateMatrix();
    const ci = (b.k + scene) % 3;
    b.mat.uniforms.uCol.value.copy(pal[ci]);
    const strobe = look === 3 && drop > 0.5 ? (Math.sin(t * 14 + b.k) > 0.2 ? 1 : 0.45) : 1;
    b.mat.uniforms.uInt.value = (0.12 + beat * 0.14) * strobe * energy * lift;
  }
  const on = drop > 0.5;
  for (const l of st.lasers) {
    l.piv.visible = on;
    l.mat.opacity = on ? 0.5 * energy : 0;
    if (!on) continue;
    l.piv.rotation.set(-0.08 - Math.abs(Math.sin(t * 0.6 + l.i)) * 0.25, ((l.i / 3) - 0.5) * 1.2 + Math.sin(t * 1.4) * 0.3, 0, "YXZ");
    l.piv.updateMatrix();
  }
  for (const s of st.screens) { s.uniforms.uTime.value = t; s.uniforms.uBeat.value = beat; s.uniforms.uScene.value = scene; s.uniforms.uOn.value = 0.45 + 0.55 * energy; }
  st.wash.color.copy(pal[scene % 3]).multiplyScalar((0.13 + beat * 0.1) * energy * lift);
}

// ================= ROATA MARE =================
export function makeWheel(spec) {
  const R = spec.r || 17, g = new THREE.Group();
  g.position.set(spec.x, 0, spec.z); g.rotation.y = facingRot(spec.facing || 0) + Math.PI / 2;
  const S = mats(), K = kit(), white = lam("#d3d7dd");
  const hubY = R + 3.5;
  // picioarele în A (față/spate), contravântuirile, axul
  const leg = (sx, sz, f) => [sx * (R * 0.45 * (1 - f) + 0.5 * f), 0.6 + (hubY - 0.6) * f, sz * (3.2 * (1 - f) + 1.9 * f)];
  for (const sz of [-1, 1]) {
    for (const sx of [-1, 1]) K.beam(leg(sx, sz, 0), leg(sx, sz, 1), 0.55, white);
    for (const f of [0.3, 0.62]) K.beam(leg(-1, sz, f), leg(1, sz, f), 0.26, white);
    K.beam(leg(-1, sz, 0.3), leg(1, sz, 0.62), 0.16, white); K.beam(leg(1, sz, 0.3), leg(-1, sz, 0.62), 0.16, white);
  }
  for (const sx of [-1, 1]) K.beam(leg(sx, -1, 0.3), leg(sx, 1, 0.3), 0.2, white);
  K.at(0, hubY, -2.3, 0, Math.PI / 2); K.cyl(0, 0, 0, 0.5, 4.6, 10, S.steelD); K.pop();
  // baza: platforma de îmbarcare cu balustradă, scara, casa de bilete
  K.box(0, 0.6, 0, R * 1.1, 1.2, 9, S.dark);
  K.box(0, 1.25, 0, R * 1.1 - 0.4, 0.1, 8.6, S.deck);
  railing(K, 0, 1.3, 0, R * 1.1 - 0.4, 8.6, 1);
  stairs(K, R * 0.55 + 1.6, 0, 2.2, 1.2, -Math.PI / 2);
  K.box(-R * 0.55 - 2.2, 1.3, 2.5, 3, 2.6, 2.4, lam("#2a3550"));
  K.box(-R * 0.55 - 2.2, 2.7, 2.5, 3.3, 0.2, 2.7, S.white);
  K.plane(atlasMat(), -R * 0.55 - 2.2, 2.05, 3.72, 2.4, 1.2, boardSlot("BILETE", [], "#14213d", "#ffffff", "#ff3d9a"));
  K.build(g);
  // partea care se rotește: jante duble, legături, spițe tangențiale, butuc
  const rot = new THREE.Group(); rot.position.y = hubY;
  const KR = kit();
  for (const z of [-1.4, 1.4]) {
    KR.at(0, 0, z); KR.geo(new THREE.TorusGeometry(R, 0.24, 6, 96), white); KR.geo(new THREE.TorusGeometry(R - 1.1, 0.13, 4, 96), white); KR.pop();
  }
  const NS = 24;
  for (let i = 0; i < NS; i++) {
    const a = (i / NS) * TAU, a2 = ((i + 0.5) / NS) * TAU, c = Math.cos(a), s = Math.sin(a);
    KR.beam([c * R, s * R, -1.4], [c * R, s * R, 1.4], 0.16, white);
    for (const z of [-1.4, 1.4]) {
      KR.beam([c * R, s * R, z], [Math.cos(a2) * (R - 1.1), Math.sin(a2) * (R - 1.1), z], 0.1, white);
      KR.beam([Math.cos(a - 0.35) * 0.9, Math.sin(a - 0.35) * 0.9, z * 0.55], [c * (R - 1.1), s * (R - 1.1), z], 0.07, S.steel);
      KR.beam([Math.cos(a + 0.35) * 0.9, Math.sin(a + 0.35) * 0.9, z * 0.55], [c * (R - 1.1), s * (R - 1.1), z], 0.07, S.steel);
    }
  }
  KR.at(0, 0, -1.0, 0, Math.PI / 2); KR.cyl(0, 0, 0, 1.3, 2.0, 12, S.steelD); KR.pop();
  KR.build(rot);
  // LED-uri pe cerc: instanțe mici, cu lumini care aleargă (culorile actualizate pe CPU)
  const N = 120, ledGeo0 = new THREE.OctahedronGeometry(0.32, 0);
  const leds = new THREE.InstancedMesh(ledGeo0, new THREE.MeshBasicMaterial({ fog: false, toneMapped: false }), N);
  const M = new THREE.Matrix4(), col = new THREE.Color();
  for (let i = 0; i < N; i++) {
    const a = (i / N) * TAU;
    M.makeTranslation(Math.cos(a) * R, Math.sin(a) * R, i % 2 ? 1.65 : -1.65);
    leds.setMatrixAt(i, M); leds.setColorAt(i, col.set(0x000000));
  }
  rot.add(leds);
  g.add(animated(rot));
  // gondolele: corp + acoperiș colorat (o instanță), geamuri calde (altă instanță), actualizate pe CPU
  const NG = 24, KG = kit(), gm = lam("#ffffff"), wm = glow("#ffd9a0", 0.55);
  KG.beam([0, 0, 0], [0, -0.95, 0], 0.12, gm);
  KG.cyl(0, -1.25, 0, 1.08, 0.38, 8, gm, 0.25);
  KG.cyl(0, -2.75, 0, 1.0, 0.75, 8, gm, 1.0, false);
  KG.cyl(0, -2.0, 0, 0.98, 0.2, 8, gm, 0.98, false);
  KG.cyl(0, -1.45, 0, 1.0, 0.2, 8, gm, 1.06, false);
  KG.cyl(0, -1.8, 0, 0.96, 0.35, 8, wm, 0.96, false);
  const cab = new THREE.InstancedMesh(KG.geometry(gm), gm, NG), win = new THREE.InstancedMesh(KG.geometry(wm), wm, NG);
  const gc = ["#e8ebef", "#ff6fa8", "#7fd6ff", "#ffd166", "#b28dff", "#7ee08a"];
  for (let i = 0; i < NG; i++) cab.setColorAt(i, nightColor(gc[i % gc.length], 0.25, 0.85));
  g.add(animated(cab), animated(win));
  const A = nightColor("#ff3d9a", 0.25), B = nightColor("#36e2ff", 0.25);
  return {
    group: g,
    update(t) {
      const a0 = t * 0.045;
      rot.rotation.z = a0; rot.updateMatrix();
      for (let i = 0; i < NG; i++) {
        const a = (i / NG) * TAU + a0;
        M.makeRotationY(i * 0.7).setPosition(Math.cos(a) * R, hubY + Math.sin(a) * R, 0);
        cab.setMatrixAt(i, M); win.setMatrixAt(i, M);
      }
      cab.instanceMatrix.needsUpdate = true; win.instanceMatrix.needsUpdate = true;
      for (let i = 0; i < N; i++) {
        const ph = i / N, k = ((ph * 6 - t * 0.35) % 1 + 1) % 1, I = 0.25 + 0.7 * Math.pow(1 - k, 6);
        col.copy(((ph * 12 + t * 0.1) % 1) < 0.5 ? A : B).multiplyScalar(I);
        leds.setColorAt(i, col);
      }
      leds.instanceColor.needsUpdate = true;
    },
  };
}

// ================= BARURI, MÂNCARE, TOALETE =================
const MENUS = [
  ["BERE", ["Ursus 0,5 L~18 lei", "Ursus Cooler~18 lei", "Peroni~22 lei", "Cidru~20 lei"]],
  ["COCKTAILS", ["Aperol Spritz~35", "Cuba Libre~32", "Gin Tonic~34", "Mojito~35"]],
  ["SHOTS", ["Jägermeister~18", "Tequila~18", "Vodka~15", "Pălincă~15"]],
  ["SOFT", ["Apă plată~8", "Cola~12", "Energizant~15", "Limonadă~15"]],
];
/** masă înaltă de bistro cu scaune înalte în jur */
function bistro(K, x, z, n = 3) {
  const S = mats();
  K.cyl(x, 0, z, 0.25, 0.03, 8, S.black);
  K.cyl(x, 0.03, z, 0.035, 1.02, 5, S.alu, 0.035, false);
  K.cyl(x, 1.05, z, 0.36, 0.04, 10, S.white);
  for (let i = 0; i < n; i++) {
    const a = (i / n) * TAU + x, sx = x + Math.cos(a) * 0.62, sz = z + Math.sin(a) * 0.62;
    K.cyl(sx, 0, sz, 0.03, 0.74, 4, S.black, 0.03, false);
    K.cyl(sx, 0.74, sz, 0.18, 0.05, 8, S.woodL);
  }
}
export function makeBar(spec) {
  const g = new THREE.Group(); g.position.set(spec.x, 0, spec.z); g.rotation.y = facingRot(spec.facing || 0);
  const S = mats(), K = kit(), w = spec.w || 14, hw = w / 2, light = spec.light || "#ffb45a";
  const body = lam(spec.body || "#2a2420"), r = rng(Math.abs(Math.round(spec.x * 7 + spec.z * 13)) + 1);
  // platforma de lemn
  K.box(0, 0.1, 0.4, w + 1.2, 0.2, 7.4, S.woodD);
  // containerul din spate: pereți, rafturi luminate cu sticle, frigidere, butoaie
  K.box(0, 1.65, -2.45, w, 3.1, 0.3, body);
  for (const sx of [-1, 1]) K.box(sx * (hw - 0.15), 1.65, -0.9, 0.3, 3.1, 3.1, body);
  K.box(0, 1.6, -2.28, w - 0.6, 2.8, 0.04, lam("#3b3531"));
  const bottles = [lam("#2f5a2a"), lam("#7a5420")];
  for (const y of [1.6, 2.2]) {
    K.box(0, y, -2.12, w - 2.6, 0.04, 0.3, S.alu);
    K.box(0, y - 0.03, -2.0, w - 2.6, 0.03, 0.03, glow(light, 0.6));
    for (let x = -hw + 1.5; x < hw - 1.5; x += 0.26) K.box(x, y + 0.17, -2.12, 0.08, 0.3, 0.08, bottles[(r() * 2) | 0]);
  }
  for (const sx of [-1, 1]) {
    K.box(sx * (hw - 0.85), 1.05, -1.95, 0.8, 2.1, 0.6, S.white);
    K.box(sx * (hw - 0.85), 1.1, -1.64, 0.66, 1.75, 0.02, glow("#d6ecff", 0.5));
  }
  K.box(0, 0.5, -1.65, w - 3, 1.0, 0.6, S.dark);
  for (let i = 0; i < Math.floor((w - 4) / 0.5); i++) K.cyl(-hw + 2.2 + i * 0.5, 0, -0.95, 0.2, 0.6, 8, S.alu);
  // tejgheaua: panou frontal, blat de lemn, bandă LED, robineți de bere
  K.box(0, 0.58, 1.95, w - 0.4, 1.0, 0.5, lam(spec.front || "#1d1f23"));
  K.box(0, 1.12, 1.9, w - 0.2, 0.08, 0.8, S.woodL);
  K.box(0, 1.03, 2.25, w - 0.5, 0.05, 0.03, glow(light, 1.2));
  for (let x = -hw + 1.2; x <= hw - 1.2; x += 1.6) {
    K.box(x, 1.36, 1.72, 0.55, 0.4, 0.12, S.alu);
    for (const e of [-1, 0, 1]) K.box(x + e * 0.16, 1.62, 1.78, 0.04, 0.14, 0.04, S.black);
  }
  // copertina albă în vârfuri (pagode) pe stâlpi, cu firma deasupra frontului
  const n = Math.max(1, Math.round((w + 1) / 6)), mw = (w + 1.2) / n;
  for (let i = 0; i < n; i++) pagoda(K, -((w + 1.2) / 2) + mw * (i + 0.5), 0.4, mw, 7.2, 3.5, 1.5, S.fabric);
  const uv = boardSlot((spec.sign || "BAR").toUpperCase(), [], "#101216", spec.signCol || "#ffffff", light);
  const sw = Math.min(w * 0.6, 7), sy = 4.25, sz = 4.15;
  K.box(0, sy, sz - 0.06, sw + 0.2, sw / 2 + 0.2, 0.1, S.black);
  K.plane(atlasMat(), 0, sy, sz, sw, sw / 2, uv);
  for (const e of [-1, 1]) K.beam([e * sw * 0.35, 3.4, sz - 0.1], [e * sw * 0.35, sy - sw / 4, sz - 0.1], 0.06, S.alu);
  // meniurile de pe peretele din spate
  const nm = Math.min(3, Math.max(2, Math.round(w / 5)));
  for (let i = 0; i < nm; i++) {
    const [tt, ll] = MENUS[(i + ((r() * 4) | 0)) % MENUS.length];
    K.plane(atlasMat(), (i - (nm - 1) / 2) * (w / nm), 2.9, -2.25, 1.6, 0.8, boardSlot(tt, ll, "#15171b", "#f2efe6", light));
  }
  // în față: mese înalte, scaune, un coș de gunoi
  for (const [x, z] of [[-hw * 0.6, 5.6], [0, 6.4], [hw * 0.6, 5.6]]) bistro(K, x + (r() - 0.5), z + (r() - 0.5));
  K.cyl(hw + 0.9, 0, 3.6, 0.32, 0.95, 8, lam("#2d5a3a"));
  K.build(g);
  return g;
}

export function makeFoodRow(spec) {
  const g = new THREE.Group(); g.position.set(spec.x, 0, spec.z); g.rotation.y = facingRot(spec.facing || 0);
  const S = mats(), K = kit();
  const n = spec.n || 8, gap = 9.5, cols = ["#3b2a2a", "#2a3340", "#3a3424", "#28362c", "#3a2c3d", "#30302f"];
  const names = ["BURGER", "PIZZA", "LANGOȘI", "KÜRTŐS", "SHAORMA", "TACOS", "CLĂTITE", "GELATO"];
  const lightPts = [];
  for (let i = 0; i < n; i++) {
    const x = (i - (n - 1) / 2) * gap, bm = lam(cols[i % cols.length]);
    K.box(x, 0.45, 0, 6.6, 0.4, 2.2, S.black);
    for (const [wx, wz] of [[-2.2, -1.05], [-2.2, 1.05], [2.0, -1.05], [2.0, 1.05], [3.9, -1.05], [3.9, 1.05]]) { K.at(x + wx, 0.45, wz, 0, Math.PI / 2); K.cyl(0, -0.14, 0, 0.45, 0.28, 10, S.rubber); K.pop(); }
    K.box(x, 2.15, 0, 6.4, 2.7, 2.5, bm);
    K.box(x, 3.55, 0, 6.5, 0.1, 2.6, S.white);
    K.box(x + 3.95, 1.45, 0, 1.6, 2.1, 2.4, lam("#202326"));
    K.box(x + 4.76, 2.0, 0, 0.02, 0.8, 2.0, S.glass);
    K.plane(glow(["#ffcf8a", "#ffd9a0", "#ffe9c4"][i % 3], 1.3), x - 0.4, 2.25, 1.26, 3.6, 1.1);
    K.box(x - 0.4, 1.65, 1.45, 3.8, 0.06, 0.45, S.alu);
    K.at(x - 0.4, 2.85, 1.26, 0, -1.1); K.box(0, 0, 0.7, 4.0, 0.06, 1.4, lam(["#7a2131", "#1f4f7a", "#7a5a1f", "#23663f"][i % 4])); K.pop();
    K.plane(atlasMat(), x - 2.75, 2.3, 1.27, 1.1, 0.55, boardSlot(names[i % names.length], [], "#111", "#fff", "#ffb000"));
    K.box(x, 3.95, 0, 3.4, 0.7, 0.12, S.black);
    K.plane(atlasMat(), x, 3.95, 0.07, 3.2, 0.6, boardSlot(names[i % names.length], [], "#111", "#fff", "#ffb000"));
    for (let k = 0; k < 9; k++) { const u = k / 8; lightPts.push(x - 4.7 + u * 9.5, 4.6 - Math.sin(u * Math.PI) * 0.8, 4.2); }
    if (i % 2 === 0) { K.box(x, 0.72, 6, 2.2, 0.06, 0.7, S.wood); for (const e of [-1, 1]) K.box(x, 0.45, 6 + e * 0.65, 2.2, 0.05, 0.28, S.wood); }
  }
  addBulbs(g, lightPts, "#ffd28a", 0.26);
  K.build(g);
  return g;
}

export function makeToilets(spec) {
  const g = new THREE.Group(); g.position.set(spec.x, 0, spec.z); g.rotation.y = facingRot(spec.facing || 0);
  const S = mats(), K = kit(), n = spec.n || 12, r = rng(Math.abs(Math.round(spec.x * 3 + spec.z)) + 7);
  const body = lam("#1f4f8f"), door = lam("#2b62a6"), roof = lam("#cfd3d8"), acc = lam("#2f6b3e");
  const occ = glow("#ff4040", 0.7), free = glow("#40ff70", 0.6);
  // două rânduri spate în spate, ușile spre exterior
  for (let row = 0; row < 2; row++) for (let i = 0; i < n; i++) {
    const x = (i - (n - 1) / 2) * 1.32, z = 1.4 + (row ? -0.64 : 0.64), special = i === n - 1;
    K.at(x, 0, z, row ? Math.PI : 0);
    K.box(0, 0.08, 0, 1.22, 0.16, 1.22, S.dark);
    K.box(0, 1.22, 0, 1.14, 2.1, 1.14, special ? acc : body);
    K.box(0, 2.33, 0, 1.24, 0.14, 1.24, roof);
    K.box(0, 2.45, 0, 0.86, 0.12, 0.86, roof);
    K.box(0, 1.17, 0.585, 0.88, 1.92, 0.04, special ? acc : door);
    K.box(0.32, 1.12, 0.615, 0.05, 0.16, 0.04, S.alu);
    K.box(0.32, 1.42, 0.61, 0.1, 0.05, 0.02, r() < 0.45 ? occ : free);
    K.box(0, 2.02, 0.6, 0.5, 0.12, 0.02, S.grille);
    K.cyl(-0.38, 2.4, -0.38, 0.05, 0.45, 5, S.black);
    K.pop();
  }
  // chiuvetele de la capete
  const ex = (n - 1) / 2 * 1.32 + 1.5;
  for (const sx of [-1, 1]) {
    K.box(sx * ex, 0.45, 1.4, 0.75, 0.9, 1.5, S.white);
    for (const e of [-1, 1]) K.box(sx * ex, 0.93, 1.4 + e * 0.38, 0.55, 0.06, 0.5, S.steelD);
    K.box(sx * ex, 1.25, 1.4, 0.5, 0.6, 1.2, lam("#e6e8ea"));
  }
  // stâlp cu panoul WC și lampa de deasupra ușilor
  K.cyl(-ex - 1.2, 0, 1.4, 0.06, 3.4, 6, S.steelD);
  const wc = boardSlot("WC", [], "#0f2f5f", "#ffffff", "#ffffff");
  K.plane(atlasMat(), -ex - 1.2, 3.1, 1.48, 1.2, 0.6, wc); K.plane(atlasMat(), -ex - 1.2, 3.1, 1.32, 1.2, 0.6, wc, Math.PI);
  for (const e of [-1, 1]) K.box(0, 2.26, 1.4 + e * 1.27, n * 1.32 - 0.4, 0.06, 0.06, glow("#cfe6ff", 0.8));
  K.build(g);
  return g;
}

/** intrarea: portal din grinzi cu banner, culoare cu turnicheți, mese de control, garduri de coadă */
export function makeGate(spec) {
  const g = new THREE.Group(); g.position.set(spec.x, 0, spec.z); g.rotation.y = facingRot(spec.facing || 0);
  const S = mats(), K = kit(), span = spec.w || 26, h = 8, col = spec.col || "#ff3d9a", lanes = spec.lanes || 10;
  for (const sx of [-1, 1]) {
    truss(K, [sx * span / 2, 0.3, 0], [sx * span / 2, h, 0], 0.52, S.steel);
    K.box(sx * span / 2, 0.15, 0, 1.8, 0.3, 1.8, S.concrete);
    K.box(sx * span / 2, h - 0.6, 0.5, 0.4, 0.3, 0.4, S.black);
  }
  truss(K, [-span / 2 - 0.4, h, 0], [span / 2 + 0.4, h, 0], 0.52, S.steel);
  // bannerul: textul festivalului pe fața dinspre public, „BINE AȚI VENIT” pe interior
  const bw = span * 0.8, bh = bw / 8;
  K.box(0, h - 0.4 - bh / 2, 0, bw + 0.3, bh + 0.3, 0.2, S.black);
  K.plane(atlasMat(), 0, h - 0.4 - bh / 2, 0.11, bw, bh, wideSlot(spec.text || "BEACH, PLEASE!", col));
  K.plane(atlasMat(), 0, h - 0.4 - bh / 2, -0.11, bw, bh, wideSlot("BINE AȚI VENIT · NIBIRU 2026", col), Math.PI);
  K.box(0, h - 0.4 - bh - 0.25, 0.12, bw, 0.08, 0.04, glow(col, 1.0));
  // culoarele de acces: separatoare, turnicheți cu cititor, brațe
  const lw = (span - 2) / lanes;
  for (let i = 0; i <= lanes; i++) {
    const x = -span / 2 + 1 + i * lw;
    for (const y of [0.5, 1.0]) K.beam([x, y, -2.6], [x, y, 2.6], 0.05, S.alu);
    for (const zz of [-2.6, 0, 2.6]) K.beam([x, 0, zz], [x, 1.02, zz], 0.06, S.alu);
    if (i < lanes) {
      K.box(x + 0.22, 0.5, 0, 0.3, 1.0, 0.8, S.alu);
      K.box(x + 0.22, 1.03, 0.2, 0.22, 0.06, 0.22, glow("#5dff8a", 0.6));
      for (let k = 0; k < 3; k++) { const a = (k / 3) * TAU; K.beam([x + 0.38, 0.9, 0], [x + 0.38 + Math.cos(a) * 0.05 + 0.45, 0.9 + Math.sin(a) * 0.3, Math.sin(a) * 0.05], 0.035, S.steel); }
    }
  }
  // mese de control al bagajelor (în interior) și garduri de coadă (în exterior)
  for (let i = 0; i < 4; i++) { const x = (i - 1.5) * (span / 4.5); K.box(x, 0.45, -5.5, 2.2, 0.9, 0.8, S.white); K.box(x, 0.92, -5.5, 2.3, 0.04, 0.9, S.steelD); }
  for (let i = 0; i <= lanes; i += 2) { const x = -span / 2 + 1 + i * lw; rackLine(K, [x, 3], [x, 14], 6); }
  rackLine(K, [-span / 2 - 1, 3], [-span / 2 - 1, 16], 6); rackLine(K, [span / 2 + 1, 3], [span / 2 + 1, 16], 6);
  K.build(g);
  return g;
}
/** banner lat (1024×128) în atlas: textul alb pe fundal închis, dungă colorată */
export function wideSlot(text, col) {
  return atlasSlot("w|" + text + col, (g, w, h) => {
    g.fillStyle = "#0f0d16"; g.fillRect(0, 0, w, h);
    g.fillStyle = col; g.fillRect(0, h - 10, w, 10); g.fillRect(0, 0, w, 6);
    g.fillStyle = "#ffffff"; g.textAlign = "center"; g.textBaseline = "middle"; g.font = font(900, 80);
    g.fillText(text, w / 2, h / 2, w - 60);
  }, 4);
}

/** stâlpi de iluminat (în top) + petele de lumină de pe sol (în ground), de-a lungul aleilor */
export function makeLightPoles(paths, step = 34) {
  const pts = [];
  for (const p of paths) for (let i = 0; i < p.length - 1; i++) {
    const [ax, az] = p[i], [bx, bz] = p[i + 1], L = Math.hypot(bx - ax, bz - az);
    for (let s = step / 2; s < L; s += step) pts.push([ax + (bx - ax) * s / L, az + (bz - az) * s / L]);
  }
  const pole = new THREE.CylinderGeometry(0.12, 0.16, 7, 5); pole.translate(0, 3.5, 0);
  const pm = new THREE.InstancedMesh(pole, lam("#2a2e33"), pts.length);
  const pool = new THREE.PlaneGeometry(20, 20); pool.rotateX(-Math.PI / 2);
  const poolMat = new THREE.MeshBasicMaterial({
    map: radialTexture([[0, "rgba(255,200,140,.32)"], [0.5, "rgba(255,170,100,.07)"], [1, "rgba(0,0,0,0)"]]),
    transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending, toneMapped: false, fog: false,
  });
  const pl = new THREE.InstancedMesh(pool, poolMat, pts.length); pl.renderOrder = 8;
  const heads = [];
  const M = new THREE.Matrix4();
  pts.forEach(([x, z], i) => { M.makeTranslation(x, 0, z); pm.setMatrixAt(i, M); M.makeTranslation(x, 0.2, z); pl.setMatrixAt(i, M); heads.push(x, 7.1, z); });
  addBulbs(null, heads, "#ffd9a8", 0.4);
  return { top: pm, ground: pl };
}

// ================= SOLUL FESTIVALULUI: suprafața, conturul, gardul =================
export function makeVenueGround(poly, accent, fillCol) {
  const ground = new THREE.Group(), top = new THREE.Group();
  const fill = [];
  fillPoly(poly, 0, fill);
  const gm = new THREE.Mesh(geom(fill), new THREE.MeshBasicMaterial({ color: C(fillCol), transparent: true, opacity: 0.9, depthWrite: false, depthTest: false, side: THREE.DoubleSide, fog: false }));
  gm.renderOrder = 1; ground.add(gm);
  const ring = [...poly, poly[0]];
  const edge = [];
  ribbon(ring, 2.2, 0, edge, false);
  const em = new THREE.Mesh(geom(edge), new THREE.MeshBasicMaterial({ color: nightColor(accent, 0.25, 0.75), depthWrite: false, depthTest: false, toneMapped: false, side: THREE.DoubleSide, fog: false }));
  em.renderOrder = 6; em.position.y = 0.4; ground.add(em);
  // gardul: panouri întunecate semitransparente + bara de sus
  const wall = [];
  for (let i = 0; i < ring.length - 1; i++) {
    const [ax, az] = ring[i], [bx, bz] = ring[i + 1];
    wall.push(ax, 0, az, bx, 0, bz, bx, 2.4, bz, ax, 0, az, bx, 2.4, bz, ax, 2.4, az);
  }
  top.add(new THREE.Mesh(geom(wall), new THREE.MeshBasicMaterial({ color: C("#0a0d10"), transparent: true, opacity: 0.78, side: THREE.DoubleSide, depthWrite: false, fog: false })));
  const tl = [];
  for (const p of ring) tl.push(p[0], 2.45, p[1]);
  top.add(new THREE.Line(geom(tl), new THREE.LineBasicMaterial({ color: nightColor(accent, 0.25, 0.65), transparent: true, opacity: 0.7, fog: false })));
  return { ground, top };
}

/** zonă plată pe sol (parcare, camping) */
export function makeZone(poly, color, opacity, order) {
  const fill = [];
  fillPoly(poly, 0, fill);
  const m = new THREE.Mesh(geom(fill), new THREE.MeshBasicMaterial({ color: C(color), transparent: true, opacity, depthWrite: false, depthTest: false, side: THREE.DoubleSide, fog: false }));
  m.renderOrder = order;
  return m;
}

// ================= CAMPING: corturi colorate, unele cu felinare =================
export function makeTents(poly, opts = {}) {
  const r = rng(opts.seed || 3), b = bbox(poly), pts = [];
  const A = Math.abs(polyArea(poly)), N = Math.min(opts.max || 4000, Math.round(A / (opts.per || 10)));
  for (let tries = 0; pts.length < N && tries < N * 5; tries++) {
    const x = b.x0 + r() * (b.x1 - b.x0), z = b.z0 + r() * (b.z1 - b.z0);
    if (pip(x, z, poly)) pts.push([x, z]);
  }
  const geo = new THREE.SphereGeometry(1, 7, 3, 0, TAU, 0, Math.PI / 2);
  const mesh = new THREE.InstancedMesh(geo, new THREE.MeshLambertMaterial({ flatShading: true, fog: false }), pts.length);
  const cols = ["#2d4f86", "#8a2f45", "#2f7550", "#9a7a2e", "#563f8a", "#6d737b", "#2c6f7a", "#8a4a2a"];
  const M = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), v = new THREE.Vector3(), c = new THREE.Color(), up = new THREE.Vector3(0, 1, 0);
  const lan = [];
  pts.forEach(([x, z], i) => {
    const R = 1.2 + r() * 0.9;
    q.setFromAxisAngle(up, r() * TAU);
    s.set(R * (1.2 + r() * 0.4), R * (0.8 + r() * 0.3), R);
    v.set(x, 0, z); M.compose(v, q, s); mesh.setMatrixAt(i, M);
    c.set(cols[(r() * cols.length) | 0]).multiplyScalar(0.5 + r() * 0.3); mesh.setColorAt(i, c);
    if (r() < 0.12) lan.push(x + (r() - 0.5) * 3, 1.4 + r() * 0.6, z + (r() - 0.5) * 3);
  });
  addBulbs(null, lan, "#ffc77a", 0.32);
  return { mesh, count: pts.length };
}

// ================= PARCAREA: mașini pe rânduri =================
export function makeCars(poly, opts = {}) {
  const r = rng(opts.seed || 9), b = bbox(poly);
  const ang = opts.angle || 0, ca = Math.cos(ang), sa = Math.sin(ang);
  const cx = (b.x0 + b.x1) / 2, cz = (b.z0 + b.z1) / 2, half = Math.hypot(b.x1 - b.x0, b.z1 - b.z0) / 2;
  const pts = [];
  for (let u = -half; u < half; u += 2.7) for (let v = -half; v < half; v += 6.2) {
    if (Math.abs(((v / 6.2) | 0) % 3) === 2) continue; // culoar
    const x = cx + u * ca - v * sa, z = cz + u * sa + v * ca;
    if (pip(x, z, poly) && r() < (opts.fill || 0.82)) pts.push([x, z]);
  }
  const body = new THREE.BoxGeometry(1.85, 0.9, 4.3); body.translate(0, 0.65, 0);
  const cab = new THREE.BoxGeometry(1.6, 0.6, 2.2); cab.translate(0, 1.38, -0.2);
  const geo = mergeGeometries([body, cab]);
  const mesh = new THREE.InstancedMesh(geo, new THREE.MeshLambertMaterial({ fog: false }), pts.length);
  const cols = ["#d8dbe0", "#2b2f36", "#5b6068", "#8a1f26", "#1f3f6e", "#e8e6df", "#3b4a3a", "#6b5a3a"];
  const M = new THREE.Matrix4(), q = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), -ang + (r() < 0.5 ? 0 : Math.PI)), one = new THREE.Vector3(1, 1, 1), v = new THREE.Vector3(), c = new THREE.Color();
  pts.forEach(([x, z], i) => { v.set(x, 0, z); M.compose(v, q, one); mesh.setMatrixAt(i, M); c.set(cols[(r() * cols.length) | 0]).multiplyScalar(0.45); mesh.setColorAt(i, c); });
  return mesh;
}
