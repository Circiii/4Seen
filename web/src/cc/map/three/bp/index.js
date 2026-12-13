// Beach, Please! 2026 — conținutul festivalului din replica bp3d (build() din bp3d/src/main.js), portat pentru
// un strat custom MapLibre. Metri locali (origine lat 43.9643 / lon 28.6431, x = est, z = sud, y = sus).
// Fără baza OSM, cer, mare, etichete, trasee, mulțime, tren și post-procesare: gazda le are pe ale ei.
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import * as F from "./festival.js";
import * as X from "./extras.js";
import { VENUE, NODES, EDGES, STAGES, SPOTS, EXPERIENCES, FACILITIES, AREAS, GEO_CAMPING, GEO_VENUE_PARKING } from "./data.js";
import { pip, rng, TAU, ribbon, geom, nightColor, animated } from "./util.js";

const C = h => new THREE.Color(h);

/** copaci de foioase (perdeaua de pe marginea incintei) */
function treeMesh(points, seed = 5) {
  const r = rng(seed);
  const crownG = new THREE.IcosahedronGeometry(1, 1); crownG.translate(0, 2.3, 0);
  const trunkG = new THREE.CylinderGeometry(0.12, 0.18, 2, 5); trunkG.translate(0, 1, 0);
  const crown = new THREE.InstancedMesh(crownG, new THREE.MeshLambertMaterial({ color: C("#ffffff"), flatShading: true, fog: false }), points.length);
  const trunk = new THREE.InstancedMesh(trunkG, F.lam("#5a4636"), points.length);
  const M = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), v = new THREE.Vector3(), c = new THREE.Color(), up = new THREE.Vector3(0, 1, 0);
  points.forEach(([x, z], i) => {
    const k = 1.6 + r() * 1.6;
    q.setFromAxisAngle(up, r() * TAU);
    s.set(k * 1.25, k * (1.1 + r() * 0.35), k * 1.25); v.set(x, 0, z); M.compose(v, q, s); crown.setMatrixAt(i, M);
    s.set(k, k, k); M.compose(v, q, s); trunk.setMatrixAt(i, M);
    c.setHSL(0.26 + r() * 0.08, 0.32 + r() * 0.12, 0.17 + r() * 0.07); crown.setColorAt(i, c);
  });
  const g = new THREE.Group(); g.add(crown, trunk);
  return g;
}

/** unește plasele statice, opace, pe material (gazda primește puține draw call-uri gata făcute) */
function mergeStatic(root) {
  root.updateMatrixWorld(true);
  const inv = new THREE.Matrix4().copy(root.matrixWorld).invert();
  const buckets = new Map(), victims = [];
  const visit = o => {
    if (o.userData.animated) return;
    for (const c of o.children) visit(c);
    if (o === root || !o.isMesh || o.isInstancedMesh || Array.isArray(o.material) || o.material.transparent || !o.visible) return;
    const g = o.geometry;
    if (g.morphAttributes && Object.keys(g.morphAttributes).length) return;
    const m = new THREE.Matrix4().multiplyMatrices(inv, o.matrixWorld);
    if (m.determinant() < 0) return;
    const key = o.material.uuid + "|" + Object.keys(g.attributes).sort().join(",") + "|" + (g.index ? "i" : "n");
    if (!buckets.has(key)) buckets.set(key, { mat: o.material, geos: [] });
    const gg = g.clone(); gg.clearGroups(); gg.applyMatrix4(m);
    buckets.get(key).geos.push(gg);
    victims.push(o);
  };
  visit(root);
  for (const o of victims) o.parent?.remove(o);
  let n = 0;
  for (const { mat, geos } of buckets.values()) {
    const merged = geos.length === 1 ? geos[0] : mergeGeometries(geos, false);
    if (!merged) { for (const gg of geos) root.add(new THREE.Mesh(gg, mat)); n += geos.length; continue; }
    root.add(new THREE.Mesh(merged, mat)); n++;
  }
  return { merged: victims.length, meshes: n };
}

/**
 * @param {{ uTime: {value:number}, uBeat: {value:number}, uCam: {value: THREE.Vector3} }} shared
 */
