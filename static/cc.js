// VEGHE — centru de comandă
let G, MAP;
const S = { incidents: {}, teams: {}, risk: {}, focus: null, cams: {}, cardKey: "", othersKey: "" };
const $ = s => document.querySelector(s);
const fmt = s => s == null ? "–" : `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, "0")}`;
const ago = ts => fmt(Math.max(0, Date.now() / 1000 - ts));
const post = (url, body) => fetch(url, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body || {}) });
const TITLE = { "CĂDERE": "Cădere", "CONFLICT": "Conflict", "CONTRA-FLUX": "Contra-flux", "TURBULENȚĂ": "Turbulență", "DENSITATE": "Densitate" };
const STEPS = ["nou", "alocat", "în drum", "la fața locului", "rezolvat"];
const STEP_TXT = { "nou": ["Detectat", "caut echipa"], "alocat": ["Echipă alocată", "așteaptă confirmarea"], "în drum": ["În drum", "echipa a confirmat"], "la fața locului": ["La fața locului", "echipa a ajuns"], "rezolvat": ["Rezolvat", ""], "fără echipă liberă": ["Fără echipă liberă", "escaladat la coordonator"] };

async function init() {
  let d;
  try { d = await (await fetch("/api/init")).json(); }
  catch (e) { setConn(false); return setTimeout(init, 1500); }
  G = d.graph;
  MAP = new SiteMap($("#map"), G, { viewBox: "-250 -105 1200 660" });
  for (const i of d.incidents) S.incidents[i.id] = i;
  S.lan = d.lan; S.port = d.port;
  renderCams(d.cam_ids);
  for (const e of d.audit) addAudit(e);
  onRisk(d.risk); onState(d); renderIncidents();
  buildMenus();
  $("#qr").src = "/qr.svg?team=M1";
  $("#phoneUrl").textContent = `${S.lan}:${S.port}/echipa/M1`;
  connect();
  setInterval(tick, 1000);
}

function setConn(ok) {
  $("#conn").classList.toggle("off", !ok);
  $("#connTxt").textContent = ok ? "demo · schemă orientativă" : "reconectare…";
}

function connect() {
  const ws = new WebSocket(`ws://${location.host}/ws`);
  ws.onopen = () => setConn(true);
  ws.onmessage = m => {
    const d = JSON.parse(m.data);
    if (d.t === "state") onState(d);
    else if (d.t === "risk") onRisk(d);
    else if (d.t === "incident") onIncident(d.i);
    else if (d.t === "audit") addAudit(d.e);
  };
  ws.onclose = () => { setConn(false); setTimeout(connect, 1000); };
}

// ---------- camere ----------
function renderCams(ids) {
  const box = $("#cams"); box.innerHTML = "";
  if (!ids.length) { box.innerHTML = `<div class="nocam glass">Nicio cameră pornită.<br>Pornește cu <code>--cam cam1=video.mp4:foh</code></div>`; return; }
  for (const id of ids) {
    const c = document.createElement("div"); c.className = "cam"; c.id = `cam-${id}`;
    c.innerHTML = `<img src="/stream/${id}" alt="Cameră ${id}">
      <div class="nosig hidden">fără semnal</div>
      <span class="tag"><i></i><span data-name>${id.toUpperCase()}</span></span>
      <span class="meta2 num" data-meta></span>
      <button class="gear" aria-label="Setări cameră">Setări</button>
      <div class="pop glass hidden">
        <label>Sens așteptat <select data-k="direction">${[["right", "→ dreapta"], ["left", "← stânga"], ["up", "↑ sus"], ["down", "↓ jos"], ["auto", "automat"], ["off", "oprit"]].map(([v, t]) => `<option value="${v}">${t}</option>`).join("")}</select></label>
        <label>Prag turbulență <input type="range" min="1.5" max="8" step="0.5" value="3" data-k="turb_sens"></label>
        <label>Secunde la sol <input type="range" min="1" max="6" step="0.5" value="3" data-k="down_secs"></label>
      </div>`;
    c.querySelector(".gear").onclick = () => c.querySelector(".pop").classList.toggle("hidden");
    c.querySelectorAll("[data-k]").forEach(e => e.onchange = () => post(`/api/cam/${id}`, { [e.dataset.k]: e.value }));
    box.appendChild(c);
  }
}

function setText(sel, v) { const e = $(sel); if (e && e.textContent !== v) e.textContent = v; }

