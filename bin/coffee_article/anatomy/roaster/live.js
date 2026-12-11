// Live layer of the roaster figure. DATA comes from build.mjs; MD is model.mjs itself (inlined).
const DATA = __DATA__;
__MODEL__
const { P, drum: D, tray: TR, chute: CH } = DATA;
const { T } = MD;
const stage = document.querySelector(".rs-stage");
const svg = stage.querySelector(".rs-art svg");
const out = document.querySelector("[data-readout]");
const status = stage.querySelector("[data-status]");
const curveEl = stage.querySelector(".rs-curve");
const cursor = stage.querySelector("[data-cursor]");
const dot = stage.querySelector("[data-dot]");
const still = matchMedia("(prefers-reduced-motion: reduce)");
const NS = "http://www.w3.org/2000/svg";
const live = (n) => svg.querySelector(`[data-live="${n}"]`);
const L = Object.fromEntries(["paddles", "bed", "curtain", "pops", "cut", "flames", "lcd", "gate", "hopper", "chute", "trayBeans", "arms", "steam", "smoke"].map((n) => [n, live(n)]));
const doorClosed = svg.querySelector('[data-door="closed"]');
const doorOpen = svg.querySelector('[data-door="open"]');
const pt = (p) => iso(p, P);
const f = (v) => v.toFixed(2);
const dOf = (pts, close = true) => pts.map((p, i) => `${i ? "L" : "M"}${f(p[0])} ${f(p[1])}`).join("") + (close ? "Z" : "");
const p3 = (pts, close = true) => dOf(pts.map(pt), close);
const sm = (a, b, x) => { const s = Math.max(0, Math.min(1, (x - a) / (b - a))); return s * s * (3 - 2 * s); };
const DEG = Math.PI / 180;
let seed = 11;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const el = (name, attrs, parent) => { const e = document.createElementNS(NS, name); for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v); parent.appendChild(e); return e; };
const KS = DATA.ks;
const BEAN = [1.0 * KS, 0.64 * KS]; // drawn ~2× real size, so a bean reads at this scale

// ---------- build the live elements once ----------
const paddles = Array.from({ length: 4 }, () => el("path", { class: "rs-paddle" }, L.paddles));
const bedTop = el("path", { class: "rs-bed-top" }, L.bed);
const bedBeans = Array.from({ length: 64 }, () => ({ u: rnd(), x: D.x0 + 1.5 + rnd() * (D.x1 - D.x0 - 3), rot: rnd() * 180, v: 0.6 + rnd() * 0.8, e: el("ellipse", { class: "rs-bean" }, L.bed) }));
const curtain = Array.from({ length: 22 }, () => ({ x: D.x0 + 3 + rnd() * (D.x1 - D.x0 - 8), phi: -(100 + rnd() * 48) * DEG, ph: rnd(), rot: rnd() * 180, e: el("ellipse", { class: "rs-bean" }, L.curtain) }));
const pops = Array.from({ length: 6 }, () => ({ life: 0, e: el("path", { class: "rs-pop" }, L.pops) }));
const cutFace = el("path", { class: "rs-bed-cut" }, L.cut);
const cutBeans = Array.from({ length: 70 }, () => ({ x: D.x0 + 1 + rnd() * (D.x1 - D.x0 - 2), h: rnd(), rot: rnd() * 180, e: el("ellipse", { class: "rs-bean rs-bean-cut" }, L.cut) }));
const chuteBeans = Array.from({ length: 16 }, () => ({ ph: rnd(), y: (rnd() - 0.5) * 2 * (CH.half - 1.5), rot: rnd() * 180, e: el("ellipse", { class: "rs-bean" }, L.chute) }));
const trayLayer = el("path", { class: "rs-tray-bed" }, L.trayBeans);
const trayBeans = Array.from({ length: 110 }, (_, i) => ({ r: Math.sqrt((i + 0.5) / 110) * (TR.rin - 2.5), a: i * 2.39996, rot: rnd() * 180, e: el("ellipse", { class: "rs-bean rs-bean-tray" }, L.trayBeans) }));
const arms = Array.from({ length: TR.arms }, () => ({ side: el("path", { class: "rs-arm-side" }, L.arms), top: el("path", { class: "rs-arm-top" }, L.arms) }));
const wisps = (parent, n, cls) => Array.from({ length: n }, (_, i) => el("ellipse", { class: cls, style: `animation-delay:${(-i * 1.1).toFixed(2)}s` }, parent));
const trayWisps = wisps(L.steam, 3, "rs-wisp");
const stackWisps = wisps(L.smoke, 3, "rs-wisp rs-wisp-co2");
{
  const c = pt([TR.x, TR.y, TR.z1 + 4]);
  trayWisps.forEach((w, i) => { w.setAttribute("cx", f(c[0] + (i - 1) * 9 * KS)); w.setAttribute("cy", f(c[1])); w.setAttribute("rx", f(5 * KS)); w.setAttribute("ry", f(2.4 * KS)); });
  const s = pt([DATA.cyc.x, DATA.cyc.y, DATA.cyc.top + 2]);
  stackWisps.forEach((w, i) => { w.setAttribute("cx", f(s[0] + (i - 1) * 1.5 * KS)); w.setAttribute("cy", f(s[1])); w.setAttribute("rx", f(4 * KS)); w.setAttribute("ry", f(2.2 * KS)); });
}
function bean(e, p, size, rot, alpha = 1) {
  const s = pt(p);
  e.setAttribute("cx", f(s[0]));
  e.setAttribute("cy", f(s[1]));
  e.setAttribute("rx", f(BEAN[0] * size));
  e.setAttribute("ry", f(BEAN[1] * size));
  e.setAttribute("transform", `rotate(${rot.toFixed(0)} ${f(s[0])} ${f(s[1])})`);
  e.style.opacity = alpha < 1 ? alpha.toFixed(2) : "";
}
const hide = (e) => { e.style.opacity = "0"; };

