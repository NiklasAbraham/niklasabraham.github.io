// Live layer of the espresso figure. DATA comes from build.mjs; the trace is model.mjs's pull(), sampled every dt.
const DATA = __DATA__;
const { P } = DATA;
const stage = document.querySelector(".cf-stage");
const svg = stage.querySelector(".cf-art svg");
const still = matchMedia("(prefers-reduced-motion: reduce)");
const NS = "http://www.w3.org/2000/svg";
const $ = (sel, root = stage) => root.querySelector(sel);
const go = $("[data-go]");
const phaseEl = $("[data-phase]");
const status = $("[data-status]");
const cellsV = Object.fromEntries([...stage.querySelectorAll("[data-v]")].map((el) => [el.dataset.v, el]));
const pt = (p) => iso(p, P);
const f1 = (v) => v.toFixed(1);
const smoothstep = (x) => (x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x));
const TR = DATA.trace; // [t, p, q, m, tds, ey, wet, fill]
const T_END = TR[TR.length - 1][0];

function sampleAt(t) {
  if (t <= 0) return TR[0].map((v, i) => (i === 0 ? 0 : v));
  if (t >= T_END) return TR[TR.length - 1];
  const i = Math.min(TR.length - 2, Math.floor(t / DATA.dt));
  const a = TR[i];
  const b = TR[i + 1];
  const f = (t - a[0]) / (b[0] - a[0]);
  return a.map((v, j) => v + (b[j] - v) * f);
}

// ---------- colours: coffee from the first dark drops to pale crema (roast ramp of the site) ----------
const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const RAMP = [["#241510", 0], ["#4a2c17", 0.25], ["#8b5a2b", 0.6], ["#c8a165", 1]].map(([h, s]) => [hex(h), s]);
function ramp(s) {
  s = Math.max(0, Math.min(1, s));
  for (let i = 1; i < RAMP.length; i++) if (s <= RAMP[i][1]) {
    const [c0, s0] = RAMP[i - 1];
    const [c1, s1] = RAMP[i];
    const f = (s - s0) / (s1 - s0);
    return `rgb(${c0.map((v, j) => Math.round(v + (c1[j] - v) * f)).join(",")})`;
  }
  return "rgb(200,161,101)";
}
// colour of what runs from the spouts (dark and syrupy first, blonding toward the end) and of the crema on the cup
const streamColour = (t) => ramp(0.12 + 0.55 * smoothstep((t - DATA.tDrip) / (DATA.tStop - DATA.tDrip)));
const cremaColour = (t, m) => ramp(0.3 + 0.5 * smoothstep(m / DATA.target) + 0.1 * smoothstep((t - DATA.tStop) / 3));

// ---------- the glass: coffee body, crema band and crema top, drawn as a cylinder from the cup floor ----------
const brew = $("[data-brew]", svg);
const cside = $("[data-cside]", svg);
const crema = $("[data-crema]", svg);
const RIN = DATA.cup.rin - 0.6;
const ringPts = (z, a0, a1, n = 40) => Array.from({ length: n + 1 }, (_, i) => { const a = a0 + ((a1 - a0) * i) / n; return pt([DATA.cup.x + RIN * Math.cos(a), DATA.cup.y + RIN * Math.sin(a), z]); });
// the screen-left and screen-right limbs of a vertical cylinder: where the circle's tangent points at the viewer
const VA = (P.azimuth ?? 45) * Math.PI / 180;
const LIMB = [VA + Math.PI / 2, VA - Math.PI / 2]; // front half runs from one limb to the other through the azimuth
const P2 = (list) => list.map((p) => `${p[0].toFixed(2)} ${p[1].toFixed(2)}`).join("L");
function body(z0, z1) { // front half at z0, up the limb, back half at z1, down the other limb
  const front = ringPts(z0, LIMB[1], LIMB[0]);
  const back = ringPts(z1, LIMB[0], LIMB[1] + Math.PI * 2);
  return `M${P2(front)}L${P2(back)}Z`;
}
const top = (z) => `M${P2(ringPts(z, 0, Math.PI * 2, 64))}Z`;
const levelOf = (m) => { const i = Math.min(39, Math.floor(m)); const f = m - i; return DATA.levelAt[i] + (DATA.levelAt[i + 1] - DATA.levelAt[i]) * f; };
const streams = [...svg.querySelectorAll(".cf-stream")];

