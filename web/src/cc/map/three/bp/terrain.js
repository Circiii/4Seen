// Terenul festivalului: gazonul incintei, aleile, piațetele, parcarea, campingul, gardul Heras, copacii, palmierii
// și mobilierul de pe alei. Solul incintei e un singur ShaderMaterial: aleile, bordurile și insulele sunt câmpuri
// de distanță calculate în shader (muchii curate la orice zoom); uzura, iarba călcată și lumina stâlpilor sunt
// pictate o singură dată într-o hartă (canvas) peste incintă. Tot ce are înălțime e instanțiat.
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { texGrass } from "../textures";
import pamantUrl from "../tex/pamant.jpg";
import paveleUrl from "../tex/pavele.jpg";
import pietrisUrl from "../tex/pietris.jpg";
import { VENUE, NODES, EDGES, STAGES, SPOTS, EXPERIENCES, FACILITIES, AREAS, GEO_CAMPING, GEO_VENUE_PARKING } from "./data.js";
import { pip, rng, TAU, fillPoly, geom, bbox } from "./util.js";

const loader = new THREE.TextureLoader();
const TEX = new Map();
function tex(url) {
  if (!TEX.has(url)) {
    const t = loader.load(url);
    t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
    TEX.set(url, t);
  }
  return TEX.get(url);
}
const fv = deg => [Math.sin(deg * Math.PI / 180), -Math.cos(deg * Math.PI / 180)]; // fața (busolă) → vector x/z

// ================= aleile: promenada pavată (cu booth-uri) și aleile de pietriș =================
const PROM = new Set(["n1|n2", "n2|n3", "n3|n4", "r3|c1", "c1|c2", "c2|e3"]);
const GATE_NODES = new Set(["eNW", "eSE"]);
export const ALLEYS = EDGES.map(([a, b]) => {
  const pave = PROM.has(a + "|" + b) || PROM.has(b + "|" + a);
  return { a: NODES[a], b: NODES[b], ka: a, kb: b, pave, hw: pave ? 6.5 : GATE_NODES.has(a) || GATE_NODES.has(b) ? 5 : 3.6 };
});
/** piațete: [x, z, rază, rază insulă] (sensurile giratorii au insulă cu iarbă, porțile au o esplanadă) */
const PLAZAS = [
  ...["r1", "r2", "r3", "r4"].map(k => [...NODES[k], 12.5, 5.5]),
  ...["eNW", "eSE"].map(k => [...NODES[k], 17, -1]),
];

/** stâlpii de iluminat: aceeași împărțire ca la makeLightPoles */
export function polePoints(paths, step) {
  const pts = [];
  for (const p of paths) for (let i = 0; i < p.length - 1; i++) {
    const [ax, az] = p[i], [bx, bz] = p[i + 1], L = Math.hypot(bx - ax, bz - az);
    for (let s = step / 2; s < L; s += step) pts.push([ax + (bx - ax) * s / L, az + (bz - az) * s / L]);
  }
  return pts;
}

// ================= harta de uzură (R = pământ bătătorit, G = iarbă călcată, B = lumina stâlpilor) =================
const MB = (() => { const b = bbox(VENUE); return { x0: b.x0 - 8, z0: b.z0 - 8, x1: b.x1 + 8, z1: b.z1 + 8 }; })();
function paintMap(poles) {
  const S = 1024, W = MB.x1 - MB.x0, H = MB.z1 - MB.z0;
  const c = document.createElement("canvas"); c.width = c.height = S;
  const g = c.getContext("2d");
  g.fillStyle = "#000"; g.fillRect(0, 0, S, S);
  g.setTransform(S / W, 0, 0, S / H, -MB.x0 * S / W, -MB.z0 * S / H);
  g.globalCompositeOperation = "lighter";
  const col = (ch, a) => ch === 0 ? `rgba(255,0,0,${a})` : ch === 1 ? `rgba(0,255,0,${a})` : `rgba(0,0,255,${a})`;
  /** pată eliptică moale: rx de-a curmezișul, rz de-a lungul direcției d */
  const blob = (x, z, rx, rz, d, ch, k, mid = 0.75) => {
    g.save(); g.translate(x, z); g.rotate(Math.atan2(-d[0], d[1])); g.scale(rx, rz);
    const gr = g.createRadialGradient(0, 0, 0, 0, 0, 1);
    gr.addColorStop(0, col(ch, k)); gr.addColorStop(0.5, col(ch, k * mid)); gr.addColorStop(1, col(ch, 0));
    g.fillStyle = gr; g.beginPath(); g.arc(0, 0, 1, 0, TAU); g.fill(); g.restore();
  };
  const spot = (x, z, r, kr, kg) => { if (kr) blob(x, z, r, r, [0, 1], 0, kr); if (kg) blob(x, z, r * 1.8, r * 1.8, [0, 1], 1, kg, 0.6); };
  const line = (a, b, w, ch, k) => { g.strokeStyle = col(ch, k); g.lineWidth = w; g.lineCap = "round"; g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke(); };

  // publicul din fața scenelor: pământ gol în centru, iarbă călcată în jur
  for (const s of STAGES) {
    const d = fv(s.facing), fx = s.x + d[0] * s.d / 2, fz = s.z + d[1] * s.d / 2;
    const [L, Wd] = s.kind === "main" ? [42, 54] : s.kind === "second" ? [27, 34] : [10, 13];
    blob(fx + d[0] * L, fz + d[1] * L, Wd, L * 1.05, d, 0, 0.95, 0.85);
    blob(fx + d[0] * L, fz + d[1] * L, Wd * 1.4, L * 1.45, d, 1, 0.85);
  }
  for (const s of SPOTS) {
    if (s.id === "eclipse") { const d = fv(200); blob(s.x + d[0] * 12, s.z + d[1] * 12, 15, 13, d, 0, 0.85); blob(s.x + d[0] * 12, s.z + d[1] * 12, 24, 20, d, 1, 0.7); }
    else spot(s.x, s.z, 12, 0.7, 0.6);
  }
  // zonele mari bătătorite (piețele dintre scene)
  for (const [x, z, r] of [[150, 22, 46], [3, 105, 48], [248, -30, 40], [150, -100, 44], [60, -150, 36]]) { blob(x, z, r, r, [0, 1], 1, 0.55, 0.7); blob(x, z, r * 0.75, r * 0.7, [0.3, 0.95], 0, 0.42, 0.8); }
  const RX = { park: [30, 0.55], theatre: [26, 0.5], hype: [28, 0.6], dinner: [14, 0.4], wheel: [18, 0.7], tower: [9, 0.5], rink: [16, 0.35], court: [16, 0.3] };
  for (const e of EXPERIENCES) { const [r, k] = RX[e.kind] || [14, 0.4]; spot(e.x, e.z, r, k, 0.5); }
  // barurile, mâncarea, toaletele: pământ gol în față + poteci de dorință spre cel mai apropiat nod
  const nodes = Object.values(NODES);
  const nearest = (x, z) => nodes.reduce((m, n) => Math.hypot(n[0] - x, n[1] - z) < Math.hypot(m[0] - x, m[1] - z) ? n : m, nodes[0]);
  for (const [x, z] of FACILITIES.bars) {
    if (!pip(x, z, VENUE)) continue;
    spot(x, z, 15, 0.85, 0.6);
    const n = nearest(x, z); line([x, z], n, 2.6, 0, 0.42); line([x, z], n, 6, 1, 0.35);
  }
  for (const f of FACILITIES.food) {
    const d = fv(f.facing);
    blob(f.x + d[0] * 6, f.z + d[1] * 6, f.n * 4.9 + 4, 8, d, 0, 0.7); blob(f.x + d[0] * 6, f.z + d[1] * 6, f.n * 5.4 + 10, 16, d, 1, 0.6);
  }
  for (const [x, z, fc] of FACILITIES.toilets) {
    const d = fv(fc); blob(x, z, 15, 11, d, 0, 0.8); blob(x, z, 22, 17, d, 1, 0.55);
    const n = nearest(x, z); line([x, z], n, 2.4, 0, 0.4); line([x, z], n, 5, 1, 0.3);
  }
  for (const e of FACILITIES.entrances) spot(e.x, e.z, 22, 0.75, 0.6);
  spot(FACILITIES.hospital.x, FACILITIES.hospital.z, 14, 0.5, 0.4);
  { // VIP: iarbă călcată pe toată suprafața
    g.fillStyle = col(1, 0.35); g.beginPath();
    FACILITIES.vip.poly.forEach(([x, z], i) => (i ? g.lineTo(x, z) : g.moveTo(x, z))); g.closePath(); g.fill();
  }
  // marginile aleilor: iarba de lângă alee e mereu călcată
  for (const al of ALLEYS) { line(al.a, al.b, al.hw * 2 + 7, 1, 0.32); line(al.a, al.b, al.hw * 2 + 2.2, 0, 0.26); }
  for (const [x, z, R] of PLAZAS) spot(x, z, R + 4, 0.2, 0.4);
  // lumina stâlpilor (7 m): pata caldă de sub fiecare stâlp
  for (const [x, z] of poles) {
    const gr = g.createRadialGradient(x, z, 0, x, z, 17);
    gr.addColorStop(0, col(2, 1)); gr.addColorStop(0.18, col(2, 0.72)); gr.addColorStop(0.42, col(2, 0.3)); gr.addColorStop(0.7, col(2, 0.08)); gr.addColorStop(1, col(2, 0));
    g.fillStyle = gr; g.beginPath(); g.arc(x, z, 17, 0, TAU); g.fill();
  }
  const t = new THREE.CanvasTexture(c);
  t.flipY = false; t.colorSpace = THREE.NoColorSpace; t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping;
  return t;
}

