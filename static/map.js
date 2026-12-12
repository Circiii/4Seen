// Hartă vie (centru de comandă + telefon). Coordonate în metri; marea la nord, intrarea la sud.
// Straturi: mare și plajă · perimetru · căldura riscului · zone · scene · mulțime (puncte) · camere · rute · incidente · echipe.
const NS = "http://www.w3.org/2000/svg";
const RISK_COL = ["#3a7d5c", "#d6a12a", "#ff8a1f", "#ff453a"];
const TYPE_COL = { "CĂDERE": "#ff453a", "CONFLICT": "#ff453a", "CONTRA-FLUX": "#ff9f0a", "TURBULENȚĂ": "#ff9f0a", "DENSITATE": "#ff9f0a" };
const TYPE_ICON = { "CĂDERE": "", "CONFLICT": "", "CONTRA-FLUX": "", "TURBULENȚĂ": "", "DENSITATE": "" };
const TEAM_COL = { medic: "#f4f6f0", sec: "#f4f6f0", steward: "#f4f6f0" };
const TEAM_ICON = { medic: "", sec: "", steward: "" };
const TEAM_ROLE = { medic: "Medic", sec: "Securitate", steward: "Steward" };
// unde e montată camera fiecărei zone (stâlp de lumini, turn de sunet, poartă)
const CAM_MOUNT = { foh: [486, 46], main: [190, 128], entr: [438, 406], s2: [660, 244], food: [236, 318], barw: [134, 140],
  bare: [574, 236], toilw: [90, 252], toile: [624, 290], camp: [120, 100] };

function el(tag, attrs = {}, parent) {
  const e = document.createElementNS(NS, tag);
  for (const k in attrs) e.setAttribute(k, attrs[k]);
  if (parent) parent.appendChild(e);
  return e;
}
const shoreY = x => -46 + 5 * Math.sin(x / 85) + 2.5 * Math.sin(x / 31 + 1);
function inPoly(x, y, poly) {
  let c = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i], [xj, yj] = poly[j];
    if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) c = !c;
  }
  return c;
}
const polyArea = p => Math.abs(p.reduce((a, q, i) => { const r = p[(i + 1) % p.length]; return a + q[0] * r[1] - r[0] * q[1]; }, 0) / 2);
const centroid = p => p.reduce((a, q) => [a[0] + q[0] / p.length, a[1] + q[1] / p.length], [0, 0]);

class SiteMap {
  constructor(svg, graph, opts = {}) {
    this.svg = svg; this.g = graph; this.opts = opts;
    svg.setAttribute("viewBox", opts.viewBox || "0 0 700 420");
    svg.setAttribute("preserveAspectRatio", opts.par || "xMidYMid meet");
    svg.innerHTML = `<defs>
      <linearGradient id="vgSea" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#143444"/><stop offset=".25" stop-color="#0c212c"/><stop offset="1" stop-color="#071116"/></linearGradient>
      <linearGradient id="vgLight" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4f6f0" stop-opacity=".13"/><stop offset="1" stop-color="#f4f6f0" stop-opacity="0"/></linearGradient>
      <linearGradient id="vgLightL" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stop-color="#f4f6f0" stop-opacity=".11"/><stop offset="1" stop-color="#f4f6f0" stop-opacity="0"/></linearGradient>
      <filter id="vgBlur" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="13"/></filter>
      <filter id="vgGlow" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="2.5"/></filter></defs>`;
    const L = n => el("g", { class: n }, svg);
    this.lBase = L("base"); this.lHeat = L("heat-l"); this.lZones = L("zones"); this.lStages = L("stages");
    this.lCrowd = L("crowd-l"); this.lCams = L("cams-l"); this.lLabels = L("labels"); this.lRoutes = L("routes");
    this.lInc = L("incs"); this.lTeams = L("teams");
    this.zoneEls = {}; this.teamEls = {}; this.incEls = {}; this.camEls = {};
    this.drawBase();
    this.drawSite();
    this.initCrowd();
  }