function onState(d) {
  S.teams = d.teams; S.cams = d.cams || {};
  setText("#fclock", d.clock);
  if (d.scenario) {
    setText("#temp", Math.round(d.scenario.day.tmax - 0.9 * d.scenario.t_min / 60) + "°C");
    document.querySelectorAll("#speed button").forEach(b => b.classList.toggle("on", +b.dataset.sp === d.scenario.speed));
  }
  const k = d.kpi || {};
  setText("#kActive", String(k.active ?? 0));
  setText("#kAssign", k.detect_to_assign == null ? "–" : (k.detect_to_assign < 1 ? "<1 s" : k.detect_to_assign.toFixed(0) + " s"));
  const f = S.incidents[S.focus];
  MAP.setTeams(d.teams, f && f.status !== "rezolvat" ? f.team : null);
  const hotCams = new Set();
  for (const [id, c] of Object.entries(S.cams)) {
    const e = $(`#cam-${id}`); if (!e) continue;
    const live = c.status === "live";
    e.classList.toggle("off", !live);
    e.querySelector(".nosig").classList.toggle("hidden", live);
    setTextEl(e.querySelector("[data-name]"), `${id.toUpperCase()} · ${G.zones[c.zone].name}`);
    setTextEl(e.querySelector("[data-meta]"), `${c.persons} pers.`);
    const sel = e.querySelector("select"); if (document.activeElement !== sel) sel.value = c.direction;
    const hot = Object.values(S.incidents).some(i => i.camera === id && i.status !== "rezolvat" && Date.now() / 1000 - i.ts < 20);
    e.classList.toggle("alert", hot);
    if (hot) hotCams.add(id);
  }
  MAP.setCams(S.cams, hotCams);
  drawRoutes();
}
function setTextEl(e, v) { if (e && e.textContent !== v) e.textContent = v; }

// ---------- risc și prognoză ----------
const CHIP = {
  "densitate (p/m²)": v => `${v.toFixed(1)} pers./m²`, "temperatură": v => `${Math.round(v)}°C`,
  "oameni în zonă": v => `${Math.round(v / 1000)} mii de oameni`, "minute până la headliner": v => v > 0 ? `headliner în ${Math.round(v)} min` : "headliner pe scenă",
  "headliner pe scenă": () => "headliner pe scenă", "vânzări alcool (cashless)": () => "vânzări de alcool în creștere", "turbulență mulțime": () => "mișcare haotică",
  "alerte camere 15 min": v => `${Math.round(v)} alerte din camere`, "ore de la deschidere (oboseală)": v => `ora ${Math.round(v)} de festival`, "umiditate": v => `umiditate ${Math.round(v)}%`,
};

function onRisk(r) {
  S.risk = r; MAP.setRisk(r.zones);
  const zs = Object.keys(r.forecast || {});
  if (!zs.length) return;
  const z = zs.sort((a, b) => Math.max(...r.forecast[b]) - Math.max(...r.forecast[a]))[0];
  const v = r.forecast[z], zr = r.zones[z], steps = r.steps || v.map((_, i) => i * 5);
  const peak = Math.max(...v), at = steps[v.indexOf(peak)];
  setText("#fcZone", G.zones[z].name);


  const pk = $("#fcPeak");
  pk.textContent = peak < 1.2 ? "risc scăzut în următoarea oră" : at === 0 ? `vârf acum · ${peak.toFixed(1)} cazuri / 15 min` : `vârf peste ${at} min · ${peak.toFixed(1)} cazuri / 15 min`;
  pk.classList.toggle("warn", peak >= 2.5);
  drawSpark(v);
  const seen = new Set();
  $("#why").innerHTML = (zr.top || []).map(t => CHIP[t.f] ? CHIP[t.f](t.val) : null).filter(t => t && !seen.has(t) && seen.add(t)).map(t => `<span class="chip">${t}</span>`).join("");
  const m = r.meta || {};
  $("#meta").innerHTML = `<b>Model de risc</b> · LightGBM (Poisson), ${(m.n_train || 0).toLocaleString("ro-RO")} rânduri sintetice calibrate pe cifre publice. AUC <b>${m.auc_model}</b> față de ${m.auc_baseline} pentru media pe oră. Densitatea zonelor fără cameră e simulată; harta e o schemă orientativă.`;
  renderRec(r.recs || []);
}

function drawSpark(v) {
  const mx = Math.max(3, ...v) * 1.1, X = i => i * (400 / (v.length - 1)), Y = y => 56 - y / mx * 50;
  const line = v.map((y, i) => `${X(i).toFixed(1)},${Y(y).toFixed(1)}`).join(" ");
  const col = Math.max(...v) >= 2.5 ? "var(--amb)" : "var(--ink)";
  $("#spark").innerHTML = `<polygon points="0,58 ${line} 400,58" fill="${col}" fill-opacity=".08"/><polyline points="${line}" fill="none" stroke="${col}" stroke-width="2" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>`;
}

