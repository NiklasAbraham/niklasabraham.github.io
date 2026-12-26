// Interactive figures of /blog/2026/electrical-grid/: every <figure data-gr="kind"> is drawn when it comes near the screen.
// Card, controls and SVG helpers are shared with the tunnel post (tbm-ui.js); the physics is in grid-phys-core.js.
import { INK, BLUE, WARM, TEAL, MUTED, RULE, GOLD, REDUCED, h, S, T, fmt, frame, seg, setSeg, chip, slider, lbl } from './tbm-ui.js?v=2';
import { swing, dcflow, profile, lineQ, pickup } from './grid-phys-core.js?v=1';
const VIOLET = '#6a47c2', LIT = '#fff3d6', DARK = '#c9d0dc';
const row = (...k) => h('div', { class: 'tb-row' }, ...k);
const btn = (t, fn) => h('button', { type: 'button', class: 'bx-play', onclick: fn }, t);
const out = () => h('span', { class: 'tb-out' });
function param(name, min, max, val, step, show, fn) { const o = out(); o.textContent = show(val); const r = slider(min, max, val, step, (v) => { o.textContent = show(v); fn(v); }, name); const w = h('span', { class: 'tb-param' }, lbl(name), r, o); w.set = (v) => { r.value = v; o.textContent = show(v); }; return w; }
const read = (leg) => { const d = h('div', { class: 'tb-read', 'aria-live': 'polite' }); leg.append(d); return d; };
let ZOOM = 1; // text scale of drawings that keep their viewBox on a phone
const Z = (x, y, t, o = {}) => T(x, y, t, { ...o, s: (o.s || 12) * ZOOM });
const svg = (W, H, name) => S('svg', { viewBox: `0 0 ${W} ${H}`, class: 'bx-svg', role: 'img', 'aria-label': name });
const path = (p, a) => S('path', { d: p.map((q, i) => (i ? 'L' : 'M') + q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join(''), fill: 'none', ...a });
const narrow = (root) => root.clientWidth < 560;
const pl = (n, one, many) => `${n} ${n === 1 ? one : many || one + 's'}`;
function redraw(root, fn) { let w = 0; new ResizeObserver(() => { const n = narrow(root); if (n !== w) { w = n; fn(); } }).observe(root); w = narrow(root); fn(); }

export const FIG = {
  /* --- three ways to wire a town: click a cable to cut it --- */
  types: async (root) => { ZOOM = narrow(root) ? 1.6 : 1;
    const { ctrl, stage, legend } = frame(root, 'try it');
    const N = [[90, 150], [230, 60], [370, 60], [510, 60], [230, 240], [370, 240], [510, 240], [630, 150]]; // 0 and (in ring, mesh) 7 are feeding substations
    const NET = { radial: { f: [0], l: [[0, 1], [1, 2], [2, 3], [0, 4], [4, 5], [5, 6]], open: null }, ring: { f: [0], l: [[0, 1], [1, 2], [2, 3], [0, 4], [4, 5], [5, 6], [3, 6]], open: 6 },
      mesh: { f: [0, 7], l: [[0, 1], [1, 2], [2, 3], [0, 4], [4, 5], [5, 6], [3, 7], [6, 7], [1, 4], [2, 5], [3, 6]], open: null } };
    let kind = 'radial', cut = null, switched = false; const say = read(legend);
    const draw = () => {
      stage.innerHTML = ''; const net = NET[kind], g = svg(720, 300, 'A small network with stations and cables'), on = net.l.map((_, i) => i !== cut && (i !== net.open || switched)), live = new Set(net.f);
      for (let k = 0; k < 9; k++) net.l.forEach(([a, b], i) => { if (on[i]) { if (live.has(a)) live.add(b); if (live.has(b)) live.add(a); } });
      net.l.forEach(([a, b], i) => { const [x1, y1] = N[a], [x2, y2] = N[b], lit = on[i] && live.has(a), mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
        const go = () => { cut = cut === i ? null : i; switched = false; draw(); };
        const e = S('g', { style: 'cursor:pointer', tabindex: 0, role: 'button', 'aria-label': `cable ${i + 1}${i === cut ? ', cut' : ''}`, onclick: go, onkeydown: (ev) => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); go(); } } });
        e.append(S('line', { x1, y1, x2, y2, stroke: 'transparent', 'stroke-width': 26 }), S('line', { x1, y1, x2, y2, stroke: lit ? TEAL : DARK, 'stroke-width': 5, 'stroke-dasharray': on[i] ? null : '5 7', 'stroke-linecap': 'round' }));
        if (i === cut) e.append(S('circle', { cx: mx, cy: my, r: 13, fill: '#fff', stroke: WARM, 'stroke-width': 2 }), Z(mx, my + 5, '✕', { a: 'middle', c: WARM, s: 15, w: 700 }));
        if (i === net.open) e.append(S('rect', { x: mx - 16, y: my - 13, width: 32, height: 26, rx: 5, fill: '#fff', stroke: switched ? TEAL : GOLD, 'stroke-width': 2 }), S('line', { x1: mx - 9, y1: my + 5, x2: mx + (switched ? 9 : 5), y2: my + (switched ? 5 : -7), stroke: INK, 'stroke-width': 2 }));
        g.append(e); });
      N.forEach(([x, y], i) => { if (i === 7 && kind !== 'mesh') return; const feed = net.f.includes(i), l = live.has(i);
        if (feed) g.append(S('rect', { x: x - 26, y: y - 22, width: 52, height: 44, rx: 7, fill: BLUE }), Z(x, y + 5, ZOOM > 1 ? '110' : '110 kV', { a: 'middle', c: '#fff', s: 12, w: 600 }));
        else g.append(S('circle', { cx: x, cy: y, r: 20, fill: l ? LIT : '#eef0f4', stroke: l ? GOLD : '#9aa3b2', 'stroke-width': 2 }), S('path', { d: `M${x - 8} ${y + 7}v-9l8 -7l8 7v9z`, fill: l ? GOLD : '#9aa3b2' })); });
      stage.append(g); const dark = [1, 2, 3, 4, 5, 6].filter((i) => !live.has(i)).length;
      sw.style.display = kind === 'ring' ? '' : 'none'; sw.textContent = switched ? 'Open the ring switch' : 'Close the ring switch';
      say.innerHTML = cut === null ? `<b>${{ radial: 'Radial: one way in.', ring: 'Open ring: a second way in, normally switched off.', mesh: 'Mesh: always more than one way in.' }[kind]}</b> Tap a cable to cut it.` : dark ? `<b>${pl(dark, 'village')} without power.</b> ${kind === 'ring' && !switched ? 'Close the ring switch to feed them from the other side.' : kind === 'radial' ? 'They wait until the cable is repaired.' : ''}` : `<b>Everyone still has power.</b> ${kind === 'mesh' ? 'The other paths take over at once, without any switching.' : 'The ring now runs as two different branches until the cable is repaired.'}`;
    };
    const s = seg([['radial', 'Radial'], ['ring', 'Open ring'], ['mesh', 'Mesh']], kind, (v) => { kind = v; cut = null; switched = false; draw(); }), sw = btn('', () => { switched = !switched; draw(); });
    ctrl.append(row(s, sw)); draw();
  },

  /* --- three phases and the field they make --- */
  phases: async (root) => { ZOOM = narrow(root) ? 1.6 : 1;
    const { ctrl, stage, legend } = frame(root, 'animation');
    const C = [VIOLET, TEAL, WARM]; let t = 0.12, run = !REDUCED, vis = false, last = 0;
    const g = svg(720, 330, 'Three sine waves shifted by a third of a turn, and the rotating magnetic field they produce'); stage.append(g);
    const X0 = 40, X1 = 430, Y = 105, A = 68, cx = 580, cy = 118, wave = (k, u) => Math.sin(2 * Math.PI * (u - k / 3));
    g.append(S('line', { x1: X0, x2: X1, y1: Y, y2: Y, stroke: RULE }), Z(X0, 20, 'Voltage of each phase', { w: 600 }), Z(X1, Y + A + 24, ZOOM > 1 ? '40 ms' : '40 ms = two turns', { a: 'end', c: MUTED, s: 11 }));
    C.forEach((c, k) => g.append(path(Array.from({ length: 121 }, (_, i) => [X0 + (i / 120) * (X1 - X0), Y - A * wave(k, i / 60)]), { stroke: c, 'stroke-width': 2.4 })));
    g.append(Z(X0, 232, 'Power into a balanced load', { w: 600 }));
    C.forEach((c, k) => g.append(path(Array.from({ length: 121 }, (_, i) => [X0 + (i / 120) * (X1 - X0), 312 - 28 * wave(k, i / 60) ** 2]), { stroke: c, 'stroke-width': 1.4, opacity: 0.7 })));
    g.append(S('line', { x1: X0, x2: X1, y1: 312 - 42, y2: 312 - 42, stroke: INK, 'stroke-width': 3 }), S('line', { x1: X0, x2: X1, y1: 312, y2: 312, stroke: RULE }), Z(X1 + 8, 274, 'sum: constant', { s: 12, w: 600 }), Z(X1 + 8, 305, ZOOM > 1 ? 'phases' : 'each phase pulses', { s: 12, c: MUTED }));
    g.append(S('circle', { cx, cy, r: 86, fill: '#f4f6fb', stroke: '#aeb8c8', 'stroke-width': 9 }), Z(cx, 20, 'Field inside a motor', { a: 'middle', w: 600 }));
    const cur = S('line', { y1: 32, y2: 312, stroke: INK, 'stroke-width': 1, 'stroke-dasharray': '3 4' }), dots = C.map((c) => S('circle', { r: 5, fill: c, stroke: '#fff', 'stroke-width': 1.5 })), coil = C.map((c, k) => { const a = (2 * Math.PI * k) / 3 - Math.PI / 2; return [S('circle', { cx: cx + 86 * Math.cos(a), cy: cy + 86 * Math.sin(a), r: 12, fill: c }), S('line', { x1: cx, y1: cy, stroke: c, 'stroke-width': 3, opacity: 0.55, 'stroke-linecap': 'round' }), a]; });
    const sum = S('line', { x1: cx, y1: cy, stroke: INK, 'stroke-width': 6, 'stroke-linecap': 'round' }), tipc = S('circle', { r: 7, fill: INK });
    g.append(cur, ...dots, ...coil.map((q) => q[1]), ...coil.map((q) => q[0]), sum, tipc);
    const put = () => { const x = X0 + ((t % 2) / 2) * (X1 - X0); cur.setAttribute('x1', x); cur.setAttribute('x2', x); let sx = 0, sy = 0;
      C.forEach((c, k) => { const v = wave(k, t), a = coil[k][2], R = 46; dots[k].setAttribute('cx', x); dots[k].setAttribute('cy', Y - A * v); coil[k][1].setAttribute('x2', cx + R * v * Math.cos(a)); coil[k][1].setAttribute('y2', cy + R * v * Math.sin(a)); sx += R * v * Math.cos(a); sy += R * v * Math.sin(a); });
      sum.setAttribute('x2', cx + sx * 0.92); sum.setAttribute('y2', cy + sy * 0.92); tipc.setAttribute('cx', cx + sx * 0.92); tipc.setAttribute('cy', cy + sy * 0.92); };
    const loop = (now) => { if (!vis || !run) { last = 0; return; } if (last) t = (t + (now - last) / 6000) % 2; last = now; put(); requestAnimationFrame(loop); };
    const b = btn(run ? 'Pause' : 'Play', () => { run = !run; b.textContent = run ? 'Pause' : 'Play'; requestAnimationFrame(loop); });
    ctrl.append(row(b, param('moment', 0, 2, t, 0.005, (v) => fmt(v * 20, 1) + ' ms', (v) => { run = false; b.textContent = 'Play'; t = v; put(); })));
    read(legend).innerHTML = 'Slowed down 300 times. The three coloured arrows are the fields of the three coils; <b>the dark arrow is their sum. It keeps its length and turns once per cycle</b>, 50 times a second.';
    new IntersectionObserver((e) => { vis = e.at(-1).isIntersecting; if (vis) requestAnimationFrame(loop); }).observe(root); put();
  },

  /* --- frequency after a loss --- */
  freq: async (root) => {
    const { ctrl, stage, legend } = frame(root, 'simulator');
    const PRE = { ce: ['Europe, design case', { load: 150, H: 5, loss: 3, fcr: 3 }], ce10: ['Europe, 10 GW lost', { load: 300, H: 5, loss: 10, fcr: 3 }], ce30: ['Europe, 30 GW lost', { load: 300, H: 5, loss: 30, fcr: 3 }], de: ['Germany alone, 10 GW lost', { load: 60, H: 4, loss: 10, fcr: 0.6 }], low: ['Germany alone, few machines', { load: 60, H: 1.5, loss: 10, fcr: 0.6 }], up: ['Island with too much power', { load: 60, H: 3, loss: -14, fcr: 0.6 }] };
    let st = { ...PRE.ce[1] }; const say = read(legend);
    const draw = () => {
      const n = narrow(root), W = n ? 400 : 760, H = n ? 360 : 370, L = 46, R = W - (n ? 10 : 178), Tt = 14, B = H - 34, y = (f) => Tt + ((51.7 - f) / 4.4) * (B - Tt), x = (t) => L + (t / 60) * (R - L), g = svg(W, H, 'Frequency over one minute'), r = swing(st);
      for (const [a, b, c] of [[47.3, 47.5, WARM], [47.5, 49, GOLD], [49.8, 50.2, TEAL], [51.5, 51.7, WARM]]) g.append(S('rect', { x: L, width: R - L, y: y(b), height: y(a) - y(b), fill: c, opacity: 0.13 }));
      for (const f of [47.5, 48, 49, 50, 51, 51.5]) g.append(S('line', { x1: L, x2: R, y1: y(f), y2: y(f), stroke: f === 50 ? '#9aa3b2' : RULE }), T(L - 6, y(f) + 4, f.toFixed(1), { a: 'end', s: 11, c: MUTED }));
      if (!n) for (const [f, a, c] of [[51.6, 'generators disconnect', WARM], [50.6, 'generators must cut output', MUTED], [50, 'normal operation', TEAL], [48.45, 'customers are cut in steps', '#8a6a10'], [47.42, 'generators disconnect', WARM]]) g.append(T(R + 8, y(f) + 4, a, { s: 12, c }));
      for (const t of [0, 10, 20, 30, 40, 50, 60]) g.append(T(x(t), B + 18, t + (t === 60 ? ' s' : ''), { a: 'middle', s: 11, c: MUTED }));
      const pts = r.t.map((t, i) => [x(t), y(r.f[i])]).filter((p) => !isNaN(p[1])); g.append(path([[L, y(50)], ...pts], { stroke: INK, 'stroke-width': 2.8 }));
      if (r.dead !== null) { const p = pts.at(-1); g.append(S('circle', { cx: p[0], cy: p[1], r: 6, fill: WARM }), T(p[0] + 12, p[1] + (st.loss > 0 ? -8 : 16), 'blackout', { c: WARM, w: 700, s: 14, cls: 'tb-t tb-halo' })); }
      stage.replaceChildren(g);
      const ext = st.loss >= 0 ? r.nadir : r.peak;
      say.innerHTML = `Frequency first moves by <b>${fmt(Math.abs(r.rocof), 2)} Hz per second</b> and reaches <b>${ext.toFixed(2)} Hz</b>. ` + (r.dead !== null ? `<b>After ${fmt(r.dead, 1)} s the remaining generators protect themselves and disconnect.</b>` : r.shedShare > 0 ? `To stop the fall, <b>${fmt(r.shedShare * 100)} % of all customers (${fmt(r.shedShare * st.load, 1)} GW)</b> are cut off automatically; the others keep their power.` : 'Nobody loses power.');
    };
    const P = { load: param('demand', 5, 400, st.load, 1, (v) => fmt(v) + ' GW', (v) => { st.load = v; draw(); }), H: param('stored energy', 0.5, 8, st.H, 0.1, (v) => fmt(v, 1) + ' s', (v) => { st.H = v; draw(); }), loss: param('sudden loss', -30, 60, st.loss, 0.5, (v) => (v < 0 ? '+' : v > 0 ? '−' : '') + fmt(Math.abs(v), 1) + ' GW', (v) => { st.loss = v; draw(); }), fcr: param('fast reserve', 0.1, 6, st.fcr, 0.1, (v) => fmt(v, 1) + ' GW', (v) => { st.fcr = v; draw(); }) };
    const pr = h('div', { class: 'tb-pre' }, ...Object.values(PRE).map(([n, v]) => h('button', { type: 'button', class: 'bx-chip', onclick: () => { st = { ...v }; for (const k in P) P[k].set(st[k]); draw(); } }, n)));
    ctrl.append(pr, row(P.load, P.loss), row(P.H, P.fcr)); redraw(root, draw);
  },

  /* --- power follows impedance; n-1; cascade --- */
  flow: async (root) => { ZOOM = narrow(root) ? 1.55 : 1;
    const { ctrl, stage, legend } = frame(root, 'simulator');
    const N0 = [['North coast', 120, 58, 1], ['Harbour', 330, 58, -1], ['East', 590, 90, 1], ['West', 90, 190, -1], ['Middle', 340, 180, 0], ['South-west', 170, 330, -1], ['South', 430, 335, -1], ['South-east', 610, 250, 0]];
    const LN = [[0, 1, 1, 2800], [0, 3, 1.4, 3200], [0, 4, 1.6, 2800], [1, 4, 1.2, 2800], [1, 2, 1.6, 2800], [2, 4, 1.5, 2800], [2, 7, 1.1, 2800], [3, 5, 1.1, 2800], [4, 5, 1.3, 2800], [4, 6, 1.2, 2800], [5, 6, 1.6, 2800], [6, 7, 1.3, 2800]];
    let wind = 3.5, on = LN.map(() => true); const say = read(legend);
    const nodes = () => [wind, -1.5, 2.2, -2.2, 0, -1.6, -2.3, 0].map((p, i) => ({ p: i === 6 ? 0 : p * 1000 })).map((q, i, a) => i === 6 ? { p: -2300 } : i === 7 ? { p: 1000 * (7.6 - 2.2 - wind) } : q);
    const solve = () => dcflow(nodes(), LN.map(([a, b, x, cap], i) => ({ a, b, x, cap, on: on[i] })));
    const worst = () => { let m = 0, who = -1; LN.forEach((_, i) => { if (!on[i]) return; on[i] = false; const r = solve(); on[i] = true; const q = Math.max(...r.flow.map((f, j) => Math.abs(f) / LN[j][3])); if (q > m) { m = q; who = i; } }); return [m, who]; };
    const zz = ZOOM, draw = () => { ZOOM = zz;
      const g = svg(720, 395, 'A network of eight regions'), r = solve(), nn = nodes(), over = [];
      LN.forEach(([a, b, , cap], i) => { const [, x1, y1] = N0[a], [, x2, y2] = N0[b], q = Math.abs(r.flow[i]) / cap, c = !on[i] ? DARK : q > 1 ? WARM : q > 0.8 ? GOLD : TEAL, dir = r.flow[i] >= 0, mx = (x1 + x2) / 2, my = (y1 + y2) / 2, ang = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI + (dir ? 0 : 180); if (on[i] && q > 1) over.push(i);
        const go = () => { on[i] = !on[i]; draw(); };
        const e = S('g', { style: 'cursor:pointer', tabindex: 0, role: 'button', 'aria-label': `line ${N0[a][0]} to ${N0[b][0]}, ${on[i] ? fmt(q * 100) + ' percent loaded' : 'off'}`, onclick: go, onkeydown: (ev) => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); go(); } } }, S('line', { x1, y1, x2, y2, stroke: 'transparent', 'stroke-width': 24 }), S('line', { x1, y1, x2, y2, stroke: c, 'stroke-width': on[i] ? 2 + 7 * Math.min(1.3, q) : 2, 'stroke-dasharray': on[i] ? null : '4 7' }));
        if (on[i]) { e.append(S('path', { d: 'M-6 -7L8 0L-6 7z', fill: c, stroke: '#fff', 'stroke-width': 1, transform: `translate(${x1 + (x2 - x1) * 0.66} ${y1 + (y2 - y1) * 0.66}) rotate(${ang})` }), S('rect', { x: x1 + (x2 - x1) * 0.42 - 21 * ZOOM, y: y1 + (y2 - y1) * 0.42 - 10 * ZOOM, width: 42 * ZOOM, height: 20 * ZOOM, rx: 10 * ZOOM, fill: '#fff', stroke: c }), Z(x1 + (x2 - x1) * 0.42, y1 + (y2 - y1) * 0.42 + 4 * ZOOM, fmt(q * 100) + ' %', { a: 'middle', s: 11, w: 600 })); } else e.append(Z(mx, my + 5, '✕', { a: 'middle', c: WARM, s: 16, w: 700, cls: 'tb-t tb-halo' }));
        g.append(e); });
      N0.forEach(([name, x, y], i) => { const p = nn[i].p, gen = p > 0, dead = p < 0 && r.served[i] < 0.02, R = 8 + Math.sqrt(Math.abs(p)) / 5; g.append(S('circle', { cx: x, cy: y, r: R, fill: dead ? '#5b6270' : p === 0 ? '#fff' : gen ? BLUE : GOLD, stroke: INK, 'stroke-width': 1.5 }));
        const up = y < 120; g.append(Z(x, up ? y - R - (up && y < 60 ? 4 : 8) : y + R + 4 + 12 * ZOOM, name + (p ? ` ${gen ? '+' : '−'}${fmt(Math.abs(p) / 1000, 1)}` : ''), { a: 'middle', s: 12, w: 600, cls: 'tb-t tb-halo' })); });
      stage.replaceChildren(g); const lost = nn.reduce((s, q, i) => s + (q.p < 0 ? -q.p * (1 - r.served[i]) : 0), 0), off = on.filter((v) => !v).length;
      casc.disabled = !over.length; casc.style.opacity = over.length ? 1 : 0.45;
      if (lost > 5) say.innerHTML = `<b>The network has broken into ${r.islands} parts and ${fmt(lost / 1000, 1)} GW of demand is without power.</b>`;
      else if (over.length) say.innerHTML = `<b>${pl(over.length, 'line')} overloaded.</b> Protection will switch ${over.length === 1 ? 'it' : 'them'} off, and the power moves to the lines that are left. Press “trip the overloaded lines” to see.`;
      else { const [m, w] = worst(); say.innerHTML = `${off ? pl(off, 'line') + ' out of service, no overload. ' : 'All lines within their limits. '}<b>${m > 1 ? `But the network is not (n−1) secure:</b> if the line ${N0[LN[w][0]][0]}–${N0[LN[w][1]][0]} failed now, another would carry ${fmt(m * 100)} %.` : `It is also (n−1) secure:</b> no single failure overloads another line (worst case ${fmt(m * 100)} %).`}`; }
    };
    const casc = btn('Trip the overloaded lines', () => { const r = solve(); r.flow.forEach((f, i) => { if (on[i] && Math.abs(f) > LN[i][3]) on[i] = false; }); draw(); });
    const wd = param('wind in the north', 0, 9, wind, 0.1, (v) => fmt(v, 1) + ' GW', (v) => { wind = v; draw(); });
    ctrl.append(row(wd, casc, btn('Repair everything', () => { on = LN.map(() => true); draw(); }))); draw();
  },

  /* --- voltage along a line --- */
  line: async (root) => {
    const { ctrl, stage, legend } = frame(root, 'simulator'); let L = 300, p = 0.1; const say = read(legend), SIL = 580; // MW at 380 kV, Zc 250 ohm
    const draw = () => {
      const n = narrow(root), W = n ? 400 : 760, H = n ? 300 : 310, l = 52, R = W - (n ? 10 : 160), Tt = 14, B = H - 36, y = (v) => Tt + ((480 - v) / 200) * (B - Tt), x = (k) => l + (k / 600) * (R - l), g = svg(W, H, 'Voltage along the line'), v = profile(L, p);
      g.append(S('rect', { x: l, width: R - l, y: y(420), height: y(360) - y(420), fill: TEAL, opacity: 0.12 })); for (const u of [300, 340, 380, 420, 460]) g.append(S('line', { x1: l, x2: R, y1: y(u), y2: y(u), stroke: RULE }), T(l - 6, y(u) + 4, u, { a: 'end', s: 11, c: MUTED }));
      if (!n) g.append(T(R + 8, y(390) + 4, 'permitted range', { s: 12, c: TEAL }), T(R + 8, y(445) + 4, 'too high', { s: 12, c: WARM }), T(R + 8, y(330) + 4, 'too low', { s: 12, c: WARM }));
      for (const k of [0, 200, 400, 600]) g.append(T(x(k), B + 18, k + (k === 600 ? ' km' : ''), { a: k === 600 ? 'end' : 'middle', s: 11, c: MUTED }));
      if (v) { const e = v.at(-1)[1] * 380, bad = e > 420 || e < 360; g.append(path(v.map(([k, u]) => [x(k), Math.max(Tt, Math.min(B, y(u * 380)))]), { stroke: bad ? WARM : BLUE, 'stroke-width': 3 }), S('circle', { cx: x(L), cy: Math.max(Tt, Math.min(B, y(e))), r: 6, fill: bad ? WARM : BLUE }), T(Math.min(x(L), R - 34), Math.max(Tt + 12, Math.min(B, y(e)) - 12), fmt(e) + ' kV', { a: 'middle', w: 700, s: 13, cls: 'tb-t tb-halo' }));
        const q = lineQ(380, L, p * SIL); say.innerHTML = `The far end sits at <b>${fmt(e)} kV</b>. The line itself ${Math.abs(q) < 8 ? 'neither makes nor uses reactive power: it carries its natural load.' : q > 0 ? `<b>pushes about ${fmt(q)} Mvar of reactive power</b> into the grid, which raises the voltage; something else has to absorb it.` : `<b>uses about ${fmt(-q)} Mvar of reactive power</b>, which pulls the voltage down; something else has to supply it.`}`; }
      else say.innerHTML = '<b>Voltage collapse.</b> There is no voltage at which this much power can reach the far end without support along the way.';
      stage.replaceChildren(g);
    };
    ctrl.append(row(param('length', 50, 600, L, 10, (v) => fmt(v) + ' km', (v) => { L = v; draw(); }), param('load at the far end', 0, 3, p, 0.05, (v) => fmt(v * SIL) + ' MW', (v) => { p = v; draw(); }))); redraw(root, draw);
  },

  /* --- restart an island yourself --- */
  restart: async (root) => {
    const { ctrl, stage, legend } = frame(root, 'try it'); const say = read(legend);
    const PL = [['Hydro plant', 200, 4], ['Gas turbine', 150, 5], ['Gas turbine', 150, 5], ['Coal unit', 500, 4], ['Coal unit', 500, 4]], GOAL = 1000; let k, load, min, tr, dead, d0;
    const G = () => PL.slice(0, k).reduce((s, q) => s + q[1], 0), Hh = () => PL.slice(0, k).reduce((s, q) => s + q[1] * q[2], 0) / G();
    const reset = () => { k = 1; load = 0; min = 0; tr = [[0, 50]]; dead = false; d0 = 0; say.innerHTML = 'One hydro plant of 200 MW is running alone and keeps a dead line alive. <b>Bring 1,000 MW of customers back.</b>'; draw(); };
    const step = (dP) => { if (dead) return; const r = pickup(G(), dP, { H: Hh(), base: load, f0: 0 }); const t0 = min; r.t.forEach((t, i) => tr.push([t0 + (t / 30) * 6, r.f[i]])); min += 6; load += dP;
      if (load > G() * 0.95) { dead = true; say.innerHTML = `<b>The generators are overloaded and the island goes dark again.</b> ${fmt(load)} MW of customers on ${fmt(G())} MW of plant leaves no room to control the frequency.`; }
      else if (r.nadir < 49) { dead = true; say.innerHTML = `<b>Frequency fell to ${r.nadir.toFixed(1)} Hz and the island goes dark again.</b> ${fmt(dP)} MW at once was ${fmt((100 * dP) / G())} % of what is running. Start over with smaller blocks.`; }
      else { min += 9; tr.push([min, 50]); say.innerHTML = load >= GOAL ? `<b>Done: ${fmt(load)} MW restored after about ${fmt(min / 60, 1)} hours in this model.</b> The next step would be to synchronise with a neighbouring island.` : `The block cost ${fmt(50 - r.nadir, 2)} Hz for a moment. ${fmt(load)} MW are back, ${fmt(G())} MW of plant is running.`; } draw(); };
    const plant = () => { if (dead || k >= PL.length) return; const need = PL[k][0] === 'Coal unit' ? 40 : 5; if (load < need && PL[k][0] === 'Coal unit') { say.innerHTML = 'A coal unit needs a stable island with some customers on it before it can be started. Switch in a few blocks first.'; return; }
      const dt = PL[k][0] === 'Coal unit' ? 120 : 20; min += dt; tr.push([min, 50]); k++; say.innerHTML = `<b>${PL[k - 1][0]}, ${PL[k - 1][1]} MW, synchronised</b> after ${dt} minutes. The island is now stiffer: the same block of customers moves the frequency less.`; draw(); };
    const draw = () => {
      const n = narrow(root), W = n ? 400 : 760, H = 300, l = 44, R = W - 12, Tt = 14, B = 190, g = svg(W, H, 'Frequency of the island during the restart'), M = Math.max(120, min * 1.08), x = (m) => l + (m / M) * (R - l), y = (f) => Tt + ((50.3 - Math.max(48.6, f)) / 1.7) * (B - Tt);
      g.append(S('rect', { x: l, width: R - l, y: y(49), height: B - y(49), fill: WARM, opacity: 0.13 })); for (const f of [49, 49.5, 50]) g.append(S('line', { x1: l, x2: R, y1: y(f), y2: y(f), stroke: RULE }), T(l - 6, y(f) + 4, f.toFixed(1), { a: 'end', s: 11, c: MUTED }));
      g.append(T(l + 4, y(49) + 16, 'below 49 Hz: protection trips, start again', { s: 11, c: WARM }), path(tr.map(([m, f]) => [x(m), y(f)]), { stroke: dead ? WARM : INK, 'stroke-width': 2.2 }), T(R, B + 16, `${fmt(min / 60, 1)} h`, { a: 'end', s: 11, c: MUTED }));
      const w = (v) => ((R - l) * v) / 1500; g.append(S('rect', { x: l, y: 222, width: w(1500), height: 22, rx: 4, fill: '#f4f6fb' })); let a = l; PL.slice(0, k).forEach((q, i) => { g.append(S('rect', { x: a + 1, y: 222, width: w(q[1]) - 2, height: 22, rx: 4, fill: [BLUE, TEAL, TEAL, VIOLET, VIOLET][i] })); if (w(q[1]) > 60) g.append(T(a + 8, 237, q[0], { c: '#fff', s: 11, w: 600 })); a += w(q[1]); });
      g.append(S('rect', { x: l, y: 252, width: w(1500), height: 22, rx: 4, fill: '#f4f6fb' }), S('rect', { x: l, y: 252, width: Math.max(0, w(Math.min(1500, load))), height: 22, rx: 4, fill: dead ? '#9aa3b2' : GOLD }), S('line', { x1: l + w(GOAL), x2: l + w(GOAL), y1: 248, y2: 278, stroke: INK, 'stroke-width': 2 }), T(l + w(GOAL), 292, 'goal', { a: 'middle', s: 11 }), T(l, 292, `plant ${fmt(G())} MW · customers ${fmt(load)} MW`, { s: 11, c: MUTED })); stage.replaceChildren(g); };
    ctrl.append(row(lbl('switch in'), h('span', { class: 'tb-pre' }, ...[5, 10, 25, 50, 100].map((d) => h('button', { type: 'button', class: 'bx-chip', onclick: () => step(d) }, d + ' MW'))), btn('Start the next plant', plant), btn('Start over', reset))); redraw(root, () => (tr ? draw() : reset()));
  },
  /* --- 28 April 2025, second by second (ENTSO-E final report, March 2026) --- */
  spain: async (root) => {
    const { ctrl, stage, legend } = frame(root, 'step by step'); const say = read(legend); let i = 0;
    const GEN = [[-3, 525], [-2.78, 880], [16.443, 1462], [16.82, 1607], [17.368, 1630], [17.52, 1748], [17.547, 1782], [17.78, 2332], [17.94, 2426], [17.975, 2463], [18.02, 2535], [18.951, 3065], [19.252, 3429], [19.396, 3938], [20.1, 4103], [21, 5176]];
    const FR = [[20.574, 49.0], [20.788, 48.8], [21.06, 48.7], [21.3, 48.6], [21.537, 48.4], [21.838, 48.2], [22.08, 48.0]], CUT = [449, 1733, 71, 1496, 1809, 1582, 1566];
    const ST = [[15, 'Before 12:33', 'Around noon two slow oscillations swing through the grid. The countermeasures damp them, and leave the lines lightly loaded and the voltage high. From 12:32 small wind and solar plants reduce output or drop out, 525 MW net.'],
      [15.6, '12:32:57 · Granada', 'A transformer that collects wind and solar power switches itself off on overvoltage. 355 MW are gone, and with them 165 Mvar of reactive power that the plants had been absorbing. The voltage rises further.'],
      [16.9, '12:33:16 · Badajoz', 'Twenty seconds later two more collecting points trip on overvoltage: 582 MW and 145 MW.'],
      [18.1, '12:33:17 · Seville and others', '550 MW near Seville, then smaller plants in Badajoz, Huelva, Segovia and Cáceres. In 1.6 seconds about 2,000 MW have gone. Every loss removes a consumer of reactive power, so every loss pushes the voltage up again.'],
      [19.4, '12:33:19 · Out of step', 'Trips now follow within tenths of a second. The Iberian machines slow down against the rest of Europe and begin to lose synchronism.'],
      [21.4, '12:33:20 · Customers are cut', 'At 49.0 Hz the automatic load shedding starts. It works as designed, step after step, and does not help: cutting load relieves the lines, and relieved lines raise the voltage.'],
      [22.2, '12:33:21.4 · The border opens', 'The AC lines to France trip within 0.13 seconds because the two sides are out of step. Europe is protected, Iberia is alone. All shedding steps down to 48.0 Hz are used up.'],
      [28, '12:33:27 · Dark', 'The remaining plants disconnect. 25.6 GW of demand in Spain and 5.9 GW in Portugal are without supply.']];
    const draw = () => {
      const n = narrow(root), W = n ? 400 : 760, H = 390, l = 48, R = W - 14, t1 = ST[i][0], x = (t) => l + ((Math.max(15, t) - 15) / 13) * (R - l), g = svg(W, H, 'Generation lost and frequency, 12:33:15 to 12:33:28');
      const yg = (v) => 178 - (v / 6000) * 150, yf = (f) => 212 + ((50.1 - f) / 2.7) * 140;
      g.append(T(l, 16, 'Generation lost, GW (cumulative, reported events)', { w: 600, s: n ? 11 : 12 }), T(l, 206, 'Frequency in Iberia, Hz, where customers were cut', { w: 600, s: n ? 11 : 12 }));
      for (const v of [0, 2000, 4000, 6000]) g.append(S('line', { x1: l, x2: R, y1: yg(v), y2: yg(v), stroke: RULE }), T(l - 6, yg(v) + 4, v / 1000, { a: 'end', s: 11, c: MUTED }));
      for (const f of [50, 49, 48]) g.append(S('line', { x1: l, x2: R, y1: yf(f), y2: yf(f), stroke: RULE }), T(l - 6, yf(f) + 4, f.toFixed(1), { a: 'end', s: 11, c: MUTED }));
      for (const s of [15, 18, 21, 24, 27]) g.append(T(x(s), 376, '12:33:' + s, { a: s === 15 ? 'start' : 'middle', s: 11, c: MUTED }));
      const vis = GEN.filter((q) => (q[0] < 0 ? (q[0] === -3 || i > 0) : q[0] <= t1)), p = []; let last = vis[0][1]; p.push([l, yg(vis[i > 0 ? 1 : 0][1])]); last = p[0][1];
      for (const [t, v] of vis.filter((q) => q[0] > 0)) { p.push([x(t), last]); last = yg(v); p.push([x(t), last]); } const end = Math.min(t1, 23.96); p.push([x(end), last]);
      g.append(S('path', { d: 'M' + p.map((q) => q.join(' ')).join('L') + `L${x(end)} ${yg(0)}L${l} ${yg(0)}Z`, fill: WARM, opacity: 0.16 }), path(p, { stroke: WARM, 'stroke-width': 2.4 }));
      if (i >= 5) { const f = FR.filter((q) => q[0] <= t1); g.append(path(f.map(([t, v]) => [x(t), yf(v)]), { stroke: INK, 'stroke-width': 2 })); f.forEach(([t, v], k) => { g.append(S('circle', { cx: x(t), cy: yf(v), r: 4.5, fill: INK })); }); const c = CUT.slice(0, f.length).reduce((a, b) => a + b, 0); g.append(T(x(f.at(-1)[0]) + 12, yf(f.at(-1)[1]) + 4, `${fmt(c / 1000, 1)} GW cut`, { s: 12, w: 600, cls: 'tb-t tb-halo' })); }
      if (i >= 6) g.append(S('line', { x1: x(21.45), x2: x(21.45), y1: 28, y2: 352, stroke: BLUE, 'stroke-width': 2, 'stroke-dasharray': '5 4' }), T(x(21.45) + 6, 40, 'France disconnects', { s: 12, c: BLUE, w: 600, cls: 'tb-t tb-halo' }));
      if (i >= 7) g.append(S('rect', { x: x(27), y: 28, width: R - x(27), height: 324, fill: '#2b3340' }), T(x(27) - 6, 70, 'blackout', { a: 'end', w: 700, s: 14 }));
      stage.replaceChildren(g); say.innerHTML = `<b>${ST[i][1]}.</b> ${ST[i][2]}`; no.textContent = `${i + 1} / ${ST.length}`; bk.disabled = i === 0; nx.disabled = i === ST.length - 1; bk.style.opacity = i ? 1 : 0.4; nx.style.opacity = i < ST.length - 1 ? 1 : 0.4;
    };
    const no = out(), bk = btn('Back', () => { if (i) { i--; draw(); } }), nx = btn('Next', () => { if (i < ST.length - 1) { i++; draw(); } });
    ctrl.append(row(bk, nx, no)); redraw(root, draw);
  },
};

const figs = [...document.querySelectorAll('figure[data-gr]')];
for (const f of figs) f.append(h('div', { class: 'tb-load' }, h('b', {}, (f.dataset.title || '').replace(/<[^>]*>/g, '')), h('span', {}, 'Loading the figure')));
const io = new IntersectionObserver((es) => { for (const e of es) if (e.isIntersecting) { const f = e.target; io.unobserve(f); f.style.minHeight = f.offsetHeight + 'px'; (FIG[f.dataset.gr] ? FIG[f.dataset.gr](f) : Promise.reject(new Error('no figure ' + f.dataset.gr))).then(() => { f.style.minHeight = ''; }).catch((err) => { console.error(err); f.append(h('div', { class: 'bx-err' }, 'This figure could not be drawn: ' + err.message)); }); } }, { rootMargin: '1200px 0px' });
figs.forEach((f) => io.observe(f));