  // ---------- fundal: Marea Neagră, plajă, perimetru, drum, parcare ----------
  drawBase() {
    const b = this.lBase, xs = [];
    for (let x = -3000; x <= 3000; x += 20) xs.push(x);
    const shore = (off = 0) => xs.map(x => `${x},${(shoreY(x) + off).toFixed(1)}`).join(" ");
    el("path", { d: `M-3000,-3000 H3000 V${shoreY(3000)} L${xs.slice().reverse().map(x => `${x},${shoreY(x).toFixed(1)}`).join(" L")} Z`, class: "sea" }, b);
    el("path", { d: `M${shore()} L3000,-4 L-3000,-4 Z`, class: "beach" }, b);
    for (const [k, off] of [[1, -9], [2, -21], [3, -36]]) el("polyline", { points: shore(off), class: `surf s${k}` }, b);
    el("polyline", { points: shore(1.5), class: "foam" }, b);
    const sl = el("text", { x: 48, y: -70, class: "sealabel", "text-anchor": "middle" }, b); sl.textContent = "MAREA NEAGRĂ";
    for (let x = 50; x < 700; x += 50) el("line", { x1: x, y1: 0, x2: x, y2: 416, class: "grid" }, b);
    for (let y = 50; y < 420; y += 50) el("line", { x1: 10, y1: y, x2: 706, y2: y, class: "grid" }, b);
    el("rect", { x: 6, y: -4, width: 704, height: 426, rx: 18, class: "fence" }, b);
    el("line", { x1: -900, y1: 448, x2: 1600, y2: 448, class: "road" }, b);
    el("line", { x1: -900, y1: 448, x2: 1600, y2: 448, class: "roadmid" }, b);
    el("rect", { x: 470, y: 466, width: 210, height: 62, rx: 10, class: "lot" }, b);
    for (let x = 486; x < 676; x += 16) el("line", { x1: x, y1: 470, x2: x, y2: 490, class: "lotline" }, b);
    const pl = el("text", { x: 575, y: 516, class: "maplabel", "text-anchor": "middle" }, b); pl.textContent = "Parcare";
    // scară și nord
    el("path", { d: "M0,482 v-4 M0,480 H50 M50,482 v-4 M25,481 v-2", class: "scale" }, b);
    const st = el("text", { x: 58, y: 482.5, class: "maplabel" }, b); st.textContent = "50 m";
    el("path", { d: "M96,486 l4,-10 l4,10 l-4,-3 Z", fill: "rgba(244,246,240,.45)" }, b);
    const nt = el("text", { x: 100, y: 494, class: "maplabel", "text-anchor": "middle" }, b); nt.textContent = "N";
  }

  drawSite() {
    const g = this.g;
    for (const e of g.edges) {
      if (e.zone) continue; // aleile prin mulțime nu se desenează; drumul tehnic da
      const a = g.nodes[e.a], c = g.nodes[e.b];
      el("line", { x1: a.x, y1: a.y, x2: c.x, y2: c.y, class: "svc" }, this.lBase);
    }
    for (const [zid, z] of Object.entries(g.zones)) {
      const [cx, cy] = centroid(z.poly);
      const big = z.poly.map(p => [cx + (p[0] - cx) * 1.12, cy + (p[1] - cy) * 1.12]);
      const heat = el("polygon", { points: big.map(p => p.join(",")).join(" "), class: "heat", fill: RISK_COL[0] }, this.lHeat);
      const p = el("polygon", { points: z.poly.map(p => p.join(",")).join(" "), class: "zone" }, this.lZones);
      const top = Math.min(...z.poly.map(p => p[1]));
      const tall = z.type === "camping";
      const t = el("text", { x: cx, y: tall ? cy - 40 : top + 11, class: "zlabel", "text-anchor": "middle" }, this.lLabels); t.textContent = z.name;
      const v = el("text", { x: cx, y: tall ? cy - 30 : top + 20, class: "zval", "text-anchor": "middle" }, this.lLabels);
      this.zoneEls[zid] = { p, v, t, heat, poly: z.poly, area: polyArea(z.poly), type: z.type, level: 0, n: 0 };
    }
    // lumini de scenă spre public
    el("polygon", { points: "300,52 400,52 478,132 222,132", fill: "url(#vgLight)", class: "beam" }, this.lStages);
    el("polygon", { points: "645,168 645,208 548,236 548,140", fill: "url(#vgLightL)", class: "beam b2" }, this.lStages);
    for (const s of g.stages) {
      const [x, y, w, h] = s.rect;
      el("rect", { x, y, width: w, height: h, rx: 6, class: "stage" }, this.lStages);
      const t = el("text", { x: x + w / 2, y: y + h / 2 + 2.6, class: "stagelabel", "text-anchor": "middle" }, this.lStages);
      t.textContent = s.name;
      if (h > w) t.setAttribute("transform", `rotate(90 ${x + w / 2} ${y + h / 2})`);
    }
    for (const id of ["PM1", "PM2", "G1", "G2"]) {
      const n = g.nodes[id];
      if (id.startsWith("PM")) {
        el("rect", { x: n.x - 7.5, y: n.y - 7.5, width: 15, height: 15, rx: 4, class: "medpt" }, this.lLabels);
        el("path", { d: `M${n.x - 4} ${n.y} H${n.x + 4} M${n.x} ${n.y - 4} V${n.y + 4}`, class: "medx" }, this.lLabels);
      } else {
        el("path", { d: `M${n.x - 9},${n.y + 10} H${n.x + 9}`, class: "gate" }, this.lLabels);
        const t = el("text", { x: n.x, y: n.y + 22, class: "nlabel", "text-anchor": "middle" }, this.lLabels);
        t.textContent = n.name;
      }
    }
  }