// ---------- the bed: a segment of the drum's cross-section, lifted up the back wall ----------
const yz = (phi, r) => [r * Math.sin(phi), D.zc - r * Math.cos(phi)];
function bedOf(fill, vol) {
  const g = Math.sqrt(Math.max(0, fill)) * Math.pow(1 + vol / 100, 0.35);
  const A = yz(-66 * g * DEG, D.rin);
  const B = yz(34 * g * DEG, D.rin);
  const s = (0 - A[0]) / (B[0] - A[0] || 1);
  const zC = g < 0.01 ? D.zc - D.rin : A[1] + s * (B[1] - A[1]);
  return { A, zC, g };
}
const surfZ = (bed, y) => {
  const wall = D.zc - Math.sqrt(Math.max(0, D.rin * D.rin - y * y));
  if (bed.g < 0.01) return wall;
  const chord = bed.A[1] + ((y - bed.A[0]) / (0 - bed.A[0])) * (bed.zC - bed.A[1]);
  return Math.max(wall, chord);
};

// ---------- state ----------
let t = T.pre; // roast clock, s
let touring = !still.matches;
let visible = false;
let idle = 0;
let wall = 0; // real seconds, drives drum rotation and particles
let armA = 0;
let lastText = "";
let raf = 0;
let prev = 0;