// ================= shaderul solului (MODE 0 = incinta, 1 = camping, 2 = parcare) =================
const NOISE = /* glsl */ `
  float h12(vec2 p){ vec3 p3 = fract(vec3(p.xyx) * .1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
  float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
    return mix(mix(h12(i), h12(i + vec2(1, 0)), f.x), mix(h12(i + vec2(0, 1)), h12(i + vec2(1, 1)), f.x), f.y); }
  float fbm(vec2 p){ float s = 0., a = .5; for (int i = 0; i < 4; i++){ s += a * vn(p); p = mat2(1.6, 1.2, -1.2, 1.6) * p + 5.1; a *= .5; } return s; }
  // textura la două scări rotite, amestecate prin zgomot: fără repetiție vizibilă
  vec3 tx(sampler2D t, vec2 p, float s){
    vec3 a = texture2D(t, p / s).rgb;
    vec3 b = texture2D(t, mat2(.8, .6, -.6, .8) * p / (s * 2.31) + .37).rgb;
    return mix(a, b, smoothstep(.3, .7, vn(p * (.21 / s))));
  }
  // păstrează detaliul texturii, dar pune culoarea aleasă (albedo de zi, liniar); k = cât din nuanța texturii rămâne
  vec3 rc(vec3 t, vec3 avg, vec3 alb, float k){
    float l = pow(dot(t, vec3(.3, .59, .11)) / dot(avg, vec3(.3, .59, .11)), 1.6);
    return alb * mix(vec3(l), t / avg, k);
  }
  float sdSeg(vec2 p, vec4 s){ vec2 pa = p - s.xy, ba = s.zw - s.xy; float h = clamp(dot(pa, ba) / dot(ba, ba), 0., 1.); return length(pa - ba * h); }
  float smin(float a, float b, float k){ float h = clamp(.5 + .5 * (b - a) / k, 0., 1.); return mix(b, a, h) - k * h * (1. - h); }
`;

