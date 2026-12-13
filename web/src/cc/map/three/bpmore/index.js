// bpmore: tot ce lipsea din replica Beach, Please! 2026 față de harta oficială – standurile cu nume (FOOD 1–48,
// CAFE/BAR 49–56, FASHION 1–26), partenerii A–W, facilitățile (top-up, info, SGR, ATM, MAI, medical, lockere,
// apă, încărcare, check-in), intrările (arcada NIBIRU FESTIVAL CITY, literele, corturile de control, Fast Lane),
// atracțiile (star flyer, pendul, sfera Coca-Cola, turnul roșu-alb, sculptura din pene, globul NIBIRU),
// FOH, backstage, punțile UVIP/VIP, nisipul Arenei, piața Essence, gardul, pânzele de umbră, mese, coșuri, totemuri.
// Lumini modeste: doar firme și ferestre calde, fără fascicule sau lasere.
import * as THREE from "three";
import { Kit, cell, facingRot, rng, pip, edgeDist, animated, TAU } from "./kit.js";
import {
  VENUE, GATES, AISLES, FOOD_NAMES, FASHION_NAMES, FOOD_POS, CAFE_EXTRA, FASHION_POS, BRAND, PARTNERS, XP_STANDS, FAC, BIG,
  TOTEMS, LANDMARKS, SAILS, TABLES, RESERVED,
} from "./data.js";

const SIGN_TINT = "#e2e2e2";
const PAL = [["#2b2b31", "#ffffff"], ["#4a2160", "#ffffff"], ["#8a1f5c", "#ffffff"], ["#1d3557", "#ffffff"], ["#c9a227", "#1a1a1a"],
  ["#c4404f", "#ffffff"], ["#23867a", "#ffffff"], ["#d9693f", "#ffffff"], ["#6a4c93", "#ffffff"], ["#141416", "#f5d76e"],
  ["#e8e2d4", "#1a1a1a"], ["#264653", "#ffffff"]];
const CLOTH = ["#e9e4da", "#1b1b1b", "#d6336c", "#4dabf7", "#ffd43b", "#69db7c", "#845ef7", "#ff922b"];

// ---------------- plasare: spre culoar, departe de alte obiecte, în interiorul gardului ----------------
function nearestAisle(x, z) {
  let bx = x, bz = z, bd = Infinity;
  for (const pl of AISLES) for (let i = 1; i < pl.length; i++) {
    const [ax, az] = pl[i - 1], [cx, cz] = pl[i];
    const dx = cx - ax, dz = cz - az, L2 = dx * dx + dz * dz || 1;
    const t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / L2));
    const px = ax + dx * t, pz = az + dz * t, d = Math.hypot(x - px, z - pz);
    if (d < bd) { bd = d; bx = px; bz = pz; }
  }
  return [bx, bz, bd];
}
const azimuth = (x, z, tx, tz) => ((Math.atan2(tx - x, -(tz - z)) * 180) / Math.PI + 360) % 360;
function faceAisle(x, z, fallback = 180) {
  const [ax, az, d] = nearestAisle(x, z);
  return d < 0.5 ? fallback : azimuth(x, z, ax, az);
}

const placed = [];
/** împinge punctul în afara obiectelor rezervate/deja puse și la cel puțin `margin` m în interiorul gardului */
function settle(x, z, r, margin = 4) {
  for (let it = 0; it < 24; it++) {
    let moved = false;
    for (const [rx, rz, rr] of [...RESERVED, ...placed]) {
      const dx = x - rx, dz = z - rz, d = Math.hypot(dx, dz), need = rr + r;
      if (d < need) { const s = d < 1e-3 ? 1 : (need - d) / d; x += (d < 1e-3 ? 0.7 : dx) * s * 0.6; z += (d < 1e-3 ? 0.3 : dz) * s * 0.6; moved = true; }
    }
    if (!pip(x, z, VENUE) || edgeDist(x, z, VENUE) < margin + r) { const dx = 40 - x, dz = -20 - z, d = Math.hypot(dx, dz) || 1; x += (dx / d) * 2; z += (dz / d) * 2; moved = true; }
    if (!moved) break;
  }
  return [x, z];
}

// ---------------- standuri ----------------
function boothCell(name, num, bg, fg, fashion) {
  return cell(name, { bg, fg, badge: num, badgeBg: fashion ? "#0b0b0b" : "#d21fd8", badgeFg: "#ffffff", frame: fashion ? "#ffffff" : null });
}

function foodStand(k, x, z, f, num, name, cafe, r) {
  const [bg, fg] = BRAND[name] || PAL[(num * 7) % PAL.length];
  const c = boothCell(name, num, bg, fg, false);
  k.frame(x, z, f);
  const W = cafe ? 3.4 : 4.4, D = 2.6, H = 2.8, fz = D / 2;
  k.box("#26272b", W + 0.1, 0.25, D + 0.1, 0, 0, 0);
  k.box(bg, W, H - 0.25, D, 0, 0.25, 0);
  k.box("#1b1b1e", W + 0.25, 0.16, D + 0.25, 0, H, 0);
  k.plane("#f0c98a", W * 0.7, 1.05, 0, 1.78, fz + 0.012, 0, "glow");
  k.box("#c9a46a", W * 0.82, 0.1, 0.5, 0, 1.1, fz + 0.22);
  k.box(bg, W * 0.82, 1.1, 0.06, 0, 0, fz + 0.45);
  k.box(fg === "#ffffff" ? "#e8e2d6" : fg, W + 0.3, 0.06, 1.3, 0, 2.6, fz + 0.62, 0, "solid", 0.3);
  // firma luminoasă pe frontispiciu + eticheta de pe acoperiș (citibilă de sus)
  k.box("#141416", W, 0.92, 0.14, 0, H + 0.08, fz - 0.12);
  k.sign(c, W - 0.08, (W - 0.08) / 4, 0, H + 0.54, fz - 0.04, 0, SIGN_TINT);
  k.sign(c, W - 0.3, (W - 0.3) / 4, 0, H + 0.2, -0.1, 0, SIGN_TINT, "sign", -Math.PI / 2);
  // meniu A-frame, frigider cu ușă de sticlă, mese înalte
  k.box("#1c1c1f", 0.75, 1.05, 0.1, W / 2 - 0.2, 0, fz + 1.7, 0.2, "solid", -0.12);
  k.plane("#ece6d6", 0.6, 0.8, W / 2 - 0.2, 0.62, fz + 1.75, 0.2, "glow", -0.12);
  k.box("#e6e6e8", 0.7, 1.9, 0.7, -W / 2 + 0.2, 0, fz + 0.55);
  k.plane("#bfe0ff", 0.55, 1.55, -W / 2 + 0.2, 1.05, fz + 0.91, 0, "glow");
  for (const sx of [-1.3, 1.4]) {
    const tz = fz + 3 + r() * 0.8;
    k.cyl("#2b2b2e", 0.05, 1.05, sx, 0, tz);
    k.cyl("#d8d2c4", 0.38, 0.05, sx, 1.05, tz, "solid", null, "cyl16");
  }
  if (cafe || num % 3 === 0) {
    const ux = W / 2 + 1.6, uz = fz + 2.6;
    k.cyl("#d9d9d9", 0.04, 2.3, ux, 0, uz);
    k.cone(cafe ? bg : "#f1ede4", 1.5, 0.55, ux, 2.1, uz);
    for (let i = 0; i < 3; i++) { const a = (i / 3) * TAU + 0.4; k.cyl("#3a3a3d", 0.2, 0.7, ux + Math.cos(a) * 1.1, 0, uz + Math.sin(a) * 1.1, "solid", null, "cyl16"); }
  }
}

