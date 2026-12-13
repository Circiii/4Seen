// Detaliile care fac locul recognoscibil (portat din bp3d/src/extras.js): portalurile scenei principale, pasarela,
// golden circle, palmierii, domurile, terenurile, patinoarul, parcul de distracții, turnul Lidl, tirolienele,
// Dinner in the Sky, Hype Play, VIP, spitalul, heliportul, autobuzele și artificiile (instanțe, nu Points).
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import {
  ledMaterial, ledGeo, logoTexture, signMesh, facingRot, lam, glow, addBulbs, kit, truss, mats, cladMat, atlasMat, boardSlot, atlasSlot,
  mojoLine, rackLine, pagoda, stairs, railing,
} from "./festival.js";
import { rng, TAU, canvasTex, nightColor, animated, font } from "./util.js";

const C = h => new THREE.Color(h);

// ---------- scena principală 2026: portaluri placate (print gri cu frunze) în V, cu ecrane, neon și schelă în spate ----------
export function dressMainStage(st) {
  const g = st.group, pal = st.spec.pal, w = st.spec.w, d = st.spec.d;
  const S = mats(), K = kit(), clad = cladMat(), neon = glow(pal[0], 1.0), led = st.led;
  for (const sx of [-1, 1]) for (let k = 0; k < 5; k++) {
    const s = 10.5, h = 21 - k * 2.2, px = sx * (w * 0.5 + 4 + k * 10.2), pz = -3 - k * 6.2, ry = -sx * 0.52;
    K.at(px, 0, pz, ry);
    // cadrul exterior: doi stâlpi, buiandrug, soclu
    for (const e of [-1, 1]) {
      K.box(e * (s / 2 - 1.1), h / 2, 0, 2.2, h, 2.2, clad);
      K.box(e * (s / 2 - 1.1), 0.3, 0, 2.8, 0.6, 2.8, S.concrete);
      K.box(e * (s / 2 - 2.25), h / 2 - 0.6, 1.14, 0.1, h - 3.4, 0.08, neon);
    }
    K.box(0, h - 1.1, 0, s, 2.2, 2.2, clad);
    // colțuri teșite în interiorul cadrului (ca la portalurile reale)
    for (const e of [-1, 1]) { K.at(e * (s / 2 - 2.55), h - 2.55, 0.2, 0, 0, e * Math.PI / 4); K.box(0, 0, 0, 1.4, 1.4, 1.8, clad); K.pop(); }
    K.box(0, h - 2.25, 1.14, s - 4.4, 0.1, 0.08, neon);
    K.box(0, h + 0.05, 1.0, s, 0.1, 0.08, neon);
    K.box(0, 1.2, 0.5, s - 4.4, 2.4, 0.4, clad);
    // cadrul interior, retras, mai scund
    const hi = h * 0.78;
    for (const e of [-1, 1]) K.box(e * (s / 2 - 2.8), hi / 2, -2.4, 1.1, hi, 1.1, clad);
    K.box(0, hi - 0.55, -2.4, s - 4.5, 1.1, 1.1, clad);
    // ecranul vertical din portal (primul portal: IMAG cu artistul)
    const lw = (s - 4.4) * 0.78, lh = Math.min(h * 0.5, hi - 4.6);
    const m = new THREE.Mesh(ledGeo(lw, lh, k === 0 ? 2 : 1, k * 1.3 + (sx > 0 ? 7 : 0), 7), led);
    const ly = 2.6 + lh / 2 + 0.4, c = Math.cos(ry), sn = Math.sin(ry);
    m.position.set(px + sn * 0.2, ly, pz + c * 0.2); m.rotation.y = ry; g.add(m);
    K.box(0, ly, -0.1, lw + 0.5, lh + 0.5, 0.4, S.black);
    // schela din spate: montanți, longrine, diagonale
    const zb = -4.6, cols = 5;
    for (let i = 0; i <= cols; i++) { const x = -s / 2 + 0.4 + i * (s - 0.8) / cols; K.beam([x, 0, zb], [x, h - 1.4, zb], 0.07, S.steelD); }
    for (let y = 2; y < h - 1; y += 2) {
      K.beam([-s / 2 + 0.4, y, zb], [s / 2 - 0.4, y, zb], 0.06, S.steelD);
      for (const e of [-1, 1]) K.beam([e * (s / 2 - 1.1), y, -1.1], [e * (s / 2 - 0.4), y, zb], 0.05, S.steelD);
    }
    for (let i = 0; i < cols; i++) for (let y = 0; y < h - 3; y += 4) {
      const x0 = -s / 2 + 0.4 + i * (s - 0.8) / cols, x1 = x0 + (s - 0.8) / cols;
      K.beam([i % 2 ? x0 : x1, y, zb], [i % 2 ? x1 : x0, y + 4, zb], 0.05, S.steelD);
    }
    // capete mobile pe buiandrug (fără fascicule: doar corpurile)
    for (let i = 0; i < 4; i++) { K.box(-s / 2 + 1.6 + i * (s - 3.2) / 3, h + 0.35, 0.3, 0.45, 0.5, 0.45, S.black); }
    K.pop();
  }
  // pasarela spre scena B: podea, margini LED subțiri, gard mojo pe ambele părți
  const z0 = d / 2, z1 = d / 2 + 42;
  K.box(0, 0.75, (z0 + z1) / 2, 4, 1.5, z1 - z0, lam("#16191d"));
  K.box(0, 1.5, (z0 + z1) / 2, 4.02, 0.04, z1 - z0, S.deck);
  for (const e of [-1, 1]) K.box(e * 2.0, 1.45, (z0 + z1) / 2, 0.06, 0.08, z1 - z0, glow(pal[0], 0.8));
  mojoLine(K, [-3.6, z0 + 4], [-3.6, z1 + 1]);
  mojoLine(K, [3.6, z1 + 1], [3.6, z0 + 4]);
  const bz = d / 2 + 46;
  K.cyl(0, 0, bz, 5.6, 1.5, 32, lam("#16191d"));
  K.cyl(0, 1.5, bz, 5.5, 0.03, 32, S.deck);
  const bring = new THREE.Mesh(new THREE.TorusGeometry(5.6, 0.1, 4, 48), glow(pal[1], 1.1)); bring.rotation.x = -Math.PI / 2; bring.position.set(0, 1.5, bz); g.add(bring);
  for (let i = 0; i < 8; i++) {
    const a0 = (i / 8) * TAU + 0.2, a1 = ((i + 1) / 8) * TAU + 0.2;
    if (i === 6) continue;
    mojoLine(K, [Math.cos(a1) * 8.5, bz + Math.sin(a1) * 8.5], [Math.cos(a0) * 8.5, bz + Math.sin(a0) * 8.5]);
  }
  // golden circle: trapez de garduri mobile, de la lățimea scenei până la ~30 m spre FOH
  const gz = d / 2 + 4, gd = 52, w1 = 72, w2 = 30;
  rackLine(K, [-w1 / 2, gz], [-w2 / 2, gz + gd]);
  rackLine(K, [-w2 / 2, gz + gd], [w2 / 2, gz + gd]);
  rackLine(K, [w2 / 2, gz + gd], [w1 / 2, gz]);
  // turnuri de lumină în public (doar structura, platforma și corpurile; fără fascicule)
  for (const [x, z] of [[-55, gz + 30], [55, gz + 30]]) {
    K.box(x, 0.4, z, 3.2, 0.8, 3.2, S.concrete);
    truss(K, [x, 0.8, z], [x, 16, z], 0.76, S.steel);
    K.box(x, 16.2, z, 2.6, 0.2, 2.6, S.deck);
    railing(K, x, 16.3, z, 2.5, 2.5);
    for (let i = 0; i < 4; i++) K.box(x - 0.9 + i * 0.6, 15.6, z + 1.1, 0.4, 0.5, 0.4, S.black);
  }
  K.build(g);
  st.gc = { w: w1, w2, d: gd, z0: gz };
}