const FRAG = /* glsl */ `
  varying vec2 vP;
  uniform sampler2D tGrass, tDirt, tPave, tGravel, tMap;
  uniform vec3 uAmb, uWarm;
  uniform vec4 uBox, uPk;
  #if MODE == 0
  uniform vec4 uSeg[NSEG]; uniform vec2 uSegK[NSEG]; uniform vec4 uNode[NNODE]; uniform vec4 uFence[NF];
  #endif
  ${NOISE}
  const vec3 A_GRASS = vec3(.0796, .0477, .0077), A_DIRT = vec3(.1932, .1296, .0471), A_PAVE = vec3(.1383, .1137, .088), A_GRAV = vec3(.4056, .385, .3301);
  vec3 lawn(vec2 p, float dry){
    float n1 = fbm(p * .011), n2 = fbm(p * .045 + 7.3), n3 = fbm(p * .23 + 2.1);
    // gazon verde, cu pete mai uscate (iulie, pe litoral), smocuri mai închise și variație mare de ton
    vec3 alb = mix(vec3(.045, .092, .028), vec3(.1, .095, .04), clamp(smoothstep(.36, .74, n1) + dry, 0., 1.));
    // bobul fin (smocuri de 0,5–1 m) se vede doar de aproape; de departe rămân petele mari
    float n4 = vn(p * 1.9) * .6 + vn(p * 5.3) * .4;
    return rc(tx(tGrass, p, 3.3), A_GRASS, alb, .3) * (.66 + .62 * n2) * (.78 + .44 * n3) * (.8 + .4 * n4);
  }
  void main(){
    vec2 p = vP;
    vec3 dirt = rc(tx(tDirt, p, 4.2), A_DIRT, vec3(.21, .165, .11), .35) * (.8 + .4 * fbm(p * .09 + 9.));
    float nA = fbm(p * .16), light = 0.;
  #if MODE == 0
    vec4 M = texture2D(tMap, (p - uBox.xy) * uBox.zw);
    light = M.b;
    float tr = clamp(M.g * (.6 + .8 * fbm(p * .07 + 3.1)), 0., 1.);
    vec3 c = lawn(p, tr * .5);
    // benzile de la tuns (6 m), șterse unde iarba e călcată
    float st = smoothstep(-.3, .3, sin(dot(p, vec2(.94, .34)) * .5236));
    c *= 1. + (st - .5) * .13 * (1. - tr);
    c = mix(c, c * vec3(1.18, 1.08, .8), tr * .7);
    float w = smoothstep(.32, .56, M.r + (nA - .5) * .62 + (vn(p * 1.3) - .5) * .14);
    c = mix(c, dirt, w);
    // drumul de serviciu de lângă gard: două făgașe
    float dE = 1e4;
    for (int i = 0; i < NF; i++) dE = min(dE, sdSeg(p, uFence[i]));
    float ruts = exp(-pow((dE - 2.2) / .5, 2.)) + exp(-pow((dE - 4.) / .5, 2.));
    c = mix(c, c * .55 + dirt * .45, (1. - smoothstep(1., 5.5, dE)) * .55);
    c = mix(c, dirt * .85, clamp(ruts * (.3 + .55 * vn(p * .35)), 0., .75));
    // aleile: câmp de distanță (pietriș + pavele), racordate moale în noduri
    float dP = 1e4, dG = 1e4, best = 1e4; vec2 pd = vec2(1., 0.);
    for (int i = 0; i < NSEG; i++){
      float d = sdSeg(p, uSeg[i]) - uSegK[i].x;
      if (uSegK[i].y > .5){ dP = smin(dP, d, 3.); if (d < best){ best = d; pd = normalize(uSeg[i].zw - uSeg[i].xy); } }
      else dG = smin(dG, d, 2.5);
    }
    float dI = 1e4;
    for (int i = 0; i < NNODE; i++){
      float r = length(p - uNode[i].xy);
      dP = smin(dP, r - uNode[i].z, 4.);
      dI = min(dI, r - uNode[i].w);
    }
    // pietriș bătut, cu marginea neregulată (iarba intră peste el)
    float eG = dG + (vn(p * .7) - .5) * .7 + (vn(p * 2.3) - .5) * .25;
    float aG = fwidth(eG) + .03;
    vec3 gr = rc(tx(tGravel, p, 1.7), A_GRAV, vec3(.29, .275, .245), .3);
    gr = mix(gr, dirt, .2 + .3 * vn(p * .09));
    gr *= 1. - .16 * smoothstep(-1.4, 0., eG);
    c = mix(c, gr, 1. - smoothstep(-aG, aG, eG));
    // pavele aliniate cu aleea + bordura de beton și umbra ei pe iarbă
    float aP = fwidth(dP) * .9 + .005;
    vec2 q = vec2(dot(p, pd), dot(p, vec2(-pd.y, pd.x)));
    vec3 pv = rc(tx(tPave, q, 2.4), A_PAVE, vec3(.27, .265, .25), .15) * (.88 + .24 * fbm(p * .05 + 1.7));
    pv = mix(pv, dirt * 1.1, w * .3);
    vec3 kc = vec3(.3, .295, .28) * (.9 + .18 * vn(p * 4.));
    pv = mix(pv, kc, smoothstep(-.32 - aP, -.32 + aP, dP));
    c *= 1. - .42 * step(0., dP) * (1. - smoothstep(0., .45, dP));
    c = mix(c, pv, 1. - smoothstep(-aP, aP, dP));
    // insulele cu iarbă din sensurile giratorii
    float aI = fwidth(dI) + .005;
    vec3 isl = lawn(p + 31., 0.) * 1.06;
    isl = mix(isl, kc, smoothstep(-.3 - aI, -.3 + aI, dI));
    c = mix(c, isl, 1. - smoothstep(-aI, aI, dI));
    // conturul incintei: o linie foarte discretă
    c = mix(c, vec3(.3, .3, .28), (1. - smoothstep(.2, .55, dE)) * .3);
  #elif MODE == 1
    // camping: iarbă uscată și călcată, pete de pământ, poteci între corturi
    vec3 c = lawn(p, .5) * vec3(1.06, 1.02, .86);
    float w = smoothstep(.48, .66, fbm(p * .045) + (nA - .5) * .35);
    float lane = abs(fract(dot(p, vec2(.94, .34)) / 34.) - .5) * 34.;
    w = max(w, (1. - smoothstep(1.2, 2.6, lane + (vn(p * .5) - .5) * 1.4)) * .8);
    c = mix(c, dirt, w * .85);
  #else
    // parcarea: pietriș, pământ în culoare, marcaje albe tocite
    vec3 c = rc(tx(tGravel, p, 1.6), A_GRAV, vec3(.17, .165, .15), .3);
    c = mix(c, dirt * .85, smoothstep(.45, .75, fbm(p * .03)) * .45);
    float ca = cos(uPk.w), sa = sin(uPk.w);
    vec2 d = p - uPk.xy;
    float u = d.x * ca + d.y * sa, v = -d.x * sa + d.y * ca;
    float j = floor((v + uPk.z) / 6.2 + .5), vj = j * 6.2 - uPk.z;
    float row = trunc(vj / 6.2), m3 = abs(row - 3. * trunc(row / 3.));
    float k = (u + uPk.z) / 2.7 - .5, du = abs(k - floor(k + .5)) * 2.7;
    float fw = fwidth(u) * .8 + .01;
    float mark = (1. - smoothstep(.06, .06 + fw, du)) * step(abs(v - vj), 2.45) * step(m3, 1.5);
    c *= 1. - step(1.5, m3) * .2 * (1. - smoothstep(.4, 1.6, abs(abs(v - vj) - 1.)));
    c = mix(c, vec3(.45, .45, .42), mark * (.45 + .4 * vn(p * .8)));
  #endif
    float lw = light * light * 1.7 + light * .35;
    vec3 col = c * (uAmb + uWarm * lw);
    // vederea de noapte: puțin desaturată în afara luminii calde
    float lum = dot(col, vec3(.2126, .7152, .0722));
    col = mix(vec3(lum) * vec3(.9, .97, 1.12), col, .72 + .28 * clamp(lw, 0., 1.));
    gl_FragColor = vec4(col, 1.);
    #include <colorspace_fragment>
  }`;