function fashionStand(k, x, z, f, num, name, r) {
  const bg = num === 11 ? "#d63b7a" : PAL[(num * 5 + 3) % PAL.length][0];
  const c = boothCell(name, num, "#0d0d0f", "#ffffff", true);
  k.frame(x, z, f);
  const S = 3.6, h = 2.35;
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) k.box("#c9ccd1", 0.07, h, 0.07, sx * S / 2, 0, sz * S / 2);
  k.box("#f1ede6", S + 0.08, 0.3, S + 0.08, 0, h - 0.3, 0);
  k.cone("#f4f1ea", S / Math.SQRT2 + 0.05, 1.1, 0, h, 0, "solid", true);
  k.box(bg, S, 2.1, 0.06, 0, 0.05, -S / 2 + 0.05);
  k.box(bg, 0.06, 2.1, S * 0.6, -S / 2 + 0.05, 0.05, -S * 0.2);
  k.box("#9aa0a6", 2.8, 0.04, 0.04, 0, 1.7, -0.7);
  for (let i = 0; i < 8; i++) k.box(CLOTH[(i + num) % CLOTH.length], 0.28, 0.85, 0.45, -1.2 + i * 0.34, 0.82, -0.7, (r() - 0.5) * 0.3);
  k.box("#1d1d20", 1.4, 0.85, 0.6, 0.6, 0, 0.9);
  k.cyl("#e9e1d4", 0.17, 1.15, -1.2, 0.05, 1.1);
  k.sphere("#e9e1d4", 0.13, -1.2, 1.38, 1.1);
  k.cyl("#3b3b3e", 0.28, 0.05, -1.2, 0, 1.1, "solid", null, "cyl16");
  k.box("#0d0d0f", S + 0.1, 0.78, 0.08, 0, h + 0.02, S / 2 + 0.06);
  k.sign(c, S, S / 4, 0, h + 0.41, S / 2 + 0.11, 0, SIGN_TINT);
}

function partnerBooth(k, x, z, f, letter, name, col, acc) {
  const c = cell(name, { bg: col, fg: acc, badge: letter, badgeBg: "#0b0b0b", badgeFg: "#ffffff", w: 384, h: 72 });
  k.frame(x, z, f);
  const S = 6, H = 3.6;
  k.box("#2a2a2e", S + 0.4, 0.22, S + 0.4, 0, 0, 0);
  k.box(col, S, H - 0.2, 0.22, 0, 0.22, -S / 2);
  for (const sx of [-1, 1]) k.box(col, 0.22, H - 0.2, S * 0.5, sx * S / 2, 0.22, -S * 0.25);
  for (const sx of [-1, 1]) k.box("#d4d7db", 0.14, H, 0.14, sx * S / 2, 0.22, S / 2);
  k.box(col, S + 0.2, 0.22, S + 0.2, 0, H, 0);
  k.box("#111114", S + 0.2, 1.0, 0.18, 0, H + 0.1, S / 2 + 0.05);
  k.sign(c, S, S * 72 / 384, 0, H + 0.6, S / 2 + 0.15, 0, SIGN_TINT);
  k.sign(c, S - 0.4, (S - 0.4) * 72 / 384, 0, H + 0.24, 0, 0, SIGN_TINT, "sign", -Math.PI / 2);
  k.sign(c, 4.6, 4.6 * 72 / 384, 0, 2.1, -S / 2 + 0.13, 0, "#bdbdbd");
  k.box(acc, 2.8, 1.05, 0.7, 0, 0.22, 1.3);
  k.box("#1a1a1c", 3.0, 0.08, 0.85, 0, 1.27, 1.3);
  // steaguri-pană de o parte și de alta
  for (const sx of [-1, 1]) {
    const px = sx * (S / 2 + 1.1), pz = S / 2 + 0.8;
    k.cyl("#cfd2d6", 0.035, 4.4, px, 0, pz);
    k.add("solid2", new THREE.PlaneGeometry(0.85, 3.3).toNonIndexed(), sx > 0 ? col : acc, px + 0.43, 2.75, pz, 0.6 * sx);
  }
  // pernuțe / pufuri în fața standului
  for (let i = 0; i < 3; i++) k.sphere(i % 2 ? acc : col, 0.45, -1.8 + i * 1.8, 0.3, S / 2 + 2.6, "solid", 0.6);
}

function kiosk(k, x, z, f, text, col, fg, screen = "#7be3a0", w = 1.7) {
  const c = cell(text, { bg: col, fg, w: 256, h: 64 });
  k.frame(x, z, f);
  k.box(col, w, 2.3, 1.2, 0, 0, 0);
  k.box("#1a1a1c", w + 0.15, 0.12, 1.35, 0, 2.3, 0);
  k.plane(screen, w * 0.55, 0.55, 0, 1.35, 0.61, 0, "glow");
  k.box("#2a2a2e", w * 0.6, 0.1, 0.3, 0, 0.95, 0.72);
  k.sign(c, w, w / 4, 0, 2.05, 0.605, 0, SIGN_TINT);
  k.sign(c, w, w / 4, 0, 2.43, 0, 0, SIGN_TINT, "sign", -Math.PI / 2);
}