function paint(dt) {
  const vol = MD.volumeGain(t);
  const size = Math.cbrt(1 + vol / 100);
  const charge = sm(0, 8, t);
  const drop = sm(T.drop, T.drop + 25, t);
  const fill = charge * (1 - drop);
  const bed = bedOf(fill, vol);
  stage.style.setProperty("--bean", MD.beanColor(t));
  stage.style.setProperty("--bean-tray", MD.beanColor(T.drop));
  const running = t > 0 && t < T.drop + 25;

  // paddles: four blades turning so the beans ride up the back wall
  const om = (2 * Math.PI * 12) / 60; // drawn at ~ 12 rpm (real ~ 50 rpm)
  paddles.forEach((p, i) => {
    const th = -om * wall + (i * Math.PI) / 2;
    const s = Math.sin(th);
    if (s > -0.08) { p.setAttribute("d", ""); return; }
    const [y0, z0] = yz(th, D.rin), [y1, z1] = yz(th + 0.22, D.rin - 5.5);
    if (y1 > -0.3) { p.setAttribute("d", ""); return; }
    p.setAttribute("d", p3([[D.x0 + 2, y0, z0], [D.x1 - 2, y0, z0], [D.x1 - 2, y1, z1], [D.x0 + 2, y1, z1]]));
  });

  // bed top surface and the beans rolling down it toward the cut
  if (bed.g < 0.02) {
    bedTop.setAttribute("d", "");
    bedBeans.forEach((b) => hide(b.e));
  } else {
    const [yA, zA] = bed.A;
    bedTop.setAttribute("d", p3([[D.x0 + 0.2, yA, zA], [D.x1, yA, zA], [D.x1, 0, bed.zC], [D.x0 + 0.2, 0, bed.zC]]));
    bedBeans.forEach((b) => {
      b.u = (b.u + dt * 0.22 * b.v * (running ? 1 : 0.15)) % 1;
      const y = yA * (1 - b.u), z = zA + (bed.zC - zA) * b.u;
      bean(b.e, [b.x, y, z + 0.5], size, b.rot + b.u * 140, Math.min(1, b.u * 6, (1 - b.u) * 6));
    });
  }
  // curtain of beans falling from the paddles
  curtain.forEach((c) => {
    if (fill < 0.25 || !running) { hide(c.e); return; }
    const [ys, zs] = yz(c.phi, D.rin - 3);
    const land = surfZ(bed, ys);
    const drop_ = zs - land;
    if (drop_ <= 2) { hide(c.e); return; }
    const period = Math.sqrt(drop_ / 60) + 0.15;
    const ph = ((wall / period + c.ph) % 1);
    const z = zs - 60 * (ph * (period - 0.15)) ** 2;
    if (z < land) { hide(c.e); return; }
    bean(c.e, [c.x, ys, z], size, c.rot + ph * 300, Math.min(1, ph * 8) * sm(0.25, 0.45, fill));
  });
  // first crack: small pops on the bed surface
  const crackRate = t > T.fc - 5 && t < T.fcEnd + 25 ? Math.sin(Math.PI * sm(T.fc - 5, T.fcEnd + 25, t)) : 0;
  pops.forEach((p) => {
    if (p.life <= 0 && crackRate > 0 && rnd() < crackRate * dt * 4 && bed.g > 0.05) {
      p.life = 1;
      const u = 0.15 + rnd() * 0.75;
      p.at = [D.x0 + 3 + rnd() * (D.x1 - D.x0 - 10), bed.A[0] * (1 - u), bed.A[1] + (bed.zC - bed.A[1]) * u + 1.2];
    }
    if (p.life > 0) {
      p.life -= dt / 0.4;
      const c = pt(p.at);
      const r0 = 1.2 * KS * size, r1 = r0 + 2.2 * KS * (1 - p.life * 0.5);
      let d = "";
      for (let k = 0; k < 5; k++) { const a = (k / 5) * Math.PI * 2 + 0.3; d += `M${f(c[0] + r0 * Math.cos(a))} ${f(c[1] + r0 * Math.sin(a))}L${f(c[0] + r1 * Math.cos(a))} ${f(c[1] + r1 * Math.sin(a))}`; }
      p.e.setAttribute("d", d);
      p.e.style.opacity = Math.max(0, p.life).toFixed(2);
    } else p.e.style.opacity = "0";
  });
  // the bed's cut face in the section plane, cut beans on it
  const zb = D.zc - D.rin;
  if (bed.zC - zb < 0.3) { cutFace.setAttribute("d", ""); cutBeans.forEach((b) => hide(b.e)); }
  else {
    cutFace.setAttribute("d", p3([[D.x0, 0, zb], [D.x1, 0, zb], [D.x1, 0, bed.zC], [D.x0, 0, bed.zC]]));
    const hgt = bed.zC - zb;
    cutBeans.forEach((b) => {
      const z = zb + 0.6 + b.h * (hgt - 1.2);
      if (hgt < 1.4) { hide(b.e); return; }
      const sc = pt([b.x, 0.01, z]);
      b.e.setAttribute("cx", f(sc[0])); b.e.setAttribute("cy", f(sc[1]));
      b.e.setAttribute("rx", f(BEAN[0] * size * 0.95)); b.e.setAttribute("ry", f(BEAN[1] * size * 0.8));
      b.e.setAttribute("transform", `rotate(${b.rot.toFixed(0)} ${f(sc[0])} ${f(sc[1])})`);
      b.e.style.opacity = "";
    });
  }

  // burner flames, LCD, slide gate, hopper, door
  L.flames.style.setProperty("--gas", MD.gas(t).toFixed(3));
  L.flames.style.opacity = MD.gas(t) > 0 ? "" : "0";
  L.lcd.textContent = t > T.drop + 2 ? "—" : String(Math.round(MD.bt(t)));
  L.gate.setAttribute("transform", translateAlong(P, [9 * sm(-3, 1, t), 0, 0]));
  L.hopper.style.opacity = (1 - sm(0, 8, t)).toFixed(3);
  const open = sm(T.drop - 1, T.drop + 2, t) * (1 - sm(T.drop + 30, T.drop + 34, t));
  doorOpen.style.opacity = open.toFixed(3);
  doorClosed.style.opacity = (1 - open).toFixed(3);

  // beans pouring down the chute
  const pouring = drop > 0.001 && drop < 0.995 ? Math.min(1, (1 - drop) * 4, drop * 30) : 0;
  chuteBeans.forEach((b) => {
    if (pouring <= 0) { hide(b.e); return; }
    const u = (wall * 1.6 + b.ph) % 1;
    const x = CH.x0 + 1 + u * (CH.x1 - CH.x0 + 6);
    const zs = CH.z0 + ((CH.z1 - CH.z0) * (Math.min(x, CH.x1) - CH.x0)) / (CH.x1 - CH.x0) + 0.8;
    const z = x > CH.x1 ? zs - ((x - CH.x1) / 6) ** 2 * 9 : zs;
    bean(b.e, [x, b.y, z], 1.15, b.rot + u * 400, pouring * Math.min(1, u * 10, (1 - u) * 8));
  });

  // cooling tray: bean layer, stirring arms turning while the beans cool
  const trayFill = drop;
  if (t > T.drop) armA += dt * ((2 * Math.PI * 8) / 60); // drawn ~ 8 rpm
  trayLayer.setAttribute("d", trayFill > 0.01 ? p3(Array.from({ length: 49 }, (_, i) => { const a = (i / 48) * Math.PI * 2; const r = (TR.rin - 0.6) * Math.sqrt(trayFill); return [TR.x + r * Math.cos(a), TR.y + r * Math.sin(a), TR.floor + 0.8]; })) : "");
  const nTray = Math.round(trayBeans.length * trayFill);
  trayBeans.forEach((b, i) => {
    if (i >= nTray) { hide(b.e); return; }
    const a = b.a + armA * 0.35;
    bean(b.e, [TR.x + b.r * Math.cos(a), TR.y + b.r * Math.sin(a), TR.floor + 1.3], 1.15, b.rot + armA * 20);
    b.e.style.opacity = "";
  });
  const armList = arms.map((arm, i) => {
    const a = armA + (i * 2 * Math.PI) / TR.arms;
    const c = [Math.cos(a), Math.sin(a)], n = [-Math.sin(a), Math.cos(a)];
    const r0 = 3.2, r1 = TR.rin - 1.6, w = 0.9, z0 = TR.floor + 1.4, z1 = TR.floor + 3.4;
    const P0 = (r, s, z) => [TR.x + c[0] * r + n[0] * w * s, TR.y + c[1] * r + n[1] * w * s, z];
    const nearSide = (n[0] * Math.cos(P.azimuth * DEG) + n[1] * Math.sin(P.azimuth * DEG)) > 0 ? 1 : -1;
    arm.top.setAttribute("d", p3([P0(r0, -1, z1), P0(r1, -1, z1), P0(r1, 1, z1), P0(r0, 1, z1)]));
    arm.side.setAttribute("d", p3([P0(r0, nearSide, z0), P0(r1, nearSide, z0), P0(r1, nearSide, z1), P0(r0, nearSide, z1)]) + p3([P0(r1, -1, z0), P0(r1, 1, z0), P0(r1, 1, z1), P0(r1, -1, z1)]));
    return { arm, depth: (TR.x + c[0] * r1 / 2) * Math.cos(P.azimuth * DEG) + (TR.y + c[1] * r1 / 2) * Math.sin(P.azimuth * DEG) };
  });
  armList.sort((a, b) => a.depth - b.depth).forEach(({ arm }) => { L.arms.appendChild(arm.side); L.arms.appendChild(arm.top); });
  // steam off the hot beans in the tray; CO2 and smoke out of the cyclone stack
  const steamA = t > T.drop ? 0.55 * sm(35, 140, MD.bt(t)) * sm(0, 0.3, trayFill) : 0;
  trayWisps.forEach((w) => { w.style.setProperty("--a", steamA.toFixed(2)); });
  const smokeA = t > 0 && t < T.drop + 40 ? (0.12 + 0.5 * sm(T.dryEnd, T.fc + 60, t)) * (1 - sm(T.drop, T.drop + 40, t)) : 0;
  stackWisps.forEach((w) => { w.style.setProperty("--a", smokeA.toFixed(2)); });

  // curve cursor and readout
  const share = (t - DATA.curve.t0) / (DATA.curve.t1 - DATA.curve.t0);
  cursor.style.left = `${(share * 100).toFixed(3)}%`;
  dot.style.left = `${(share * 100).toFixed(3)}%`;
  dot.style.top = `${((DATA.curve.y1 - ((MD.bt(t) - DATA.curve.c0) / (DATA.curve.c1 - DATA.curve.c0)) * (DATA.curve.y1 - DATA.curve.y0)) / DATA.curve.h) * 100}%`;
  const text = MD.readout(t);
  if (text !== lastText) {
    lastText = text;
    out.textContent = text;
    curveEl.setAttribute("aria-valuenow", String(Math.round(t)));
    curveEl.setAttribute("aria-valuetext", text);
    const ph = MD.phaseOf(t).id;
    stage.dataset.phase = ph;
  }
}

