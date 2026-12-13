// Detaliile care fac locul recognoscibil (portat din bp3d/src/extras.js): scena principală în V din cuburi LED,
// pasarela, golden circle, palmierii, domurile, terenurile, patinoarul, parcul de distracții, turnul Lidl, tirolienele,
// Dinner in the Sky, Hype Play, VIP, spitalul, heliportul, autobuzele și artificiile (instanțe, nu Points).
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { ledMaterial, logoTexture, signMesh, facingRot, lam, glow, makeBeam, trussMat, addBulbs } from "./festival.js";
import { rng, TAU, canvasTex, nightColor, animated, font } from "./util.js";

const C = h => new THREE.Color(h);
function tbox(w, h, d) {
  const g = new THREE.BoxGeometry(w, h, d), uv = g.attributes.uv, n = Math.max(1, Math.round(Math.max(w, h, d) / Math.min(w, h, d)));
  for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * (h >= w && h >= d ? 1 : n), uv.getY(i) * (h >= w && h >= d ? n : 1));
  return new THREE.Mesh(g, trussMat("#8d949c"));
}

// ---------- scena principală 2026: cuburi de schele cu fețe LED, în V, plus pasarela și golden circle ----------
export function dressMainStage(st) {
  const g = st.group, pal = st.spec.pal, w = st.spec.w, d = st.spec.d;
  const logo = logoTexture("BEACH, PLEASE!");
  for (const sx of [-1, 1]) for (let k = 0; k < 5; k++) {
    const s = 10.5, h = 21 - k * 2.2;
    const cube = new THREE.Group();
    const frame = tbox(s, h, s); frame.position.y = h / 2; cube.add(frame);
    const m = ledMaterial([pal[(k + (sx > 0 ? 1 : 0)) % 3], pal[(k + 1) % 3], pal[2]], logo, 1);
    m.uniforms.uRes.value.set(36, Math.round(h * 3));
    const face = new THREE.Mesh(new THREE.PlaneGeometry(s - 1.2, h - 1.6), m); face.position.set(0, h / 2, s / 2 + 0.05); cube.add(face);
    st.screens.push(m);
    const cap = new THREE.Mesh(new THREE.BoxGeometry(s, 0.25, s), glow(pal[k % 2], 1.2)); cap.position.y = h + 0.1; cube.add(cap);
    cube.position.set(sx * (w * 0.5 + 4 + k * 10.2), 0, -3 - k * 6.2);
    cube.rotation.y = -sx * 0.52;
    g.add(cube);
    // proiector doar pe cuburile 0 și 2 de fiecare parte (4 fascicule; total scena mare = 8)
    if (k === 0 || k === 2) {
      const piv = new THREE.Object3D(); piv.position.set(cube.position.x, h + 0.8, cube.position.z + 2);
      const b = makeBeam(pal[k % 3], 170, 5.5); piv.add(b); g.add(animated(piv));
      st.beams.push({ piv, mat: b.material, top: true, k: k + (sx > 0 ? 5 : 0), n: 10, phase: k * 1.3 + sx });
    }
  }
  // pasarela + scena B în mijlocul publicului
  const run = new THREE.Mesh(new THREE.BoxGeometry(4, 1.5, 42), lam("#16191d")); run.position.set(0, 0.75, d / 2 + 21); g.add(run);
  const runLed = new THREE.Mesh(new THREE.BoxGeometry(4.1, 0.12, 42), glow(pal[0], 1.0)); runLed.position.set(0, 1.52, d / 2 + 21); g.add(runLed);
  const bst = new THREE.Mesh(new THREE.BoxGeometry(11, 1.5, 11), lam("#16191d")); bst.position.set(0, 0.75, d / 2 + 46); g.add(bst);
  const bring = new THREE.Mesh(new THREE.TorusGeometry(5.6, 0.12, 4, 48), glow(pal[1], 1.4)); bring.rotation.x = -Math.PI / 2; bring.position.set(0, 1.55, d / 2 + 46); g.add(bring);
  // golden circle: gardul din fața scenei
  const gw = 96, gd = 70, gz = d / 2 + 4;
  const fence = [];
  for (const [a, b] of [[[-gw / 2, gz], [-gw / 2, gz + gd]], [[-gw / 2, gz + gd], [gw / 2, gz + gd]], [[gw / 2, gz + gd], [gw / 2, gz]]]) {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), bx = new THREE.BoxGeometry(0.3, 1.2, L);
    bx.rotateY(Math.atan2(b[0] - a[0], b[1] - a[1])); bx.translate((a[0] + b[0]) / 2, 0.6, (a[1] + b[1]) / 2); fence.push(bx);
  }
  g.add(new THREE.Mesh(mergeGeometries(fence), lam("#7c838b")));
  // turnuri de lumină în public (fără fascicule: doar structura și un cap de proiector)
  for (const [x, z] of [[-30, gz + gd + 30], [30, gz + gd + 30], [-55, gz + 30], [55, gz + 30]]) {
    const t = tbox(2.2, 16, 2.2); t.position.set(x, 8, z); g.add(t);
    const head = new THREE.Mesh(new THREE.BoxGeometry(1.4, 1, 1.4), lam("#0b0c0e")); head.position.set(x, 16.5, z); g.add(head);
  }
  st.gc = { w: gw, d: gd, z0: gz };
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