// ---------------- structuri mari ----------------
function arch(k, A) {
  k.frame(A.x, A.z, A.facing);
  const R = 10.5, N = 22;
  let prev = null;
  for (let i = 0; i <= N; i++) {
    const a = (i / N) * Math.PI, p = [Math.cos(a) * R, Math.sin(a) * R];
    if (prev) {
      const mx = (p[0] + prev[0]) / 2, my = (p[1] + prev[1]) / 2, L = Math.hypot(p[0] - prev[0], p[1] - prev[1]) + 0.15;
      const rz = Math.atan2(p[1] - prev[1], p[0] - prev[0]);
      k.add("solid", unitBox(), "#262833", mx, my, 0, 0, 0, rz, L, 2.4, 2.8);
      const o = 1.22 / R;
      k.add("glow", unitBox(), "#5d6cff", mx * (1 + o), my * (1 + o), 0, 0, 0, rz, L, 0.14, 2.9);
      k.add("glow", unitBox(), "#c23ee8", mx * (1 - o), my * (1 - o), 0, 0, 0, rz, L, 0.14, 2.9);
    }
    prev = p;
  }
  for (const sx of [-1, 1]) k.box("#1d1f27", 3.2, 1.2, 3.4, sx * R, 0, 0);
  for (let i = 1; i < 6; i++) { const a = (i / 6) * Math.PI; k.cone("#3a3d4a", 0.9, 1.4, Math.cos(a) * (R + 1.2), Math.sin(a) * (R + 1.2), 0, "solid", true); }
  const c = cell("NIBIRU", { bg: "#101118", fg: "#ffffff", sub: "FESTIVAL CITY", w: 512, h: 192, frame: "#3a3d55" });
  k.box("#101118", 11.5, 4.4, 0.7, 0, R - 2.4, 0);
  k.sign(c, 11.2, 11.2 * 192 / 512, 0, R - 0.2, 0.36, 0, "#f0f0f0");
  k.sign(c, 11.2, 11.2 * 192 / 512, 0, R - 0.2, -0.36, Math.PI, "#f0f0f0");
  // astronautul de lângă arcadă
  const ax = R + 3.6, s = 1.5;
  k.box("#2a2a30", 2.6, 1.0, 2.6, ax, 0, 0.3);
  k.cyl("#e9e9ee", 1.0 * s, 2.6 * s, ax, 1.0, 0.3);
  for (const lx of [-0.45, 0.45]) k.cyl("#e2e2e8", 0.42 * s, 1.0, ax + lx * s, 0.05, 0.3);
  k.sphere("#f2f2f5", 1.15 * s, ax, 1.0 + 2.6 * s + 1.0 * s, 0.3);
  k.sphere("#3b2a6e", 0.8 * s, ax, 1.0 + 2.6 * s + 1.0 * s, 0.3 + 0.55 * s, "glow", 0.7);
  k.box("#c9c9d0", 1.6 * s, 2.0 * s, 0.8 * s, ax, 1.4 + 0.4 * s, 0.3 - 1.1 * s);
  k.bar("#e9e9ee", [ax - 1.1 * s, 1 + 2.2 * s, 0.3], [ax - 2.4 * s, 1 + 3.8 * s, 0.6], 0.32 * s);
  k.bar("#e9e9ee", [ax + 1.1 * s, 1 + 2.2 * s, 0.3], [ax + 1.6 * s, 1 + 0.9 * s, 0.6], 0.32 * s);
}
let _ub = null;
function unitBox() { if (!_ub) _ub = new THREE.BoxGeometry(1, 1, 1).toNonIndexed(); return _ub; }

function starFlyer(k, S, top) {
  k.frameRot(S.x, S.z, 0);
  const H = 30, w = 0.9;
  k.cyl("#2b2d33", 3.4, 0.8, 0, 0, 0, "solid", null, "cyl16");
  for (const [sx, sz] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) k.box("#38d45a", 0.12, H, 0.12, sx * w, 0.8, sz * w, 0, "glow");
  for (let y = 2; y < H; y += 2.6) k.box("#2e7a43", w * 2 + 0.1, 0.1, w * 2 + 0.1, 0, y, 0);
  k.box("#1f2a22", w * 1.9, H, w * 1.9, 0, 0.8, 0);
  k.cone("#38d45a", 1.0, 4.5, 0, H + 0.8, 0, "glow", true);
  k.box("#2b2d33", 5, 0.4, 5, 0, 0.8, 0);
  // coroana rotativă cu leagăne
  const ck = new Kit(), ARMS = 8, R = 6.5;
  ck.cyl("#2e7a43", 1.6, 1.3, 0, -0.6, 0, "solid", null, "cyl16");
  for (let i = 0; i < ARMS; i++) {
    const a = (i / ARMS) * TAU, ex = Math.cos(a) * R, ez = Math.sin(a) * R;
    ck.bar("#38d45a", [0, 0, 0], [ex, 1.4, ez], 0.16, "glow");
    for (const off of [-0.22, 0.22]) {
      const b = a + off, sx = Math.cos(b) * R, sz = Math.sin(b) * R, out = 3.4, L = 6;
      const seat = [Math.cos(b) * (R + out), 1.4 - L, Math.sin(b) * (R + out)];
      ck.bar("#b8bcc2", [sx, 1.4, sz], seat, 0.03);
      ck.box("#e8e3d8", 0.55, 0.5, 0.55, seat[0], seat[1] - 0.5, seat[2], -b);
    }
  }
  const crown = new THREE.Group();
  crown.position.set(S.x, 23, S.z);
  for (const m of ck.build()) crown.add(m);
  top.add(animated(crown));
  crown.updateMatrix(); crown.children.forEach((m) => m.updateMatrix());
  return crown;
}

function pendulum(k, P, top) {
  k.frame(P.x, P.z, P.facing);
  const H = 15;
  for (const sz of [-4.2, 4.2]) {
    k.bar("#d8357a", [-6, 0, sz], [0, H, sz * 0.9], 0.28, "glow");
    k.bar("#d8357a", [6, 0, sz], [0, H, sz * 0.9], 0.28, "glow");
    k.bar("#2a2a30", [-4, 5, sz * 0.97], [4, 5, sz * 0.97], 0.18);
  }
  k.bar("#2b2d33", [0, H, -3.9], [0, H, 3.9], 0.35);
  k.box("#25262b", 14, 0.6, 10, 0, 0, 0);
  k.box("#3a3d45", 4, 1.4, 1.6, 0, 0, 3.4);
  const pivot = new THREE.Group();
  pivot.position.set(P.x, H, P.z);
  pivot.rotation.y = facingRot(P.facing);
  const ak = new Kit();
  ak.bar("#2b2d33", [0, 0.5, 0], [0, -10, 0], 0.5);
  ak.bar("#3ad06a", [0, 0, 0.55], [0, -10, 0.55], 0.08, "glow");
  ak.cyl("#2b2d33", 0.8, 1.2, 0, -0.6, 0);
  for (const m of ak.build()) pivot.add(m);
  const disc = new THREE.Group(); disc.position.y = -10.5;
  const dk = new Kit();
  dk.cyl("#e9e2d8", 3.4, 0.7, 0, -0.35, 0, "solid", null, "cyl16");
  dk.cyl("#ff4f8b", 3.45, 0.12, 0, 0.3, 0, "glow", null, "cyl16");
  for (let i = 0; i < 16; i++) { const a = (i / 16) * TAU; dk.box("#2b2b30", 0.6, 0.9, 0.6, Math.cos(a) * 2.9, 0.35, Math.sin(a) * 2.9, -a); }
  for (const m of dk.build()) disc.add(m);
  pivot.add(disc);
  top.add(animated(pivot));
  pivot.updateMatrix(); disc.updateMatrix();
  pivot.traverse((o) => o.updateMatrix());
  return { pivot, disc };
}