// tour: roast seconds per real second, slower where something happens
function tourRate(x) {
  if (x < -4) return 18;
  if (x < 14) return 5;
  if (x > T.fc - 8 && x < T.fcEnd) return 9;
  if (x > T.drop - 4 && x < T.drop + 30) return 5;
  if (x >= T.drop + 30) return 45;
  return 34;
}
let holdTour = 0;
function frame(now) {
  raf = 0;
  const dt = prev ? Math.min(0.05, (now - prev) / 1000) : 0;
  prev = now;
  wall += dt;
  if (touring) {
    if (holdTour > 0) holdTour -= dt;
    else {
      t += tourRate(t) * dt;
      if (t >= T.end) { t = T.end; holdTour = 2.5; touring = "wrap"; }
    }
    if (touring === "wrap" && holdTour <= 0) { t = T.pre; touring = true; holdTour = 1.2; }
  } else if (idle > 0) {
    idle -= dt;
    if (idle <= 0 && !still.matches) touring = true;
  }
  paint(dt);
  if (visible && !still.matches) raf = requestAnimationFrame(frame);
}
function run() { if (!raf && visible && !still.matches) { prev = 0; raf = requestAnimationFrame(frame); } }
const hold = () => { touring = false; idle = 9; };
function setT(v) {
  t = Math.max(T.pre, Math.min(T.end, v));
  status.textContent = MD.readout(t);
  if (still.matches) paint(0);
}