// ---------- palmieri ----------
export function makePalms(points, seed = 4) {
  const r = rng(seed);
  const trunk = new THREE.CylinderGeometry(0.18, 0.3, 9, 5); trunk.translate(0, 4.5, 0);
  const leaves = [];
  for (let i = 0; i < 8; i++) { const l = new THREE.BoxGeometry(0.5, 0.08, 4.2); l.translate(0, 0, 2.1); l.rotateX(0.45); l.rotateY((i / 8) * TAU); l.translate(0, 9, 0); leaves.push(l); }
  const crown = mergeGeometries(leaves);
  const N = points.length, tm = new THREE.InstancedMesh(trunk, lam("#3b3026"), N), cm = new THREE.InstancedMesh(crown, lam("#1f4a2c"), N);
  const M = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), v = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0);
  points.forEach(([x, z], i) => { const k = 0.8 + r() * 0.5; q.setFromAxisAngle(up, r() * TAU); s.set(k, k, k); v.set(x, 0, z); M.compose(v, q, s); tm.setMatrixAt(i, M); cm.setMatrixAt(i, M); });
  const g = new THREE.Group(); g.add(tm, cm);
  return g;
}

// ---------- dom geodezic: bare de oțel + membrană colorată translucidă, tăiate la nivelul solului ----------
export function makeDome(x, z, r = 9, col = "#e23cff") {
  const g = new THREE.Group(); g.position.set(x, 0, z);
  const S = mats(), K = kit(), cy = r * 0.35, ky = 0.95;
  const geo = new THREE.IcosahedronGeometry(r, r > 6 ? 2 : 1), p = geo.attributes.position;
  const V = i => [p.getX(i), p.getY(i) * ky + cy, p.getZ(i)];
  const cut = (a, b) => { const t = a[1] / (a[1] - b[1]); return [a[0] + (b[0] - a[0]) * t, 0, a[2] + (b[2] - a[2]) * t]; };
  const seen = new Set(), t = Math.max(0.06, r * 0.013), shellM = new THREE.MeshBasicMaterial({ color: nightColor(col, 0.2, 0.3), transparent: true, opacity: 0.4, depthWrite: false, side: THREE.DoubleSide, fog: false });
  for (let i = 0; i < p.count; i += 3) {
    const tri = [V(i), V(i + 1), V(i + 2)];
    if (tri.every(v => v[1] >= -0.01)) K.tri(shellM, tri[0], tri[1], tri[2]);
    for (let e = 0; e < 3; e++) {
      let a = tri[e], b = tri[(e + 1) % 3];
      const key = [a, b].map(v => v.map(n => n.toFixed(2)).join(",")).sort().join("|");
      if (seen.has(key)) continue;
      seen.add(key);
      if (a[1] < 0 && b[1] < 0) continue;
      if (a[1] < 0) a = cut(a, b); else if (b[1] < 0) b = cut(b, a);
      K.beam(a, b, t, S.white);
    }
  }
  const rg = Math.sqrt(Math.max(1, r * r - (cy / ky) * (cy / ky)));
  K.at(0, 0.15, 0, 0, Math.PI / 2); K.geo(new THREE.TorusGeometry(rg, Math.max(0.15, r * 0.025), 4, 48), S.concrete); K.pop();
  K.box(0, 1.2, rg - 0.2, Math.max(2, r * 0.3), 2.4, 1.2, S.black);
  K.build(g);
  return g;
}