function cokeSphere(k, C) {
  k.frameRot(C.x, C.z, 0.4);
  const R = 7;
  k.cyl("#b51a2b", 3.2, 1.4, 0, 0, 0, "solid", null, "cyl16");
  k.add("coke", new THREE.SphereGeometry(1, 28, 18).toNonIndexed(), "#ffffff", 0, R + 0.9, 0, 0, 0, 0, R, R, R);
  // barul circular de la bază
  k.cyl("#f2efea", 9.6, 1.05, 0, 0, 0, "solid", 9.6, "cyl16");
  k.cyl("#c8102e", 9.9, 0.1, 0, 1.05, 0, "solid", null, "cyl16");
  k.cyl("#ffcf8a", 9.62, 0.12, 0, 0.82, 0, "glow", null, "cyl16");
  for (let i = 0; i < 18; i++) { const a = (i / 18) * TAU; k.cyl("#2a2a2e", 0.22, 0.75, Math.cos(a) * 10.8, 0, Math.sin(a) * 10.8, "solid", null, "cyl16"); }
}

function latticeTower(k, L) {
  k.frameRot(L.x, L.z, 0.35);
  const H = 32, segs = 8;
  const hw = (y) => 2.2 - (y / H) * 1.6;
  for (let s = 0; s < segs; s++) {
    const y0 = (s / segs) * H, y1 = ((s + 1) / segs) * H, w0 = hw(y0), w1 = hw(y1), col = s % 2 ? "#eeeeee" : "#c8202a";
    const c0 = [[-w0, -w0], [w0, -w0], [w0, w0], [-w0, w0]], c1 = [[-w1, -w1], [w1, -w1], [w1, w1], [-w1, w1]];
    for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4;
      k.bar(col, [c0[i][0], y0, c0[i][1]], [c1[i][0], y1, c1[i][1]], 0.12);
      k.bar(col, [c0[i][0], y0, c0[i][1]], [c1[j][0], y1, c1[j][1]], 0.05);
      k.bar(col, [c0[j][0], y0, c0[j][1]], [c1[i][0], y1, c1[i][1]], 0.05);
      k.bar(col, [c1[i][0], y1, c1[i][1]], [c1[j][0], y1, c1[j][1]], 0.06);
    }
  }
  k.box("#d8d8d8", 2.2, 0.15, 2.2, 0, 24, 0);
  k.cyl("#cccccc", 0.06, 4, 0, H, 0);
  k.sphere("#ff3030", 0.28, 0, H + 4.1, 0, "glow");
  k.box("#6d7177", 5.6, 0.3, 5.6, 0, 0, 0);
}

function feathers(k, F) {
  k.frameRot(F.x, F.z, 0.9);
  k.cyl("#e9e3d8", 1.6, 0.7, 0, 0, 0, "solid", null, "cyl16");
  const cols = ["#e63946", "#f77f00", "#fcbf49", "#2a9d8f", "#3a86ff", "#8338ec", "#ff006e"];
  for (let i = 0; i < 13; i++) {
    const a = ((i / 12) - 0.5) * 2.1, len = 6.5 + Math.cos(a) * 1.5;
    const g = new THREE.PlaneGeometry(1.1, len, 1, 4); const p = g.attributes.position;
    for (let v = 0; v < p.count; v++) { const t = p.getY(v) / len + 0.5; p.setX(v, p.getX(v) * Math.sin(Math.PI * Math.min(1, t * 1.15)) * 1.1); }
    k.add("solid2", g.toNonIndexed(), cols[i % cols.length], Math.sin(a) * (len / 2 + 0.4), 0.7 + Math.cos(a) * (len / 2 + 0.4), 0, 0.15 * (i % 2), 0, -a);
  }
}

function globeFountain(k, G) {
  k.frameRot(G.x, G.z, 0);
  k.cyl("#d8d2c8", 5.2, 0.6, 0, 0, 0, "solid", null, "cyl16");
  k.cyl("#4f93b8", 4.8, 0.06, 0, 0.55, 0, "solid", null, "cyl16");
  k.cyl("#bdb6aa", 0.7, 1.2, 0, 0.6, 0);
  k.sphere("#d9336f", 2.7, 0, 4.4, 0);
  k.add("solid", new THREE.TorusGeometry(2.75, 0.1, 6, 40).rotateX(Math.PI / 2).toNonIndexed(), "#f3c6d8", 0, 4.4, 0);
}

function letters(k, L) {
  const c = cell("NIBIRU", { clear: true, fg: "#f0498f", stroke: "#ffffff", w: 512, h: 128 });
  k.frame(L.x, L.z, L.facing);
  k.box("#1c1d22", 15.5, 0.6, 1.6, 0, 0, 0);
  k.sign(c, 15, 3.75, 0, 2.45, 0.12, 0, "#f2f2f2", "cut");
  k.sign(c, 15, 3.75, 0, 2.45, -0.12, Math.PI, "#f2f2f2", "cut");
}

function controlTent(k, x, z, f, label) {
  const c = cell(label, { bg: "#e0469a", fg: "#ffffff", w: 256, h: 64 });
  k.frame(x, z, f);
  const W = 10, L = 14, eave = 3, ridge = 4.6;
  for (const sx of [-1, 1]) for (const sz of [-1, 0, 1]) k.box("#d9dce0", 0.12, eave, 0.12, sx * W / 2, 0, sz * L / 2);
  const slope = Math.atan2(ridge - eave, W / 2), sw = Math.hypot(W / 2, ridge - eave) + 0.2;
  for (const sx of [-1, 1]) k.add("solid", unitBox(), "#e0469a", sx * W / 4, (eave + ridge) / 2, 0, 0, 0, -sx * slope, sw, 0.08, L + 0.4);
  for (const sz of [-1, 1]) k.tris3("#f07ab8", [[-W / 2, eave, sz * L / 2], [W / 2, eave, sz * L / 2], [0, ridge, sz * L / 2]]);
  k.box("#ffffff", W + 0.1, 0.35, L + 0.1, 0, eave - 0.35, 0, 0, "solid2");
  for (let i = 0; i <= 5; i++) k.box("#9aa0a6", 0.06, 1.0, L - 2, -W / 2 + 1 + i * (W - 2) / 5, 0, 0);
  for (let i = 0; i < 5; i++) k.box("#3a3d45", 0.6, 1.2, 0.5, -W / 2 + 1.8 + i * (W - 2) / 5, 0, 0);
  k.sign(c, 4.2, 1.05, 0, eave + 0.55, L / 2 + 0.06, 0, SIGN_TINT);
  k.sign(c, 4.2, 1.05, 0, eave + 0.55, -L / 2 - 0.06, Math.PI, SIGN_TINT);
}

function fastLaneFloor(gk, x, z, f) {
  const c = cell("FAST LANE", { clear: true, fg: "#3dff57", w: 256, h: 64 });
  gk.frame(x, z, f);
  for (const sx of [-2.4, 0, 2.4]) gk.gquad("#1fa83a", 0.35, 16, sx, 0, 0);
  gk.sign(c, 6, 1.5, 0, 0.06, 6.5, 0, "#cfcfcf", "gsign", -Math.PI / 2);
}