// ---------- dom geodezic luminos ----------
export function makeDome(x, z, r = 9, col = "#e23cff") {
  const g = new THREE.Group(); g.position.set(x, 0, z);
  const geo = new THREE.IcosahedronGeometry(r, 1);
  const shell = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: nightColor(col, 0.2, 0.22), transparent: true, opacity: 0.55, depthWrite: false, side: THREE.DoubleSide, fog: false }));
  const edges = new THREE.LineSegments(new THREE.EdgesGeometry(geo), new THREE.LineBasicMaterial({ color: nightColor(col, 0.2, 0.85), toneMapped: false, fog: false }));
  for (const o of [shell, edges]) { o.position.y = r * 0.35; o.scale.y = 0.95; g.add(o); }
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

// ---------- roller rink: podeaua în ground, inelele de neon în top ----------
export function makeRink(x, z) {
  const floor = new THREE.Mesh(new THREE.CircleGeometry(13, 48), new THREE.MeshBasicMaterial({ color: C("#1e1024"), depthWrite: false, depthTest: false, fog: false }));
  floor.rotation.x = -Math.PI / 2; floor.position.set(x, 0.15, z); floor.renderOrder = 7;
  const g = new THREE.Group(); g.position.set(x, 0, z);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(13, 0.18, 4, 64), glow("#ff4fd8", 1.4)); ring.rotation.x = -Math.PI / 2; ring.position.y = 1; g.add(ring);
  const ring2 = new THREE.Mesh(new THREE.TorusGeometry(6, 0.12, 4, 48), glow("#36e2ff", 1.3)); ring2.rotation.x = -Math.PI / 2; ring2.position.y = 0.3; g.add(ring2);
  return { ground: floor, top: g };
}

// ---------- parcul de distracții: carusel, turn de cădere liberă, leagăne ----------
export function makePark(x, z) {
  const g = new THREE.Group(); g.position.set(x, 0, z);
  // carusel
  const car = new THREE.Group(); car.position.set(22, 0, 8);
  const base = new THREE.Mesh(new THREE.CylinderGeometry(7, 7.4, 1, 24), lam("#2b2230")); base.position.y = 0.5; car.add(base);
  const roof = new THREE.Mesh(new THREE.ConeGeometry(8, 3.6, 24), lam("#7a2a5a")); roof.position.y = 6.2; car.add(roof);
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.6, 5, 8), glow("#ffd28a", 1.1)); pole.position.y = 3.2; car.add(pole);
  const bulbs = [];
  for (let i = 0; i < 48; i++) { const a = (i / 48) * TAU; bulbs.push(22 + Math.cos(a) * 8, 4.4, 8 + Math.sin(a) * 8); }
  addBulbs(g, bulbs, "#ffd28a", 0.3); // inelul e simetric: becurile pot sta pe loc cât caruselul se rotește
  g.add(animated(car));
  // turn de cădere liberă
  const tower = new THREE.Group(); tower.position.set(-6, 0, 22);
  const shaft = tbox(2.4, 42, 2.4); shaft.position.y = 21; tower.add(shaft);
  const ringM = new THREE.Mesh(new THREE.TorusGeometry(2.8, 0.5, 6, 24), glow("#36e2ff", 1.3)); ringM.rotation.x = Math.PI / 2; tower.add(animated(ringM));
  const tip = new THREE.Mesh(new THREE.SphereGeometry(0.7, 8, 6), glow("#ff3d3d", 1.6)); tip.position.y = 42.5; tower.add(tip);
  g.add(tower);
  // leagăne rotative
  const sw = new THREE.Group(); sw.position.set(-20, 0, -6);
  const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.7, 1, 16, 8), lam("#cfd3d8")); mast.position.y = 8; sw.add(mast);
  const top = new THREE.Group(); top.position.y = 16;
  const disc = new THREE.Mesh(new THREE.CylinderGeometry(6, 6, 0.8, 24), glow("#ff8a3d", 0.9)); top.add(disc);
  const chairs = new THREE.InstancedMesh(new THREE.BoxGeometry(0.6, 0.6, 0.6), lam("#e8e3d8"), 16); top.add(chairs);
  sw.add(animated(top));
  g.add(sw);
  const M = new THREE.Matrix4();
  return {
    group: g,
    update(t) {
      car.rotation.y = t * 0.6; car.updateMatrix();
      const k = (t % 14) / 14, y = k < 0.55 ? 4 + (k / 0.55) * 34 : k < 0.62 ? 38 : k < 0.7 ? 38 - ((k - 0.62) / 0.08) ** 2 * 34 : 4;
      ringM.position.y = y; ringM.updateMatrix();
      top.rotation.y = t * 1.1; top.updateMatrix();
      const tilt = 0.55 + Math.sin(t * 0.3) * 0.1, R = 6 + Math.sin(tilt) * 6;
      for (let i = 0; i < 16; i++) { const a = (i / 16) * TAU; M.makeTranslation(Math.cos(a) * R, -Math.cos(tilt) * 6, Math.sin(a) * R); chairs.setMatrixAt(i, M); }
      chairs.instanceMatrix.needsUpdate = true;
    },
  };
}