// ---------- terenuri de sport (sol) ----------
export function makeCourt(x, z, w, d, rot, col = "#1f5fbf", lines = "#ffffff") {
  const c = document.createElement("canvas"); c.width = 256; c.height = 128;
  const t = c.getContext("2d"); t.fillStyle = col; t.fillRect(0, 0, 256, 128); t.strokeStyle = lines; t.lineWidth = 3;
  t.strokeRect(8, 8, 240, 112); t.beginPath(); t.moveTo(128, 8); t.lineTo(128, 120); t.stroke(); t.beginPath(); t.arc(128, 64, 18, 0, TAU); t.stroke();
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshBasicMaterial({ map: canvasTex(c), color: C("#5f6873"), depthWrite: false, depthTest: false, fog: false }));
  m.rotation.set(-Math.PI / 2, 0, rot); m.position.set(x, 0.2, z); m.renderOrder = 7;
  return m;
}

// ---------- roller rink: podeaua în ground, mantinela și inelele de neon în top ----------
export function makeRink(x, z) {
  const floor = new THREE.Mesh(new THREE.CircleGeometry(13, 48), new THREE.MeshBasicMaterial({ color: C("#1e1024"), depthWrite: false, depthTest: false, fog: false }));
  floor.rotation.x = -Math.PI / 2; floor.position.set(x, 0.15, z); floor.renderOrder = 7;
  const g = new THREE.Group(); g.position.set(x, 0, z);
  const S = mats(), K = kit();
  K.cyl(0, 0, 0, 13, 1.0, 64, lam("#d9dde2", { side: THREE.DoubleSide }), 13, false);
  K.cyl(0, 1.0, 0, 13.1, 0.08, 64, S.alu, 13.1, false);
  K.box(15.5, 1.3, 4, 4, 2.6, 3, lam("#3a2347"));
  K.plane(atlasMat(), 15.5, 2.1, 5.55, 2.4, 1.2, boardSlot("ROLLER", ["Patine~gratuit", "Cască~inclusă"], "#1a0f24", "#ffffff", "#ff4fd8"));
  K.build(g);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(13, 0.14, 4, 64), glow("#ff4fd8", 1.2)); ring.rotation.x = -Math.PI / 2; ring.position.y = 1.1; g.add(ring);
  const ring2 = new THREE.Mesh(new THREE.TorusGeometry(6, 0.1, 4, 48), glow("#36e2ff", 1.1)); ring2.rotation.x = -Math.PI / 2; ring2.position.y = 0.3; g.add(ring2);
  return { ground: floor, top: g };
}

// ---------- parcul de distracții: carusel și turn de cădere liberă (leagănele: star flyer-ul din bpmore) ----------
export function makePark(x, z) {
  const g = new THREE.Group(); g.position.set(x, 0, z);
  const S = mats();
  // carusel: platforma, coloana, stâlpi cu căluți, acoperiș conic cu volan
  const car = new THREE.Group(); car.position.set(22, 0, 8);
  const KC = kit(), roofA = lam("#7a2a5a"), roofB = lam("#e8e0d0"), gold = lam("#c9a24a");
  KC.cyl(0, 0, 0, 7.4, 0.9, 32, lam("#2b2230"), 7.0);
  KC.cyl(0, 0.9, 0, 7.0, 0.05, 32, S.woodL);
  KC.cyl(0, 0.9, 0, 1.2, 4.2, 12, gold);
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * TAU, sx = Math.cos(a), sz = Math.sin(a);
    KC.quad(i % 2 ? roofA : roofB, [sx * 8, 5.1, sz * 8], [Math.cos(a + TAU / 16) * 8, 5.1, Math.sin(a + TAU / 16) * 8], [0, 8, 0], [0, 8, 0], [0, 0, 1, 1], [sx, 1, sz]);
    KC.box(sx * 7.9, 4.8, sz * 7.9, 3.2, 0.6, 0.08, i % 2 ? roofA : roofB, -a + Math.PI / 2);
    for (const rr of [4.2, 6.1]) {
      const b = a + (rr > 5 ? 0.2 : 0), px = Math.cos(b) * rr, pz = Math.sin(b) * rr;
      KC.beam([px, 0.9, pz], [px, 5.1, pz], 0.07, gold);
      KC.box(px, 2.0 + (i % 3) * 0.25, pz, 0.35, 0.6, 1.3, i % 2 ? S.white : lam("#5a3a2a"), -b);
    }
  }
  KC.build(car);
  const bulbs = [];
  for (let i = 0; i < 48; i++) { const a = (i / 48) * TAU; bulbs.push(22 + Math.cos(a) * 8, 5.0, 8 + Math.sin(a) * 8); }
  addBulbs(g, bulbs, "#ffd28a", 0.3); // inelul e simetric: becurile pot sta pe loc cât caruselul se rotește
  g.add(animated(car));
  // turn de cădere liberă: grindă înaltă, inel de scaune care urcă și cade
  const K = kit();
  K.box(-6, 0.4, 22, 6, 0.8, 6, S.concrete);
  truss(K, [-6, 0.8, 22], [-6, 42, 22], 2.4, S.steel);
  K.box(-6, 42.5, 22, 3, 1, 3, S.white);
  railing(K, -6, 0.8, 22, 5.6, 5.6, 0);
  K.build(g);
  const ringM = new THREE.Group(); ringM.position.set(-6, 4, 22);
  const KR = kit();
  KR.at(0, 0, 0, 0, Math.PI / 2); KR.geo(new THREE.TorusGeometry(2.9, 0.45, 6, 24), lam("#1f6fbf")); KR.pop();
  for (let i = 0; i < 12; i++) { const a = (i / 12) * TAU; KR.box(Math.cos(a) * 3.4, -0.3, Math.sin(a) * 3.4, 0.7, 0.9, 0.6, S.black, -a + Math.PI / 2); }
  KR.build(ringM);
  g.add(animated(ringM));
  const tip = new THREE.Mesh(new THREE.SphereGeometry(0.7, 8, 6), glow("#ff3d3d", 1.6)); tip.position.set(-6, 43.4, 22); g.add(tip);
  return {
    group: g,
    update(t) {
      car.rotation.y = t * 0.6; car.updateMatrix();
      const k = (t % 14) / 14, y = k < 0.55 ? 4 + (k / 0.55) * 34 : k < 0.62 ? 38 : k < 0.7 ? 38 - ((k - 0.62) / 0.08) ** 2 * 34 : 4;
      ringM.position.y = y; ringM.updateMatrix();
    },
  };
}