// ---------- the section panel ----------
const det = stage.querySelector(".cs-detail");
const D = DATA.detail;
const wetStop = $("[data-wetstop]", det);
const dryStop = $("[data-drystop]", det);
const head = $("[data-dhead]", det);
const bell = $("[data-dbell]", det);
const spray = $("[data-dspray]", det);
const pool = $("[data-dpool]", det);
const moveG = $("[data-dmove]", det);
const dropsG = $("[data-ddrops]", det);
const PARTS = Array.from({ length: 46 }, (_, i) => {
  const el = document.createElementNS(NS, "circle");
  el.setAttribute("r", "1.5");
  moveG.append(el);
  return { el, x: D.cx - D.rIn + 6 + ((i * 37) % 100) / 100 * (2 * D.rIn - 12), y: (i * 0.618) % 1 };
});
const holes = Array.from({ length: D.holes }, (_, i) => D.cx - D.rBot + 4 + ((2 * D.rBot - 8) * (i + 0.5)) / D.holes);
const DROPS = holes.map((x, i) => {
  const el = document.createElementNS(NS, "circle");
  el.setAttribute("r", "1.6");
  el.setAttribute("cx", x.toFixed(1));
  dropsG.append(el);
  return { el, y: (i * 0.37) % 1 };
});

// ---------- trace chart ----------
const T2 = DATA.trace2;
const X = (t) => T2.x0 + ((T2.x1 - T2.x0) * t) / T2.tMax;
const Yp = (p) => T2.y1 - ((T2.y1 - T2.y0) * p) / T2.pMax;
const Ym = (m) => T2.y1 - ((T2.y1 - T2.y0) * m) / T2.mMax;
const Yq = (q) => T2.y1 - ((T2.y1 - T2.y0) * q * 10) / T2.mMax; // flow ×10 on the mass axis
const tp = $("[data-tp]");
const tm = $("[data-tm]");
const tq = $("[data-tq]");
const tcur = $("[data-tcur]");
function paintTrace(t) {
  const n = Math.min(TR.length, Math.floor(t / DATA.dt) + 1);
  let a = "";
  let b = "";
  let c = "";
  for (let i = 0; i < n; i += 2) {
    const s = TR[i];
    const L = i === 0 ? "M" : "L";
    a += `${L}${X(s[0]).toFixed(1)} ${Yp(s[1]).toFixed(1)}`;
    b += `${L}${X(s[0]).toFixed(1)} ${Ym(s[3]).toFixed(1)}`;
    c += `${L}${X(s[0]).toFixed(1)} ${Yq(s[2]).toFixed(1)}`;
  }
  const s = sampleAt(t);
  if (t > 0) { a += `L${X(t).toFixed(1)} ${Yp(s[1]).toFixed(1)}`; b += `L${X(t).toFixed(1)} ${Ym(s[3]).toFixed(1)}`; c += `L${X(t).toFixed(1)} ${Yq(s[2]).toFixed(1)}`; }
  tp.setAttribute("d", t > 0 ? a : "");
  tm.setAttribute("d", t > 0 ? b : "");
  tq.setAttribute("d", t > 0 ? c : "");
  tcur.setAttribute("d", t > 0 && t < T_END ? `M${X(t).toFixed(1)} ${T2.y0}V${T2.y1}` : "");
}

// ---------- machine parts ----------
const needle = $("[data-needle]", svg);
const lever = $("[data-lever]", svg);
const vib = [...svg.querySelectorAll("[data-vib]")];
const ax = axisVector(P, [0, 1, 0]);
let leverA = -32; // degrees above the forward horizontal: down = off
let needleP = 0;