const VERT = /* glsl */ `varying vec2 vP; void main(){ vP = position.xz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`;

function groundMat(mode, extra) {
  return new THREE.ShaderMaterial({
    defines: { MODE: mode, NSEG: ALLEYS.length, NNODE: PLAZAS.length, NF: VENUE.length },
    uniforms: {
      tGrass: { value: texGrass() }, tDirt: { value: tex(pamantUrl) }, tPave: { value: tex(paveleUrl) }, tGravel: { value: tex(pietrisUrl) },
      tMap: { value: null }, uBox: { value: new THREE.Vector4(MB.x0, MB.z0, 1 / (MB.x1 - MB.x0), 1 / (MB.z1 - MB.z0)) },
      uPk: { value: new THREE.Vector4() },
      // lumina de noapte: cer rece (luna) + lumina caldă a stâlpilor
      uAmb: { value: new THREE.Vector3(0.14, 0.16, 0.2) }, uWarm: { value: new THREE.Vector3(1.0, 0.7, 0.42) },
      ...extra,
    },
    vertexShader: VERT, fragmentShader: FRAG,
    transparent: true, depthWrite: false, depthTest: false, side: THREE.DoubleSide, fog: false,
  });
}

/** solul: incinta (gazon + alei + piațete), campingurile și parcarea; poles = [[x, z]] ai stâlpilor de iluminat */
export function makeTerrain(poles) {
  const out = new THREE.Group();
  const mesh = (polys, mat, order) => {
    const pos = [];
    for (const p of polys) fillPoly(p, 0, pos);
    const m = new THREE.Mesh(geom(pos), mat); m.renderOrder = order; m.frustumCulled = false;
    out.add(m); return m;
  };
  const venue = groundMat(0, {
    uSeg: { value: ALLEYS.map(a => new THREE.Vector4(a.a[0], a.a[1], a.b[0], a.b[1])) },
    uSegK: { value: ALLEYS.map(a => new THREE.Vector2(a.hw, a.pave ? 1 : 0)) },
    uNode: { value: PLAZAS.map(([x, z, r, ri]) => new THREE.Vector4(x, z, r, ri)) },
    uFence: { value: VENUE.map((a, i) => { const b = VENUE[(i + 1) % VENUE.length]; return new THREE.Vector4(a[0], a[1], b[0], b[1]); }) },
  });
  venue.uniforms.tMap.value = paintMap(poles);
  // incinta acoperă fâșiile rețelei gazdei (renderOrder 1): aleile reale sunt desenate aici; drumul tehnic (2) rămâne deasupra
  mesh([VENUE], venue, 1.5);
  mesh([GEO_CAMPING, AREAS.camping2], groundMat(1), 0.5);
  const b = bbox(GEO_VENUE_PARKING);
  const pk = groundMat(2);
  pk.uniforms.uPk.value.set((b.x0 + b.x1) / 2, (b.z0 + b.z1) / 2, Math.hypot(b.x1 - b.x0, b.z1 - b.z0) / 2, 0.35);
  mesh([GEO_VENUE_PARKING], pk, 0.5);
  return out;
}

// ================= gardul: panouri Heras 3,5 × 2 m cu plasă întunecată, pe tălpi de beton =================
let PANEL_TEX = null;
function panelTexture() {
  if (PANEL_TEX) return PANEL_TEX;
  const W = 512, H = 296, ppm = W / 3.5, c = document.createElement("canvas"); c.width = W; c.height = H;
  const g = c.getContext("2d"), r = rng(77);
  g.clearRect(0, 0, W, H);
  // plasa sudată (fire la 7,5 × 22 cm)
  g.fillStyle = "#9aa0a4";
  for (let x = 0; x < W; x += 0.075 * ppm) g.fillRect(x, 0, 1.6, H);
  for (let y = 0; y < H; y += 0.22 * ppm) g.fillRect(0, y, W, 1.6);
  // prelata întunecată (de la 12 cm la 1,86 m), cu țesătura și cutele ei
  const y0 = H - 1.86 * ppm, y1 = H - 0.12 * ppm;
  g.fillStyle = "#24282b"; g.fillRect(4, y0, W - 8, y1 - y0);
  for (let i = 0; i < 900; i++) { g.fillStyle = r() < 0.5 ? "rgba(255,255,255,.035)" : "rgba(0,0,0,.08)"; g.fillRect(4 + r() * (W - 8), y0 + r() * (y1 - y0), 2 + r() * 10, 1); }
  for (let i = 0; i < 7; i++) { const x = 30 + r() * (W - 60); g.fillStyle = "rgba(0,0,0,.18)"; g.fillRect(x, y0, 3 + r() * 5, y1 - y0); }
  g.fillStyle = "rgba(255,255,255,.07)"; g.fillRect(4, y0, W - 8, 3); g.fillRect(4, y1 - 3, W - 8, 3);
  // colierele prelatei pe ramă
  g.fillStyle = "#d8d8d2"; for (let x = 22; x < W - 10; x += 48) { g.fillRect(x, y0 - 2, 3, 6); g.fillRect(x, y1 - 4, 3, 6); }
  // rama: țeavă zincată Ø 40 mm
  g.fillStyle = "#b4b9bc"; const t = 0.04 * ppm;
  g.fillRect(0, 0, t, H); g.fillRect(W - t, 0, t, H); g.fillRect(0, 0, W, t); g.fillRect(0, H - t, W, t);
  PANEL_TEX = new THREE.CanvasTexture(c);
  PANEL_TEX.colorSpace = THREE.SRGBColorSpace; PANEL_TEX.anisotropy = 8;
  return PANEL_TEX;
}