function foh(k, F) {
  k.frame(F.x, F.z, F.facing);
  k.box("#18181b", 10, 1.3, 8, 0, 0, 0);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) k.box("#3a3c42", 0.2, 6.2, 0.2, sx * 4.9, 1.3, sz * 3.9);
  k.box("#101012", 11, 0.3, 9, 0, 7.5, 0);
  k.box("#1a1a1d", 10, 1.4, 0.06, 0, 6.1, 4.0);
  k.box("#26262a", 6.5, 1.0, 1.1, 0, 1.3, 1.6);
  k.plane("#5a74c8", 1.2, 0.5, -1.8, 2.6, 2.1, 0, "glow", -0.4);
  k.plane("#5a74c8", 1.2, 0.5, 1.8, 2.6, 2.1, 0, "glow", -0.4);
  const c = cell("FOH", { bg: "#101012", fg: "#3dff57", w: 256, h: 64 });
  k.sign(c, 2.4, 0.6, 0, 6.8, 4.04, 0, SIGN_TINT);
  // gard metalic în jurul regiei
  for (const [a, b] of [[[-6, -5], [6, -5]], [[6, -5], [6, 5]], [[6, 5], [-6, 5]], [[-6, 5], [-6, -5]]]) {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]);
    k.box("#8f969c", L, 1.1, 0.05, (a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2, Math.atan2(b[1] - a[1], b[0] - a[0]) * -1);
  }
}

function marquee(k, x, z, W, L, col = "#f3f1ec") {
  const eave = 3.2, ridge = 5.6;
  const slope = Math.atan2(ridge - eave, W / 2), sw = Math.hypot(W / 2, ridge - eave) + 0.2;
  k.box(col, W, eave, L, x, 0, z, 0, "solid");
  for (const sx of [-1, 1]) k.add("solid", unitBox(), col, x + sx * W / 4, (eave + ridge) / 2, z, 0, 0, -sx * slope, sw, 0.08, L + 0.3);
  for (const sz of [-1, 1]) k.tris3("#e6e3dc", [[x - W / 2, eave, z + sz * L / 2], [x + W / 2, eave, z + sz * L / 2], [x, ridge, z + sz * L / 2]]);
}

function backstage(k, B, r) {
  k.frame(B.x, B.z, B.facing);
  marquee(k, -42, -4, 12, 22);
  marquee(k, -26, 2, 10, 16);
  marquee(k, 46, -2, 12, 20);
  const ccol = ["#e9e9e9", "#c9cdd2", "#3c4a5a", "#7a2a2a", "#e9e9e9"];
  for (let i = 0; i < 12; i++) {
    const row = i % 2, col = Math.floor(i / 2);
    k.box(ccol[(i * 3) % ccol.length], 6.1, 2.6, 2.44, -8 + col * 7, 0, -10 + row * 6);
    if (i < 6) k.box("#e9e9e9", 6.1, 2.6, 2.44, -8 + col * 7, 2.6, -10, 0);
  }
  for (let i = 0; i < 4; i++) {
    const tx = 18 + i * 4.2;
    k.box("#f2f2f2", 2.5, 4, 13, tx, 0.6, 4, 0);
    k.box("#1e2a3a", 2.5, 3.1, 2.4, tx, 0.4, 12.2);
    k.box("#111111", 2.5, 0.6, 15.5, tx, 0, 5.2);
  }
  for (let i = 0; i < 6; i++) k.box("#f4f4f4", 4, 2.8, 3, -60 + i * 5, 0, 12 + (r() - 0.5));
  for (let i = 0; i < 3; i++) k.box("#5b6168", 3.6, 2.2, 1.6, 34 + i * 4.5, 0, -14);
}

function vipDeck(k, D, label) {
  const c = cell(label, { bg: "#141210", fg: "#e9c46a", w: 256, h: 64, frame: "#e9c46a" });
  k.frame(D.x, D.z, D.facing);
  const W = 16, L = 10, H = 1.2;
  k.box("#6b4f3a", W, H, L, 0, 0, 0);
  k.box("#2a2420", 3, 0.6, 2.2, 0, 0, L / 2 + 1.1);
  for (const [a, b] of [[[-W / 2, -L / 2], [W / 2, -L / 2]], [[-W / 2, -L / 2], [-W / 2, L / 2]], [[W / 2, -L / 2], [W / 2, L / 2]], [[-W / 2, L / 2], [-2, L / 2]], [[2, L / 2], [W / 2, L / 2]]]) {
    const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
    k.box("#d9d9d9", len, 0.06, 0.06, (a[0] + b[0]) / 2, H + 1.0, (a[1] + b[1]) / 2, -Math.atan2(b[1] - a[1], b[0] - a[0]));
    k.box("#cfcfcf", len, 1.0, 0.02, (a[0] + b[0]) / 2, H, (a[1] + b[1]) / 2, -Math.atan2(b[1] - a[1], b[0] - a[0]), "solid2");
  }
  k.box("#1a1a1a", 7, 1.1, 0.9, 0, H, -L / 2 + 1.6);
  k.box("#ffb45a", 7, 0.06, 0.92, 0, H + 1.1, -L / 2 + 1.6, 0, "glow");
  k.box("#2a2420", 7.5, 2.4, 0.4, 0, H, -L / 2 + 0.3);
  k.plane("#d9a25e", 6.8, 0.9, 0, H + 1.9, -L / 2 + 0.51, 0, "glow");
  for (const sx of [-1, 1]) k.box("#3a3c42", 0.18, 3.6, 0.18, sx * 4.5, H, -L / 2 + 0.2);
  k.box("#141210", 8, 1.2, 0.2, 0, H + 3.6, -L / 2 + 0.2);
  k.sign(c, 4.8, 1.2, 0, H + 4.2, -L / 2 + 0.32, 0, SIGN_TINT);
  k.sign(c, 6, 1.5, 0, H + 0.03, 1, 0, SIGN_TINT, "sign", -Math.PI / 2);
  for (const [tx, tz] of [[-5.5, 1], [-3, 3], [3, 3], [5.5, 1]]) { k.cyl("#2b2b2e", 0.05, 1.05, tx, H, tz); k.cyl("#e9e2d2", 0.4, 0.05, tx, H + 1.05, tz, "solid", null, "cyl16"); }
  for (const sx of [-6.2, 6.2]) { k.cyl("#d9d9d9", 0.05, 2.6, sx, H, -1.5); k.cone("#f1ede4", 1.7, 0.6, sx, H + 2.4, -1.5); }
}

function sail(k, x, z, f, i) {
  k.frame(x, z, f);
  const hw = 5.5, hl = 6, hi = 6.4, lo = 4.6;
  const P = [[-hw, i % 2 ? hi : lo, -hl], [hw, i % 2 ? lo : hi, -hl], [hw, i % 2 ? hi : lo, hl], [-hw, i % 2 ? lo : hi, hl]];
  for (const [px, py, pz] of P) { k.cyl("#cfd3d8", 0.1, py + 0.4, px * 1.08, 0, pz * 1.08); }
  k.tris3("#efece4", [P[0], P[1], P[2]]);
  k.tris3("#efece4", [P[0], P[2], P[3]]);
}