// ---------- one frame of the picture for shot time t ----------
let fade = 1; // cup contents opacity (fades out when a new shot starts)
function paint(t, dt, clock) {
  const [, p, q, m, tds, ey, wet, fill] = sampleAt(t);
  const running = t > 0 && t < DATA.tStop;
  // gauge: the needle follows the pressure with a little lag (capillary + Bourdon tube)
  needleP += (p - needleP) * Math.min(1, dt / 0.25);
  needle.setAttribute("transform", `rotate(${((270 * needleP) / 16).toFixed(2)} 0 0) rotate(-135 0 0)`);
  // lever: up while the pump runs
  const want = running ? 58 : -32;
  leverA += (want - leverA) * Math.min(1, dt / 0.18);
  lever.setAttribute("transform", `rotate(${leverA.toFixed(2)} 0 0)`);
  // pump hums (a vibratory pump runs at mains frequency; drawn as a tiny jitter)
  const j = running && !still.matches ? Math.sin(clock * 90) * 0.35 : 0;
  for (const el of vib) el.setAttribute("transform", `translate(${(ax[0] * j).toFixed(2)} ${(ax[1] * j).toFixed(2)})`);
  stage.toggleAttribute("data-pump", running);
  stage.toggleAttribute("data-opv", running && p > 8.6);
  // glass: coffee below, crema above (crema ~ a quarter of a fresh shot's volume, typical)
  const level = levelOf(m);
  if (m > 0.05) {
    const zc = DATA.cup.floor + (level - DATA.cup.floor) * 0.76;
    brew.setAttribute("d", body(DATA.cup.floor, zc));
    cside.setAttribute("d", body(zc, level));
    crema.setAttribute("d", top(level));
    brew.style.fill = ramp(0.04 + 0.1 * smoothstep(m / DATA.target));
    cside.style.fill = cremaColour(t, m * 0.8);
    crema.style.fill = cremaColour(t, m);
    brew.parentNode.style.opacity = fade.toFixed(3);
  } else { brew.setAttribute("d", ""); cside.setAttribute("d", ""); crema.setAttribute("d", ""); }
  // streams from the two spouts: width ~ flow, dashed while it only drips
  const qs = q / 2; // per spout
  streams.forEach((el, i) => {
    if (q < 0.04) { el.setAttribute("d", ""); return; }
    const tip = DATA.spouts[i];
    const a = pt(tip);
    const b = pt([tip[0], tip[1], level]);
    el.setAttribute("d", `M${a[0].toFixed(2)} ${a[1].toFixed(2)}L${b[0].toFixed(2)} ${b[1].toFixed(2)}`);
    el.style.stroke = streamColour(t);
    el.style.strokeWidth = (0.5 + 1.6 * Math.sqrt(qs)).toFixed(2);
    el.style.strokeDasharray = q < 0.6 && t < DATA.tStop ? "1.2 3" : t >= DATA.tStop ? "1 4" : "none";
    el.style.strokeDashoffset = (-clock * 40).toFixed(1);
  });
  // section panel
  wetStop.setAttribute("offset", wet.toFixed(3));
  dryStop.setAttribute("offset", Math.min(1, wet + 0.06).toFixed(3));
  head.style.opacity = (0.15 + 0.85 * fill).toFixed(3);
  bell.style.opacity = spray.style.opacity = running ? "1" : (t > 0 ? "0.5" : "0.25");
  const speed = q > 0 ? 0.18 * q : running ? 0.04 : 0; // puck depths per second
  for (const s of PARTS) {
    s.y = (s.y + speed * dt) % 1;
    const y = D.puckTop + (D.puckBot - D.puckTop) * s.y;
    s.el.setAttribute("cx", s.x.toFixed(1));
    s.el.setAttribute("cy", y.toFixed(1));
    const visible = s.y < wet;
    s.el.style.opacity = visible && t > 0 && (running || q > 0.05) ? "0.85" : "0";
    s.el.style.fill = s.y < 0.25 ? "var(--cf-wbright)" : ramp(0.05 + 0.4 * (1 - s.y));
  }
  for (const d of DROPS) {
    d.y = (d.y + (q > 0.05 ? 1.6 * dt * (0.6 + q / 2) : 0)) % 1;
    d.el.setAttribute("cy", (D.basketBot + 2 + 18 * d.y).toFixed(1));
    d.el.style.opacity = q > 0.05 ? "1" : "0";
    d.el.style.fill = streamColour(t);
  }
  const pq = Math.min(1, q / 1.8);
  pool.setAttribute("d", q > 0.05 ? `M${D.cx - 12} ${D.basketBot + 22}H${D.cx + 12}V${D.basketBot + 52}H${D.cx + 20}V${D.basketBot + 28}H${D.cx + 70 - 50 * (1 - pq)}L${D.cx + 70 - 50 * (1 - pq)} ${D.basketBot + 24}H${D.cx - 70 + 50 * (1 - pq)}V${D.basketBot + 28}H${D.cx - 20}V${D.basketBot + 52}H${D.cx - 12}Z` : "");
  pool.style.fill = streamColour(t);
  // readout
  cellsV.t.textContent = `${f1(t)} s`;
  cellsV.p.textContent = `${f1(p)} bar`;
  cellsV.q.textContent = `${f1(q)} g/s`;
  cellsV.m.textContent = `${f1(m)} g`;
  cellsV.tds.textContent = m > 0.3 ? `${f1(tds)} %` : "–";
  cellsV.ey.textContent = m > 0.3 ? `${f1(ey)} %` : "–";
  paintTrace(t);
  const phase = t <= 0 ? `Ready: ${DATA.dose} g in the basket, water at 93 °C` : t < 4 ? "Pre-infusion: about 2 bar, the headspace fills and the puck soaks" : t < DATA.tDrip ? "Pressure rises toward 9 bar; nothing in the cup yet" : t < DATA.tDrip + 1.6 ? "First drops, dark and syrupy" : t < DATA.tStop ? "9 bar: flow through the puck follows Darcy's law" : `Pump off at ${f1(DATA.tStop)} s: ${f1(m)} g, TDS ${f1(tds)} %, extraction ${f1(ey)} %`;
  if (phaseEl.textContent !== phase) phaseEl.textContent = phase;
}