// ---------- turnul Lidl cu tiroliene: zăbrele, scări, platformă cu acoperiș ----------
export function makeTower(x, z) {
  const g = new THREE.Group(); g.position.set(x, 0, z);
  const S = mats(), K = kit(), H = 29, a = 2.6, white = lam("#dfe2e6");
  const cs = [[-a, -a], [a, -a], [a, a], [-a, a]];
  for (const [cx, cz] of cs) { K.box(cx, 0.3, cz, 1.2, 0.6, 1.2, S.concrete); K.beam([cx, 0, cz], [cx, H, cz], 0.32, white); }
  for (let y = 0; y < H; y += 3.2) for (let f = 0; f < 4; f++) {
    const [ax, az] = cs[f], [bx, bz] = cs[(f + 1) % 4];
    K.beam([ax, y + 3.2, az], [bx, y + 3.2, bz], 0.16, white);
    K.beam([ax, y, az], [bx, y + 3.2, bz], 0.1, white); K.beam([bx, y, bz], [ax, y + 3.2, az], 0.1, white);
  }
  // scara în zigzag, în interior
  for (let y = 0, i = 0; y < H - 2; y += 3.2, i++) {
    const s = i % 2 ? 1 : -1;
    K.at(0, y + 1.6, 0, 0, s * Math.atan2(3.2, 4)); K.box(0, 0, 0, 1.1, 0.08, 5.1, S.steelD); K.pop();
    K.box(0, y + 3.2, s * 2.3, 1.3, 0.1, 1.2, S.steelD);
  }
  K.box(0, H, 0, 8, 0.5, 8, lam("#16306b"));
  railing(K, 0, H + 0.25, 0, 7.8, 7.8);
  for (const [cx, cz] of cs) K.beam([cx * 1.4, H, cz * 1.4], [cx * 1.4, H + 3.2, cz * 1.4], 0.12, S.alu);
  pagoda(K, 0, 0, 8.4, 8.4, H + 3.2, 1.3, lam("#0050aa"), 0, false);
  K.box(0, 25, 0, a * 2 + 0.6, 3, a * 2 + 0.6, lam("#0050aa"));
  K.box(0, 26.65, 0, a * 2 + 0.7, 0.3, a * 2 + 0.7, glow("#ffe600", 1.0));
  const uv = atlasSlot("lidl", (c, w, h) => {
    c.fillStyle = "#0050aa"; c.fillRect(0, 0, w, h);
    c.fillStyle = "#ffe600"; c.beginPath(); c.arc(w / 2, h / 2, h * 0.44, 0, TAU); c.fill();
    c.strokeStyle = "#e60a14"; c.lineWidth = 5; c.stroke();
    c.fillStyle = "#0050aa"; c.font = font(900, 40); c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("LIDL", w / 2, h / 2 + 2);
  });
  for (let i = 0; i < 4; i++) { K.at(0, 25, 0, (i * Math.PI) / 2); K.plane(atlasMat(), 0, 0, a + 0.32, 5.6, 2.8, uv); K.pop(); }
  K.build(g);
  return g;
}

export function makeZips(lines, startH = 29) {
  const g = new THREE.Group(), riders = [];
  for (const [[ax, az], [bx, bz]] of lines) {
    const pts = [];
    for (let i = 0; i <= 24; i++) { const u = i / 24; pts.push(new THREE.Vector3(ax + (bx - ax) * u, startH - u * (startH - 4) - Math.sin(u * Math.PI) * 3, az + (bz - az) * u)); }
    const curve = new THREE.CatmullRomCurve3(pts);
    g.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(curve.getPoints(48)), new THREE.LineBasicMaterial({ color: C("#7d858f"), fog: false })));
    const rider = new THREE.Mesh(new THREE.SphereGeometry(0.5, 8, 6), glow("#ffe600", 1.6)); g.add(animated(rider)); riders.push({ rider, curve, off: riders.length * 0.37 });
  }
  return { group: g, update(t) { for (const r of riders) { r.rider.position.copy(r.curve.getPoint(((t * 0.08 + r.off) % 1))); r.rider.updateMatrix(); } } };
}