/** gardul de pe conturul poligoanelor, cu goluri la porți; gates = [{x, z, r}] */
export function makeFence(polys, gates) {
  const r = rng(21), panels = [], feet = [];
  const seen = new Set(), key = (x, z) => Math.round(x / 3) + "," + Math.round(z / 3);
  const near = (x, z) => { const i = Math.round(x / 3), j = Math.round(z / 3); for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) if (seen.has((i + a) + "," + (j + b))) return true; return false; };
  for (const poly of polys) for (let i = 0; i < poly.length; i++) {
    const a = poly[i], b = poly[(i + 1) % poly.length], dx = b[0] - a[0], dz = b[1] - a[1], L = Math.hypot(dx, dz);
    if (L < 0.5) continue;
    const n = Math.max(1, Math.round(L / 3.5)), len = L / n, ang = Math.atan2(-dz, dx);
    for (let k = 0; k < n; k++) {
      const x = a[0] + dx * (k + 0.5) / n, z = a[1] + dz * (k + 0.5) / n;
      if (gates.some(gt => Math.hypot(x - gt.x, z - gt.z) < gt.r) || near(x, z)) continue;
      panels.push([x, z, ang, len]);
      feet.push([a[0] + dx * k / n, a[1] + dz * k / n, ang]);
      if (k === n - 1) feet.push([b[0], b[1], ang]);
    }
    for (const [x, z] of panels.slice(-n)) seen.add(key(x, z));
  }
  const pg = new THREE.PlaneGeometry(3.5, 2); pg.translate(0, 1 + 0.1, 0);
  const pm = new THREE.InstancedMesh(pg, new THREE.MeshLambertMaterial({ map: panelTexture(), alphaTest: 0.45, side: THREE.DoubleSide, fog: false }), panels.length);
  const fg = new THREE.BoxGeometry(0.72, 0.14, 0.22); fg.translate(0, 0.07, 0);
  const fm = new THREE.InstancedMesh(fg, new THREE.MeshLambertMaterial({ color: new THREE.Color("#5d5f5c"), fog: false }), feet.length);
  const M = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), s = new THREE.Vector3(), v = new THREE.Vector3();
  panels.forEach(([x, z, ang, len], i) => {
    e.set((r() - 0.5) * 0.035, ang, (r() - 0.5) * 0.01, "YXZ"); q.setFromEuler(e);
    s.set(len / 3.5 * 1.004, 1, 1); v.set(x, 0, z); M.compose(v, q, s); pm.setMatrixAt(i, M);
  });
  feet.forEach(([x, z, ang], i) => { e.set(0, ang + Math.PI / 2 + (r() - 0.5) * 0.15, 0); q.setFromEuler(e); s.set(1, 1, 1); v.set(x, 0, z); M.compose(v, q, s); fm.setMatrixAt(i, M); });
  const g = new THREE.Group(); g.add(pm, fm);
  g.userData.panels = panels.length;
  return g;
}

// ================= copacii: trunchi + lobi de coroană deformați, cu gradient de culoare (umbră jos, lumină sus) =================
const hash3 = (x, y, z, s) => { const v = Math.sin(x * 12.9898 + y * 78.233 + z * 37.719 + s * 4.581) * 43758.5453; return v - Math.floor(v); };
const lin = h => new THREE.Color(h);

function paint(g, fn) {
  const P = g.attributes.position, C = new Float32Array(P.count * 3), c = new THREE.Color();
  for (let i = 0; i < P.count; i++) { fn(P.getX(i), P.getY(i), P.getZ(i), c); C[i * 3] = c.r; C[i * 3 + 1] = c.g; C[i * 3 + 2] = c.b; }
  g.setAttribute("color", new THREE.BufferAttribute(C, 3));
  return g;
}
function clean(g) {
  const n = g.index ? g.toNonIndexed() : g;
  for (const k of Object.keys(n.attributes)) if (k !== "position" && k !== "normal" && k !== "color" && k !== "uv") n.deleteAttribute(k);
  return n;
}
/** cilindru între două puncte (trunchi, crengi, țăruși) */
function limb(p0, p1, r0, r1, seg, hex, dark = 0.7) {
  const a = new THREE.Vector3(...p0), b = new THREE.Vector3(...p1), d = b.clone().sub(a), L = d.length();
  const g = new THREE.CylinderGeometry(r1, r0, L, seg, 1, true); g.translate(0, L / 2, 0);
  g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize())); g.translate(a.x, a.y, a.z);
  const base = lin(hex);
  return paint(clean(g), (x, y, z, c) => c.copy(base).multiplyScalar(dark + (1 - dark) * THREE.MathUtils.clamp((y - a.y) / Math.max(0.1, b.y - a.y), 0, 1)));
}
/** coroana: lobi [x, y, z, r, turtire], normale amestecate lob/coroană (umbrire moale), AO spre interior și jos */
function crown(lobes, dark, light, seed) {
  const cen = new THREE.Vector3(); let y0 = Infinity, y1 = -Infinity;
  for (const [x, y, z, r, sq = 1] of lobes) { cen.add(new THREE.Vector3(x, y, z)); y0 = Math.min(y0, y - r * sq); y1 = Math.max(y1, y + r * sq); }
  cen.divideScalar(lobes.length);
  const cd = lin(dark), cl = lin(light), v = new THREE.Vector3(), nl = new THREE.Vector3(), nc = new THREE.Vector3(), n = new THREE.Vector3(), c = new THREE.Color();
  return lobes.map(([x, y, z, r, sq = 1], li) => {
    const g = clean(new THREE.IcosahedronGeometry(1, 1));
    const P = g.attributes.position, N = new Float32Array(P.count * 3), C = new Float32Array(P.count * 3);
    const lb = 0.86 + hash3(li, 1, 2, seed) * 0.28;
    for (let i = 0; i < P.count; i++) {
      v.fromBufferAttribute(P, i).normalize(); nl.copy(v);
      const k = r * (0.8 + hash3(Math.round(v.x * 1e3), Math.round(v.y * 1e3), Math.round(v.z * 1e3), seed * 7 + li) * 0.4);
      v.multiplyScalar(k); v.y *= sq; v.x += x; v.y += y; v.z += z;
      P.setXYZ(i, v.x, v.y, v.z);
      nc.copy(v).sub(cen).normalize();
      n.copy(nl).multiplyScalar(0.45).addScaledVector(nc, 0.55); n.y += 0.15; n.normalize();
      N[i * 3] = n.x; N[i * 3 + 1] = n.y; N[i * 3 + 2] = n.z;
      const t = Math.pow(THREE.MathUtils.clamp((v.y - y0) / (y1 - y0), 0, 1), 0.8);
      c.copy(cd).lerp(cl, t).multiplyScalar((0.6 + 0.4 * Math.max(0, nl.dot(nc))) * lb);
      C[i * 3] = c.r; C[i * 3 + 1] = c.g; C[i * 3 + 2] = c.b;
    }
    g.setAttribute("normal", new THREE.BufferAttribute(N, 3));
    g.setAttribute("color", new THREE.BufferAttribute(C, 3));
    g.deleteAttribute("uv");
    return g;
  });
}
const noUV = gs => gs.map(g => { if (g.attributes.uv) g.deleteAttribute("uv"); return g; });