// ---------- the clock: a shot, a pause, the cup taken away, again (idle tour) ----------
let shotT = 0; // shot time
let mode = "ready"; // ready | pulling | done | clearing
let modeClock = 0;
let touring = true;
let idle = 0;
let visible = false;
let frame = 0;
let last = 0;
let clock = 0;
function start(user) {
  if (user) { touring = false; clearTimeout(idle); }
  if (mode === "done" || (mode === "pulling" && shotT > 0)) { mode = "clearing"; modeClock = 0; }
  else { mode = "pulling"; shotT = 0; fade = 1; }
  go.textContent = "Pull again";
  run();
}
function afterUser() {
  clearTimeout(idle);
  idle = setTimeout(() => { touring = !still.matches; }, 12000);
}
function tick(now) {
  const dt = last ? Math.min(0.05, (now - last) / 1000) : 0;
  last = now;
  clock += dt;
  modeClock += dt;
  if (mode === "pulling") {
    shotT += dt;
    if (shotT >= T_END) { shotT = T_END; mode = "done"; modeClock = 0; status.textContent = phaseEl.textContent; if (!touring) afterUser(); }
  } else if (mode === "clearing") {
    fade = Math.max(0, 1 - modeClock / 0.6);
    if (fade <= 0) { mode = "pulling"; shotT = 0; fade = 1; modeClock = 0; needleP = Math.min(needleP, 16); }
  } else if (touring && ((mode === "ready" && modeClock > 2.5) || (mode === "done" && modeClock > 6))) {
    start(false);
  }
  paint(mode === "clearing" ? T_END : shotT, dt, clock);
  frame = visible && !still.matches ? requestAnimationFrame(tick) : 0;
}
function run() {
  if (still.matches) { shotT = T_END; mode = "done"; paint(T_END, 1, 0); return; }
  if (!frame && visible) { last = 0; frame = requestAnimationFrame(tick); }
}
new IntersectionObserver((entries) => {
  visible = entries[entries.length - 1].isIntersecting;
  if (visible) run();
}, { rootMargin: "60px 0px" }).observe(stage);
go.addEventListener("click", () => start(true));
stage.addEventListener("keydown", (event) => {
  if (event.target === go) return;
  if (event.key === "Enter" || event.key === " ") { event.preventDefault(); start(true); }
});
if (still.matches) { touring = false; shotT = T_END; mode = "done"; paint(T_END, 1, 0); go.textContent = "Pull again"; }
else paint(0, 1, 0);
if (new URLSearchParams(location.search).has("t")) { // for the headless checks: ?t=12 freezes the shot at 12 s
  touring = false;
  const t = Number(new URLSearchParams(location.search).get("t"));
  shotT = t; mode = t >= T_END ? "done" : "frozen";
  for (let i = 0; i < 40; i++) paint(t, 0.05, i * 0.05);
}

// tell the embedding post how tall this page is
const post = () => parent.postMessage({ cfFig: "espresso", h: Math.ceil(document.body.getBoundingClientRect().height) }, "*");
addEventListener("load", post);
addEventListener("resize", post);
post();