export function makeBP(shared) {
  F.CTX.shared = shared; F.CTX.U = []; F.CTX.bulbs = [];
  const ground = new THREE.Group(), top = new THREE.Group();
  ground.name = "bp-ground"; top.name = "bp-top";
  const FOOT = [], stages = [], anim = [], ledExtra = [];
  const inVenue = (x, z) => pip(x, z, VENUE);

  // ---------- solul: incinta, parcarea, campingurile, aleile, piațetele ----------
  const vg = F.makeVenueGround(VENUE, "#e23cff", "#18211a");
  ground.add(vg.ground); top.add(vg.top);
  ground.add(F.makeZone(GEO_VENUE_PARKING, "#16181c", 0.8, 1));
  ground.add(F.makeZone(GEO_CAMPING, "#18211a", 0.55, 1));
  ground.add(F.makeZone(AREAS.camping2, "#18211a", 0.55, 1));
  const sand = [], plaza = [], lawnC = [];
  for (const [a, b] of EDGES) ribbon([NODES[a], NODES[b]], 8.5, 0, sand);
  for (const k of ["r1", "r2", "r3", "r4"]) {
    const [x, z] = NODES[k];
    for (let i = 0; i < 28; i++) {
      const a0 = i / 28 * TAU, a1 = (i + 1) / 28 * TAU;
      sand.push(x, 0, z, x + Math.cos(a1) * 13, 0, z + Math.sin(a1) * 13, x + Math.cos(a0) * 13, 0, z + Math.sin(a0) * 13);
      lawnC.push(x, 0, z, x + Math.cos(a1) * 6, 0, z + Math.sin(a1) * 6, x + Math.cos(a0) * 6, 0, z + Math.sin(a0) * 6);
    }
  }
  const disc = (x, z, R, out) => { for (let i = 0; i < 40; i++) { const a0 = i / 40 * TAU, a1 = (i + 1) / 40 * TAU; out.push(x, 0, z, x + Math.cos(a1) * R, 0, z + Math.sin(a1) * R, x + Math.cos(a0) * R, 0, z + Math.sin(a0) * R); } };
  disc(150, 22, 46, plaza); disc(4, 168, 48, plaza); disc(270, -64, 40, plaza); disc(150, -100, 44, plaza); disc(60, -150, 36, plaza);
  const lay = (arr, col, ord) => {
    const m = new THREE.Mesh(geom(arr), new THREE.MeshBasicMaterial({ color: C(col), depthWrite: false, depthTest: false, side: THREE.DoubleSide, fog: false }));
    m.renderOrder = ord; ground.add(m);
  };
  lay(plaza, "#37312a", 2); lay(sand, "#433b30", 3); lay(lawnC, "#1d2a19", 4);
  FOOT.push(...["r1", "r2", "r3", "r4"].map(k => [...NODES[k], 7]));

  // ---------- scenele ----------
  for (const spec of STAGES) {
    const st = F.makeStage(spec);
    if (spec.kind === "main") X.dressMainStage(st);
    top.add(st.group); ground.add(st.ground); stages.push(st);
    FOOT.push([spec.x, spec.z, Math.max(spec.w, spec.d) * 0.62]);
    if (spec.kind === "main") {
      for (let k = 0; k <= 46; k += 4) FOOT.push([st.front[0] + st.dir[0] * k, st.front[1] + st.dir[1] * k, k > 40 ? 8 : 3.5]);
      for (const sx of [-1, 1]) for (let k = 0; k < 5; k++) {
        const lx = sx * (spec.w * 0.5 + 4 + k * 10.2), lz = -3 - k * 6.2, a = F.facingRot(spec.facing);
        FOOT.push([spec.x + lx * Math.cos(a) + lz * Math.sin(a), spec.z - lx * Math.sin(a) + lz * Math.cos(a), 8]);
      }
    }
  }
  // music spots: barul de vin, autobuzul-scenă, Eclipse
  for (const s of SPOTS) {
    if (s.id === "mitroi") { top.add(F.makeBar({ x: s.x, z: s.z, facing: 200, w: 16, sign: "DOMENIILE MITROI", light: "#ffcf8a", body: "#5a2a35" })); FOOT.push([s.x, s.z, 10]); continue; }
    if (s.id === "bus") {
      const g = new THREE.Group(); g.position.set(s.x, 0, s.z); g.rotation.y = F.facingRot(110);
      const body = new THREE.Mesh(new THREE.BoxGeometry(2.8, 4.4, 11.5), F.lam("#e23cff")); body.position.y = 2.5; g.add(body);
      const win = new THREE.Mesh(new THREE.BoxGeometry(2.86, 0.9, 10.6), F.glow("#9ff3ff", 1.2)); win.position.y = 3.7; g.add(win);
      const win2 = win.clone(); win2.position.y = 1.9; g.add(win2);
      const deck = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.2, 7), F.lam("#1a1b1f")); deck.position.set(0, 4.8, -1.5); g.add(deck);
      const sg = F.signMesh("THE BUS", 1.2, "#ffffff", 0.85); sg.position.set(0, 5.6, 2.2); g.add(sg);
      top.add(g); FOOT.push([s.x, s.z, 9]); continue;
    }
    const st = F.makeStage({ x: s.x, z: s.z, facing: 200, w: 11, h: 6, d: 7, kind: "small", name: "ECLIPSE", pal: ["#8a5cff", "#ff4fd8", "#ffffff"], logo: "ECLIPSE", seed: 5 });
    top.add(st.group); ground.add(st.ground); stages.push(st); FOOT.push([s.x, s.z, 9]);
  }

  // ---------- experiențe ----------
  for (const e of EXPERIENCES) {
    let o = null, r = 14;
    if (e.kind === "wheel") { o = F.makeWheel({ x: e.x, z: e.z, facing: 20, r: 17 }); r = 12; }
    else if (e.kind === "park") { o = X.makePark(e.x + 12, e.z); r = 30; }
    else if (e.kind === "dinner") { top.add(X.makeDinner(e.x, e.z)); r = 14; }
    else if (e.kind === "tower") { top.add(X.makeTower(e.x, e.z)); r = 6; }
    else if (e.kind === "hype") { o = X.makeHype(e.x, e.z); ledExtra.push(o.mat); r = 30; }
    else if (e.kind === "theatre") {
      const g = new THREE.Group(); g.add(X.makeDome(e.x - 8, e.z, 15, "#b46bff"));
      const ring = new THREE.Mesh(new THREE.CylinderGeometry(16, 16, 0.6, 48), F.lam("#2a2238")); ring.position.set(e.x + 18, 0.3, e.z + 6); g.add(ring);
      const rl = new THREE.Mesh(new THREE.TorusGeometry(16, 0.15, 4, 64), F.glow("#d77bff", 1.4)); rl.rotation.x = -Math.PI / 2; rl.position.set(e.x + 18, 0.65, e.z + 6); g.add(rl);
      top.add(g); r = 26;
    }
    else if (e.kind === "rink") { const rk = X.makeRink(e.x, e.z); ground.add(rk.ground); top.add(rk.top); r = 14; }
    else if (e.kind === "court") {
      const rot = -0.27;
      if (e.id === "basket") ground.add(X.makeCourt(e.x, e.z, 28, 15, rot, "#c8642e"));
      else { ground.add(X.makeCourt(e.x - 6, e.z - 3, 20, 10, rot, "#2766c9")); ground.add(X.makeCourt(e.x + 6, e.z + 9, 20, 10, rot, "#2766c9")); }
      r = 15;
    }
    if (o) { top.add(o.group); if (o.update) anim.push(o.update); }
    FOOT.push([e.x, e.z, r]);
  }
  const zips = X.makeZips(FACILITIES.zip); top.add(zips.group); anim.push(zips.update);
  for (const [x, z] of FACILITIES.domes) { top.add(X.makeDome(x, z, 9, "#e23cff")); FOOT.push([x, z, 10]); }

  // ---------- baruri, mâncare, toalete, porți, VIP, spital, Lidl ----------
  const r = rng(31);
  for (const [x, z] of FACILITIES.bars) {
    if (!inVenue(x, z)) continue;
    top.add(F.makeBar({ x, z, facing: (r() * 360) | 0, w: 12, sign: "BAR", light: r() < 0.5 ? "#ffb45a" : "#ff6fb5", signCol: "#ffffff" }));
    FOOT.push([x, z, 9]);
  }
  for (const f of FACILITIES.food) { top.add(F.makeFoodRow({ x: f.x, z: f.z, facing: f.facing, n: f.n })); FOOT.push([f.x, f.z, f.n * 4.6]); }
  for (const [x, z, fc] of FACILITIES.toilets) { top.add(F.makeToilets({ x, z, facing: fc, n: 10 })); FOOT.push([x, z, 9]); }
  for (const e of FACILITIES.entrances) top.add(F.makeGate({ x: e.x, z: e.z, facing: e.facing, w: 26, text: "BEACH, PLEASE!", col: "#e23cff", lanes: 10 }));
  top.add(X.makeVip(FACILITIES.vip.poly)); FOOT.push([-222, -12, 26], [-226, 40, 20], [-232, -60, 22]);
  top.add(X.makeHospital(FACILITIES.hospital.x, FACILITIES.hospital.z)); FOOT.push([FACILITIES.hospital.x, FACILITIES.hospital.z, 20]);
  {
    const g = new THREE.Group(); g.position.set(FACILITIES.lidl.x, 0, FACILITIES.lidl.z); g.rotation.y = F.facingRot(290);
    const b = new THREE.Mesh(new THREE.BoxGeometry(34, 6, 22), F.lam("#e9e6df")); b.position.y = 3; g.add(b);
    const band = new THREE.Mesh(new THREE.BoxGeometry(34.2, 1.4, 22.2), F.lam("#0050aa")); band.position.y = 5.4; g.add(band);
    const s = F.signMesh("LIDL", 2.4, "#ffe600", 0.95, 900); s.position.set(0, 5.4, 11.2); g.add(s);
    top.add(g);
  }

  // ---------- corturi, mașini, autobuze, heliport ----------
  const t1 = F.makeTents(GEO_CAMPING, { per: 7, max: 3200, seed: 4 }), t2 = F.makeTents(AREAS.camping2, { per: 9, max: 5200, seed: 8 });
  top.add(t1.mesh, t2.mesh);
  const cars = F.makeCars(GEO_VENUE_PARKING, { angle: 0.35, fill: 0.86 }); top.add(cars);
  top.add(X.makeBuses(AREAS.busStop.x, AREAS.busStop.z, 0.62));
  const heli = X.makeHeliport(AREAS.heliport.x, AREAS.heliport.z); ground.add(heli.ground); top.add(heli.group); anim.push(heli.update);

  // ---------- copaci și palmieri ----------
  let nTrees = 0, nPalms = 0;
  {
    const pts = [], rr = rng(13);
    for (let i = 0; i < VENUE.length; i++) {
      const a = VENUE[i], b = VENUE[(i + 1) % VENUE.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]);
      for (let s = 5; s < L; s += 7 + rr() * 6) {
        const x0 = a[0] + (b[0] - a[0]) * s / L, z0 = a[1] + (b[1] - a[1]) * s / L, nx = -(b[1] - a[1]) / L, nz = (b[0] - a[0]) / L;
        for (const sg of [1, -1]) {
          const x = x0 + nx * 7 * sg, z = z0 + nz * 7 * sg;
          if (inVenue(x, z) && !FOOT.some(([fx, fz, fr]) => Math.hypot(x - fx, z - fz) < fr + 4) && !FACILITIES.entrances.some(e => Math.hypot(x - e.x, z - e.z) < 30)) { pts.push([x + (rr() - 0.5) * 3, z + (rr() - 0.5) * 3]); break; }
        }
      }
    }
    for (const [cx, cz, R, n] of [[-128, -150, 26, 26], [-70, -150, 22, 14], [-180, -40, 18, 10], [100, 70, 20, 12], [210, 110, 22, 16], [-20, 60, 18, 10], [60, 90, 14, 8], [-250, 120, 18, 12]]) {
      for (let i = 0; i < n; i++) { const a = rr() * TAU, d = R * Math.sqrt(rr()), x = cx + Math.cos(a) * d, z = cz + Math.sin(a) * d; if (inVenue(x, z) && !FOOT.some(([fx, fz, fr]) => Math.hypot(x - fx, z - fz) < fr + 2)) pts.push([x, z]); }
    }
    for (const k of ["r1", "r2", "r3", "r4"]) pts.push(NODES[k]);
    top.add(treeMesh(pts)); nTrees = pts.length;
    FOOT.push(...pts.map(([x, z]) => [x, z, 2.5]));
    const palms = [];
    for (let i = 0; i < 9; i++) palms.push([-34 + i * 8.5, 140 + Math.sin(i) * 4], [-40 + i * 9, 228 - (i % 2) * 6]);
    for (let i = 0; i < 6; i++) palms.push([-206 + (i % 2) * 6, -80 + i * 26]);
    for (let i = 0; i < 6; i++) palms.push([238 + i * 7, -82 + (i % 2) * 8]);
    for (let i = 0; i < 12; i++) palms.push([-210 - i * 7.5, 142 + i * 2.6]);
    const inside = palms.filter(([x, z]) => inVenue(x, z));
    top.add(X.makePalms(inside)); nPalms = inside.length;
  }
  const poles = F.makeLightPoles(EDGES.map(([a, b]) => [NODES[a], NODES[b]]), 30);
  top.add(poles.top); ground.add(poles.ground);
  X.makeStringLights([[NODES.n1, NODES.n2, NODES.n3], [NODES.r3, NODES.c1, NODES.c2]], "#ffd28a");

  // ---------- artificii ----------
  const fireworks = X.makeFireworks(); top.add(fireworks.group);

  // ---------- becurile: un singur InstancedMesh ----------
  top.updateMatrixWorld(true);
  let nBulbs = 0;
  for (const b of F.CTX.bulbs) nBulbs += b.pts.length / 3;
  {
    const bm = new THREE.InstancedMesh(new THREE.OctahedronGeometry(1, 0), new THREE.MeshBasicMaterial({ fog: false, toneMapped: false }), nBulbs);
    const v = new THREE.Vector3(), M = new THREE.Matrix4();
    let i = 0;
    for (const b of F.CTX.bulbs) {
      const c = nightColor(b.color, 0.15, 0.85);
      for (let j = 0; j < b.pts.length; j += 3) {
        v.set(b.pts[j], b.pts[j + 1], b.pts[j + 2]);
        if (b.obj) v.applyMatrix4(b.obj.matrixWorld);
        M.makeScale(b.size, b.size, b.size).setPosition(v);
        bm.setMatrixAt(i, M); bm.setColorAt(i, c); i++;
      }
    }
    top.add(bm);
  }

  // ---------- unire statică + setări pentru proiecția gazdei ----------
  const mergeInfo = mergeStatic(top);
  const prep = (root, isGround) => root.traverse(o => {
    o.frustumCulled = false;
    const mats = o.material ? (Array.isArray(o.material) ? o.material : [o.material]) : [];
    for (const m of mats) { m.fog = false; if (isGround) { m.depthTest = false; m.depthWrite = false; m.transparent = true; } } // sol: totul în lista transparentă, ordonat doar prin renderOrder
  });
  prep(top, false); prep(ground, true);
  animated(fireworks.group);

  let drawCalls = 0, instances = 0;
  top.traverse(o => { if (o.isMesh || o.isLine) { drawCalls++; if (o.isInstancedMesh) instances += o.count; } });
  ground.traverse(o => { if (o.isMesh) { drawCalls++; if (o.isInstancedMesh) instances += o.count; } });
  top.userData.stats = { drawCalls, instances, tents: t1.count + t2.count, cars: cars.count, bulbs: nBulbs, trees: nTrees, palms: nPalms, merged: mergeInfo };

  return {
    ground, top,
    footprints: FOOT,
    update(t, beat, bar, drop) {
      stages.forEach((st, i) => {
        const en = i === 0 ? 1 : i === 1 ? 0.9 : i === 2 ? 0.85 : 0.6;
        F.animateStage(st, t + i * 3.1, beat, bar + i * 3, en, drop);
      });
      for (const m of ledExtra) { m.uniforms.uTime.value = t; m.uniforms.uBeat.value = beat; m.uniforms.uScene.value = Math.floor(bar / 8); }
      for (const f of anim) f(t);
      fireworks.update(t, drop, stages[0].top, stages[0].pal);
    },
  };
}