/** speciile: foios rotund, foios înalt, puiet cu țăruși (plantat de curând), pin negru de litoral */
const SPECIES = {
  round: () => {
    const L = [[0, 5.6, 0, 2.3, 0.9], [1.7, 5.0, 0.4, 1.6, 0.85], [-1.4, 5.2, 1.1, 1.7, 0.85], [0.3, 5.0, -1.7, 1.6, 0.85], [-0.6, 6.9, -0.3, 1.6, 0.9], [1.0, 6.5, 1.3, 1.4, 0.9], [-1.3, 6.2, -1.2, 1.3, 0.9]];
    return noUV([limb([0, 0, 0], [0.1, 3.7, 0], 0.22, 0.14, 6, "#4a3b2e", 0.55),
      limb([0.1, 3.4, 0], [1.3, 4.8, 0.3], 0.1, 0.05, 4, "#4a3b2e"), limb([0.05, 3.5, 0], [-1.1, 5.0, 0.9], 0.1, 0.05, 4, "#4a3b2e"), limb([0.1, 3.6, 0], [0.2, 5.0, -1.4], 0.09, 0.05, 4, "#4a3b2e"),
      ...crown(L, "#18261a", "#56733a", 1)]);
  },
  tall: () => {
    const L = [[0, 5.3, 0, 1.75, 1.1], [0.6, 6.7, 0.3, 1.5, 1.1], [-0.5, 7.8, -0.2, 1.3, 1.1], [0.1, 8.9, 0.2, 1.0, 1.1], [-0.9, 5.7, 0.8, 1.2, 1], [0.9, 5.5, -0.7, 1.25, 1]];
    return noUV([limb([0, 0, 0], [0, 4.4, 0], 0.2, 0.12, 6, "#51463a", 0.55), limb([0, 4, 0], [0.5, 6.4, 0.2], 0.09, 0.05, 4, "#51463a"),
      ...crown(L, "#1b2918", "#5f7a3c", 2)]);
  },
  young: () => {
    const L = [[0, 3.35, 0, 0.85, 1.05], [0.38, 3.0, 0.25, 0.62, 1], [-0.32, 3.6, -0.2, 0.6, 1], [-0.1, 2.95, -0.4, 0.5, 1]];
    return noUV([limb([0, 0, 0], [0.04, 2.7, 0], 0.07, 0.045, 5, "#5a4a3a", 0.6),
      limb([0.32, 0, 0.05], [0.3, 1.6, 0.05], 0.03, 0.03, 4, "#8a7a62", 0.8), limb([-0.3, 0, -0.05], [-0.28, 1.6, -0.05], 0.03, 0.03, 4, "#8a7a62", 0.8),
      ...crown(L, "#22371c", "#6d8d43", 3)]);
  },
  pine: () => {
    const L = [[0.4, 8.7, 0, 2.2, 0.48], [2.0, 7.7, 0.6, 1.6, 0.5], [-1.4, 8.1, -0.9, 1.75, 0.5], [0.9, 9.7, -0.7, 1.5, 0.5], [-0.6, 7.3, 1.5, 1.45, 0.5], [1.3, 9.0, 1.5, 1.3, 0.5], [-1.1, 9.5, 0.6, 1.2, 0.5]];
    const T = "#4b3a2d";
    return noUV([limb([0, 0, 0], [0.25, 4.5, 0.05], 0.27, 0.2, 6, T, 0.55), limb([0.25, 4.5, 0.05], [0.4, 8.4, 0], 0.2, 0.11, 6, T, 0.85),
      limb([0.3, 6.6, 0], [1.9, 7.6, 0.6], 0.09, 0.05, 4, T), limb([0.3, 6.9, 0], [-1.3, 8.0, -0.8], 0.09, 0.05, 4, T), limb([0.35, 7.2, 0], [-0.5, 7.3, 1.4], 0.08, 0.05, 4, T), limb([0.38, 7.8, 0], [1.2, 8.9, 1.4], 0.07, 0.04, 4, T),
      ...crown(L, "#122017", "#3b5838", 4)]);
  },
};

/** copacii instanțiați pe specii; pts = [[x, z, specie?]]; specia implicită: pini lângă mare (est), foioase în rest */
export function makeTrees(pts, seed = 5) {
  const r = rng(seed), by = { round: [], tall: [], young: [], pine: [] };
  for (const [x, z, sp] of pts) by[sp || (x > 190 ? "pine" : r() < 0.62 ? "round" : "tall")].push([x, z]);
  const g = new THREE.Group(), M = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), s = new THREE.Vector3(), v = new THREE.Vector3(), c = new THREE.Color();
  let tris = 0;
  for (const [sp, list] of Object.entries(by)) {
    if (!list.length) continue;
    const geo = mergeGeometries(SPECIES[sp]());
    const im = new THREE.InstancedMesh(geo, new THREE.MeshLambertMaterial({ vertexColors: true, fog: false }), list.length);
    list.forEach(([x, z], i) => {
      const k = sp === "young" ? 0.85 + r() * 0.35 : sp === "pine" ? 0.8 + r() * 0.45 : 0.68 + r() * 0.45;
      e.set((r() - 0.5) * 0.07, r() * TAU, (r() - 0.5) * 0.07, "YXZ"); q.setFromEuler(e);
      s.set(k * (0.9 + r() * 0.2), k * (0.9 + r() * 0.25), k * (0.9 + r() * 0.2)); v.set(x, 0, z); M.compose(v, q, s); im.setMatrixAt(i, M);
      const h = r(); c.setRGB(0.86 + h * 0.3, 0.9 + r() * 0.2, 0.82 + (1 - h) * 0.25); im.setColorAt(i, c);
    });
    tris += geo.attributes.position.count / 3 * list.length;
    g.add(im);
  }
  g.userData.tris = tris;
  return g;
}

