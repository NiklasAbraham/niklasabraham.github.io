// Live code for the wet mill. Inlined after the kit (iso, pathOf, planOutline, depthOf) and after `const C = {...}`
// written by build.mjs (projection, clock, the model table, part positions). One block, so no name clashes.
{
  const P = C.P, T = C.T, TB = C.table;
  const at = (p) => iso(p, P);
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const smooth = (x) => { x = clamp(x, 0, 1); return x * x * (3 - 2 * x); };

  // ---- scrub position u in [0, 1] -> clock hour t; each stage gets a share of the slider, not of the clock ----
  const SEG = [[T.arrive, T.pulp, 0.08], [T.pulp, T.ferment, 0.1], [T.ferment, T.wash, 0.26], [T.wash, T.dry, 0.08], [T.dry, T.bag, 0.4], [T.bag, T.end, 0.08]];
  const EDGES = [0];
  SEG.forEach((s) => EDGES.push(EDGES[EDGES.length - 1] + s[2]));
  function hourOf(u) {
    u = clamp(u, 0, 1);
    for (let i = 0; i < SEG.length; i++) {
      if (u <= EDGES[i + 1] + 1e-9) { const [a, b] = SEG[i]; return a + ((u - EDGES[i]) / (EDGES[i + 1] - EDGES[i])) * (b - a); }
    }
    return T.end;
  }
  // model table lookup (0.25 h rows from model.mjs state(t)); null fields stay null
  function look(t) {
    const f = clamp((t - TB.from) / TB.step, 0, TB.rows.length - 1);
    const a = Math.floor(f), b = Math.min(TB.rows.length - 1, a + 1), w = f - a;
    const ra = TB.rows[a], rb = TB.rows[b];
    const mix = (i) => (ra[i] == null ? rb[i] : rb[i] == null ? ra[i] : ra[i] * (1 - w) + rb[i] * w);
    return { kg: mix(0), m: mix(1), ph: mix(2), muc: mix(3) };
  }
  const phAt = (t) => look(clamp(t, T.ferment, T.wash - 0.01)).ph;

  // ---- elements ----
  const stage = document.querySelector(".iso-stage");
  const svg = stage.querySelector("svg");
  const part = (name) => svg.querySelector(`[data-part="${name}"]`);
  const el = {
    sink: part("siphon-sink"), float: part("siphon-float"), basket: part("basket-float"), duct: part("duct-cherries"),
    hopper: part("hopper-cherries"), trough: part("trough-beans"), mass: part("tank-mass"), co2: part("tank-co2"),
    needle: part("ph-needle"), beans: part("channel-beans"), layer: part("bed-layer"), curve: part("rec-curve"), sack: part("sack"),
  };
  const chBeans = [...el.beans.querySelectorAll("ellipse")].map((e) => ({ e, x: Number(e.dataset.x) }));
  const readout = document.querySelector("[data-readout]");
  const still = matchMedia("(prefers-reduced-motion: reduce)");

  const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const mixHex = (a, b, f) => { const A = hex(a), B = hex(b); return "#" + A.map((v, i) => Math.round(v + (B[i] - v) * f).toString(16).padStart(2, "0")).join(""); };

  // tank contents: a level surface inside the left compartment
  const TK = C.tank;
  function massSvg(level, colour) {
    if (!Number.isFinite(level) || level <= TK.floor + 0.05) return "";
    return `<path class="wm-mass" style="fill:${colour}" d="${planOutline(TK.inner, level, P, 2)}"/>`;
  }
  function co2Svg(level, activity, time) {
    if (activity < 0.02) return "";
    return TK.bubbles.map(([x, y, ph]) => {
      const a = activity * (0.35 + 0.65 * (0.5 + 0.5 * Math.sin(time * 1.7 + ph * 6.28)));
      const [sx, sy] = at([x, y, level]);
      return `<circle class="wm-co2" cx="${sx.toFixed(1)}" cy="${sy.toFixed(1)}" r="${(0.5 + ph * 0.5).toFixed(2)}" opacity="${a.toFixed(2)}"/>`;
    }).join("");
  }
  // pH dial needle
  const D = C.dial;
  function needleSvg(ph) {
    const deg = D.a0 + ((clamp(ph, D.ph[0], D.ph[1]) - D.ph[0]) / (D.ph[1] - D.ph[0])) * (D.a1 - D.a0);
    const a = (deg * Math.PI) / 180, y = D.c[1] + 1.1;
    const tip = at([D.c[0] + (D.r - 0.9) * Math.sin(a), y, D.c[2] + (D.r - 0.9) * Math.cos(a)]);
    const tail = at([D.c[0] - 1.1 * Math.sin(a), y, D.c[2] - 1.1 * Math.cos(a)]);
    const hub = at([D.c[0], y, D.c[2]]);
    return `<path class="iso-line wm-needle" data-tone="lit" data-free="" d="${pathOf([tail, tip])}"/><circle cx="${hub[0].toFixed(1)}" cy="${hub[1].toFixed(1)}" r="0.65" fill="var(--anatomy-hi)"/>`;
  }
  // recorder: the drying curve drawn so far, and the pen
  const W = C.win;
  const zOf = (m) => W.z0 + ((m - 5) / (60 - 5)) * (W.z1 - W.z0);
  const xOf = (t) => W.x0 + ((t - T.dry) / (T.bag - T.dry)) * (W.x1 - W.x0);
  function curveSvg(t) {
    if (t < T.dry) return "";
    const end = Math.min(t, T.bag);
    const pts = [];
    for (let h = T.dry; h < end; h += 0.5) pts.push(at([xOf(h), C.recY, zOf(look(h).m)]));
    const last = at([xOf(end), C.recY, zOf(look(end).m)]);
    pts.push(last);
    const ok = pts.filter((q) => Number.isFinite(q[0]) && Number.isFinite(q[1]));
    if (ok.length < 2 || !Number.isFinite(last[0])) return "";
    pts.length = 0; pts.push(...ok);
    return `<path class="iso-line wm-curve" data-free="end" d="${pathOf(pts)}"/><circle class="wm-pen" cx="${last[0].toFixed(1)}" cy="${last[1].toFixed(1)}" r="0.9"/>`;
  }

  const pad = (n) => String(n).padStart(2, "0");
  const clock = (t) => { const d = Math.floor(t / 24) + 1, h = t - (d - 1) * 24, hh = Math.floor(h), mm = Math.floor((h - hh) * 60 / 15) * 15; return `Day ${d} · ${pad(hh)}:${pad(mm)}`; };
  const fmt = (x, n = 1) => x.toFixed(n);

  let lastKey = "";
  function draw(u, time) {
    const t = hourOf(u);
    const s = look(t);
    // siphon tank and duct
    const pulpF = clamp((t - T.pulp) / (T.ferment - T.pulp), 0, 1);
    const skim = smooth((t - T.arrive) / (T.pulp - T.arrive));
    el.sink.style.opacity = t < T.pulp ? 1 : fmt(1 - smooth(pulpF * 1.25), 2);
    el.float.style.opacity = fmt(1 - skim, 2);
    el.basket.style.opacity = fmt(skim, 2);
    const pulping = t >= T.pulp && t < T.ferment ? 1 : 0;
    const inPulp = pulping * smooth(Math.min(pulpF * 8, (1 - pulpF) * 8));
    el.duct.style.opacity = fmt(inPulp, 2);
    el.hopper.style.opacity = fmt(inPulp, 2);
    el.trough.style.opacity = fmt(inPulp, 2);
    // tank: fills while pulping, sinks a little as the mucilage drains, empties into the channel at washing
    let level = TK.floor, colour = "#cdb27c", activity = 0;
    if (t >= T.pulp && t < T.ferment) level = TK.floor + (TK.level - TK.floor) * smooth(pulpF);
    else if (t >= T.ferment && t < T.wash) {
      const muc = s.muc == null ? 1 : s.muc;
      level = TK.level - 1.6 * (1 - muc);
      colour = mixHex("#c9a96e", "#e0d4b2", 1 - muc);
      const dph = (phAt(t) - phAt(t + 0.5)) / 0.5; // pH units per hour
      activity = clamp(dph / 0.1, 0, 1);
    } else if (t >= T.wash && t < T.dry) { level = TK.level - 1.6 - (TK.level - 1.6 - TK.floor) * smooth((t - T.wash) / (T.dry - T.wash) * 1.6); colour = "#e0d4b2"; }
    el.mass.innerHTML = massSvg(level, colour);
    el.co2.innerHTML = co2Svg(level, activity, time);
    el.needle.innerHTML = needleSvg(t < T.ferment ? phAt(T.ferment) : t < T.wash ? phAt(t) : phAt(T.wash - 0.01));
    // channel: parchment moves down the channel during washing
    const washF = clamp((t - T.wash) / (T.dry - T.wash), 0, 1);
    const inWash = t >= T.wash && t < T.dry + 2;
    const front = C.channel.x0 + (C.channel.x1 - C.channel.x0) * (0.15 + 1.1 * washF);
    const tail = C.channel.x0 + (C.channel.x1 - C.channel.x0) * (1.1 * washF - 0.45);
    for (const b of chBeans) b.e.style.opacity = inWash && b.x < front && b.x > tail ? "1" : "0";
    // bed: the layer is spread at 08:00 on day 3 and taken off when it reaches the target
    const onBed = smooth((t - T.dry) / 1.5) * (1 - smooth((t - T.bag) / 2.5));
    el.layer.style.opacity = fmt(onBed, 2);
    if (s.m != null && t >= T.dry) {
      const dry = clamp((55 - s.m) / (55 - 11), 0, 1);
      el.layer.style.setProperty("--c", mixHex("#8f6a3a", "#dccb9a", dry));
    }
    el.curve.innerHTML = curveSvg(t);
    el.sack.style.opacity = fmt(smooth((t - T.bag) / 2.5), 2);

    // readout
    let r3;
    if (t < T.pulp) r3 = `${fmt(s.kg, 0)} kg ripe cherries · 65 % water`;
    else if (t < T.ferment) r3 = `${fmt(s.kg)} kg of ${C.cherryKg} kg left`;
    else if (t < T.wash) r3 = `pH ${s.ph.toFixed(2)} · ${fmt(t - T.ferment, 0)} h · ${fmt(s.kg)} kg left`;
    else if (t < T.dry) r3 = `moisture 55 % · ${fmt(s.kg)} kg left`;
    else if (t < T.bag) r3 = `moisture ${fmt(s.m)} % · ${fmt(s.kg)} kg left`;
    else r3 = `${fmt(C.dryMatter / (1 - C.target / 100))} kg parchment at ${C.target} % → ≈ ${fmt(C.dryMatter / (1 - C.target / 100) * C.hullYield)} kg green`;
    const label = t < T.pulp ? "Siphon tank" : t < T.ferment ? "Pulping" : t < T.wash ? "Fermentation" : t < T.dry ? "Washing" : t < T.bag ? "Drying on the bed" : "Bagged for the dry mill";
    const key = clock(t) + label + r3;
    if (key !== lastKey) {
      lastKey = key;
      readout.innerHTML = `<span class="wm-r1">${clock(t)}</span><span class="wm-r2">${label}</span><span class="wm-r3">${r3}</span>`;
      stage.setAttribute("aria-valuenow", String(Math.round(u * 1000)));
      stage.setAttribute("aria-valuetext", `${clock(t)}, ${label}: ${r3}`);
    }
  }

  // ---- motion: u eases to its target; the idle tour runs the batch through, holding at each stage ----
  const RATE = 1 / 26; // the whole batch in ~26 s of touring
  let u = still.matches ? EDGES[5] + 0.02 : 0, target = u;
  let touring = !still.matches, phase = "run", hold = 0, next = 1;
  let frame = 0, last = 0, visible = false, idleTimer = 0, clockT = 0;
  function tour(dt) {
    if (phase === "hold") { hold -= dt; if (hold <= 0) phase = target >= 1 ? "rewind" : "run"; return; }
    if (phase === "rewind") { target = Math.max(0, target - dt * 0.8); if (target === 0) { phase = "hold"; hold = 1.2; next = 1; } return; }
    const goal = EDGES[next] ?? 1;
    target = Math.min(goal, target + RATE * dt);
    if (target >= goal - 1e-9) { phase = "hold"; hold = goal >= 1 ? 4 : 1.4; next++; }
  }
  function tick(now) {
    const dt = last ? Math.min((now - last) / 1000, 1 / 30) : 1 / 60;
    last = now;
    clockT += dt;
    if (touring) tour(dt);
    u = still.matches ? target : u + (target - u) * (1 - Math.exp(-dt / (touring ? 0.05 : 0.2)));
    if (Math.abs(target - u) < 1e-4) u = target;
    draw(u, clockT);
    const t = hourOf(u);
    const bubbling = t >= T.ferment && t < T.wash && !still.matches;
    frame = visible && (touring || u !== target || bubbling) ? requestAnimationFrame(tick) : 0;
  }
  const run = () => { if (!frame && visible) { last = 0; frame = requestAnimationFrame(tick); } };
  const resume = () => { clearTimeout(idleTimer); idleTimer = setTimeout(() => {
    if (still.matches) return;
    touring = true; phase = "run"; next = EDGES.findIndex((e) => e > target + 1e-3); if (next < 0) next = EDGES.length - 1; run();
  }, 5000); };
  const steer = (v) => { touring = false; target = clamp(v, 0, 1); resume(); run(); };

  new IntersectionObserver((entries) => { visible = entries[entries.length - 1].isIntersecting; if (visible) run(); else { cancelAnimationFrame(frame); frame = 0; } }, { rootMargin: "80px 0px" }).observe(stage);
  const fromPointer = (event) => { const box = svg.getBoundingClientRect(); return clamp(((event.clientX - box.left) / box.width - 0.08) / 0.84, 0, 1); };
  stage.addEventListener("pointermove", (event) => { if (event.pointerType === "mouse" || event.buttons) steer(fromPointer(event)); });
  stage.addEventListener("pointerdown", (event) => steer(fromPointer(event)));
  stage.addEventListener("keydown", (event) => {
    const keys = { ArrowRight: target + 0.01, ArrowUp: target + 0.01, ArrowLeft: target - 0.01, ArrowDown: target - 0.01, PageUp: target + 0.1, PageDown: target - 0.1, Home: 0, End: 1 };
    if (!(event.key in keys)) return;
    event.preventDefault();
    steer(keys[event.key]);
  });
  draw(u, 0);
  window.__wetmill = { edges: EDGES, go: (v) => { steer(v); }, set: (v) => { touring = false; clearTimeout(idleTimer); target = u = v; draw(u, clockT); }, hourOf };

  // the page lives in an iframe in the post: tell the parent how tall it is
  const post = () => parent.postMessage({ cfFig: "wetmill", h: Math.ceil(document.body.getBoundingClientRect().height) }, "*");
  addEventListener("load", post); addEventListener("resize", post); post();
}