function renderRec(recs) {
  const box = $("#rec"), x = recs[0];
  const key = x ? x.id : "none";
  if (box.dataset.key === key) return;
  box.dataset.key = key;
  if (!x) { box.innerHTML = `<b>Acoperire bună</b><p>Fiecare zonă cu risc are un medic la cel mult 2 minute.</p>`; return; }
  box.innerHTML = `<b>${x.team} → ${G.zones[x.zone].name}</b><p>Mutat acum, ajunge înainte de vârf. De aici ar face ${fmt(x.eta_now)}.</p><button class="btn-go">Aprobă mutarea</button>`;
  box.querySelector("button").onclick = async () => { await post(`/api/rec/${x.id}`); box.innerHTML = `<b>${x.team} se mută</b><p>Aprobat. Urmărește-l pe hartă.</p>`; };
}

// ---------- incidente ----------
function onIncident(i) {
  const isNew = !S.incidents[i.id];
  S.incidents[i.id] = i;
  if (isNew) { S.focus = i.id; beep(); }
  renderIncidents();
}

function renderIncidents() {
  const list = Object.values(S.incidents).sort((a, b) => (a.status === "rezolvat") - (b.status === "rezolvat") || b.ts - a.ts);
  let f = S.incidents[S.focus];
  if (!f || f.status === "rezolvat") { f = list.find(i => i.status !== "rezolvat"); S.focus = f ? f.id : null; }
  MAP.setIncidents(list, S.focus);
  renderFocus(f);
  const rest = list.filter(i => !f || i.id !== f.id).slice(0, 6);
  const key = rest.map(i => i.id + i.status + i.team).join("|");
  if (key !== S.othersKey) {
    S.othersKey = key;
    const box = $("#others"); box.innerHTML = "";
    for (const i of rest) {
      const b = document.createElement("button");
      b.className = "row glass" + (i.status === "rezolvat" ? " done" : ""); b.style.setProperty("--c", TYPE_COL[i.type]);
      b.innerHTML = `<i></i><b>${TITLE[i.type] || i.type}</b><em>${i.zone_name}</em><span>${i.status === "rezolvat" ? "rezolvat" : (i.team || "–") + " · " + fmt(i.eta)}</span>`;
      b.onclick = () => { S.focus = i.id; S.cardKey = ""; renderIncidents(); };
      box.appendChild(b);
    }
  }
  drawRoutes();
}

function renderFocus(i) {
  const box = $("#focus");
  if (!i) {
    if (S.cardKey !== "calm") {
      S.cardKey = "calm";
      const free = Object.values(S.teams).filter(t => t.status === "liber").length;
      box.innerHTML = `<div class="card glass calm"><b>Nicio alertă</b><span>${free} echipe libere · camerele urmăresc mulțimea</span></div>`;
    }
    return;
  }
  const t = i.team ? S.teams[i.team] : null;
  const key = [i.id, i.status, i.team, i.clip, i.thumb, i.eta, i.note].join("|");
  if (key === S.cardKey) return;
  const sameInc = S.cardKey.startsWith(i.id + "|");
  S.cardKey = key;
  const step = Math.max(0, STEPS.indexOf(i.status)), st = STEP_TXT[i.status] || [i.status, ""];
  const gain = t && i.naive_eta && i.naive_eta - i.eta > 10 ? `<div class="gain">${fmt(i.naive_eta - i.eta)} mai rapid decât drumul prin mulțime</div>` : "";
  const src = i.clip || i.thumb || "";
  const media = i.clip ? `<video src="${i.clip}" autoplay muted loop playsinline></video>` : i.thumb ? `<img src="${i.thumb}" alt="">` : (i.clip_note || "se pregătește clipul");
  const who = t
    ? `<span class="avatar">${t.id}</span><div><b>${TEAM_ROLE[t.type]} ${t.id}</b><span>${Math.round(i.route?.meters || 0)} m, din care ${Math.round(i.route?.crowd_m || 0)} m prin mulțime</span></div><div class="eta"><b class="num">${fmt(i.eta)}</b><span>până ajunge</span></div>`
    : `<span class="avatar none">–</span><div><b>${st[0]}</b><span>${st[1]}</span></div>`;
  const oldClip = box.querySelector(".clip");
  const keep = sameInc && oldClip && oldClip.dataset.src === src && oldClip.querySelector("video,img") ? oldClip : null;
  box.innerHTML = `<div class="card glass${sameInc ? "" : " enter"}" style="--c:${TYPE_COL[i.type]}">
    <div class="ihead"><i class="idot"></i><div><h2>${TITLE[i.type] || i.type}</h2><p>${i.zone_name}${i.camera ? " · " + i.camera.toUpperCase() : ""}${i.simulated ? " · test" : ""}</p></div><time class="num" data-ago="${i.ts}">${ago(i.ts)}</time></div>
    <div class="clip${src ? "" : " wait"}" data-src="${src}">${media}</div>
    <div class="who">${who}</div>
    ${gain}
    <div class="steps">${STEPS.map((_, k) => `<i class="${k <= step ? "on" : ""}"></i>`).join("")}</div>
    <div class="steplbl"><b>${st[0]}</b><span>${i.note || st[1]}</span></div></div>`;
  if (keep) box.querySelector(".clip").replaceWith(keep); // același clip: nu repornim redarea
}