// ================= palmierii: trunchi curbat cu inele, frunze lungi aplecate (textură cu foliole) =================
let FROND_TEX = null;
function frondTexture() {
  if (FROND_TEX) return FROND_TEX;
  // stânga (u 0…0,5): frunza, cu nervura la u = 0,25 și baza sus (v = 0); dreapta: alb plin pentru trunchi
  const c = document.createElement("canvas"); c.width = 256; c.height = 512;
  const g = c.getContext("2d");
  g.clearRect(0, 0, 256, 512);
  g.fillStyle = "#fff"; g.fillRect(160, 0, 96, 512);
  g.fillRect(62, 0, 4, 512);
  for (let y = 14; y < 506; y += 7.5) {
    const s = y / 512, Lf = 62 * Math.pow(Math.sin(Math.PI * Math.min(1, s * 1.08 + 0.04)), 0.6);
    for (const sd of [-1, 1]) {
      g.beginPath(); g.moveTo(64, y - 2.4); g.lineTo(64 + sd * Lf, y + Lf * 0.62); g.lineTo(64 + sd * Lf * 0.92, y + Lf * 0.62 + 3); g.lineTo(64, y + 2.4); g.closePath(); g.fill();
    }
  }
  FROND_TEX = new THREE.CanvasTexture(c);
  FROND_TEX.flipY = false; FROND_TEX.anisotropy = 8; FROND_TEX.wrapS = FROND_TEX.wrapT = THREE.ClampToEdgeWrapping;
  return FROND_TEX;
}
function palmGeometry() {
  const H = 8, parts = [];
  // trunchiul: 10 inele, curbat ușor, mai gros la bază
  const tg = clean(new THREE.CylinderGeometry(0.17, 0.25, H, 7, 12, true)); tg.translate(0, H / 2, 0);
  const P = tg.attributes.position, uv = tg.attributes.uv;
  for (let i = 0; i < P.count; i++) { const y = P.getY(i); P.setX(i, P.getX(i) + 0.55 * (y / H) ** 2); uv.setXY(i, 0.8, 0.5); }
  const tc = lin("#5b4b3a");
  paint(tg, (x, y, z, c) => c.copy(tc).multiplyScalar((0.55 + 0.45 * y / H) * (Math.round(y / H * 12) % 2 ? 0.78 : 1)));
  parts.push(tg);
  const top = new THREE.Vector3(0.55, H, 0);
  const bulb = clean(new THREE.SphereGeometry(0.34, 7, 5)); bulb.scale(1, 1.5, 1); bulb.translate(top.x, top.y - 0.15, top.z);
  { const u = bulb.attributes.uv; for (let i = 0; i < u.count; i++) u.setXY(i, 0.8, 0.5); }
  const bc = lin("#4d5a30"); paint(bulb, (x, y, z, c) => c.copy(bc)); parts.push(bulb);
  // frunzele: fâșii în V de-a lungul unei curbe care cade sub greutate
  const r = rng(9), up = new THREE.Vector3(0, 1, 0), S = 8, GA = 2.39996;
  const green0 = lin("#253f1e"), green1 = lin("#5d7d3a"), dead = lin("#6a5636");
  for (let f = 0; f < 15; f++) {
    const isDead = f >= 13, phi = f * GA + r() * 0.3;
    const el = isDead ? -1.15 - r() * 0.25 : 0.85 - (f / 12) * 1.05 + (r() - 0.5) * 0.15;
    const L = isDead ? 2.6 : 3.3 + r() * 0.8, droop = isDead ? 0.02 : 0.1 + r() * 0.06, W = isDead ? 0.4 : 0.78, fold = 0.42;
    const hd = new THREE.Vector3(Math.cos(phi), 0, Math.sin(phi));
    const pt = s => top.clone().addScaledVector(hd, s * L * Math.cos(el)).addScaledVector(up, s * L * Math.sin(el) - droop * (s * L) ** 2);
    const pos = [], nor = [], col = [], uvs = [];
    for (let i = 0; i <= S; i++) {
      const s = i / S, p = pt(s), t = pt(Math.min(1, s + 0.02)).sub(pt(Math.max(0, s - 0.02))).normalize();
      const b = new THREE.Vector3().crossVectors(t, up).normalize(), nUp = new THREE.Vector3().crossVectors(b, t).normalize();
      const w = W * Math.min(1, s * 4 + 0.15);
      const L0 = p.clone().addScaledVector(b, -w * Math.cos(fold)).addScaledVector(nUp, w * Math.sin(fold));
      const R0 = p.clone().addScaledVector(b, w * Math.cos(fold)).addScaledVector(nUp, w * Math.sin(fold));
      const n = nUp.clone().addScaledVector(up, 0.6).normalize();
      const cc = isDead ? dead.clone().multiplyScalar(0.7 + 0.3 * s) : green0.clone().lerp(green1, s);
      for (const [q, u] of [[L0, 0], [p, 0.25], [R0, 0.5]]) { pos.push(q.x, q.y, q.z); nor.push(n.x, n.y, n.z); col.push(cc.r, cc.g, cc.b); uvs.push(u, s); }
    }
    const idx = [];
    for (let i = 0; i < S; i++) for (let j = 0; j < 2; j++) { const a = i * 3 + j, b = a + 1, c2 = a + 3, d = a + 4; idx.push(a, c2, b, b, c2, d); }
    const fg = new THREE.BufferGeometry();
    fg.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); fg.setAttribute("normal", new THREE.Float32BufferAttribute(nor, 3));
    fg.setAttribute("color", new THREE.Float32BufferAttribute(col, 3)); fg.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2)); fg.setIndex(idx);
    parts.push(fg.toNonIndexed());
  }
  return mergeGeometries(parts);
}
export function makePalmTrees(points, seed = 4) {
  const r = rng(seed), geo = palmGeometry();
  const im = new THREE.InstancedMesh(geo, new THREE.MeshLambertMaterial({ vertexColors: true, map: frondTexture(), alphaTest: 0.5, side: THREE.DoubleSide, fog: false }), points.length);
  const M = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), s = new THREE.Vector3(), v = new THREE.Vector3(), c = new THREE.Color();
  points.forEach(([x, z], i) => {
    const k = 0.8 + r() * 0.45; e.set(0, r() * TAU, 0); q.setFromEuler(e);
    s.set(k, k * (0.9 + r() * 0.25), k); v.set(x, 0, z); M.compose(v, q, s); im.setMatrixAt(i, M);
    c.setRGB(0.88 + r() * 0.24, 0.9 + r() * 0.2, 0.85 + r() * 0.2); im.setColorAt(i, c);
  });
  im.userData.tris = geo.attributes.position.count / 3 * points.length;
  return im;
}