  // ---------- mulțimea: un punct ≈ 30 de oameni, densitatea vine din model ----------
  initCrowd() {
    const DEF = { stage_front: 3.2, stage_crowd: 1.6, food: 0.6, bar: 1.2, entrance: 0.9, toilets: 0.8, camping: 0.15 };
    for (const z of Object.values(this.zoneEls)) { z.target = this.count(z, DEF[z.type] || 0.5); z.parts = []; }
    this.paths = [0, 1, 2, 3].map(l => el("path", { class: `crowd l${l}` }, this.lCrowd));
    this.last = 0;
    const loop = ts => { if (ts - this.last > 42) { this.last = ts; this.stepCrowd(ts / 1000); } this.raf = requestAnimationFrame(loop); };
    this.raf = requestAnimationFrame(loop);
  }
  count(z, dens) { return Math.max(6, Math.min(this.opts.compact ? 420 : 900, Math.round(z.area * dens / 30))); }
  spawn(z) {
    const xs = z.poly.map(p => p[0]), ys = z.poly.map(p => p[1]);
    for (let k = 0; k < 30; k++) {
      const x = Math.min(...xs) + Math.random() * (Math.max(...xs) - Math.min(...xs));
      const y = Math.min(...ys) + Math.random() * (Math.max(...ys) - Math.min(...ys));
      if (inPoly(x, y, z.poly)) return { x, y, vx: 0, vy: 0, ph: Math.random() * 6.28 };
    }
    return null;
  }
  stepCrowd(t) {
    const d = ["", "", "", ""];
    for (const z of Object.values(this.zoneEls)) {
      for (let k = 0; k < 12 && z.parts.length < z.target; k++) { const p = this.spawn(z); if (p) z.parts.push(p); }
      if (z.parts.length > z.target) z.parts.splice(0, Math.min(12, z.parts.length - z.target));
      const stage = z.type === "stage_front" || z.type === "stage_crowd";
      const agit = 0.05 + 0.04 * z.level, lv = z.level;
      let s = "";
      for (const p of z.parts) {
        p.vx = p.vx * 0.86 + (Math.random() - 0.5) * agit;
        p.vy = p.vy * 0.86 + (Math.random() - 0.5) * agit;
        const nx = p.x + p.vx, ny = p.y + p.vy;
        if (inPoly(nx, ny, z.poly)) { p.x = nx; p.y = ny; } else { p.vx = -p.vx; p.vy = -p.vy; }
        // publicul din fața scenei se leagănă pe ritm
        const sx = stage ? Math.sin(t * 4.2 + p.ph + p.y * 0.05) * 0.7 : 0;
        s += `M${(p.x + sx).toFixed(1)} ${p.y.toFixed(1)}h.01`;
      }
      d[lv] += s;
    }
    this.paths.forEach((p, i) => p.setAttribute("d", d[i]));
  }

  setRisk(zones) {
    for (const [zid, r] of Object.entries(zones || {})) {
      const z = this.zoneEls[zid]; if (!z) continue;
      const c = RISK_COL[r.level];
      z.level = r.level;
      z.heat.setAttribute("fill", c);
      z.heat.style.opacity = [0, 0.26, 0.42, 0.6][r.level];
      z.heat.classList.toggle("l3", r.level >= 3);
      z.p.style.stroke = r.level >= 2 ? c : "";
      if (r.dens != null) z.target = this.count(z, r.dens);
      z.v.textContent = this.opts.compact ? "" : (r.level >= 2 ? `${r.lam.toFixed(1)} cazuri în 15 min` : "");
      z.v.setAttribute("fill", c);
    }
  }

