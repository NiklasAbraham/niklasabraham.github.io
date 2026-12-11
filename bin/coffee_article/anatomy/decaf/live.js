const D = __DATA__;
const stateAt = __STATE__;
const stage = document.querySelector(".dc-stage");
const svg = stage.querySelector("svg");
const q = (name) => svg.querySelector(`[data-part="${name}"]`);
const needle = q("needle"), level = q("level"), cursor = q("cursor");
const readout = document.querySelector("[data-readout]");
const still = matchMedia("(prefers-reduced-motion: reduce)");
const dcDots = [...svg.querySelectorAll(".dc-dots")].map((el) => ({ el, o: Number(el.dataset.o) }));
const dcStreams = [...svg.querySelectorAll(".dc-rise,.dc-fall")].map((el) => ({ el, o: Number(el.dataset.o) }));
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const mix = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t));
const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
// green bean #8a9a5b -> pale green-beige of decaffeinated green coffee
const GREEN = hex("#8a9a5b"), BEIGE = hex("#b8b088");
const pointOf = (F, s, r, t) => [0, 1, 2].map((i) => F.o[i] + F.a[i] * s + r * (Math.cos(t) * F.u[i] + Math.sin(t) * F.v[i]));
const textOf = (s) => {
  const rho = s.rho < 0.1 ? s.rho.toFixed(3) : s.rho.toFixed(2);
  return `${s.t.toFixed(1)} h · ${Math.round(s.p)} bar · ${s.T} °C · CO2 ${rho} g/cm³${s.supercritical ? " (supercritical)" : ""} · caffeine ${s.caf.toFixed(2)} %${s.caf <= D.C.EU_LIMIT ? " (below EU limit)" : ""} · ${Math.round(s.removed * 100)} % removed`;
};
let hour = 0, want = 0, shown = "", frame = 0, last = 0, visible = false, touring = !still.matches, idle = 0, clock = 0, phase = 0;
function draw() {
  const s = stateAt(hour, D.C);
  // gauge needle: 0..300 bar over the dial's sweep
  const g = D.gauge;
  const t = g.from + (g.to - g.from) * clamp(s.p / g.max, 0, 1);
  const c = iso(pointOf(g.F, g.s, 0, 0), D.P), tip = iso(pointOf(g.F, g.s, g.r, t), D.P);
  needle.setAttribute("d", `M${c[0].toFixed(2)} ${c[1].toFixed(2)}L${tip[0].toFixed(2)} ${tip[1].toFixed(2)}`);
  // beans pale as the caffeine goes (tint follows the fraction removed)
  stage.style.setProperty("--bean", `rgb(${mix(GREEN, BEIGE, s.removed).join(",")})`);
  // caffeine water rises in the tank's sight glass with the caffeine recovered (level schematic)
  const z = D.sight.z0 + (D.sight.z1 - D.sight.z0) * (0.08 + 0.84 * s.removed);
  level.setAttribute("transform", translateAlong(D.P, [0, 0, z]));
  cursor.setAttribute("transform", translateAlong(D.P, [(hour / D.C.T_END) * (D.strip.x1 - D.strip.x0), 0, 0]));
  const text = textOf(s);
  if (text !== shown) {
    shown = text;
    readout.textContent = text;
    stage.setAttribute("aria-valuenow", hour.toFixed(2));
    stage.setAttribute("aria-valuetext", text);
  }
  return s;
}
function flow(s) {
  for (const d of dcDots) d.el.style.strokeDashoffset = (d.o - phase).toFixed(2);
  for (const d of dcStreams) d.el.style.strokeDashoffset = (d.o - phase * 0.6).toFixed(2);
}
// idle tour: run the batch from 0 to 11 h in about 24 s, hold at the end, start again
const TOUR = { run: 24, hold: 3.5, back: 1.2 };
const tourAt = (t) => {
  t %= TOUR.run + TOUR.hold + TOUR.back;
  if (t < TOUR.run) return (t / TOUR.run) * D.C.T_END;
  if (t < TOUR.run + TOUR.hold) return D.C.T_END;
  const u = (t - TOUR.run - TOUR.hold) / TOUR.back;
  return D.C.T_END * (1 - u * u * (3 - 2 * u));
};
function tick(now) {
  const dt = last ? Math.min((now - last) / 1000, 1 / 20) : 1 / 60;
  last = now;
  if (touring) { clock += dt; hour = want = tourAt(clock); }
  else { hour = hour + (want - hour) * (1 - Math.exp(-dt / 0.14)); if (Math.abs(want - hour) < 0.002) hour = want; }
  const s = draw();
  phase += dt * 16 * s.flow;
  flow(s);
  frame = visible && !still.matches ? requestAnimationFrame(tick) : 0;
}
const run = () => { if (!frame && visible && !still.matches) { last = 0; frame = requestAnimationFrame(tick); } };
const steer = (to) => {
  touring = false;
  want = clamp(to, 0, D.C.T_END);
  if (still.matches) { hour = want; draw(); }
  clearTimeout(idle);
  idle = setTimeout(() => { if (!still.matches) { touring = true; clock = (hour / D.C.T_END) * TOUR.run; run(); } }, 9000);
  run();
};
const fromPointer = (event) => {
  const box = svg.getBoundingClientRect();
  const vx = ((event.clientX - box.left) / box.width) * svg.viewBox.baseVal.width;
  const a = iso([D.strip.x0, D.strip.y, D.strip.z], D.P)[0], b = iso([D.strip.x1, D.strip.y, D.strip.z], D.P)[0];
  return clamp((vx - a) / (b - a), 0, 1) * D.C.T_END;
};
let dragging = false;
stage.addEventListener("pointerdown", (e) => { dragging = true; stage.setPointerCapture(e.pointerId); steer(fromPointer(e)); });
stage.addEventListener("pointermove", (e) => { if (dragging || e.pointerType === "mouse") steer(fromPointer(e)); });
stage.addEventListener("pointerup", () => { dragging = false; });
stage.addEventListener("pointercancel", () => { dragging = false; });
stage.addEventListener("keydown", (e) => {
  const here = touring ? hour : want;
  const step = { ArrowRight: 0.25, ArrowUp: 0.25, ArrowLeft: -0.25, ArrowDown: -0.25, PageUp: 1, PageDown: -1 }[e.key];
  if (step !== undefined) { e.preventDefault(); steer(Math.round((here + step) * 4) / 4); }
  else if (e.key === "Home") { e.preventDefault(); steer(0); }
  else if (e.key === "End") { e.preventDefault(); steer(D.C.T_END); }
});
new IntersectionObserver((entries) => { visible = entries[entries.length - 1].isIntersecting; if (visible) run(); }, { rootMargin: "80px 0px" }).observe(stage);
// reduced motion: one still frame in the middle of the extraction, dots at rest
if (still.matches) { hour = want = 5; }
flow(draw());
const post = () => parent.postMessage({ cfFig: "decaf", h: Math.ceil(document.body.getBoundingClientRect().height) }, "*");
addEventListener("load", post);
addEventListener("resize", post);
post();
window.__dc = { set: (h) => { touring = false; clearTimeout(idle); hour = want = h; flow(draw()); }, tour: (t) => { touring = false; hour = want = tourAt(t); flow(draw()); }, D };