function drawRoutes() {
  if (!MAP) return;
  const routes = [], f = S.incidents[S.focus];
  for (const t of Object.values(S.teams)) {
    if (!t.path || t.status === "la fața locului") continue;
    const inc = t.incident ? S.incidents[t.incident] : null;
    if (inc && f && inc.id !== f.id) continue; // o singură rută de incident pe ecran: cea din focus
    const moving = t.status === "în drum" || t.status === "repoziționare";
    routes.push({ path: moving ? t.path.slice((t.leg_i || 0) + 1) : t.path.slice(1), start: [t.x, t.y], end: inc ? [inc.x, inc.y] : null });
  }
  if (f && f.naive_path && f.status === "alocat" && f.naive_eta - f.eta > 10) routes.push({ path: f.naive_path, cls: "naive", end: [f.x, f.y] });
  MAP.setRoutes(routes);
}

function tick() { document.querySelectorAll("[data-ago]").forEach(e => e.textContent = ago(+e.dataset.ago)); }

// ---------- jurnal, meniuri ----------
function addAudit(e) {
  const box = $("#audit"), d = document.createElement("div"), t = document.createElement("time");
  d.className = "au " + e.kind; t.textContent = e.clock; d.append(t, e.msg);
  box.prepend(d); while (box.children.length > 150) box.lastChild.remove();
}

function buildMenus() {
  const m = $("#simMenu");
  const opts = [["CĂDERE", "foh"], ["CĂDERE", "barw"], ["CONFLICT", "main"], ["CONFLICT", "bare"], ["TURBULENȚĂ", "foh"], ["CONTRA-FLUX", "entr"]];
  m.innerHTML = opts.map(([t, z]) => `<button data-t="${t}" data-z="${z}">${TITLE[t]} · ${G.zones[z].name}</button>`).join("");
  m.querySelectorAll("button").forEach(b => b.onclick = () => { post("/api/simulate", { type: b.dataset.t, zone: b.dataset.z }); m.classList.add("hidden"); });
  $("#btnSim").onclick = e => { e.stopPropagation(); m.classList.toggle("hidden"); $("#qrPop").classList.add("hidden"); };
  document.addEventListener("click", e => { if (!m.contains(e.target)) m.classList.add("hidden"); });
  const qp = $("#qrPop");
  $("#btnPhone").onclick = e => { e.stopPropagation(); qp.classList.toggle("hidden"); m.classList.add("hidden"); };
  document.addEventListener("click", e => { if (!qp.contains(e.target)) qp.classList.add("hidden"); });
  $("#btnLog").onclick = () => $("#log").classList.toggle("hidden");
  $("#logClose").onclick = () => $("#log").classList.add("hidden");
  $("#btnReset").onclick = async () => { await post("/api/reset"); S.incidents = {}; S.focus = null; S.cardKey = ""; S.othersKey = "x"; renderIncidents(); };
  document.querySelectorAll("#speed button").forEach(b => b.onclick = () => post("/api/scenario", { speed: +b.dataset.sp }));
  document.addEventListener("keydown", e => { if (e.key === "Escape") { m.classList.add("hidden"); qp.classList.add("hidden"); $("#log").classList.add("hidden"); } });
}

let AC;
function beep() {
  try {
    AC = AC || new AudioContext();
    const o = AC.createOscillator(), g = AC.createGain();
    o.frequency.value = 880; o.connect(g); g.connect(AC.destination);
    g.gain.setValueAtTime(0.12, AC.currentTime); g.gain.exponentialRampToValueAtTime(0.001, AC.currentTime + 0.45);
    o.start(); o.stop(AC.currentTime + 0.45);
  } catch (e) { }
}
init();