  // ---------- camere: conul de vedere pe hartă ----------
  setCams(cams, alerts) {
    for (const [id, c] of Object.entries(cams || {})) {
      const z = this.g.zones[c.zone]; if (!z) continue;
      let e = this.camEls[id];
      if (!e) {
        const [tx, ty] = centroid(z.poly), [mx, my] = CAM_MOUNT[c.zone] || [tx, ty - 40];
        const a = Math.atan2(ty - my, tx - mx), R = Math.hypot(tx - mx, ty - my) * 1.2, h = 0.38;
        e = el("g", { class: "cam" }, this.lCams);
        el("path", { d: `M${mx},${my} L${mx + R * Math.cos(a - h)},${my + R * Math.sin(a - h)} A${R},${R} 0 0 1 ${mx + R * Math.cos(a + h)},${my + R * Math.sin(a + h)} Z`, class: "cone" }, e);
        el("circle", { cx: mx, cy: my, r: 2.6, class: "camdot" }, e);
        const tag = el("g", { class: "camtag", transform: `translate(${mx - 12},${my - 15})` }, e);
        el("rect", { width: 24, height: 10, rx: 5 }, tag);
        const tt = el("text", { x: 12, y: 7.2, "text-anchor": "middle" }, tag); tt.textContent = id.toUpperCase();
        this.camEls[id] = e;
      }
      e.classList.toggle("alert", !!(alerts && alerts.has(id)));
      e.classList.toggle("off", c.status !== "live");
    }
  }

  setTeams(teams, highlight) {
    for (const [tid, t] of Object.entries(teams)) {
      let e = this.teamEls[tid];
      if (!e) {
        e = el("g", { class: "team" }, this.lTeams);
        el("circle", { r: 9, class: "halo" }, e);
        el("circle", { r: 8.5, class: "ring" }, e);
        const tx = el("text", { y: 2.4, "text-anchor": "middle", class: "tid" }, e); tx.textContent = tid;
        this.teamEls[tid] = e;
      }
      e.setAttribute("transform", `translate(${t.x.toFixed(1)},${t.y.toFixed(1)})`);
      e.classList.toggle("busy", t.status !== "liber");
      e.classList.toggle("hl", tid === highlight);
    }
  }
  setIncidents(list, focusId) {
    const keep = new Set();
    for (const i of list) {
      if (i.status === "rezolvat") continue;
      keep.add(i.id);
      let e = this.incEls[i.id];
      const c = TYPE_COL[i.type] || "#fff";
      if (!e) {
        e = el("g", { class: "inc" }, this.lInc);
        el("circle", { r: 6, class: "pulse", stroke: c }, e);
        el("circle", { r: 6, class: "pulse p2", stroke: c }, e);
        el("circle", { r: 15, class: "aim", stroke: c }, e);
        el("circle", { r: 6.5, fill: c, stroke: "#0e110f", "stroke-width": 2 }, e);
        this.incEls[i.id] = e;
      }
      e.setAttribute("transform", `translate(${i.x.toFixed(1)},${i.y.toFixed(1)})`);
      e.style.opacity = !focusId || i.id === focusId ? 1 : 0.5;
    }
    for (const id in this.incEls) if (!keep.has(id)) { this.incEls[id].remove(); delete this.incEls[id]; }
  }
  setRoutes(routes) {
    this.lRoutes.innerHTML = "";
    for (const r of routes) {
      if (!r.path || r.path.length < 1) continue;
      const pts = r.path.map(n => [this.g.nodes[n].x, this.g.nodes[n].y]);
      if (r.end) pts.push(r.end);
      if (r.start) pts.unshift(r.start);
      const points = pts.map(p => p.join(",")).join(" ");
      if (r.cls === "naive") { el("polyline", { points, class: "route naive" }, this.lRoutes); continue; }
      el("polyline", { points, class: "route-glow" }, this.lRoutes);
      el("polyline", { points, class: "route" }, this.lRoutes);
      el("polyline", { points, class: "route-flow" }, this.lRoutes);
    }
  }
}
window.SiteMap = SiteMap; window.TYPE_COL = TYPE_COL; window.TYPE_ICON = TYPE_ICON; window.TEAM_COL = TEAM_COL; window.TEAM_ICON = TEAM_ICON; window.TEAM_ROLE = TEAM_ROLE; window.RISK_COL = RISK_COL;