function picnic(k, x, z, n, r) {
  k.frameRot(x, z, r() * Math.PI);
  const cols = Math.ceil(Math.sqrt(n));
  for (let i = 0; i < n; i++) {
    const tx = (i % cols - (cols - 1) / 2) * 3.4, tz = (Math.floor(i / cols) - (Math.ceil(n / cols) - 1) / 2) * 3.2;
    k.box("#9a6b42", 2.0, 0.06, 0.8, tx, 0.72, tz);
    for (const sz of [-0.68, 0.68]) k.box("#8a5f3a", 2.0, 0.05, 0.3, tx, 0.44, tz + sz);
    for (const sx of [-0.8, 0.8]) k.box("#3b3b3e", 0.08, 0.72, 1.6, tx + sx, 0, tz);
  }
}

function bins(k, x, z, f) {
  k.frame(x, z, f);
  ["#2e7d32", "#f9a825", "#1565c0"].forEach((c, i) => { k.box(c, 0.55, 1.0, 0.55, -0.62 + i * 0.62, 0, 0); k.box("#1c1c1e", 0.58, 0.06, 0.58, -0.62 + i * 0.62, 1.0, 0); });
}

function totem(k, x, z, f, name) {
  const c = cell(name, { bg: "#0d0d0f", fg: "#ffffff", w: 256, h: 64 });
  const logo = cell("BEACH, PLEASE!", { bg: "#0d0d0f", fg: "#3dff57", w: 256, h: 64 });
  k.frame(x, z, f);
  k.box("#0d0d0f", 1.1, 3.3, 0.36, 0, 0, 0);
  k.tris3("#2bd84a", [[-0.5, 3.3, 0.19], [0.5, 3.3, 0.19], [0, 2.55, 0.19]]);
  k.tris3("#2bd84a", [[0.5, 3.3, -0.19], [-0.5, 3.3, -0.19], [0, 2.55, -0.19]]);
  for (const [zz, ry] of [[0.185, 0], [-0.185, Math.PI]]) {
    k.sign(c, 1.04, 0.26, 0, 1.9, zz, ry, SIGN_TINT);
    k.sign(logo, 1.04, 0.26, 0, 1.45, zz, ry, SIGN_TINT);
  }
}

