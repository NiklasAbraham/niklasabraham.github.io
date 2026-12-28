// Page side: one clock, one camera, the drives of the machines. mount(root) can be called for several figures on a page.
function mount(root) {
  if (root.dataset.on) return; root.dataset.on = '1';
  const $ = (q) => root.querySelector(q), stage = $('.si-stage'), svg = stage.querySelector('svg'), world = $('.sf-world'), readout = $('.si-read'), words = $('.sf-text'), mark = $('.sf-bar i'), stops = [...root.querySelectorAll('[data-go]')], playBtn = $('[data-do=play]');
  const g = geo(DATA.P), nodes = {}; root.querySelectorAll('[data-k]').forEach((n) => (nodes[n.dataset.k] = n));
  const last = {}, sink = { html: (n, h) => { if (last[n] !== h) { last[n] = h; nodes[n].innerHTML = h; } }, move: (n, v) => put(n, 'transform', `translate(${v[0].toFixed(2)} ${v[1].toFixed(2)})`), attr: (n, a, v) => put(n, a, String(v)) };
  // nothing is written that has not changed: in Safari every write repaints
  function put(n, a, v) { const q = n + '|' + a; if (last[q] !== v) { last[q] = v; nodes[n].setAttribute(a, v); } }
  const machines = DATA.machines.map((m) => ({ ...m, run: 0, api: bound(g, m.at, m.s, m.id, m.args, sink, heat, heatTones), drive: DRIVES[m.id] }));
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let H = DATA.VB[1], phone = false, frameNo = 0;
  // mode: table (overview), run (t in the timetable), visit (one machine, its own progress)
  const st = { mode: 'table', t: 0, playing: false, at: -1, u: 1, from: null, to: view(-1), fly: 1, dur: 1, wait: 0, name: '', nameAt: 0 };
  let cam = view(-1), clock = 0;
  function view(i) { const v = i < 0 ? HOME : STATIONS[i], c = g.S(v.cam); return { x: c[0], y: c[1], z: DATA.VB[0] / ((phone ? v.pw : v.w) * DATA.K) }; }
  function between(a, b, v) { const u = ease(v), d = Math.hypot(a.x - b.x, a.y - b.y) / 1600, z = Math.exp(mix(Math.log(a.z), Math.log(b.z), u)) * (1 - Math.min(0.42, d * 1.5) * Math.sin(Math.PI * u) * (a.z > 1.05 && b.z > 1.05 ? 1 : 0)); const w = a.z === b.z ? u : clamp((1 / z - 1 / a.z) / (1 / b.z - 1 / a.z || 1)), q = a.z > 1.05 && b.z > 1.05 ? u : mix(u, w, 0.7); return { x: mix(a.x, b.x, q), y: mix(a.y, b.y, q), z }; }
  // The table is drawn once for one camera (drawn). A flight only moves and scales that finished picture, drawn for its sharper end.
  let drawn = null, px = 1, slow = false, pace = 16, before = 0; const born = performance.now();
  // A second picture lies over the first: it holds the moving parts of the machine at work and everything that stands in front of them.
  // Only this small picture is redrawn while a machine works.
  const top = svg.cloneNode(false), over = world.cloneNode(false), order = [...world.children].filter((n) => n.classList.contains('it')); let boxes = null, layer = -1;
  top.removeAttribute('role'); top.removeAttribute('aria-label'); top.setAttribute('aria-hidden', 'true'); top.classList.add('sf-top'); top.append(over); svg.after(top);
  const meet = (a, b) => a.x < b.x + b.width && b.x < a.x + a.width && a.y < b.y + b.height && b.y < a.y + a.height;
  // how far every moving part of a machine reaches: its work is gone through once, without being shown
  const reach = {};
  function reachOf(i) {
    const m = machines.find((q) => q.st === i), own = order.filter((n) => +n.dataset.st === i && n.dataset.k), out = {};
    for (const u of [0, 0.12, 0.25, 0.4, 0.55, 0.7, 0.85, 1]) {
      m.drive?.(m.api, { u, all: progress(i, u), run: m.run + u * 9, on: 1, at: i });
      for (const n of own) { const b = n.getBBox(); if (!b.width && !b.height) continue; const v = (n.getAttribute('transform') || '').match(/-?[\d.]+/g) || [0, 0], x = b.x + +v[0] - 3, y = b.y + +v[1] - 3, o = (out[n.dataset.k] ??= { x, y, X: x, Y: y }); o.x = Math.min(o.x, x); o.y = Math.min(o.y, y); o.X = Math.max(o.X, x + b.width + 6); o.Y = Math.max(o.Y, y + b.height + 6); }
    }
    for (const n of own) { const o = out[n.dataset.k]; out[n.dataset.k] = o ? { x: o.x, y: o.y, width: o.X - o.x, height: o.Y - o.y } : { x: 0, y: 0, width: 0, height: 0 }; }
    return out;
  }
  function lift(i) {
    if (root.dataset.flat) i = -1; // for the check: everything in one picture
    if (layer === i) return; layer = i; boxes ??= order.map((n) => n.getBBox());
    const up = [], area = i < 0 ? null : (reach[i] ??= reachOf(i));
    const gone = { 1: [6], 2: [4, 5, 6] }[i] || [], raised = i < 0 ? [] : order.map((n, j) => { const st = +n.dataset.st; if (gone.includes(st)) return false; const live = st === i && n.dataset.k; if (!live && !up.some((b) => meet(b, boxes[j]))) return false; up.push(live ? area[n.dataset.k] : boxes[j]); return true; });
    let a = null, b = null; for (let j = order.length - 1; j >= 0; j--) { const n = order[j]; if (raised[j]) { if (n.parentNode !== over) over.insertBefore(n, b); b = n; } else { if (n.parentNode !== world) world.insertBefore(n, a); a = n; } }
  }
  const same = (a, b) => a && a.x === b.x && a.y === b.y && a.z === b.z;
  function setCam(a, b) {
    const goal = a && b ? (b.z >= 0.8 * a.z ? b : a) : cam;
    if (!same(drawn, goal)) { drawn = { ...goal }; const at = `translate(${(DATA.VB[0] / 2 - goal.x * goal.z).toFixed(2)} ${(H / 2 - goal.y * goal.z).toFixed(2)}) scale(${goal.z.toFixed(4)})`; world.setAttribute('transform', at); over.setAttribute('transform', at); }
    const t = same(drawn, cam) ? 'none' : `translate(${((drawn.x - cam.x) * cam.z * px).toFixed(2)}px,${((drawn.y - cam.y) * cam.z * px).toFixed(2)}px) scale(${(cam.z / drawn.z).toFixed(5)})`;
    if (last.tf !== t) { last.tf = t; svg.style.transform = top.style.transform = t; }
  }
  function size() { const w = stage.clientWidth; phone = w < 560; H = phone ? 1360 : DATA.VB[1]; px = w / DATA.VB[0]; drawn = null; for (const v of [svg, top]) v.setAttribute('viewBox', `0 0 ${DATA.VB[0]} ${H}`); if (st.fly >= 1) cam = st.mode === 'run' ? cam : view(st.at); setCam(); }
  function say() {
    const i = st.at, s = STATIONS[i], T = s ? s.T(st.u) : 20, h = heat(T), named = st.name && clock - st.nameAt < 4;
    const text = named ? `<b>${st.name}</b>` : s ? `<i style="background:${h.fill};border-color:${h.edge}"></i><b>${s.name.toLowerCase()}</b> · ${s.read(st.u)}` : st.mode === 'run' && st.t > 5 ? '<b>whole table</b> · ore has become a coil' : '<b>whole table</b> · nine stations from ore to coil';
    if (last.say !== text) { last.say = text; readout.innerHTML = text; }
    const left = `${(clamp((T - 20) / 1680) * 100).toFixed(1)}%`; if (last.left !== left) { last.left = left; mark.style.left = left; }
    if (last.at !== i) { last.at = i; root.dataset.at = i; words.textContent = s ? s.text : 'Ore and coal come in at the back on the left. Iron is made at the back on the right, rides round the end of the table, and comes forward as steel, slab, strip and coil. Press play to follow one charge all the way.'; stops.forEach((b, j) => b.setAttribute('aria-pressed', String(j === i))); }
    const word = st.playing ? 'Pause' : st.mode === 'run' && st.t > 0 && st.t < TOTAL ? 'Go on' : 'Play the run'; if (last.word !== word) { last.word = word; playBtn.textContent = word; }
  }
  function drive(dt, all) {
    const key = st.mode + st.at; if (last.key !== key) { last.key = key; all = true; }
    // while the camera flies the machines hold still; on the whole table they move in every third frame, and rest there if the browser cannot keep up
    const flying = st.mode === 'run' ? st.gliding : st.fly < 1, turn = frameNo++;
    for (const m of machines) m.run += dt * (m.st === st.at ? 1 : st.at < 0 ? 0.4 : slow ? 0 : 0.6);
    if (!all && (flying || (st.at < 0 && (turn % 3 || slow)))) return;
    const p = st.mode === 'visit' ? STATIONS.map((_, i) => (i === st.at ? st.u : i === st.at + 1 && (st.at === 2 || st.at === 4) ? 0 : 1)) : progress(st.at, st.u), near = st.at < 0 ? null : [st.at - 1, st.at, st.at + 1];
    for (const m of machines) { const on = m.st === st.at ? 1 : 0; if (!all && near && !near.includes(m.st)) continue; m.drive?.(m.api, { u: p[m.st], all: p, run: m.run, on, at: st.at }); }
    // the hot goods of the last run fade before a new one starts
    const f = st.mode === 'run' && st.at < 0 && st.t < LEAD && st.t > 0 ? 1 - span(st.t, LEAD - 0.8, LEAD - 0.05) : 1; if (last.fade !== f) { last.fade = f; for (const n of HOT) nodes[n]?.setAttribute('opacity', f.toFixed(2)); }
  }
  function tick(dt, all) {
    // mean time of a frame on the whole table: above 60 ms the browser repaints too slowly
    const n = performance.now(); if (st.at < 0 && st.fly >= 1 && !slow && n - born > 1200) { pace = mix(pace, Math.min(300, n - before), 0.15); if (pace > 60) { slow = true; root.classList.add('slow'); } } before = n;
    clock += dt; let fa = null, fb = null;
    if (st.mode === 'run') { if (st.playing) st.t = Math.min(TOTAL, st.t + dt); const q = runAt(st.t); st.at = q.at; st.u = q.u; st.gliding = q.v > 0 && q.v < 1; if (q.a === q.b) cam = view(q.b); else { fa = view(q.a); fb = view(q.b); cam = between(fa, fb, q.v); } if (st.t >= TOTAL) { st.playing = false; st.mode = 'table'; st.t = 0; st.at = -1; } }
    else { if (st.fly < 1) { st.fly = Math.min(1, st.fly + dt / st.dur); if (st.fly < 1) { fa = st.from; fb = st.to; } cam = between(st.from, st.to, st.fly); } if (st.mode === 'visit') { const hold = STATIONS[st.at].hold * 1.35; if (st.u < 1) st.u = Math.min(1, st.u + dt / hold); else if (!still && !NOLOOP.includes(st.at)) { st.wait += dt; if (st.wait > 1.6) { st.wait = 0; st.u = 0; } } } }
    lift(st.at); drive(dt, all); setCam(fa, fb); say();
  }
  const NOLOOP = [3, 5, 7, 8], HOT = ['caster.strand', 'mill.strip', 'mill.front', 'coiler.strip', 'coiler.coil', 'coiler.water'];
  function go(i) { st.playing = false; st.mode = i < 0 ? 'table' : 'visit'; st.at = i; st.u = i < 0 ? 1 : still ? 0.55 : 0; st.wait = 0; st.name = ''; st.t = i < 0 ? 0 : TABLE[i].at; st.from = { ...cam }; st.to = view(i); const d = Math.hypot(cam.x - st.to.x, cam.y - st.to.y) / 700; st.dur = clamp(0.8 + d * 0.5, 0.8, 1.9); st.fly = 0; if (still) { cam = st.to; st.fly = 1; } if (still) tick(0, true); }
  function play() { if (st.playing) { st.playing = false; return say(); } if (st.mode !== 'run') { st.t = st.mode === 'visit' ? TABLE[st.at].at : 0; st.mode = 'run'; } st.name = ''; st.playing = true; if (still) { const i = st.at + 1; st.playing = false; go(i >= STATIONS.length ? -1 : i); } }
  const step = (d) => { const i = st.at + d; go(st.at < 0 ? (d > 0 ? 0 : STATIONS.length - 1) : i >= STATIONS.length || i < 0 ? -1 : i); };
  root.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.go) go(+b.dataset.go); else ({ play, back: () => step(-1), next: () => step(1), home: () => go(-1) })[b.dataset.do]?.(); });
  const part = (e) => e.target.closest?.('.it[data-st]');
  let down = null; stage.addEventListener('pointerdown', (e) => (down = [e.clientX, e.clientY]));
  stage.addEventListener('click', (e) => { if (down && Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 8) return; const p = part(e); if (!p) return; const i = +p.dataset.st; if (i !== st.at) return go(i); if (p.dataset.n) { st.name = p.dataset.n; st.nameAt = clock; if (still) say(); } });
  stage.addEventListener('pointermove', (e) => { if (e.pointerType === 'touch') return; const p = part(e), n = p?.dataset.n; if (n && !st.playing) { st.name = st.at < 0 ? STATIONS[+p.dataset.st].name.toLowerCase() + ' · ' + n : n; st.nameAt = clock; } else if (!st.playing) st.name = ''; if (still) say(); });
  stage.addEventListener('pointerleave', () => { st.name = ''; });
  root.addEventListener('keydown', (e) => { const key = e.key; if (key === 'Escape') go(-1); else if (key === 'ArrowRight') step(1); else if (key === 'ArrowLeft') step(-1); else if (key === ' ' && e.target === stage) play(); else return; e.preventDefault(); });
  new ResizeObserver(size).observe(stage); size(); drive(0, true); say();
  root.steelTable = { go, play, at: (t) => { st.mode = 'run'; st.playing = false; st.t = t; for (const m of machines) m.run = t; tick(0, true); }, state: st, machines, lifted: () => [over.children.length, over.querySelectorAll('path,circle').length], TOTAL, TABLE };
  if (!still) loop(root, (t, dt) => tick(dt, false));
}