// scrubbing on the curve
const plotEl = curveEl.querySelector(".rs-curve-plot");
const tAt = (clientX) => { const r = plotEl.getBoundingClientRect(); return DATA.curve.t0 + ((clientX - r.left) / r.width) * (DATA.curve.t1 - DATA.curve.t0); };
let dragging = false;
curveEl.addEventListener("pointerdown", (e) => { dragging = true; curveEl.setPointerCapture(e.pointerId); hold(); setT(tAt(e.clientX)); });
curveEl.addEventListener("pointermove", (e) => { if (dragging) { hold(); setT(tAt(e.clientX)); } else if (e.pointerType === "mouse") { hold(); setT(tAt(e.clientX)); } });
curveEl.addEventListener("pointerup", () => { dragging = false; });
curveEl.addEventListener("pointercancel", () => { dragging = false; });
curveEl.addEventListener("keydown", (e) => {
  const step = e.shiftKey ? 60 : 10;
  let to = null;
  if (e.key === "ArrowRight" || e.key === "ArrowUp") to = t + step;
  if (e.key === "ArrowLeft" || e.key === "ArrowDown") to = t - step;
  if (e.key === "Home") to = T.pre;
  if (e.key === "End") to = T.end;
  if (to === null) return;
  e.preventDefault();
  hold();
  setT(to);
});

new IntersectionObserver((entries) => {
  visible = entries[entries.length - 1].isIntersecting;
  stage.toggleAttribute("data-run", visible && !still.matches);
  if (visible) run();
}, { rootMargin: "80px 0px" }).observe(stage);

if (still.matches) { touring = false; t = T.fc + 20; }
paint(0);
if (still.matches) paint(0);

// tell the embedding post how tall this page is
const post = () => parent.postMessage({ cfFig: "roaster", h: Math.ceil(document.body.getBoundingClientRect().height) }, "*");
addEventListener("load", post);
addEventListener("resize", post);
post();
// for the headless checks: hold the figure at a roast time
window.rsSet = (v) => { touring = false; idle = 1e9; setT(v); paint(0); return MD.readout(t); };