// ---------- Dinner in the Sky: macara cu braț cu zăbrele și masa suspendată ----------
export function makeDinner(x, z) {
  const g = new THREE.Group(); g.position.set(x, 0, z);
  const S = mats(), K = kit(), yel = lam("#c9a227");
  K.box(-14, 1.4, 0, 10, 1.6, 3.2, yel);
  K.box(-18.2, 2.6, 0, 1.8, 1.6, 3, S.glass);
  for (const [ox, oz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { K.beam([-14 + ox * 3.5, 1.2, oz * 1.5], [-14 + ox * 4.5, 0.2, oz * 3.8], 0.25, yel); K.box(-14 + ox * 4.5, 0.1, oz * 3.8, 1, 0.2, 1, S.steelD); }
  K.box(-12, 3.0, 0, 3.4, 1.6, 3.4, yel);
  truss(K, [-12, 3.6, 0], [4, 47, 0], 1.3, yel);
  K.beam([4, 47, 0], [6, 41.3, 0], 0.06, S.steelD);
  // masa: platformă, scaune, balustradă, bucătăria din mijloc
  K.at(6, 40, 0);
  K.box(0, 0, 0, 9, 0.4, 5, S.white);
  K.box(0, 0.65, 0, 6.4, 0.9, 2.2, S.white);
  for (let i = 0; i < 11; i++) for (const e of [-1, 1]) { K.box(-3.75 + i * 0.75, 0.75, e * 1.55, 0.45, 1.1, 0.45, S.black); }
  for (const e of [-1, 1]) K.beam([-4.4, 1.2, e * 2.4], [4.4, 1.2, e * 2.4], 0.06, S.alu);
  for (const [ox, oz] of [[-4.4, -2.4], [4.4, -2.4], [-4.4, 2.4], [4.4, 2.4]]) K.beam([ox, 0.2, oz], [0, 1.3, 0], 0.05, S.steelD);
  K.pop();
  K.build(g);
  const glowT = new THREE.Mesh(new THREE.BoxGeometry(9.3, 0.12, 5.3), glow("#ffd28a", 1.0)); glowT.position.set(6, 39.75, 0); g.add(glowT);
  return g;
}

// ---------- Hype Play: blocul negru cu neon ----------
export function makeHype(x, z) {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = facingRot(20);
  const body = new THREE.Mesh(new THREE.BoxGeometry(40, 8, 48), lam("#0d0e11")); body.position.y = 4; g.add(body);
  const edge = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(40.2, 8.2, 48.2)), new THREE.LineBasicMaterial({ color: nightColor("#e23cff", 0.25, 0.85), toneMapped: false, fog: false }));
  edge.position.y = 4; g.add(edge);
  const m = ledMaterial(["#e23cff", "#3dff57", "#ffffff"], logoTexture("hype", "PLAY"), 0);
  const screen = new THREE.Mesh(ledGeo(22, 8, 0, 3, 4), m); screen.position.set(0, 12.5, 18); g.add(screen);
  const K = kit(), S = mats();
  for (const e of [-1, 1]) truss(K, [e * 10, 8, 17.6], [e * 10, 16.8, 17.6], 0.52, S.steel);
  K.box(0, 12.5, 17.6, 22.6, 8.6, 0.5, S.black);
  K.build(g);
  const dome = makeDome(-12, 18, 4.5, "#3dff57"); dome.position.y = 8; g.add(dome);
  return { group: g, mat: m };
}

// ---------- tribuna VIP: gradene cu scaune, balustrade, terasa de sus cu bar și copertine, ghirlande ----------
export function makeVip(poly) {
  const g = new THREE.Group();
  const [a, b, c, d] = poly;
  const cx = (a[0] + c[0]) / 2, cz = (a[1] + c[1]) / 2;
  const len = Math.hypot(d[0] - a[0], d[1] - a[1]), wid = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const ang = Math.atan2(d[0] - a[0], d[1] - a[1]);
  const inner = new THREE.Group(); inner.position.set(cx, 0, cz); inner.rotation.y = ang; g.add(inner);
  const S = mats(), K = kit(), L = len * 0.9, tier = lam("#2a2032"), seat = lam("#6a1f3a"), seatB = lam("#3a2a46");
  const NT = 6, x0 = -wid * 0.5 + 2;
  for (let k = 0; k < NT; k++) {
    const y = 0.5 * (k + 1), x = x0 + k * 1.0;
    K.box(x + 0.5, y / 2, 0, 1.0, y, L, tier);
    for (let zz = -L / 2 + 0.4; zz < L / 2 - 0.3; zz += 0.58) {
      K.box(x + 0.45, y + 0.22, zz, 0.42, 0.06, 0.46, k % 3 === 2 ? seatB : seat);
      K.box(x + 0.68, y + 0.48, zz, 0.05, 0.5, 0.46, k % 3 === 2 ? seatB : seat);
    }
  }
  K.beam([x0, 1.05, -L / 2], [x0, 1.05, L / 2], 0.06, S.alu);
  for (let zz = -L / 2; zz <= L / 2; zz += 2.5) K.beam([x0, 0, zz], [x0, 1.05, zz], 0.05, S.alu);
  for (const e of [-1, 1]) stairs(K, x0 + NT * 0.5, e * (L / 2 + 1.0), 1.6, 0.5 * NT, e > 0 ? -Math.PI / 2 : Math.PI / 2);
  // terasa de sus: podea, balustradă, bar, copertine
  const tx = x0 + NT, tw = wid * 0.5 - (tx - x0) + 2, ty = 0.5 * NT;
  K.box(tx + tw / 2, ty / 2, 0, tw, ty, L, lam("#3a2a46"));
  K.box(tx + tw / 2, ty + 0.02, 0, tw, 0.04, L, S.woodL);
  railing(K, tx + tw / 2, ty, 0, tw, L, 3);
  for (let i = 0; i < 3; i++) {
    const zz = (i - 1) * L * 0.33;
    K.box(tx + tw - 1.4, ty + 0.55, zz, 0.7, 1.1, 6, S.black);
    K.box(tx + tw - 1.4, ty + 1.12, zz, 0.9, 0.06, 6.2, S.woodL);
    K.box(tx + tw - 1.05, ty + 0.9, zz, 0.03, 0.05, 6, glow("#ffc070", 0.9));
    for (let j = -2; j <= 2; j++) bistroVip(K, tx + tw * 0.4, ty, zz + j * 1.8 + 0.9);
  }
  const np = Math.max(1, Math.round(L / 8));
  for (let i = 0; i < np; i++) pagoda(K, tx + tw / 2, -L / 2 + (i + 0.5) * (L / np), tw, L / np, ty + 3.2, 1.2, S.fabricD);
  const pts = [];
  for (let row = 0; row < 7; row++) for (let i = 0; i <= 30; i++) {
    const u = i / 30, zz = (row / 6 - 0.5) * len * 0.9;
    pts.push(x0 - 1 + u * (tx - x0 + 1.5), 7 - Math.sin(u * Math.PI) * 1.6, zz + Math.sin(u * 9 + row) * 0.3);
  }
  addBulbs(inner, pts, "#ffc070", 0.22);
  for (const zz of [-0.45, -0.15, 0.15, 0.45]) for (const xx of [x0 - 1, tx + 0.5]) K.cyl(xx, xx > x0 ? ty : 0, zz * len, 0.12, xx > x0 ? 7.5 - ty : 7.5, 6, S.steelD);
  K.build(inner);
  return g;
}
function bistroVip(K, x, y, z) {
  const S = mats();
  K.cyl(x, y, z, 0.04, 1.05, 5, S.alu, 0.04, false);
  K.cyl(x, y + 1.05, z, 0.35, 0.04, 10, S.white);
}

