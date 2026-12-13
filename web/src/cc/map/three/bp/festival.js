// Festivalul (portat din bp3d/src/festival.js): scenele, roata, barurile, mâncarea, toaletele, porțile,
// stâlpii de lumină, solul incintei, corturile și mașinile. Adaptat pentru stratul MapLibre:
// fără fog/Points/bloom, fascicule mult mai puține și mai blânde, culori puțin desaturate pentru noapte.
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { pip, ribbon, fillPoly, geom, rng, textTexture, trussTexture, radialTexture, TAU, polyArea, bbox, nightColor, animated, font } from "./util.js";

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

// ---------- ecran LED: imagini animate în culorile scenei, logo, grilă de pixeli ----------
export function ledMaterial(pal, logoTex, mode = 0) {
  const m = new THREE.ShaderMaterial({
    fog: false,
    uniforms: {
      uTime: { value: 0 }, uBeat: { value: 0 }, uA: { value: nightColor(pal[0], 0.15) }, uB: { value: nightColor(pal[1], 0.15) }, uC: { value: nightColor(pal[2], 0.15) },
      uLogo: { value: logoTex }, uMode: { value: mode }, uScene: { value: 0 }, uRes: { value: new THREE.Vector2(160, 90) }, uOn: { value: 1 },
    },
    vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }`,
    fragmentShader: /* glsl */ `
      uniform float uTime, uBeat, uMode, uScene, uOn; uniform vec3 uA, uB, uC; uniform sampler2D uLogo; uniform vec2 uRes;
      varying vec2 vUv;
      void main(){
        vec2 uv = vUv; float t = uTime;
        vec2 px = (floor(uv * uRes) + .5) / uRes;
        float s = mod(uScene, 4.);
        vec3 col;
        if (s < 1.) { float k = sin(px.x * 9. + t * 2.) + sin(px.y * 7. - t * 1.3) + sin((px.x + px.y) * 5. + t);
          col = mix(uA, uB, .5 + .5 * sin(k * 1.6)); col = mix(col, uC, smoothstep(.6, 1., sin(k * 3.1 + t))); }
        else if (s < 2.) { float r = length(px - .5); col = mix(uB, uA, step(.5, fract(r * 6. - t * 1.6))); col *= .55 + .45 * uBeat; }
        else if (s < 3.) { float b = step(.5, fract(px.x * 8. + t * .8 + sin(px.y * 3.) * .2)); col = mix(uC * .2, uA, b); col += uB * pow(max(0., 1. - abs(px.y - fract(t * .5)) * 5.), 3.) * .6; }
        else { float n = fract(sin(dot(floor(px * vec2(16., 9.)) + floor(t * 6.), vec2(12.9, 78.2))) * 43758.5); col = mix(uA, uB, n) * step(.35, n); }
        vec4 logo = texture2D(uLogo, vec2((uv.x - .5) * 1.15 + .5, (uv.y - .5) * 1.6 + .5));
        float inLogo = step(abs(uv.x - .5), .44) * step(abs(uv.y - .5), .31);
        col = mix(col * .5, vec3(.9), logo.a * inLogo * (uMode < .5 ? 1. : 0.));
        vec2 g = fract(uv * uRes); float dots = smoothstep(.02, .18, g.x) * smoothstep(.02, .18, g.y) * smoothstep(.98, .82, g.x) * smoothstep(.98, .82, g.y);
        col *= (.6 + .4 * dots) * (.72 + uBeat * .2) * uOn;
        float l = dot(col, vec3(.299, .587, .114));
        col = clamp(mix(vec3(l), col, .85), 0., 1.);
        gl_FragColor = vec4(col, 1.);
        #include <colorspace_fragment>
      }`,
  });
  CTX.U.push(m.uniforms);
  return m;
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

// ================= SCENA =================
export function makeStage(spec) {
  const { w = 60, h = 22, d = 20, pal = ["#ff2d8a", "#ffb000", "#28d7ff"], kind = "main", name = "" } = spec;
  const g = new THREE.Group();
  g.position.set(spec.x, 0, spec.z);
  g.rotation.y = facingRot(spec.facing);
  const ground = new THREE.Group();
  ground.position.copy(g.position); ground.rotation.copy(g.rotation);
  const dark = lam("#15181c");
  const metal = trussMat(kind === "main" ? "#8b929b" : "#7a8189");
  const black = lam("#0b0c0e");
  const beams = [], lasers = [], screens = [];

  // podea + fustă
  const deck = new THREE.Mesh(new THREE.BoxGeometry(w * 0.86, 2.2, d), dark); deck.position.set(0, 1.1, 0); g.add(deck);
  const wing = new THREE.Mesh(new THREE.BoxGeometry(w, 1.6, d * 0.6), black); wing.position.set(0, 0.8, -d * 0.2); g.add(wing);
  // turnuri + acoperiș din grinzi
  const tw = kind === "main" ? 2.6 : 1.8;
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    const t = new THREE.Mesh(trussBox(tw, h, tw, 0.5), metal); t.position.set(sx * w * 0.43, h / 2, sz * d * 0.42); g.add(t);
  }
  const roofW = w * 0.9;
  for (const sz of [-1, 0, 1]) {
    const b = new THREE.Mesh(trussBox(roofW, tw, tw, 0.5), metal); b.position.set(0, h, sz * d * 0.42); g.add(b);
  }
  for (const sx of [-1, -0.33, 0.33, 1]) {
    const b = new THREE.Mesh(trussBox(tw * 0.8, tw * 0.8, d * 0.86, 0.5), metal); b.position.set(sx * w * 0.43, h, 0); g.add(b);
  }
  if (kind === "main") {
    const roof = new THREE.Mesh(new THREE.CylinderGeometry(d * 0.75, d * 0.75, roofW * 1.02, 24, 1, true, Math.PI * 0.32, Math.PI * 0.36), lam("#101215", { side: THREE.DoubleSide }));
    roof.rotation.z = Math.PI / 2; roof.position.set(0, h - d * 0.75 * Math.cos(Math.PI * 0.18) + 3.2, 0); g.add(roof);
  } else {
    const roof = new THREE.Mesh(new THREE.BoxGeometry(roofW * 1.02, 0.5, d * 0.95), lam("#121418")); roof.position.set(0, h + tw * 0.6, 0); g.add(roof);
  }
  // ecranul principal + ecranele laterale (IMAG)
  const logo = logoTexture(spec.logo || "BEACH, PLEASE!", spec.logoSub || "");
  const bgW = w * (kind === "main" ? 0.62 : 0.66), bgH = (h - 4) * 0.74;
  const led = ledMaterial(pal, logo, 0);
  led.uniforms.uRes.value.set(Math.round(bgW * 3), Math.round(bgH * 3));
  const bg = new THREE.Mesh(new THREE.PlaneGeometry(bgW, bgH), led); bg.position.set(0, 2.6 + bgH / 2 + 0.6, -d * 0.4); g.add(bg);
  screens.push(led);
  const frame = new THREE.Mesh(new THREE.BoxGeometry(bgW + 1, bgH + 1, 0.6), black); frame.position.set(0, bg.position.y, -d * 0.4 - 0.45); g.add(frame);
  if (kind === "main" || kind === "second") {
    const sideW = kind === "main" ? 9 : 6, sideH = sideW * 1.55;
    for (const sx of [-1, 1]) {
      const sm = ledMaterial([pal[1], pal[0], pal[2]], logo, 1);
      sm.uniforms.uRes.value.set(sideW * 4, sideH * 4);
      const s = new THREE.Mesh(new THREE.PlaneGeometry(sideW, sideH), sm);
      s.position.set(sx * (w * 0.5 + sideW * 0.6), h * 0.52 + 2, -d * 0.1); s.rotation.y = -sx * 0.18; g.add(s);
      screens.push(sm);
      const fr = new THREE.Mesh(new THREE.BoxGeometry(sideW + 0.8, sideH + 0.8, 0.5), black); fr.position.copy(s.position); fr.position.z -= 0.35; fr.rotation.y = s.rotation.y; g.add(fr);
      const leg = new THREE.Mesh(trussBox(1.4, h * 0.52 + 2 - sideH / 2, 1.4), metal); leg.position.set(s.position.x, (h * 0.52 + 2 - sideH / 2) / 2, s.position.z - 0.6); g.add(leg);
    }
  }
  if (kind === "main") {
    // aripi LED în trepte
    for (const sx of [-1, 1]) for (let k = 0; k < 4; k++) {
      const sh = h * (0.95 - k * 0.17), sw = 2.6;
      const wm = ledMaterial([pal[(k + 1) % 3], pal[k % 3], pal[2]], logo, 1);
      wm.uniforms.uRes.value.set(10, Math.round(sh * 3));
      const s = new THREE.Mesh(new THREE.PlaneGeometry(sw, sh), wm);
      s.position.set(sx * (w * 0.5 + 15 + k * 4.2), sh / 2 + 0.5, -d * 0.25 - k * 1.2); s.rotation.y = -sx * 0.32; g.add(s);
      screens.push(wm);
    }
    // sistemele de sunet suspendate
    for (const sx of [-1, 1]) for (const ox of [0, 1]) {
      const pa = new THREE.Mesh(new THREE.BoxGeometry(1.6, 9, 1.4), black); pa.position.set(sx * (w * 0.4 + ox * 3.2), h - 6.2, d * 0.44); pa.rotation.x = 0.08; g.add(pa);
    }
    const sign = signMesh(spec.title || "BEACH, PLEASE!", 4.2, pal[0], 0.95, 900);
    sign.position.set(0, h + 5.2, d * 0.42); g.add(sign);
  } else if (name) {
    const sign = signMesh(name.toUpperCase(), kind === "small" ? 1.6 : 2.6, pal[0], 0.9, 800);
    sign.position.set(0, h + 2.6, d * 0.48); g.add(sign);
  }
  // gard în fața scenei
  const bar = new THREE.Mesh(new THREE.BoxGeometry(w * 0.9, 1.2, 0.5), lam("#5a6068")); bar.position.set(0, 0.6, d / 2 + 3.5); g.add(bar);

  // moving heads pe grinda din față → fasciculele (mult mai puține decât în replică)
  const nTop = kind === "main" ? 4 : kind === "second" ? 4 : 2;
  const L = kind === "main" ? 150 : kind === "second" ? 95 : 55;
  for (let i = 0; i < nTop; i++) {
    const piv = new THREE.Object3D();
    piv.position.set(((i + 0.5) / nTop - 0.5) * w * 0.82, h - 1.6, d * 0.42);
    const b = makeBeam(pal[i % 3], L, kind === "main" ? 6 : 4.5);
    piv.add(b);
    const head = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.8, 0.7), black); piv.add(head);
    g.add(animated(piv));
    beams.push({ piv, mat: b.material, top: true, k: i, n: nTop, phase: i * 0.7 });
  }
  // lasere: doar scena mare, doar la drop
  if (kind === "main") {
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
  const wR = kind === "main" ? 95 : kind === "second" ? 55 : 30;
  const wash = new THREE.Mesh(new THREE.PlaneGeometry(wR * 2, wR * 2.2), washMat);
  wash.rotation.x = -Math.PI / 2; wash.position.set(0, 0.25, d / 2 + wR * 0.75); wash.renderOrder = 9; ground.add(wash);

  // turnul FOH în mijlocul publicului
  if (kind === "main" || kind === "second") {
    const foh = new THREE.Group(); const z = d / 2 + (kind === "main" ? 58 : 34);
    const base = new THREE.Mesh(trussBox(8, 7, 7), metal); base.position.y = 3.5; foh.add(base);
    const fr = new THREE.Mesh(new THREE.BoxGeometry(8.6, 0.4, 7.6), dark); fr.position.y = 7.2; foh.add(fr);
    const tent = new THREE.Mesh(new THREE.BoxGeometry(8.4, 3, 7.4), lam("#1a1d21")); tent.position.y = 1.5; foh.add(tent);
    const gl = new THREE.Mesh(new THREE.PlaneGeometry(7, 1.2), glow("#8fd3ff", 1.2));
    gl.position.set(0, 1.6, -3.75); gl.rotation.y = Math.PI; foh.add(gl);
    foh.position.set(0, 0, z); g.add(foh);
    if (kind === "main") for (const sx of [-1, 1]) {
      const dl = new THREE.Group(); dl.position.set(sx * 38, 0, d / 2 + 95);
      const t = new THREE.Mesh(trussBox(2, 14, 2), metal); t.position.y = 7; dl.add(t);
      const pa = new THREE.Mesh(new THREE.BoxGeometry(1.4, 5, 1.2), black); pa.position.set(0, 11, 1); dl.add(pa);
      g.add(dl);
    }
  }
  const fv = facingVec(spec.facing);
  return {
    group: g, ground, beams, lasers, screens, wash: washMat, pal: pal.map(p => nightColor(p, 0.2)), spec,
    front: [spec.x + fv[0] * (d / 2 + 4), spec.z + fv[1] * (d / 2 + 4)], dir: fv, w,
    top: new THREE.Vector3(spec.x, h + 8, spec.z),
  };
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
  const metal = lam("#c9ced6");
  const hubY = R + 3.5;
  for (const sz of [-1, 1]) for (const sx of [-1, 1]) {
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.5, Math.hypot(hubY, R * 0.5), 6), metal);
    leg.position.set(sx * R * 0.25, hubY / 2, sz * 2.2); leg.rotation.z = -sx * Math.atan2(R * 0.5, hubY); g.add(leg);
  }
  const rot = new THREE.Group(); rot.position.y = hubY;
  const rings = [];
  for (const off of [-1.2, 1.2]) { const r = new THREE.TorusGeometry(R, 0.28, 6, 72); r.translate(0, 0, off); rings.push(r); }
  for (let i = 0; i < 24; i++) { const a = (i / 24) * TAU, s = new THREE.BoxGeometry(0.16, R, 0.16); s.translate(0, R / 2, 0); s.rotateZ(a); rings.push(s); }
  rot.add(new THREE.Mesh(mergeGeometries(rings), metal));
  // LED-uri pe cerc: instanțe mici, cu lumini care aleargă (culorile actualizate pe CPU)
  const N = 120, ledGeo = new THREE.OctahedronGeometry(0.32, 0);
  const leds = new THREE.InstancedMesh(ledGeo, new THREE.MeshBasicMaterial({ fog: false, toneMapped: false }), N);
  const M = new THREE.Matrix4(), col = new THREE.Color();
  for (let i = 0; i < N; i++) {
    const a = (i / N) * TAU;
    M.makeTranslation(Math.cos(a) * R, Math.sin(a) * R, i % 2 ? 1.25 : -1.25);
    leds.setMatrixAt(i, M); leds.setColorAt(i, col.set(0x000000));
  }
  rot.add(leds);
  g.add(animated(rot));
  // cabine: un InstancedMesh actualizat pe CPU
  const cab = new THREE.InstancedMesh(new THREE.BoxGeometry(2, 2.2, 2.4), lam("#e8ebef", { emissive: C("#ffcf7a"), emissiveIntensity: 0.25 }), 18);
  g.add(animated(cab));
  const A = nightColor("#ff3d9a", 0.25), B = nightColor("#36e2ff", 0.25);
  return {
    group: g,
    update(t) {
      const a0 = t * 0.045;
      rot.rotation.z = a0; rot.updateMatrix();
      for (let i = 0; i < 18; i++) { const a = (i / 18) * TAU + a0; M.makeTranslation(Math.cos(a) * R, hubY + Math.sin(a) * R - 1.8, 0); cab.setMatrixAt(i, M); }
      cab.instanceMatrix.needsUpdate = true;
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
export function makeBar(spec) {
  const g = new THREE.Group(); g.position.set(spec.x, 0, spec.z); g.rotation.y = facingRot(spec.facing || 0);
  const w = spec.w || 14;
  const body = new THREE.Mesh(new THREE.BoxGeometry(w, 3.2, 5), lam(spec.body || "#2a2420")); body.position.y = 1.6; g.add(body);
  const roof = new THREE.Mesh(new THREE.BoxGeometry(w + 2, 0.35, 7.5), lam("#16181b")); roof.position.set(0, 3.6, 0.8); g.add(roof);
  const counter = new THREE.Mesh(new THREE.BoxGeometry(w * 0.94, 0.35, 0.4), glow(spec.light || "#ffb45a", 1.8)); counter.position.set(0, 1.25, 2.55); g.add(counter);
  const under = new THREE.Mesh(new THREE.PlaneGeometry(w * 0.94, 1.8), glow(spec.light || "#ffb45a", 0.7)); under.position.set(0, 2.3, 2.52); g.add(under);
  if (spec.sign) { const s = signMesh(spec.sign, 1.5, spec.signCol || "#ffffff", 0.85); s.position.set(0, 4.6, 3.4); g.add(s); }
  return g;
}

export function makeFoodRow(spec) {
  const g = new THREE.Group(); g.position.set(spec.x, 0, spec.z); g.rotation.y = facingRot(spec.facing || 0);
  const n = spec.n || 8, gap = 9.5, cols = ["#3b2a2a", "#2a3340", "#3a3424", "#28362c", "#3a2c3d", "#30302f"];
  const lightPts = [];
  for (let i = 0; i < n; i++) {
    const x = (i - (n - 1) / 2) * gap;
    const truck = new THREE.Mesh(new THREE.BoxGeometry(6.4, 3, 2.6), lam(cols[i % cols.length])); truck.position.set(x, 1.7, 0); g.add(truck);
    const cab = new THREE.Mesh(new THREE.BoxGeometry(1.6, 2.2, 2.4), lam("#202326")); cab.position.set(x + 3.9, 1.3, 0); g.add(cab);
    const win = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 1.2), glow(["#ffcf8a", "#ffd9a0", "#ffe9c4"][i % 3], 1.6)); win.position.set(x, 2.1, 1.31); g.add(win);
    const awn = new THREE.Mesh(new THREE.BoxGeometry(4.6, 0.08, 1.4), lam(["#7a2131", "#1f4f7a", "#7a5a1f", "#23663f"][i % 4])); awn.position.set(x, 3, 1.9); awn.rotation.x = 0.25; g.add(awn);
    for (let k = 0; k < 9; k++) { const u = k / 8; lightPts.push(x - 4.7 + u * 9.5, 4.6 - Math.sin(u * Math.PI) * 0.8, 4.2); }
  }
  addBulbs(g, lightPts, "#ffd28a", 0.26);
  return g;
}

export function makeToilets(spec) {
  const g = new THREE.Group(); g.position.set(spec.x, 0, spec.z); g.rotation.y = facingRot(spec.facing || 0);
  const n = spec.n || 12;
  const parts = [];
  for (let i = 0; i < n * 2; i++) { const b = new THREE.BoxGeometry(1.25, 2.3, 1.3); b.translate((i % n - (n - 1) / 2) * 1.4, 1.15, i < n ? 0 : 2.8); parts.push(b); }
  g.add(new THREE.Mesh(mergeGeometries(parts), lam("#1f4f8f")));
  const lamp = new THREE.Mesh(new THREE.BoxGeometry(n * 1.4, 0.12, 0.12), glow("#cfe6ff", 1.1)); lamp.position.set(0, 2.5, 1.4); g.add(lamp);
  return g;
}

export function makeGate(spec) {
  const g = new THREE.Group(); g.position.set(spec.x, 0, spec.z); g.rotation.y = facingRot(spec.facing || 0);
  const span = spec.w || 26, h = 9;
  const mat = lam("#1a1d22");
  for (const sx of [-1, 1]) { const p = new THREE.Mesh(new THREE.BoxGeometry(3, h, 3), mat); p.position.set(sx * span / 2, h / 2, 0); g.add(p); }
  const top = new THREE.Mesh(new THREE.BoxGeometry(span + 3, 2.6, 2.4), mat); top.position.set(0, h + 1.3, 0); g.add(top);
  const s = signMesh(spec.text || "BEACH, PLEASE!", 1.9, spec.col || "#ff3d9a", 0.95, 900); s.position.set(0, h + 1.3, 1.25); g.add(s);
  const s2 = s.clone(); s2.position.z = -1.25; s2.rotation.y = Math.PI; g.add(s2);
  const lanes = spec.lanes || 10;
  for (let i = 0; i <= lanes; i++) {
    const b = new THREE.Mesh(new THREE.BoxGeometry(0.25, 1.1, 7), lam("#4a5058"));
    b.position.set((i / lanes - 0.5) * (span - 3), 0.55, 0); g.add(b);
  }
  const strip = new THREE.Mesh(new THREE.BoxGeometry(span + 3, 0.18, 0.2), glow(spec.col || "#ff3d9a", 1.6)); strip.position.set(0, h - 0.1, 1.25); g.add(strip);
  return g;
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