// ================= mobilierul aleilor: bănci, coșuri, stâlpișori (mesele, reciclarea și totemurile sunt în bpmore) =================
function furnitureGeos() {
  const col = (g, hex, k = 1) => { const c0 = lin(hex).multiplyScalar(k); return paint(clean(g), (x, y, z, c) => c.copy(c0)); };
  const bx = (w, h, d, x, y, z, hex, k) => { const g = new THREE.BoxGeometry(w, h, d); g.translate(x, y, z); return col(g, hex, k); };
  const strip = gs => mergeGeometries(noUV(gs));
  const W = "#7a5c40", Mt = "#2b2e31";
  const bench = strip([
    ...[-0.16, 0, 0.16].map(z => bx(1.8, 0.05, 0.13, 0, 0.45, z, W, 0.9 + Math.abs(z))),
    bx(1.8, 0.12, 0.04, 0, 0.66, -0.25, W), bx(1.8, 0.12, 0.04, 0, 0.82, -0.27, W),
    ...[-0.75, 0.75].flatMap(x => [bx(0.06, 0.45, 0.5, x, 0.22, 0, Mt), bx(0.06, 0.45, 0.05, x, 0.68, -0.25, Mt)]),
  ]);
  const binC = new THREE.CylinderGeometry(0.3, 0.27, 0.95, 10); binC.translate(0, 0.475, 0);
  const lid = new THREE.CylinderGeometry(0.33, 0.33, 0.07, 10); lid.translate(0, 0.98, 0);
  const bin = strip([col(binC, "#2f3b33"), col(lid, "#4a4e50")]);
  const bol = new THREE.CylinderGeometry(0.1, 0.11, 0.9, 8); bol.translate(0, 0.45, 0);
  const band = new THREE.CylinderGeometry(0.104, 0.104, 0.08, 8); band.translate(0, 0.76, 0);
  const bollard = strip([col(bol, "#3a3d40"), col(band, "#c9c6bb")]);
  return { bench, bin, bollard };
}

/** pune mobilierul de-a lungul aleilor, în afara construcțiilor (foot = [[x, z, r]]) */
export function makeFurniture(foot) {
  const r = rng(61), inV = (x, z) => pip(x, z, VENUE);
  const free = (x, z, pad) => inV(x, z) && !foot.some(([fx, fz, fr]) => Math.hypot(x - fx, z - fz) < fr + pad);
  const L = { bench: [], bin: [], bollard: [] };
  for (const al of ALLEYS) {
    const [ax, az] = al.a, [bx, bz] = al.b, dx = bx - ax, dz = bz - az, len = Math.hypot(dx, dz), ux = dx / len, uz = dz / len, nx = -uz, nz = ux;
    const step = al.pave ? 30 : 52;
    let side = r() < 0.5 ? 1 : -1;
    for (let s = 16 + r() * 10; s < len - 16; s += step * (0.8 + r() * 0.4)) {
      side = -side;
      const off = al.hw + 0.9, x = ax + ux * s + nx * off * side, z = az + uz * s + nz * off * side;
      if (!free(x, z, 1.5)) continue;
      const rot = Math.atan2(-nx * side, -nz * side); // spătarul spre iarbă, fața spre alee
      L.bench.push([x, z, rot]);
      if (r() < 0.75) { const bx2 = x + ux * 1.6, bz2 = z + uz * 1.6; if (free(bx2, bz2, 1)) L.bin.push([bx2, bz2, 0]); }
    }
    // coșuri pe partea cealaltă, mai rare
    for (let s = 40 + r() * 20; s < len - 20; s += 70) {
      const off = al.hw + 0.6, x = ax + ux * s - nx * off, z = az + uz * s - nz * off;
      if (free(x, z, 1)) L.bin.push([x, z, 0]);
    }
    // stâlpișori: barieră de vehicule la capetele promenadelor și pe aleile de la porți
    const gateEnd = GATE_NODES.has(al.ka) ? 0 : GATE_NODES.has(al.kb) ? 1 : -1;
    if (al.pave || gateEnd >= 0) for (const end of al.pave ? [0, 1] : [gateEnd]) {
      const s = end === 0 ? (al.pave ? 16 : 24) : len - (al.pave ? 16 : 24);
      for (let t = -al.hw + 0.8; t <= al.hw - 0.8 + 1e-6; t += 1.6) {
        const x = ax + ux * s + nx * t, z = az + uz * s + nz * t;
        if (inV(x, z)) L.bollard.push([x, z, 0]);
      }
    }
  }
  const G = furnitureGeos(), out = new THREE.Group(), M = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), one = new THREE.Vector3(1, 1, 1), v = new THREE.Vector3();
  const inst = (geo, mat, list) => {
    if (!list.length) return null;
    const im = new THREE.InstancedMesh(geo, mat, list.length);
    list.forEach(([x, z, a], i) => { q.setFromAxisAngle(up, a); v.set(x, 0, z); M.compose(v, q, one); im.setMatrixAt(i, M); });
    out.add(im); return im;
  };
  const lamV = new THREE.MeshLambertMaterial({ vertexColors: true, fog: false });
  inst(G.bench, lamV, L.bench); inst(G.bin, lamV, L.bin); inst(G.bollard, lamV, L.bollard);
  out.userData.counts = { benches: L.bench.length, bins: L.bin.length, bollards: L.bollard.length };
  return out;
}

/** puieții de pe marginea promenadelor (ca în pozele din 2026: copaci tineri, cu țăruși) */
export function promenadeTrees(foot) {
  const pts = [], r = rng(17);
  for (const al of ALLEYS) {
    if (!al.pave) continue;
    const [ax, az] = al.a, [bx, bz] = al.b, dx = bx - ax, dz = bz - az, len = Math.hypot(dx, dz), ux = dx / len, uz = dz / len;
    for (let s = 12; s < len - 10; s += 13 + r() * 3) for (const sd of [-1, 1]) {
      const off = al.hw + 2.6, x = ax + ux * s - uz * off * sd, z = az + uz * s + ux * off * sd;
      if (pip(x, z, VENUE) && !foot.some(([fx, fz, fr]) => Math.hypot(x - fx, z - fz) < fr + 1.5)) pts.push([x, z, "young"]);
    }
  }
  return pts;
}