// ---------- spitalul de campanie: cort cu pereți, ferestre, acoperiș în două ape, cruci roșii, ambulanțe ----------
function crossSlot() {
  return atlasSlot("crucea", (c, w, h) => {
    c.fillStyle = "#f4f4f2"; c.fillRect(0, 0, w, h);
    c.fillStyle = "#d61f2c"; const s = h * 0.78, t = s / 3, x = w / 2, y = h / 2;
    c.fillRect(x - t / 2, y - s / 2, t, s); c.fillRect(x - s / 2, y - t / 2, s, t);
  });
}
function ambulance(K, x, z, ry) {
  const S = mats();
  K.at(x, 0, z, ry);
  K.box(0, 1.55, -0.6, 2.1, 2.3, 4.2, S.white);
  K.box(0, 1.15, 2.1, 2.0, 1.5, 1.4, S.white);
  K.box(0, 1.55, 2.82, 1.8, 0.7, 0.04, S.glass);
  for (const e of [-1, 1]) K.box(e * 1.06, 1.0, -0.2, 0.02, 0.3, 5.6, S.red);
  K.box(0, 2.78, 1.2, 1.4, 0.16, 0.3, glow("#3d6bff", 1.1));
  for (const [wx, wz] of [[-1, -1.8], [1, -1.8], [-1, 1.9], [1, 1.9]]) { K.at(wx * 0.95, 0.4, wz, 0, 0, Math.PI / 2); K.cyl(0, -0.13, 0, 0.4, 0.26, 10, S.rubber); K.pop(); }
  K.pop();
}
export function makeHospital(x, z) {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = facingRot(105);
  const S = mats(), K = kit(), W = 22, D = 34, H = 3.6, R = 2.6, wall = lam("#d8dade"), roof = lam("#c8cbd0");
  K.box(0, 0.15, 0, W + 1, 0.3, D + 1, S.woodD);
  K.box(0, H / 2 + 0.3, 0, W, H, D, wall);
  for (const e of [-1, 1]) for (let i = 0; i < 7; i++) K.box(e * (W / 2 + 0.02), 2.4, -D / 2 + 2.5 + i * (D - 5) / 6, 0.04, 0.9, 2.2, glow("#cfe2ff", 0.45));
  // acoperișul în două ape, cu frontoane
  const y0 = H + 0.3;
  for (const e of [-1, 1]) K.quad(roof, [e * (W / 2 + 0.4), y0 - 0.2, D / 2 + 0.3], [e * (W / 2 + 0.4), y0 - 0.2, -D / 2 - 0.3], [0, y0 + R, -D / 2 - 0.3], [0, y0 + R, D / 2 + 0.3], [0, 0, D, W / 2], [e, 1, 0]);
  for (const e of [-1, 1]) K.tri(wall, [-W / 2, y0, e * D / 2], [W / 2, y0, e * D / 2], [0, y0 + R - 0.1, e * D / 2], [0, 0, e]);
  // cruci: pe ambele pante și pe fronton
  const cu = crossSlot();
  for (const e of [-1, 1]) { K.at(e * W * 0.25, y0 + R / 2 - 0.05, 0, e * Math.PI / 2, -Math.atan2(W / 2, R)); K.plane(atlasMat(), 0, 0, 0, 8, 4, cu); K.pop(); }
  K.plane(atlasMat(), 0, y0 + 0.9, D / 2 + 0.03, 3.6, 1.8, cu);
  K.plane(atlasMat(), 0, 2.0, D / 2 + 0.03, 3.6, 1.8, boardSlot("PUNCT MEDICAL", [], "#ffffff", "#c81e28", "#c81e28"));
  pagoda(K, 0, D / 2 + 2.6, 6, 4.4, 2.8, 1.0, S.fabric);
  for (const e of [-1, 1]) ambulance(K, e * 5.5, D / 2 + 7.5, Math.PI + e * 0.15);
  K.box(-W / 2 - 2.5, 1.0, -D / 2 + 3, 2, 2, 3.6, lam("#3d5a3a"));
  K.box(-W / 2 - 2.5, 0.6, -D / 2 + 7, 1.4, 1.2, 2.2, S.white);
  K.build(g);
  return g;
}