// ---------- turnul Lidl cu tiroliene ----------
export function makeTower(x, z) {
  const g = new THREE.Group(); g.position.set(x, 0, z);
  const t = tbox(5, 30, 5); t.position.y = 15; g.add(t);
  const deck = new THREE.Mesh(new THREE.BoxGeometry(7, 0.6, 7), lam("#16306b")); deck.position.y = 30; g.add(deck);
  const band = new THREE.Mesh(new THREE.BoxGeometry(5.4, 3, 5.4), lam("#0050aa")); band.position.y = 25; g.add(band);
  const y = new THREE.Mesh(new THREE.BoxGeometry(5.5, 0.5, 5.5), glow("#ffe600", 1.4)); y.position.y = 26.8; g.add(y);
  const s = signMesh("LIDL", 2.2, "#ffe600", 0.95, 900); s.position.set(0, 25, 2.75); g.add(s);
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

// ---------- Dinner in the Sky: macara cu masa suspendată ----------
export function makeDinner(x, z) {
  const g = new THREE.Group(); g.position.set(x, 0, z);
  const boom = tbox(1.8, 52, 1.8); boom.position.set(-8, 24, 0); boom.rotation.z = -0.32; g.add(boom);
  const base = new THREE.Mesh(new THREE.BoxGeometry(8, 2.5, 5), lam("#c9a227")); base.position.set(-14, 1.25, 0); g.add(base);
  const table = new THREE.Group(); table.position.set(6, 40, 0);
  const plat = new THREE.Mesh(new THREE.BoxGeometry(9, 0.5, 5), lam("#e8e6e0")); table.add(plat);
  const glowT = new THREE.Mesh(new THREE.BoxGeometry(9.3, 0.15, 5.3), glow("#ffd28a", 1.4)); glowT.position.y = -0.35; table.add(glowT);
  const cable = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 8, 4), lam("#888888")); cable.position.y = 4; table.add(cable);
  g.add(table);
  return g;
}

// ---------- Hype Play: blocul negru cu neon ----------
export function makeHype(x, z) {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = facingRot(20);
  const body = new THREE.Mesh(new THREE.BoxGeometry(40, 8, 48), lam("#0d0e11")); body.position.y = 4; g.add(body);
  const edge = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(40.2, 8.2, 48.2)), new THREE.LineBasicMaterial({ color: nightColor("#e23cff", 0.25, 0.85), toneMapped: false, fog: false }));
  edge.position.y = 4; g.add(edge);
  const m = ledMaterial(["#e23cff", "#3dff57", "#ffffff"], logoTexture("hype", "PLAY"), 0);
  m.uniforms.uRes.value.set(96, 40);
  const screen = new THREE.Mesh(new THREE.PlaneGeometry(22, 8), m); screen.position.set(0, 12.5, 18); g.add(screen);
  const leg = tbox(1.4, 8.5, 1.4); leg.position.set(0, 4.25, 18); g.add(leg);
  const dome = makeDome(-12, 18, 4.5, "#3dff57"); dome.position.y = 8; g.add(dome);
  return { group: g, mat: m };
}