function fence(k) {
  let n = 0;
  for (let i = 0; i < VENUE.length; i++) {
    const a = VENUE[i], b = VENUE[(i + 1) % VENUE.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const ry = -Math.atan2(b[1] - a[1], b[0] - a[0]);
    for (let s = 1.75; s < L - 1; s += 3.5) {
      const x = a[0] + (b[0] - a[0]) * (s / L), z = a[1] + (b[1] - a[1]) * (s / L);
      if (GATES.some(([gx, gz]) => Math.hypot(x - gx, z - gz) < 16)) continue;
      k.frameRot(x, z, ry);
      k.box("#8f969c", 3.45, 2.0, 0.04, 0, 0.12, 0);
      k.box(n % 9 === 4 ? "#c724b1" : n % 9 === 0 ? "#1fbf3a" : "#0e0e10", 3.45, 1.15, 0.05, 0, 0.35, 0.03);
      k.box("#9a9a96", 0.62, 0.14, 0.22, -1.72, 0, 0);
      n++;
    }
  }
  return n;
}

// ---------------- sol: nisipul Arenei, piața Essence ----------------
function arenaSand(gk) {
  gk.frameRot(0, 0, 0);
  gk.gpoly("#e6cf9e", BIG.arenaSand, "g", 0.03);
  const { x, z } = BIG.arenaSwirl;
  for (let arm = 0; arm < 3; arm++) {
    let prev = null;
    for (let i = 0; i < 46; i++) {
      const a = arm * (TAU / 3) + i * 0.16, rr = 1.5 + i * 0.42, p = [x + Math.cos(a) * rr, z + Math.sin(a) * rr];
      if (prev) { const L = Math.hypot(p[0] - prev[0], p[1] - prev[1]); gk.gquad("#c99a72", 1.1 + i * 0.02, L + 0.2, (p[0] + prev[0]) / 2, (p[1] + prev[1]) / 2, Math.atan2(p[0] - prev[0], p[1] - prev[1]), "g", 0.05); }
      prev = p;
    }
  }
}

function essencePlaza(gk) {
  const { x, z, r } = BIG.essencePlaza;
  gk.frameRot(0, 0, 0);
  for (let i = 0; i < 28; i++) {
    const a = (i / 28) * TAU;
    gk.gquad("#b9aa86", 0.45, r, x + (Math.cos(a) * r) / 2, z + (Math.sin(a) * r) / 2, Math.atan2(Math.cos(a), Math.sin(a)), "g", 0.05);
  }
  for (const rr of [r * 0.45, r * 0.8]) for (let i = 0; i < 48; i++) {
    const a0 = (i / 48) * TAU, a1 = ((i + 1) / 48) * TAU;
    const p0 = [x + Math.cos(a0) * rr, z + Math.sin(a0) * rr], p1 = [x + Math.cos(a1) * rr, z + Math.sin(a1) * rr];
    gk.gquad("#b9aa86", 0.5, Math.hypot(p1[0] - p0[0], p1[1] - p0[1]) + 0.1, (p0[0] + p1[0]) / 2, (p0[1] + p1[1]) / 2, Math.atan2(p1[0] - p0[0], p1[1] - p0[1]), "g", 0.05);
  }
}

// =====================================================================================
export function makeMore(shared) {
  void shared;
  placed.length = 0;
  const k = new Kit(), gk = new Kit(), r = rng(2026);
  const top = new THREE.Group();
  const footprints = [];
  const counts = {};
  const count = (key, n = 1) => { counts[key] = (counts[key] || 0) + n; };
  const put = (x, z, rad, margin = 3) => { const p = settle(x, z, rad, margin); placed.push([p[0], p[1], rad]); footprints.push([p[0], p[1], rad + 1]); return p; };

  // --- standuri FOOD + CAFE/BAR, cu numele din legendă ---
  const binsAt = [];
  const foodList = Object.entries(FOOD_POS).map(([n, p]) => [+n, p]).concat(CAFE_EXTRA);
  for (const [num, [x0, z0]] of foodList) {
    const cafe = num >= 49;
    const [x, z] = put(x0, z0, cafe ? 2.6 : 3.0);
    foodStand(k, x, z, faceAisle(x, z), num, FOOD_NAMES[num], cafe, r);
    count(cafe ? "cafe" : "food");
    if (num % 5 === 0) binsAt.push([x, z]);
  }
  // --- FASHION 1–26 ---
  for (const [n, [x0, z0]] of Object.entries(FASHION_POS)) {
    const [x, z] = put(x0, z0, 2.8);
    fashionStand(k, x, z, faceAisle(x, z), +n, FASHION_NAMES[+n], r);
    count("fashion");
  }
  // --- parteneri A–W ---
  for (const [letter, name, x0, z0, col, acc] of PARTNERS) {
    const [x, z] = put(x0, z0, 4.6);
    partnerBooth(k, x, z, faceAisle(x, z), letter, name, col, acc);
    count("partners");
  }
  // --- experiențe-stand K, L, M și Love Beach ---
  for (const [letter, name, x0, z0, col, acc] of XP_STANDS) {
    const [x, z] = put(x0, z0, 4.6);
    partnerBooth(k, x, z, faceAisle(x, z), letter, name, col, acc);
    count("experienceStands");
  }

  // --- facilități ---
  for (const [x0, z0, n] of FAC.topup) {
    const [x, z] = put(x0, z0, n * 1.3 + 0.5);
    const f = faceAisle(x, z), fr = facingRot(f);
    for (let i = 0; i < n; i++) { const off = (i - (n - 1) / 2) * 2.3; kiosk(k, x + Math.cos(fr) * off, z - Math.sin(fr) * off, f, "TOP-UP $", "#0f3d22", "#3dff57"); count("topup"); }
  }
  for (const [x0, z0] of FAC.info) { const [x, z] = put(x0, z0, 2.5); kiosk(k, x, z, faceAisle(x, z), "i  INFO", "#1d4ed8", "#ffffff", "#9cc3ff", 3.0); count("info"); }
  for (const [x0, z0] of FAC.sgr) { const [x, z] = put(x0, z0, 1.6, 1); kiosk(k, x, z, faceAisle(x, z), "SGR · RETURN", "#1e7d3a", "#ffe14d", "#c8f7a0", 2.0); count("sgr"); }
  for (const [x0, z0] of FAC.atm) { const [x, z] = put(x0, z0, 1.5); kiosk(k, x, z, faceAisle(x, z), "ATM", "#123f8c", "#ffffff", "#9cc3ff", 1.4); count("atm"); }
  for (const [x0, z0] of FAC.mai) {
    const [x, z] = put(x0, z0, 4.5), f = faceAisle(x, z);
    const c = cell("POLIȚIA · MAI", { bg: "#0b3d91", fg: "#ffffff" });
    k.frame(x, z, f);
    k.box("#f2f2f2", 3.2, 2.6, 2.4, -1.8, 0, 0); k.box("#0b3d91", 3.25, 0.4, 2.45, -1.8, 1.6, 0);
    k.sign(c, 3.0, 0.75, -1.8, 2.25, 1.22, 0, SIGN_TINT);
    k.box("#f4f4f4", 2.0, 2.1, 5.0, 2.2, 0.3, 0); k.box("#0b3d91", 2.02, 0.35, 5.02, 2.2, 1.0, 0); k.box("#1b1b1f", 2.05, 0.6, 1.2, 2.2, 0.9, 2.0);
    k.box("#2a5bd7", 1.2, 0.15, 0.3, 2.2, 2.4, 1.2, 0, "glow");
    for (const sz of [-1.6, 1.6]) for (const sx of [1.2, 3.2]) k.cyl("#111111", 0.36, 0.3, sx, 0, sz);
    count("mai");
  }
  for (const [x0, z0] of FAC.medical) {
    const [x, z] = put(x0, z0, 4), f = faceAisle(x, z);
    const c = cell("MEDICAL", { bg: "#ffffff", fg: "#d0021b" });
    k.frame(x, z, f);
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) k.box("#d9dce0", 0.1, 2.6, 0.1, sx * 3, 0, sz * 3);
    k.box("#f5f5f5", 6, 2.4, 0.05, 0, 0.2, -3); k.cone("#f7f7f7", 4.3, 1.5, 0, 2.6, 0, "solid", true);
    k.box("#d0021b", 1.6, 0.4, 0.06, 0, 1.4, -2.95); k.box("#d0021b", 0.4, 1.6, 0.06, 0, 0.8, -2.95);
    k.sign(c, 2.6, 0.65, 0, 2.3, 3.05, 0, SIGN_TINT);
    k.box("#f2f2f2", 1.9, 0.5, 0.7, -1.4, 0, 0); k.box("#f2f2f2", 1.9, 0.5, 0.7, 1.4, 0, 0);
    count("medical");
  }
  for (const [x0, z0] of FAC.caravan) {
    const [x, z] = put(x0, z0, 5), f = faceAisle(x, z);
    const c = cell("DOCTORS CARAVAN", { bg: "#ffffff", fg: "#d0021b" });
    k.frame(x, z, f);
    k.box("#f4f4f2", 8, 2.9, 2.5, 0, 0.45, 0, 0); k.box("#d0021b", 8.02, 0.3, 2.52, 0, 1.3, 0);
    k.box("#f4f4f2", 1.4, 0.4, 1.4, -2, 3.35, 0); k.box("#1b1b1f", 2.2, 1.0, 0.04, 2.5, 1.7, 1.27);
    for (const sx of [-2.6, 2.4]) for (const sz of [-1.2, 1.2]) k.cyl("#111111", 0.4, 0.3, sx, 0, sz);
    k.sign(c, 4.4, 1.1, -0.8, 2.6, 1.27, 0, SIGN_TINT);
    k.box("#d0021b", 0.9, 0.25, 0.04, 2.5, 2.9, 1.27); k.box("#d0021b", 0.25, 0.9, 0.04, 2.5, 2.57, 1.27);
    k.box("#cfcfcf", 4, 0.06, 2.2, -0.5, 2.6, 2.3, 0, "solid2", 0.12);
    count("caravan");
  }
  for (const [x0, z0, f0] of FAC.lockers) {
    const [x, z] = put(x0, z0, 4, 0), c = cell("LOCKERS · FANBOX", { bg: "#1b1b1f", fg: "#f28c28" });
    k.frame(x, z, f0);
    for (let u = 0; u < 3; u++) {
      const ux = (u - 1) * 2.1;
      k.box("#f28c28", 2.0, 2.1, 0.65, ux, 0, 0);
      for (let c2 = 1; c2 < 4; c2++) k.box("#9a4f0d", 0.03, 2.0, 0.02, ux - 1 + c2 * 0.5, 0.05, 0.33);
      for (let rr = 1; rr < 5; rr++) k.box("#9a4f0d", 1.96, 0.03, 0.02, ux, rr * 0.42, 0.33);
    }
    k.box("#1b1b1f", 6.4, 0.9, 0.2, 0, 2.1, 0);
    k.sign(c, 3.6, 0.9, 0, 2.55, 0.11, 0, SIGN_TINT);
    k.plane("#e9eef2", 0.5, 0.35, -2.7, 1.3, 0.34, 0, "glow");
    count("lockers");
  }
  for (const [x0, z0] of FAC.water) {
    const [x, z] = put(x0, z0, 1.6), f = faceAisle(x, z), c = cell("FREE WATER", { bg: "#0a63b5", fg: "#ffffff" });
    k.frame(x, z, f);
    k.box("#9aa3ab", 2.2, 0.85, 0.55, 0, 0, 0);
    k.cyl("#1c6fc0", 0.42, 1.7, 0, 0.85, -0.05);
    for (let i = 0; i < 4; i++) k.box("#d0d4d8", 0.06, 0.3, 0.18, -0.75 + i * 0.5, 0.85, 0.2);
    k.box("#2b2b2e", 0.08, 2.6, 0.08, 1.0, 0, -0.2);
    k.sign(c, 1.4, 0.35, 1.0, 2.45, -0.15, 0, SIGN_TINT);
    count("water");
  }
  for (const [x0, z0] of FAC.charging) {
    const [x, z] = put(x0, z0, 1.2), f = faceAisle(x, z), c = cell("CHARGING", { bg: "#111114", fg: "#3ad1ff" });
    k.frame(x, z, f);
    k.box("#111114", 0.95, 2.3, 0.5, 0, 0, 0);
    k.plane("#58b8d8", 0.7, 0.9, 0, 1.4, 0.26, 0, "glow");
    k.box("#2b2b2e", 0.8, 0.05, 0.35, 0, 0.85, 0.38);
    k.sign(c, 0.95, 0.24, 0, 2.15, 0.255, 0, SIGN_TINT);
    k.sign(c, 0.95, 0.24, 0, 2.15, -0.255, Math.PI, SIGN_TINT);
    count("charging");
  }
  { // ghișeele CHECK-IN de la stația de autobuz (schimbul biletului pe brățară)
    const { x, z, n, facing } = FAC.checkin, fr = facingRot(facing), c = cell("CHECK-IN", { bg: "#e23cff", fg: "#ffffff" });
    for (let i = 0; i < n; i++) {
      const off = (i - (n - 1) / 2) * 4.2, bx = x + Math.cos(fr) * off, bz = z - Math.sin(fr) * off;
      k.frame(bx, bz, facing);
      k.box("#f2f2f2", 3.0, 1.1, 1.0, 0, 0, 0.6); k.box("#e8e8e8", 3.0, 2.4, 0.1, 0, 0, -0.8);
      for (const sx of [-1.45, 1.45]) k.box("#cfd2d6", 0.08, 2.6, 0.08, sx, 0, 1.0);
      k.box("#e23cff", 3.3, 0.12, 2.4, 0, 2.6, 0.2);
      k.sign(c, 2.4, 0.6, 0, 2.15, -0.74, 0, SIGN_TINT);
      k.plane("#9cc3ff", 0.5, 0.35, 0.8, 1.35, 1.12, 0, "glow", -0.5);
      count("checkin");
    }
    footprints.push([x, z, n * 2.4]);
  }

  // --- intrări ---
  arch(k, BIG.arch); footprints.push([BIG.arch.x, BIG.arch.z, 4], [BIG.arch.x + 17 * Math.cos(facingRot(BIG.arch.facing)), BIG.arch.z - 17 * Math.sin(facingRot(BIG.arch.facing)), 4]);
  letters(k, BIG.letters); footprints.push([BIG.letters.x, BIG.letters.z, 8]);
  globeFountain(k, BIG.globe); footprints.push([BIG.globe.x, BIG.globe.z, 6]);
  for (const [x, z, f] of BIG.controlNW) { controlTent(k, x, z, f, x === BIG.controlNW[0][0] ? "FAST LANE" : "SECURITY CHECK"); footprints.push([x, z, 8]); count("controlTents"); }
  for (const [x, z, f] of BIG.controlSE) { controlTent(k, x, z, f, x === BIG.controlSE[0][0] ? "FAST LANE" : "SECURITY CHECK"); footprints.push([x, z, 8]); count("controlTents"); }
  for (const [x, z, f] of BIG.fastLane) fastLaneFloor(gk, x, z, f);
  { const D = BIG.domeSE; k.frameRot(D.x, D.z, 0); k.hemi("#e0469a", D.r, 0, 0, 0); k.box("#2a1a24", 2.2, 2.4, 0.4, 0, 0, D.r - 0.1); footprints.push([D.x, D.z, D.r + 1]); }

  // --- atracții ---
  const crown = starFlyer(k, BIG.starFlyer, top);
  const pend = pendulum(k, BIG.pendulum, top);
  footprints.push([BIG.starFlyer.x, BIG.starFlyer.z, 12], [BIG.pendulum.x, BIG.pendulum.z, 9]);
  cokeSphere(k, BIG.coke); footprints.push([BIG.coke.x, BIG.coke.z, 11]);
  latticeTower(k, BIG.lattice); footprints.push([BIG.lattice.x, BIG.lattice.z, 4]);
  feathers(k, BIG.feathers); footprints.push([BIG.feathers.x, BIG.feathers.z, 3]);

  // --- scena principală: FOH, backstage; Arena: punțile UVIP / VIP ---
  foh(k, BIG.foh); footprints.push([BIG.foh.x, BIG.foh.z, 7]);
  backstage(k, BIG.backstage, r); footprints.push([BIG.backstage.x, BIG.backstage.z, 40]);
  vipDeck(k, BIG.uvip, "UVIP"); vipDeck(k, BIG.vip, "VIP"); footprints.push([BIG.uvip.x, BIG.uvip.z, 9], [BIG.vip.x, BIG.vip.z, 9]);

  // --- promenada: pânze, mese, coșuri, totemuri ---
  SAILS.forEach(([x, z, f], i) => sail(k, x, z, f, i));
  count("sails", SAILS.length);
  for (const [x0, z0, n] of TABLES) { const [x, z] = put(x0, z0, 4, 2); picnic(k, x, z, n, r); count("picnicTables", n); }
  for (const [x, z] of binsAt) { const [bx, bz] = settle(x + 4, z + 3, 1, 1); bins(k, bx, bz, faceAisle(bx, bz)); count("binTriplets"); }
  for (const [x0, z0] of TOTEMS) {
    const [x, z] = settle(x0 + 9, z0 + 4, 1, 2);
    let best = LANDMARKS[0], bd = Infinity;
    for (const L of LANDMARKS) { const d = Math.hypot(L[1] - x, L[2] - z); if (d < bd) { bd = d; best = L; } }
    totem(k, x, z, azimuth(x, z, best[1], best[2]) + 180, best[0]);
    count("totems");
  }
  counts.fencePanels = fence(k);

  // --- sol ---
  arenaSand(gk); essencePlaza(gk);

  // --- asamblare ---
  top.name = "bpmore:top";
  for (const m of k.build()) top.add(m);
  const ground = new THREE.Group(); ground.name = "bpmore:ground";
  for (const m of gk.build()) { m.material.depthTest = false; m.material.depthWrite = false; ground.add(m); }
  for (const g of [top, ground]) g.traverse((o) => { o.frustumCulled = false; if (!o.userData.animated) o.updateMatrix(); });
  top.userData.counts = counts;

  return {
    ground,
    top,
    footprints,
    update(t, beat, bar, drop) {
      void bar;
      crown.rotation.y = t * 0.85;
      crown.position.y = 23 + Math.sin(t * 0.21) * 1.2 + drop * 0.6;
      crown.updateMatrix();
      pend.pivot.rotation.z = Math.sin(t * 0.72) * (1.05 + beat * 0.03);
      pend.pivot.updateMatrix();
      pend.disc.rotation.y = t * 1.4;
      pend.disc.updateMatrix();
    },
  };
}