// ---------- heliport (placa în ground) + elicopter detaliat, lumini de margine, mânecă de vânt (în top) ----------
export function makeHeliport(x, z) {
  const c = document.createElement("canvas"); c.width = c.height = 256; const t = c.getContext("2d");
  t.fillStyle = "#1c2026"; t.beginPath(); t.arc(128, 128, 126, 0, TAU); t.fill(); t.strokeStyle = "#cfcfcf"; t.lineWidth = 8; t.beginPath(); t.arc(128, 128, 100, 0, TAU); t.stroke();
  t.fillStyle = "#cfcfcf"; t.font = font(900, 120); t.textAlign = "center"; t.textBaseline = "middle"; t.fillText("H", 128, 134);
  const pad = new THREE.Mesh(new THREE.CircleGeometry(14, 40), new THREE.MeshBasicMaterial({ map: canvasTex(c), transparent: true, depthWrite: false, depthTest: false, fog: false }));
  pad.rotation.x = -Math.PI / 2; pad.position.set(x, 0.2, z); pad.renderOrder = 7;
  const g = new THREE.Group(); g.position.set(x, 0, z);
  const S = mats(), K = kit();
  for (let i = 0; i < 16; i++) { const a = (i / 16) * TAU; K.box(Math.cos(a) * 14.4, 0.15, Math.sin(a) * 14.4, 0.3, 0.3, 0.3, glow(i % 2 ? "#ffd27a" : "#6fff9a", 0.9)); }
  K.cyl(18, 0, -10, 0.06, 6, 5, S.steelD);
  K.at(18, 5.7, -10, 0.8, 0, Math.PI / 2 - 0.25); K.cyl(0, 0, 0, 0.35, 2.4, 8, lam("#ff6a1a"), 0.12, false); K.pop();
  K.build(g);
  // elicopterul: fuzelaj, carlingă, coadă, deriva, patine
  const heli = new THREE.Group(); heli.rotation.y = 0.6;
  const KH = kit(), body = lam("#e8e8ec"), acc = lam("#e23cff");
  KH.at(0, 1.9, 0, 0, 0, 0); KH.geo(new THREE.SphereGeometry(1.6, 14, 10).scale(0.95, 0.85, 1.9), body); KH.pop();
  KH.at(0, 2.0, 1.6); KH.geo(new THREE.SphereGeometry(1.15, 12, 8, 0, TAU, 0, Math.PI / 2).rotateX(Math.PI / 2).scale(1, 0.8, 1.2), S.glass); KH.pop();
  KH.beam([0, 2.2, -2.4], [0, 2.6, -8], 0.45, body);
  KH.box(0, 3.2, -7.8, 0.12, 1.6, 1.2, acc);
  KH.box(0, 2.6, -7.4, 2.2, 0.08, 0.7, body);
  KH.box(0, 1.7, 0, 1.94, 0.14, 4.0, acc);
  for (const e of [-1, 1]) {
    KH.beam([e * 1.1, 0.2, -1.6], [e * 1.1, 0.2, 2.2], 0.12, S.steelD);
    KH.beam([e * 1.1, 0.2, -0.9], [e * 0.6, 1.1, -0.7], 0.08, S.steelD); KH.beam([e * 1.1, 0.2, 1.2], [e * 0.6, 1.1, 1.0], 0.08, S.steelD);
  }
  KH.cyl(0, 3.2, 0, 0.3, 0.5, 8, S.steelD);
  KH.build(heli);
  const rotor = new THREE.Group(); rotor.position.y = 3.75;
  const KRo = kit(); KRo.box(0, 0, 0, 11, 0.06, 0.32, S.rubber); KRo.box(0, 0, 0, 0.32, 0.06, 11, S.rubber); KRo.build(rotor);
  heli.add(animated(rotor));
  const tr = new THREE.Mesh(new THREE.BoxGeometry(0.06, 1.6, 0.18), S.rubber); tr.position.set(0.15, 3.2, -7.9); heli.add(animated(tr));
  const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.2, 6, 4), glow("#ff2d3d", 2)); beacon.position.y = 4.0; heli.add(animated(beacon));
  g.add(heli);
  return { ground: pad, group: g, update(tt) { rotor.rotation.y = tt * 0.6; rotor.updateMatrix(); tr.rotation.x = tt * 3; tr.updateMatrix(); beacon.visible = (tt * 1.2) % 1 < 0.15; } };
}