// ---------- tribuna VIP cu ghirlande de becuri ----------
export function makeVip(poly) {
  const g = new THREE.Group();
  const [a, b, c, d] = poly;
  const cx = (a[0] + c[0]) / 2, cz = (a[1] + c[1]) / 2;
  const len = Math.hypot(d[0] - a[0], d[1] - a[1]), wid = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const ang = Math.atan2(d[0] - a[0], d[1] - a[1]);
  const inner = new THREE.Group(); inner.position.set(cx, 0, cz); inner.rotation.y = ang; g.add(inner);
  for (let k = 0; k < 4; k++) { const s = new THREE.Mesh(new THREE.BoxGeometry(wid * (0.55 - k * 0.1), 1 + k * 1.1, len * 0.92), lam("#2a2032")); s.position.set(-wid * 0.2 + k * wid * 0.05 - wid * 0.05, (1 + k * 1.1) / 2, 0); inner.add(s); }
  const deck = new THREE.Mesh(new THREE.BoxGeometry(wid * 0.4, 1.1, len * 0.92), lam("#3a2a46")); deck.position.set(wid * 0.25, 0.55, 0); inner.add(deck);
  const pts = [];
  for (let row = 0; row < 7; row++) for (let i = 0; i <= 30; i++) {
    const u = i / 30, zz = (row / 6 - 0.5) * len * 0.9;
    pts.push((u - 0.5) * wid * 1.1, 7 - Math.sin(u * Math.PI) * 2.2, zz + Math.sin(u * 9 + row) * 0.3);
  }
  addBulbs(inner, pts, "#ffc070", 0.24);
  for (const zz of [-0.45, -0.15, 0.15, 0.45]) for (const xx of [-0.55, 0.55]) { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 7.5, 5), lam("#30343a")); p.position.set(xx * wid, 3.75, zz * len); inner.add(p); }
  return g;
}

// ---------- spitalul de campanie ----------
export function makeHospital(x, z) {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = facingRot(105);
  const tent = new THREE.Mesh(new THREE.BoxGeometry(22, 4, 34), lam("#d8dade")); tent.position.y = 2; g.add(tent);
  const roof = new THREE.Mesh(new THREE.CylinderGeometry(12, 12, 34, 3, 1), lam("#c8cbd0")); roof.rotation.x = Math.PI / 2; roof.rotation.y = Math.PI / 2; roof.scale.set(1, 1, 0.22); roof.position.y = 4.6; g.add(roof);
  const cross = signMesh("+", 5, "#ff2d3d", 0.9, 900); cross.rotation.x = -Math.PI / 2; cross.position.set(0, 7.4, 0); g.add(cross);
  return g;
}

// ---------- heliport (placa în ground) + elicopter (în top) ----------
export function makeHeliport(x, z) {
  const c = document.createElement("canvas"); c.width = c.height = 256; const t = c.getContext("2d");
  t.fillStyle = "#1c2026"; t.beginPath(); t.arc(128, 128, 126, 0, TAU); t.fill(); t.strokeStyle = "#cfcfcf"; t.lineWidth = 8; t.beginPath(); t.arc(128, 128, 100, 0, TAU); t.stroke();
  t.fillStyle = "#cfcfcf"; t.font = font(900, 120); t.textAlign = "center"; t.textBaseline = "middle"; t.fillText("H", 128, 134);
  const pad = new THREE.Mesh(new THREE.CircleGeometry(14, 40), new THREE.MeshBasicMaterial({ map: canvasTex(c), transparent: true, depthWrite: false, depthTest: false, fog: false }));
  pad.rotation.x = -Math.PI / 2; pad.position.set(x, 0.2, z); pad.renderOrder = 7;
  const g = new THREE.Group(); g.position.set(x, 0, z);
  const heli = new THREE.Group();
  const body = new THREE.Mesh(new THREE.SphereGeometry(1.6, 12, 8), lam("#e8e8ec")); body.scale.set(1, 0.9, 2.1); body.position.y = 1.8; heli.add(body);
  const tail = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.5, 6), lam("#e23cff")); tail.position.set(0, 2.2, -5); heli.add(tail);
  const rotor = new THREE.Mesh(new THREE.BoxGeometry(11, 0.08, 0.35), lam("#222222")); rotor.position.y = 3.4; heli.add(animated(rotor));
  const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.2, 6, 4), glow("#ff2d3d", 2)); beacon.position.y = 3.6; heli.add(animated(beacon));
  heli.rotation.y = 0.6; g.add(heli);
  return { ground: pad, group: g, update(tt) { rotor.rotation.y = tt * 0.6; rotor.updateMatrix(); beacon.visible = (tt * 1.2) % 1 < 0.15; } };
}

export function makeBuses(x, z, rot = 0.7) {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = rot;
  for (let i = 0; i < 4; i++) {
    const b = new THREE.Group(); b.position.set(i * 5.5, 0, i % 2 ? 4 : 0);
    const body = new THREE.Mesh(new THREE.BoxGeometry(2.6, 3.1, 12), lam("#14161a")); body.position.y = 1.75; b.add(body);
    const win = new THREE.Mesh(new THREE.BoxGeometry(2.65, 0.9, 10.5), glow("#bfe3ff", 0.7)); win.position.y = 2.4; b.add(win);
    const stripe = new THREE.Mesh(new THREE.BoxGeometry(2.66, 0.25, 12.02), glow("#3dff57", 1.1)); stripe.position.y = 1.1; b.add(stripe);
    g.add(b);
  }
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