// ---------- autobuzele de transfer: caroserie, geamuri, parbriz, roți, firmă de destinație ----------
export function makeBuses(x, z, rot = 0.7) {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = rot;
  const S = mats(), K = kit(), body = lam("#e9ebee"), dark = lam("#14161a");
  for (let i = 0; i < 4; i++) {
    K.at(i * 5.5, 0, i % 2 ? 4 : 0);
    K.box(0, 0.75, 0, 2.55, 0.9, 12, dark);
    K.box(0, 2.0, 0, 2.55, 1.6, 12, body);
    K.box(0, 3.0, 0, 2.5, 0.4, 11.9, body);
    K.box(0, 3.25, -1.5, 1.6, 0.2, 3, S.alu);
    for (const e of [-1, 1]) {
      K.box(e * 1.285, 2.3, -0.4, 0.02, 1.0, 10.4, S.glass);
      K.box(e * 1.29, 2.3, -0.4, 0.02, 0.9, 10.2, glow("#bfe3ff", 0.35));
      K.box(e * 1.29, 1.1, 0, 0.02, 0.18, 12, glow("#3dff57", 0.7));
      K.box(e * 1.4, 2.4, 5.9, 0.1, 0.4, 0.06, S.black);
    }
    K.box(0, 2.1, 6.01, 2.3, 1.5, 0.02, S.glass);
    K.box(0, 3.0, 6.02, 1.8, 0.28, 0.02, glow("#ffb000", 0.9));
    K.box(0, 3.0, -6.01, 2.3, 0.5, 0.02, S.black);
    for (const e of [-1, 1]) K.box(e * 0.95, 0.9, 6.02, 0.3, 0.15, 0.02, glow("#fff4d6", 1.0));
    for (const [wx, wz] of [[-1, -4], [1, -4], [-1, -2.8], [1, -2.8], [-1, 4.3], [1, 4.3]]) { K.at(wx * 1.12, 0.5, wz, 0, 0, Math.PI / 2); K.cyl(0, -0.16, 0, 0.5, 0.32, 10, S.rubber); K.pop(); }
    K.pop();
  }
  K.build(g);
  return g;
}

// ---------- artificii deasupra scenei principale: doar la drop, rare (o explozie la ~2–3 s), instanțe mici ----------
export function makeFireworks() {
  const P = 140, NB = 3, r = rng(21);
  const dirs = [];
  for (let i = 0; i < P; i++) {
    const u = r() * 2 - 1, a = r() * TAU, s = Math.sqrt(1 - u * u), sp = 0.75 + r() * 0.25;
    dirs.push(new THREE.Vector3(Math.cos(a) * s * sp, u * sp, Math.sin(a) * s * sp));
  }
  const geo = new THREE.OctahedronGeometry(0.55, 0);
  const grp = new THREE.Group();
  const bursts = [];
  for (let b = 0; b < NB; b++) {
    const m = new THREE.InstancedMesh(geo, new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false, fog: false }), P);
    for (let i = 0; i < P; i++) m.setColorAt(i, new THREE.Color(0));
    m.visible = false;
    grp.add(m);
    bursts.push({ m, t0: -99, o: new THREE.Vector3(), col: new THREE.Color(), R: 30 });
  }
  animated(grp);
  const M = new THREE.Matrix4(), p = new THREE.Vector3(), q = new THREE.Quaternion(), s = new THREE.Vector3(), c = new THREE.Color(), white = new THREE.Color(0.9, 0.9, 0.9);
  let next = 0, k = 0;
  return {
    group: grp,
    update(t, drop, origin, pal) {
      if (drop > 0.5 && t > next) {
        const b = bursts[k++ % NB];
        b.t0 = t;
        b.o.set(origin.x + (Math.random() - 0.5) * 60, origin.y + 35 + Math.random() * 25, origin.z + (Math.random() - 0.5) * 30);
        b.col.copy(pal[(Math.random() * pal.length) | 0]);
        b.R = 22 + Math.random() * 14;
        next = t + 2 + Math.random();
      }
      for (const b of bursts) {
        const tt = t - b.t0, alive = tt >= 0 && tt < 2.6;
        b.m.visible = alive;
        if (!alive) continue;
        const kk = 1 - Math.exp(-tt * 2.2), A = Math.max(0, 1 - tt / 2.6);
        for (let i = 0; i < P; i++) {
          const d = dirs[i];
          p.set(b.o.x + d.x * b.R * kk, b.o.y + d.y * b.R * kk - 4.5 * tt * tt, b.o.z + d.z * b.R * kk);
          const sc = 0.4 + A * 0.8;
          s.set(sc, sc, sc);
          M.compose(p, q, s); b.m.setMatrixAt(i, M);
          const tw = 0.6 + 0.4 * Math.sin(i * 7.3 + tt * 30);
          c.copy(i % 7 === 0 ? white : b.col).multiplyScalar(A * tw * 0.8);
          b.m.setColorAt(i, c);
        }
        b.m.instanceMatrix.needsUpdate = true;
        b.m.instanceColor.needsUpdate = true;
      }
    },
  };
}

/** ghirlande de becuri între stâlpi, de-a lungul unei alei */
export function makeStringLights(paths, color = "#ffcf7a") {
  const pts = [];
  for (const p of paths) for (let i = 0; i < p.length - 1; i++) {
    const [ax, az] = p[i], [bx, bz] = p[i + 1], L = Math.hypot(bx - ax, bz - az), n = Math.max(2, Math.round(L / 16));
    for (let k = 0; k < n; k++) {
      const x0 = ax + (bx - ax) * k / n, z0 = az + (bz - az) * k / n, x1 = ax + (bx - ax) * (k + 1) / n, z1 = az + (bz - az) * (k + 1) / n;
      for (let j = 0; j < 12; j++) { const u = j / 12; pts.push(x0 + (x1 - x0) * u, 6 - Math.sin(u * Math.PI) * 1.6, z0 + (z1 - z0) * u); }
    }
  }
  addBulbs(null, pts, color, 0.22);
}
