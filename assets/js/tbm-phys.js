// Physics figures of the tunnel-boring-machine long read. Models in tbm-phys-core.js (tested against DAUB's worked example),
// sources in _data/tbm_article/refs_tech.yml. Every figure redraws at the width of its card, one SVG unit = one pixel.
import { INK, BLUE, WARM, TEAL, MUTED, RULE, GOLD, REDUCED, h, S, T, fmt, frame, seg, setSeg, chip, param, tip, scale, ticks, axisX, axisY, svgBox, animate } from './tbm-ui.js?v=2';
import { face, disc, head, rpmMax, trough, thrust } from './tbm-phys-core.js?v=2'; // raise v with every change of the core: browsers keep it for a week

const SOIL = '#e9dcc3', SOIL2 = '#d9c6a3', WATER = '#cfe0f7', STEEL = '#8fa1b8', CONC = '#c9ced6', ROCK = '#d5d3d0';
// draw(W) on first show and whenever the width of the card changes; a control asks for a redraw, and many requests within one frame become one
function fit(stage, draw) {
  let w = 0, raf = 0;
  const go = () => { const n = Math.round(stage.clientWidth - 22); if (n < 100 || n === w) return; w = n; draw(n); };
  new ResizeObserver(go).observe(stage); go();
  return () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; draw(w || 700); }); };
}
const box = (stage, id = 'x') => { const d = h('div', { class: 'tb-draw' }); stage.append(d); return { set: (svg) => d.replaceChildren(svg), el: d }; };
const line = (pts, o = {}) => S('path', { d: pts.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(''), fill: o.fill || 'none', stroke: o.c || INK, 'stroke-width': o.w || 2, 'stroke-dasharray': o.dash, 'stroke-linejoin': 'round', opacity: o.o });
// The line of results keeps the height of its longest text, so that the page below does not jump while a slider moves
const read = (legend) => { const d = h('div', { class: 'tb-read' }); legend.append(d); let w = 0, top = 0, old = ''; return (html) => { if (html === old) return; old = html; d.innerHTML = html; if (d.offsetWidth !== w) { w = d.offsetWidth; top = 0; d.style.minHeight = ''; } const n = d.offsetHeight; if (n > top) { top = n; d.style.minHeight = n + 'px'; } }; };
const row = (ctrl, ...els) => { const r = h('div', { class: 'tb-row' }, ...els); ctrl.append(r); return r; };

// ================================================================================ which machine for which ground (DAUB 2025, app. 3)
// + main field of application, o extended application, - application limited, x not recommended ("nicht empfohlen" across the soil tables)
const MACH = [['GRT', 'Gripper', 'open'], ['DOS', 'Double shield', 'open'], ['OPS', 'Single shield', 'open'], ['EPB', 'Earth pressure balance', 'closed'], ['SLS', 'Slurry shield', 'closed'], ['VDS', 'Variable density', 'closed']];
const X4 = 'xxxx', X5 = 'xxxxx';
const DAUB = {
  soil: [
    { n: 'Fines (< 0.06 mm)', c: ['< 5 %', '5–15 %', '15–40 %', '> 40 %'], v: { GRT: X4, DOS: X4, OPS: '---o', EPB: '-oo+', SLS: '+++o', VDS: '+++o' } },
    { n: 'Permeability, m/s', c: ['> 10⁻²', '10⁻²–10⁻⁴', '10⁻⁴–10⁻⁶', '< 10⁻⁶'], v: { GRT: X4, DOS: X4, OPS: '---o', EPB: '--o+', SLS: '-o+o', VDS: '-o+o' } },
    { n: 'Support pressure, bar', c: ['0', '1–4', '4–7', '7–15'], v: { GRT: X4, DOS: X4, OPS: 'o---', EPB: '++o-', SLS: 'o+++', VDS: 'o++o' } },
    { n: 'Abrasive quartz, %', c: ['0–5', '5–15', '15–35', '35–75', '75–100'], v: { GRT: X5, DOS: X5, OPS: '+++oo', EPB: '++oo-', SLS: '+++oo', VDS: '+++oo' } },
  ],
  rock: [
    { n: 'Rock strength, MPa', c: ['0–5', '5–25', '25–50', '50–100', '100–250', '> 250'], v: { GRT: '-o++++', DOS: 'oo++++', OPS: 'oo++++', EPB: 'ooo---', SLS: 'oooooo', VDS: 'oooooo' } },
    { n: 'Core quality, RQD %', c: ['0–25', '25–50', '50–75', '75–90', '90–100'], v: { GRT: '-o+++', DOS: 'o++++', OPS: 'o++++', EPB: '+oo--', SLS: 'ooooo', VDS: 'ooooo' } },
    { n: 'Water, l/min per 10 m', c: ['0', '0–10', '10–25', '25–125', '> 125'], v: { GRT: '+++o-', DOS: '+++o-', OPS: '+++o-', EPB: 'ooooo', SLS: 'ooooo', VDS: 'ooooo' } },
    { n: 'Support pressure, bar', c: ['0', '1–4', '4–7', '7–15'], v: { GRT: '+---', DOS: '+---', OPS: '+---', EPB: 'o+o-', SLS: 'o+++', VDS: 'o++o' } },
    { n: 'Abrasivity, CAI', c: ['0.1–0.5', '0.5–1', '1–2', '2–4', '4–6'], v: { GRT: '+++oo', DOS: '+++oo', OPS: '+++oo', EPB: '++oo-', SLS: '++ooo', VDS: '++ooo' } },
  ],
};
const RANK = { x: 0, '-': 1, o: 2, '+': 3 }, MARK = { '+': ['●', TEAL, 'main field'], o: ['◐', GOLD, 'possible, extended field'], '-': ['○', WARM, 'limited'], x: ['×', '#9aa3b2', 'not recommended'] };
const PRE = {
  soil: { 'Munich gravel': [0, 0, 1, 4], 'Delhi silt': [2, 2, 1, 1], 'London clay': [3, 3, 1, 0], 'Under a sea strait': [1, 1, 3, 2] },
  rock: { 'Alpine granite': [4, 3, 1, 0, 4], 'Deccan basalt': [3, 3, 2, 0, 2], 'Weathered schist': [1, 0, 3, 1, 1], 'Fault zone with water': [1, 0, 4, 1, 2] },
};
async function figGround(root) {
  const { ctrl, stage, legend } = frame(root, 'selector');
  const st = { g: 'soil', i: { soil: [...PRE.soil['Delhi silt']], rock: [...PRE.rock['Alpine granite']] } };
  const pre = h('span', { class: 'tb-pre' }), wrap = h('div', { class: 'tb-gnd' }), say = read(legend);
  row(ctrl, seg([['soil', 'soft ground'], ['rock', 'rock']], 'soil', (v) => { st.g = v; build(); })); row(ctrl, pre);
  stage.append(wrap);
  const D0 = () => DAUB[st.g], tick = (b, on) => { b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on)); }, pick = h('div', { class: 'tb-pick' }), sc = h('div', { class: 'tb-scroll' }); wrap.append(pick, sc);
  let bt = [], pb = [];
  function build() { // the buttons, once per kind of ground; a choice only marks them and refills the table
    pb = Object.entries(PRE[st.g]).map(([n, a]) => [h('button', { type: 'button', class: 'bx-chip', onclick: () => { st.i[st.g] = [...a]; show(); } }, n), a]); pre.replaceChildren(...pb.map((x) => x[0]));
    bt = D0().map((p, k) => p.c.map((c, j) => h('button', { type: 'button', onclick: () => { st.i[st.g][k] = j; show(); } }, c)));
    pick.replaceChildren(...D0().map((p, k) => h('div', { class: 'tb-prow' }, h('span', { class: 'bx-lbl' }, p.n), h('span', { class: 'bx-seg' }, bt[k])))); show();
  }
  function show() {
    const D = D0(), I = st.i[st.g]; bt.forEach((r, k) => r.forEach((b, j) => tick(b, j === I[k]))); pb.forEach(([b, a]) => tick(b, a.every((v, k) => v === I[k])));
    const res = MACH.map(([id, n, mode]) => { const m = D.map((p, k) => p.v[id][I[k]]); return { id, n, mode, m, worst: m.reduce((a, b) => (RANK[a] < RANK[b] ? a : b)), good: m.filter((x) => x === '+').length }; })
      .sort((a, b) => RANK[b.worst] - RANK[a.worst] || b.good - a.good);
    const tb = h('table', { class: 'tb-gt' }, h('thead', {}, h('tr', {}, h('th', {}, 'Machine'), D.map((p) => h('th', {}, p.n.split(',')[0].split('(')[0])), h('th', {}, 'Weakest point'))),
      h('tbody', {}, res.map((r) => h('tr', { class: r.worst === '+' ? 'best' : '' }, h('td', {}, h('b', {}, r.n), h('small', {}, ' ' + r.mode)), r.m.map((x) => h('td', { class: 'm', style: 'color:' + MARK[x][1], title: MARK[x][2] }, MARK[x][0])), h('td', { style: 'color:' + MARK[r.worst][1] }, MARK[r.worst][2])))));
    sc.replaceChildren(tb);
    const top = res.filter((r) => RANK[r.worst] === RANK[res[0].worst] && r.good === res[0].good).map((r) => r.n.toLowerCase());
    say(res[0].worst === 'x' || res[0].worst === '-' ? `<b>No machine has a clean fit here.</b> The least limited is the ${top.join(' or ')}: in practice the ground is treated ahead of the machine, or the machine is a hybrid that changes its mode.` : `<b>First choice: ${top.join(' or ')}.</b> Each symbol is one row of DAUB's table; the weakest one decides, and a real choice weighs settlement limits, muck disposal and price on top.`);
  }
  build();
}

// ================================================================================ face pressure: collapse, window, blow-out
async function figFace(root) {
  const { ctrl, stage, legend } = frame(root, 'model');
  const st = { D: 10, t: 15, hw: 2, phi: 30, c: 0, p: 210, m: 'slurry' };
  const d = box(stage), say = read(legend);
  const P = (n, a, b, k, s, f) => param(n, a, b, st[k], s, f, (v) => { st[k] = v; again(); });
  const pr = P('Pressure at crown', 0, 500, 'p', 1, (v) => fmt(v / 100, 2) + ' bar');
  row(ctrl, seg([['slurry', 'slurry'], ['epb', 'earth paste']], 'slurry', (v) => { st.m = v; again(); }), h('button', { type: 'button', class: 'bx-play', onclick: () => { const f = F(); st.p = Math.round((f.lo + f.hi) / 2); pr.set(st.p); again(); } }, 'aim for the middle'));
  row(ctrl, pr, P('Diameter', 3, 18, 'D', 0.1, (v) => fmt(v, 1) + ' m'), P('Cover above crown', 3, 60, 't', 0.5, (v) => fmt(v, 1) + ' m'), P('Water table below ground', 0, 60, 'hw', 0.5, (v) => fmt(v, 1) + ' m'), P('Friction angle', 20, 42, 'phi', 0.5, (v) => fmt(v, 1) + '°'), P('Cohesion', 0, 60, 'c', 1, (v) => fmt(v) + ' kPa'));
  const F = () => face({ D: st.D, t: st.t, hw: st.hw, phi: st.phi, c: st.c, gm: st.m === 'slurry' ? 12 : 14, dev: st.m === 'slurry' ? 10 : 30 });
  let time = 0, dots = [];
  const again = fit(stage, (W) => {
    const f = F(), narrow = W < 560, H = narrow ? 500 : 400, svg = svgBox(W, H, 'Section through the ground with the tunnel face, the sliding wedge and the pressure window');
    const gw = narrow ? W : W * 0.62, gh = narrow ? 320 : H - 26, top = 34;
    const depth = st.t + st.D * 1.35, k = Math.min((gh - top) / depth, (gw - 40) / (st.D * 3.4)), y = (z) => top + z * k, x0 = gw * 0.42;
    svg.append(S('rect', { x: 0, y: top, width: gw, height: gh - top, fill: SOIL }));
    if (st.hw < depth) svg.append(S('rect', { x: 0, y: y(st.hw), width: gw, height: gh - y(st.hw), fill: WATER, opacity: 0.55 }), S('line', { x1: 0, x2: gw, y1: y(st.hw), y2: y(st.hw), stroke: BLUE, 'stroke-dasharray': '6 4' }), T(gw - 6, y(st.hw) - 5, 'water table', { s: 11, c: BLUE, a: 'end' }));
    svg.append(S('line', { x1: 0, x2: gw, y1: top, y2: top, stroke: INK, 'stroke-width': 1.5 }), T(6, top - 8, 'ground surface', { s: 11, c: MUTED }));
    const yc = y(st.t), yi = y(st.t + st.D), wb = st.D / Math.tan(f.theta * Math.PI / 180) * k;
    const state = st.p < f.fail ? 'collapse' : st.p < f.lo ? 'low' : st.p > f.lift ? 'blow' : st.p > f.hi ? 'high' : 'ok', bad = state === 'collapse', sink = bad ? Math.min(14, (f.fail - st.p) / 6 + 4) : 0;
    const col = state === 'ok' ? TEAL : state === 'low' || state === 'high' ? GOLD : WARM;
    // prism and wedge
    svg.append(S('path', { d: `M${x0} ${top + sink}H${x0 + wb}V${yc + sink}H${x0}Z`, fill: bad ? WARM : SOIL2, opacity: bad ? 0.35 : 0.75, stroke: WARM, 'stroke-width': 1, 'stroke-dasharray': '4 3' }));
    svg.append(S('path', { d: `M${x0} ${yc + sink}H${x0 + wb}L${x0} ${yi}Z`, fill: WARM, opacity: bad ? 0.55 : 0.28, stroke: WARM, 'stroke-width': 1.2 }));
    if (bad) svg.append(S('path', { d: `M${x0 - 14} ${top}Q${x0 + wb / 2} ${top + 2 * sink} ${x0 + wb + 14} ${top}`, fill: '#fff', stroke: INK, 'stroke-width': 1.5 }));
    if (state === 'blow') for (let i = 0; i < 7; i++) svg.append(S('path', { d: `M${x0 + 6 + i * wb / 8} ${yc}q${6 * (i % 2 ? 1 : -1)} ${(top - yc) / 2} 0 ${top - yc - 10}`, fill: 'none', stroke: BLUE, 'stroke-width': 2, opacity: 0.6 }));
    // machine: shield, chamber, bulkhead
    const cx = Math.max(18, st.D * k * 0.22);
    svg.append(S('rect', { x: 0, y: yc, width: x0, height: yi - yc, fill: '#fff' }), S('rect', { x: x0 - cx, y: yc, width: cx, height: yi - yc, fill: st.m === 'slurry' ? '#9cc4e8' : '#a58a63' }), S('rect', { x: 0, y: yc - 3, width: x0, height: 4, fill: STEEL }), S('rect', { x: 0, y: yi - 1, width: x0, height: 4, fill: STEEL }), S('rect', { x: x0 - cx - 5, y: yc, width: 5, height: yi - yc, fill: INK }));
    svg.append(T((x0 - cx) / 2, (yc + yi) / 2 + 4, st.D * k > 40 ? 'machine' : '', { a: 'middle', s: 12, c: MUTED }));
    // pressure arrows on the face, longer below
    const gm = st.m === 'slurry' ? 12 : 14, pk = 46 / Math.max(120, st.p + gm * st.D);
    for (let i = 0; i <= 5; i++) { const yy = yc + 4 + (yi - yc - 8) * i / 5, l = (st.p + gm * st.D * i / 5) * pk; svg.append(S('path', { d: `M${x0} ${yy}h${l}m-5 -3l5 3l-5 3`, stroke: BLUE, fill: 'none', 'stroke-width': 1.6 })); }
    if (!narrow || wb > 60) svg.append(T(x0 + wb + 8, (yc + yi) / 2 + 14, 'wedge that', { s: 11, c: WARM }), T(x0 + wb + 8, (yc + yi) / 2 + 28, 'wants to slide in', { s: 11, c: WARM }));
    if (yc - top > 40) svg.append(T(x0 + wb + 8, (top + yc) / 2 + 24, 'soil column on top', { s: 11, c: MUTED }));
    // gauge
    const gx = narrow ? 14 : gw + 34, gW = narrow ? W - 28 : W - gx - 8, max = Math.max(f.lift * 1.25, st.p * 1.1, 60);
    if (narrow) {
      const x = scale([0, max], [gx, gx + gW]), gy = gh + 74, B = (a, b, c) => { if (b > a) svg.append(S('rect', { x: x(a), y: gy, width: x(Math.min(max, b)) - x(a), height: 26, fill: c })); };
      B(0, max, '#f1f3f7'); B(0, f.fail, '#e6c3b6'); B(f.lift, max, '#e6c3b6'); if (f.hi > f.lo) B(f.lo, f.hi, '#a9d8d1');
      svg.append(S('path', { d: `M${x(st.p)} ${gy - 3}l-7 -11h14z`, fill: col }), S('line', { x1: x(st.p), x2: x(st.p), y1: gy, y2: gy + 26, stroke: INK, 'stroke-width': 2 }));
      ticks(0, max, 4).forEach((v) => svg.append(T(x(v), gy + 42, fmt(v / 100, 1), { s: 11, a: 'middle', c: MUTED })));
      svg.append(T(gx, gh + 24, 'Pressure at the crown, bar', { s: 12, w: 600 }), T(gx, gh + 42, f.hi > f.lo ? `green: allowed, ${fmt(f.lo / 100, 2)} to ${fmt(f.hi / 100, 2)} bar` : 'no allowed window', { s: 12, c: f.hi > f.lo ? TEAL : WARM }));
      svg.append(T(gx, gy + 66, `the face falls in below ${fmt(f.fail / 100, 2)} bar;`, { s: 12, c: WARM }), T(gx, gy + 83, `the ground lifts above ${fmt(f.lift / 100, 2)} bar`, { s: 12, c: WARM }));
    } else {
      const yy = scale([0, max], [H - 34, 34]), bx = gx + 36, bw = 34, B = (a, b, c) => { if (b > a) svg.append(S('rect', { x: bx, y: yy(Math.min(max, b)), width: bw, height: yy(a) - yy(Math.min(max, b)), fill: c })); };
      B(0, max, '#f1f3f7'); B(0, f.fail, '#e6c3b6'); B(f.lift, max, '#e6c3b6'); if (f.hi > f.lo) B(f.lo, f.hi, '#a9d8d1');
      ticks(0, max, 5).forEach((v) => svg.append(T(bx - 7, yy(v) + 4, fmt(v / 100, 1), { s: 11, a: 'end', c: MUTED })));
      svg.append(T(gx, 18, 'Pressure at the crown, bar', { s: 12, w: 600 }));
      svg.append(S('path', { d: `M${bx + bw + 2} ${yy(st.p)}l11 -7v14z`, fill: col }), S('line', { x1: bx, x2: bx + bw, y1: yy(st.p), y2: yy(st.p), stroke: INK, 'stroke-width': 2 }));
      const L = [[f.lift, 'ground lifts', WARM], f.hi > f.lo && [f.hi, 'upper limit', TEAL], f.hi > f.lo && [f.lo, 'lower limit', TEAL], [f.fail, 'face falls in', WARM]].filter(Boolean).map(([v, n, c]) => ({ v, n, c, y: yy(v) }));
      for (let i = 1; i < L.length; i++) if (L[i].y < L[i - 1].y + 28) L[i].y = L[i - 1].y + 28;
      const over = L[L.length - 1].y - (H - 30); if (over > 0) for (let i = L.length - 1; i >= 0; i--) L[i].y = Math.min(L[i].y, H - 30 - (L.length - 1 - i) * 28);
      L.forEach((l) => svg.append(S('path', { d: `M${bx + bw + 14} ${yy(l.v)}L${bx + bw + 24} ${l.y}`, stroke: l.c, fill: 'none', opacity: 0.6 }), T(bx + bw + 28, l.y, l.n, { s: 12, c: l.c, w: 600 }), T(bx + bw + 28, l.y + 13, fmt(l.v / 100, 2) + ' bar', { s: 11, c: MUTED })));
    }
    d.set(svg);
    const txt = { collapse: `<b style="color:${WARM}">The face falls in.</b> The support is below what the wedge needs even without any safety margin, and the hole works its way up to the surface.`, low: `<b style="color:${GOLD}">Too low.</b> It holds in the calculation, but inside the safety margin: expect settlement.`, ok: `<b style="color:${TEAL}">Inside the window.</b> The machine may drive.`, high: `<b style="color:${GOLD}">Too high.</b> Above 90 % of the weight on the crown there is no margin left against heave and blow-out.`, blow: `<b style="color:${WARM}">Blow-out.</b> The pressure exceeds the weight of the ground above the crown; it lifts, and slurry or foam finds its way to the surface.` }[state];
    say(`${txt} Water alone needs <b>${fmt(f.wAxis / 100, 2)} bar</b> at the axis; the soil wedge (sliding at ${fmt(f.theta)}°) adds only <b>${fmt(f.E / st.D ** 2 / 100, 2)} bar</b> before safety factors.${f.hi <= f.lo ? ' <b>There is no allowed window</b>: the cover is too thin for this diameter. Go deeper, treat the ground or load the surface.' : ` The window is <b>${fmt((f.hi - f.lo) / 100, 2)} bar</b> wide.`}`);
  });
}

// ================================================================================ you are the operator: screw speed against advance
async function figScrew(root) {
  const { ctrl, stage, legend } = frame(root, 'game');
  const D = 6.6, A = Math.PI * D * D / 4, tgt = 200, band = 30;
  const st = { v: 50, n: 6, auto: false, p: 200, t: 0, hist: [], out: 0, qout: 2.16, x: 0, fluid: 1, ang: 0, head: 0 };
  const d = box(stage), say = read(legend);
  const pv = param('Advance', 0, 90, st.v, 1, (v) => fmt(v) + ' mm/min', (v) => { st.v = v; }), pn = param('Screw', 0, 16, st.n, 0.1, (v) => fmt(v, 1) + ' rpm', (v) => { st.n = v; st.auto = false; ac.classList.remove('on'); ac.setAttribute('aria-pressed', 'false'); });
  const ac = chip('automatic control', false, (v) => { st.auto = v; });
  const play = h('button', { type: 'button', class: 'bx-play', onclick: () => { if (an.on) an.stop(); else an.play(); play.textContent = an.on ? 'pause' : 'play'; } }, 'pause');
  row(ctrl, play, ac, h('button', { type: 'button', class: 'bx-play', onclick: () => { Object.assign(st, { p: 200, t: 0, hist: [], out: 0, x: 0, v: 50, n: 6 }); pv.set(50); pn.set(6); paint(); } }, 'start again')); row(ctrl, pv, pn);
  // Volume balance: soil in = A v x bulking 1.25, screw out = n x 0.72 m3 per turn, more when the chamber pushes; chamber stiffness chosen so that a
  // mismatch of 10 % moves the pressure by about 10 kPa per second of figure time (1 s = 1 min)
  const step = (dt) => {
    st.t += dt; st.fluid = 1 + 0.12 * Math.sin(st.t * 0.37) + 0.08 * Math.sin(st.t * 1.1 + 2) + (st.t % 40 > 28 ? 0.18 : 0);
    const qin = A * st.v / 1000 * 1.25; let q = (n) => n * 0.36 * st.fluid * (0.7 + 0.3 * st.p / tgt);
    if (st.auto) { const want = qin + 0.012 * (st.p - tgt); st.n = Math.max(0, Math.min(16, st.n + (want / (0.36 * st.fluid * (0.7 + 0.3 * st.p / tgt)) - st.n) * Math.min(1, 3 * dt))); pn.set(st.n); }
    st.p = Math.max(0, Math.min(480, st.p + (qin - q(st.n)) * 42 * dt)); st.x += st.v / 1000 * dt; st.ang += st.n * dt * 0.9; if (st.v > 0) st.head += dt; st.qout = q(st.n);
    if (Math.abs(st.p - tgt) > band) st.out += dt;
    if (!st.hist.length || st.t - st.hist[st.hist.length - 1][0] > 0.2) st.hist.push([st.t, st.p]); while (st.hist.length && st.hist[0][0] < st.t - 60) st.hist.shift();
  };
  // The scene is built once per width; every frame only moves what moves, the text follows four times a second.
  let live = null, slow = 9;
  const paint = fit(stage, (W) => {
    const nar = W < 560, mw = nar ? W : W * 0.46, mh = 210, H = nar ? 430 : 230, svg = svgBox(W, H, 'Earth pressure balance: chamber, screw conveyor and the pressure over time');
    const s = mw / 330, X = (x) => x * s;
    svg.append(S('rect', { x: 0, y: 0, width: mw, height: mh, fill: SOIL, rx: 6 }), S('rect', { x: X(78), y: 24, width: mw - X(78), height: 162, fill: '#fff' }));
    svg.append(S('rect', { x: X(78), y: 20, width: mw - X(78), height: 5, fill: STEEL }), S('rect', { x: X(78), y: 185, width: mw - X(78), height: 5, fill: STEEL }));
    const tint = S('rect', { x: X(78), y: 25, width: X(56), height: 160 }); svg.append(S('rect', { x: X(78), y: 25, width: X(56), height: 160, fill: '#a58a63' }), tint);
    svg.append(S('rect', { x: X(66), y: 22, width: X(12), height: 166, fill: INK }), S('rect', { x: X(134), y: 25, width: 6, height: 160, fill: INK }));
    const teeth = Array.from({ length: 6 }, (_, i) => S('rect', { x: X(58), y: 36 + i * 27, width: X(9), height: 12, fill: WARM })); svg.append(...teeth);
    // screw: one long wave behind a clip, shifted along its axis
    const id = 'tbs' + ++uid, L = X(176), per = X(18) * Math.PI, g = S('g', { transform: `translate(${X(128)} 160) rotate(-24)` }); let dd = ''; for (let x = -per; x <= L + per; x += 3) dd += (dd ? 'L' : 'M') + x.toFixed(1) + ' ' + (11 * Math.sin(x / X(18) * 2)).toFixed(1);
    const wave = S('path', { d: dd, fill: 'none', stroke: '#7a5f38', 'stroke-width': 5, opacity: 0.85 });
    g.append(S('clipPath', { id }, S('rect', { x: 0, y: -13, width: L, height: 26 })), S('rect', { x: 0, y: -13, width: L, height: 26, fill: '#eef1f6', stroke: STEEL, 'stroke-width': 2 }), S('g', { 'clip-path': `url(#${id})` }, wave), S('line', { x1: 0, x2: L, y1: 0, y2: 0, stroke: INK, 'stroke-width': 2 })); svg.append(g);
    const bx = X(290), crumbs = Array.from({ length: 4 }, (_, i) => S('circle', { cx: bx - 2 + 5 * Math.sin(i * 9), cy: 100, r: 4, fill: '#7a5f38' })); svg.append(...crumbs);
    const bar = T(X(106), 48, '', { s: 15, w: 700, a: 'middle', c: '#fff' });
    svg.append(S('rect', { x: X(262), y: 160, width: mw - X(262), height: 6, fill: INK }), T(X(302), 180, 'belt', { s: 11, c: MUTED, a: 'middle' }), bar, T(X(106), 63, 'bar', { s: 11, a: 'middle', c: '#fff' }), T(X(215), 60, 'screw conveyor', { s: 11, c: MUTED, a: 'middle' }), T(8, mh - 8, 'ground', { s: 11, c: MUTED }));
    const x0 = nar ? 34 : mw + 48, y0 = nar ? mh + 34 : 24, x1 = W - 8, y1 = H - 26, x = scale([0, 60], [x0, x1]), y = scale([0, 400], [y1, y0]), yc = (p) => Math.max(y0, y(p));
    svg.append(S('rect', { x: x0, y: y(tgt + band), width: x1 - x0, height: y(tgt - band) - y(tgt + band), fill: '#cfe9e4' })); axisY(svg, y, [0, 100, 200, 300, 400], x0, x1, (v) => fmt(v / 100), 'chamber pressure, bar');
    svg.append(T(x1 - 4, y(tgt + band) - 5, 'allowed band', { s: 11, a: 'end', c: TEAL }), T(x1, y1 + 17, 'last 60 minutes', { s: 11, a: 'end', c: MUTED }));
    const curve = S('path', { fill: 'none', stroke: BLUE, 'stroke-width': 2, 'stroke-linejoin': 'round' }), dot = S('circle', { r: 4 }); svg.append(curve, dot); d.set(svg);
    live = () => {
      const off = Math.abs(st.p - tgt), col = off <= band ? TEAL : WARM, t0 = Math.max(0, st.t - 60);
      tint.setAttribute('fill', col); tint.setAttribute('opacity', (0.15 + 0.35 * Math.min(1, off / 200)).toFixed(2)); teeth.forEach((q, i) => q.setAttribute('y', (36 + i * 27 + 4 * Math.sin(st.head * 3 + i)).toFixed(1)));
      wave.setAttribute('transform', `translate(${(st.ang * X(18) % per).toFixed(1)} 0)`); crumbs.forEach((q, i) => { q.setAttribute('cy', (100 + (st.ang * 0.7 + i / 4) % 1 * 54).toFixed(1)); q.setAttribute('opacity', st.n > 0.3 ? 1 : 0); });
      bar.textContent = fmt(st.p / 100, 2); dot.setAttribute('cx', x(st.t - t0)); dot.setAttribute('cy', yc(st.p)); dot.setAttribute('fill', col);
      curve.setAttribute('d', st.hist.concat([[st.t, st.p]]).filter((q) => q[0] >= t0).map(([t, p], i) => (i ? 'L' : 'M') + x(t - t0).toFixed(1) + ' ' + yc(p).toFixed(1)).join(''));
    };
    live(); tell();
  });
  function tell() { say(`Soil in <b>${fmt(A * st.v / 1000 * 1.25, 2)} m³/min</b>, screw out <b>${fmt(st.qout, 2)} m³/min</b>. ${st.p < tgt - band ? `<b style="color:${WARM}">Pressure too low:</b> slow the screw or push harder.` : st.p > tgt + band ? `<b style="color:${WARM}">Pressure too high:</b> speed the screw up or push less.` : 'Pressure in the band.'} Driven ${fmt(st.x, 2)} m in ${fmt(st.t)} min, of which <b>${fmt(st.out)} min</b> out of the band.`); }
  const an = animate(stage, (dt) => { step(dt); if (live) live(); slow += dt; if (slow > 0.25) { slow = 0; tell(); } }); if (REDUCED) { an.stop(); play.textContent = 'play'; }
}

// ================================================================================ how a disc breaks rock
const ROCKS = { sandstone: [60, 4.5, 'Sandstone'], limestone: [100, 7, 'Limestone'], granite: [160, 10, 'Granite'], quartzite: [250, 15, 'Quartzite'] };
const arrow = (x0, y0, x1, y1, c, w = 2.2) => { const a = Math.atan2(y1 - y0, x1 - x0), q = (s) => `${(x1 - 8 * Math.cos(a + s)).toFixed(1)} ${(y1 - 8 * Math.sin(a + s)).toFixed(1)}`; return S('path', { d: `M${x0} ${y0}L${x1} ${y1}M${q(0.45)}L${x1} ${y1}L${q(-0.45)}`, stroke: c, fill: 'none', 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }); };
const ease = (u, a, b) => { const x = Math.max(0, Math.min(1, (u - a) / (b - a))); return x * x * (3 - 2 * x); };
const grains = (w, y0, y1, n) => { const d = ['', '', '']; for (let i = 0; i < n; i++) d[i % 3] += `M${((0.5 + i * 0.7549) % 1 * w).toFixed(1)} ${(y0 + (0.5 + i * 0.5698) % 1 * (y1 - y0)).toFixed(1)}h0`; return d.map((m, i) => S('path', { d: m, stroke: '#bab6b1', 'stroke-width': 2 + i * 1.2, 'stroke-linecap': 'round' })); };
let uid = 0;
async function figDisc(root) {
  const { ctrl, stage, legend } = frame(root, 'model');
  const st = { r: 'granite', p: 5, S: 80, u: REDUCED ? 0.78 : 0, x: 0 }, d = box(stage), say = read(legend), LIM = 250, id = 'tbd' + ++uid;
  let move = () => {};
  const play = h('button', { type: 'button', class: 'bx-play', onclick: () => { if (an.on) an.stop(); else an.play(); play.textContent = an.on ? 'pause' : 'play'; } }, 'pause');
  row(ctrl, seg(Object.entries(ROCKS).map(([k, v]) => [k, v[2]]), st.r, (v) => { st.r = v; again(); }), play);
  row(ctrl, param('Penetration per turn', 1, 16, st.p, 0.1, (v) => fmt(v, 1) + ' mm', (v) => { st.p = v; again(); }), param('Track spacing', 50, 130, st.S, 1, (v) => fmt(v) + ' mm', (v) => { st.S = v; again(); }));
  // The drawing is built once per setting; the animation only moves the parts that move.
  const again = fit(stage, (W) => {
    const [ucs, bts] = ROCKS[st.r], o = disc({ S: st.S, p: st.p, ucs, bts }), nar = W < 620, ratio = st.S / st.p, mode = ratio > 20 ? 'far' : ratio < 6 ? 'near' : 'chip';
    const wa = nar ? W : Math.round(W * 0.37), wb = nar ? W : W - wa - 18, hTop = 276, bx = nar ? 0 : wa + 18, by = nar ? hTop + 14 : 0, cy0 = nar ? 2 * hTop + 28 : hTop + 18, H = cy0 + 236;
    const svg = svgBox(W, H, 'A disc cutter rolling along its track, the same disc seen across the track with cracks running to the neighbouring grooves, and the force it needs');
    const clip = (n, x, y, w, hh) => S('clipPath', { id: id + n }, S('rect', { x, y, width: w, height: hh }));
    svg.append(S('defs', {}, clip('b', bx, by, wb, hTop)));
    // ---- along the track: the wheel, its contact arc, the two forces
    {
      const Rw = 74, cx = wa * 0.47, cy = 136, pe = Math.min(Rw * 0.5, 3 * st.p * Rw / 216), ph = Math.acos((Rw - pe) / Rw), fl = cy + Rw, ex = cx + Rw * Math.sin(ph), ey = cy + Rw * Math.cos(ph), rock = `M0 ${fl}H${cx}A${Rw} ${Rw} 0 0 0 ${ex} ${ey}H${wa}V${hTop - 4}H0Z`;
      svg.append(S('defs', {}, clip('a', 0, fl, wa, hTop - 4 - fl)), S('path', { d: rock, fill: ROCK }));
      const gr = S('g', {}); for (const k of [0, 1]) gr.append(S('g', { transform: `translate(${k * wa} 0)` }, grains(wa, fl + 6, hTop - 7, 26)));
      svg.append(S('g', { 'clip-path': `url(#${id}a)` }, gr), S('path', { d: `M${cx - 8} ${fl}H${cx}A${Rw} ${Rw} 0 0 0 ${ex} ${ey}`, stroke: '#8d8780', 'stroke-width': 7, fill: 'none', 'stroke-linecap': 'round', opacity: 0.85 }));
      const wh = S('g', {}); wh.append(S('circle', { r: Rw, fill: '#dfe5ee', stroke: INK, 'stroke-width': 1.5 }), S('circle', { r: Rw * 0.66, fill: '#eef1f6', stroke: STEEL }));
      for (let i = 0; i < 5; i++) wh.append(S('circle', { cx: Rw * 0.47 * Math.cos(i * 1.2566), cy: Rw * 0.47 * Math.sin(i * 1.2566), r: 4.5, fill: STEEL }));
      svg.append(S('g', { transform: `translate(${cx} ${cy})` }, wh), arrow(cx, 42, cx, cy - 7, BLUE, 2.6), T(cx + 9, 53, `push ${fmt(o.Fn)} kN`, { s: 12, w: 600, c: BLUE, cls: 'tb-t tb-halo' }));
      const mx = cx + Rw * Math.sin(ph / 2), my = cy + Rw * Math.cos(ph / 2);
      svg.append(arrow(mx, my, cx + 3, cy + 9, WARM, 2.6), arrow(cx - 7, cy, cx - 44, cy, WARM, 2.6), S('circle', { cx, cy, r: 5, fill: INK }), T(cx - 9, cy + 19, `drag ${fmt(o.Fr)} kN`, { s: 12, w: 600, c: WARM, a: 'end', cls: 'tb-t tb-halo' }));
      svg.append(T(0, 13, 'Along the track', { s: 12.5, w: 600 }), T(0, 29, 'depth drawn 3 times too large', { s: 11, c: MUTED }), arrow(wa - 46, 98, wa - 12, 98, MUTED, 1.6), T(wa - 12, 88, 'rolls', { s: 11, c: MUTED, a: 'end' }), T(ex + 12, fl + 18, `contact ${fmt(216 * o.phi)} mm`, { s: 11, c: INK, cls: 'tb-t tb-halo' }));
      move.a = (x) => { wh.setAttribute('transform', `rotate(${(x / Rw * 180 / Math.PI).toFixed(1)})`); gr.setAttribute('transform', `translate(${(-(x % wa)).toFixed(1)} 0)`); };
    }
    // ---- across the track: one disc between the grooves its neighbours have left
    const g = S('g', { 'clip-path': `url(#${id}b)` }), k = wb / 330, xm = bx + wb / 2, ys = by + 150, tw = 19 * k / 2, pd = st.p * k * 2, bot = by + hTop - 4, sk = st.S * k; svg.append(g);
    g.append(S('rect', { x: bx, y: ys, width: wb, height: bot - ys, fill: ROCK }), S('g', { transform: `translate(${bx} 0)` }, grains(wb, ys + 8, bot - 4, 44)));
    for (const s of [-1, 1]) g.append(S('path', { d: `M${xm + s * sk - tw} ${ys - 1}v${pd - 2}q${tw} 9 ${2 * tw} 0v${2 - pd}z`, fill: '#fff' }), S('path', { d: `M${xm + s * sk - tw} ${ys + pd - 2}q${tw} 9 ${2 * tw} 0`, stroke: '#8d8780', 'stroke-width': 3.5, fill: 'none' }));
    const crush = S('ellipse', { cx: xm, cy: ys + pd, rx: tw * 1.45, ry: 6 + tw * 0.9, fill: '#8d8780' }), chips = [], cracks = [], far = Math.min(sk - tw * 2, tw + st.p * 7 * k);
    for (const s of [-1, 1]) {
      const x0 = xm + s * tw * 1.05, y0 = ys + pd + 2, x1 = mode === 'chip' ? xm + s * (sk - tw) : xm + s * far, y1 = mode === 'chip' ? ys + pd * 0.8 : ys, qx = (x0 + x1) / 2, qy = mode === 'chip' ? ys + pd + 12 : ys + pd * 0.95;
      const shape = `M${xm + s * tw} ${ys}V${y0}Q${qx} ${qy} ${x1} ${y1}V${ys}Z`;
      if (mode !== 'near') { const c = S('path', { d: shape, fill: '#c2beb8', stroke: INK, 'stroke-width': 1.1, 'stroke-linejoin': 'round' }); g.append(S('path', { d: shape, fill: '#fff' }), c); chips.push([c, s]); const q = S('path', { d: `M${x0} ${y0}Q${qx} ${qy} ${x1} ${y1}`, fill: 'none', stroke: WARM, 'stroke-width': 2.4, pathLength: 1, 'stroke-dasharray': '1 1' }); cracks.push(q); }
      else { const a = xm + s * tw, b = xm + s * (sk - tw); g.append(S('path', { d: `M${a} ${ys}H${b}V${ys + pd}H${a}Z`, fill: '#a7a29b' })); for (let i = 0; i < 14; i++) g.append(S('circle', { cx: a + s * Math.max(0, sk - 2 * tw) * ((i * 0.37) % 1), cy: ys + 3 + (i * 5.3) % Math.max(4, pd - 4), r: 1.5, fill: '#fff' })); }
    }
    g.append(crush); for (const a of [-0.35, 0.3]) { const q = S('path', { d: `M${xm + a * tw} ${ys + pd + 8 + tw * 0.8}l${a * 22} 26`, fill: 'none', stroke: '#77716a', 'stroke-width': 1.4, pathLength: 1, 'stroke-dasharray': '1 1' }); cracks.push(q); } g.append(...cracks);
    const w1 = tw * 1.35, w2 = Math.min(tw * 3.1, sk * 0.62), ring = S('g', {}, S('path', { d: `M${xm - tw} ${ys - 5}q0 5 5 5h${2 * tw - 10}q5 0 5 -5L${xm + w1} ${ys - 40}L${xm + w2} ${ys - 62}V${ys - 96}H${xm - w2}V${ys - 62}L${xm - w1} ${ys - 40}Z`, fill: '#dfe5ee', stroke: INK, 'stroke-width': 1.5, 'stroke-linejoin': 'round' }), S('line', { x1: xm - w2, x2: xm + w2, y1: ys - 62, y2: ys - 62, stroke: STEEL }), T(xm, ys - 73, w2 > 34 ? 'disc' : '', { s: 11, a: 'middle', c: MUTED })); g.append(ring);
    const lb = (x, y, t, c = MUTED) => T(x, y, t, { s: 11, a: 'middle', c, cls: 'tb-t tb-halo' }), nb = wb > 420 ? "neighbour's groove" : 'groove';
    for (const s of [-1, 1]) svg.append(lb(xm + s * Math.min(sk, wb / 2 - (wb > 420 ? 50 : 20)) + (sk < 95 && wb > 420 ? s * 40 : 0), ys - 24, nb));
    svg.append(lb(xm, Math.min(bot - 40, ys + pd + 58), 'crushed zone', INK)); if (mode !== 'near') svg.append(lb(xm + sk * 0.62 + 12, ys + pd + 32, 'tension crack', WARM)); if (mode === 'far') svg.append(lb(xm - sk * 0.7, ys + pd + 20, 'ridge stays', INK));
    svg.append(S('path', { d: `M${xm} ${bot - 22}H${xm + sk}M${xm} ${bot - 27}v10M${xm + sk} ${bot - 27}v10`, stroke: INK, fill: 'none' }), lb(xm + sk / 2, bot - 6, `${fmt(st.S)} mm`, INK));
    svg.append(T(bx, by + 13, 'Across the track', { s: 12.5, w: 600 }), T(bx, by + 29, 'depth drawn twice too large', { s: 11, c: MUTED }), T(bx + wb, by + 13, { chip: 'cracks meet: chips spring off', far: 'cracks end short: a ridge stays', near: 'too close: ground to powder' }[mode], { s: 12.5, w: 600, a: 'end', c: mode === 'chip' ? TEAL : WARM }));
    move.b = (u) => {
      const a = ease(u, 0, 0.3), c = ease(u, 0.22, 0.6), l = ease(u, 0.62, 0.82), f = 1 - ease(u, 0.9, 1);
      ring.setAttribute('transform', `translate(0 ${(pd * a - 10 * (1 - a)).toFixed(1)})`); crush.setAttribute('opacity', (0.9 * a).toFixed(2));
      cracks.forEach((q) => { q.setAttribute('stroke-dashoffset', (1 - c).toFixed(3)); q.setAttribute('opacity', c > 0.02 ? f.toFixed(2) : 0); });
      chips.forEach(([q, s]) => { q.setAttribute('transform', `translate(${(s * 5 * l).toFixed(1)} ${(-15 * l).toFixed(1)})`); q.setAttribute('opacity', f.toFixed(2)); });
    };
    // ---- force against penetration
    const gx = 40, gy = cy0 + 26, x1 = W - 74, y1 = H - 38, X = scale([0, 16], [gx, x1]), Y = scale([0, 500], [y1, gy]);
    svg.append(S('rect', { x: gx, y: gy, width: x1 - gx, height: Y(LIM) - gy, fill: '#f7ece7' })); axisX(svg, X, [0, 4, 8, 12, 16], gy, y1, (v) => fmt(v), 'penetration, mm per turn'); axisY(svg, Y, [0, 100, 200, 300, 400, 500], gx, x1, (v) => fmt(v));
    svg.append(T(0, cy0 + 8, 'Push on one disc, kN', { s: 12.5, w: 600 }), S('line', { x1: gx, x2: x1, y1: Y(LIM), y2: Y(LIM), stroke: WARM, 'stroke-dasharray': '5 4' }));
    for (const [key, [u, b, n]] of Object.entries(ROCKS)) { const pts = []; for (let p = 0.25; p <= 16.01; p += 0.25) pts.push([X(p), Y(disc({ S: st.S, p, ucs: u, bts: b }).Fn)]); const on = key === st.r, vis = pts.filter((q) => q[1] >= gy), e = vis[vis.length - 1]; svg.append(line(vis, { c: on ? BLUE : '#b3bed0', w: on ? 2.6 : 1.5 }), T(e[0] > x1 - 4 ? e[0] + 6 : e[0] + 4, e[0] > x1 - 4 ? e[1] + 4 : gy + 11, n, { s: 11.5, w: on ? 600 : 400, c: on ? BLUE : MUTED, cls: 'tb-t tb-halo' })); }
    svg.append(T(x1 - 4, Y(LIM) + 13, 'load limit 250 kN', { s: 11, c: WARM, a: 'end', cls: 'tb-t tb-halo' }), S('circle', { cx: X(st.p), cy: Y(Math.min(500, o.Fn)), r: 5.5, fill: o.Fn > LIM ? WARM : BLUE, stroke: '#fff', 'stroke-width': 1.5 }));
    d.set(svg); move.a(st.x); move.b(st.u);
    say(`The rim presses on <b>${fmt(216 * o.phi)} × 19 mm</b> of rock with <b>${fmt(o.P)} MPa</b>, ${fmt(o.P / ucs, 1)} times the strength of the free rock. That takes <b${o.Fn > LIM ? ` style="color:${WARM}"` : ''}>${fmt(o.Fn)} kN</b> of push and only <b>${fmt(o.Fr)} kN</b> of pull, ${fmt(100 * o.Fr / o.Fn, 1)} %. Spacing is ${fmt(ratio)} times the penetration. ${mode === 'chip' ? `Work: <b>${fmt(o.Fr / (st.S * st.p) * 1000)} MJ</b> per cubic metre.` : mode === 'far' ? 'The formula takes it that all the rock between the tracks comes off; with a ridge left standing the work per cubic metre is higher than it says.' : 'So much rock is ground to powder that the formula, made for chipping, no longer gives the work.'}${o.Fn > LIM ? ` <b style="color:${WARM}">Over the limit:</b> ring and bearing would fail early, so the driver backs off.` : ''}`);
  });
  const an = animate(stage, (dt) => { st.u = (st.u + dt * 0.22) % 1; st.x += dt * 26; if (move.a) { move.a(st.x); move.b(st.u); } }); if (REDUCED) { an.stop(); play.textContent = 'play'; }
}

// ================================================================================ the whole head: every cutter, summed to thrust, torque and power
const DISCS = { 17: [432, 19, 165, 250, '17-inch'], 19: [483, 19, 200, 310, '19-inch'] }; // diameter, rim mm, speed limit m/min, load limit kN (Rostami & Chang 2017)
const layout = {};
function angles(N) { // spreads the cutters over the face: the first six in line like real centre cutters, the others each as far from the earlier ones as possible
  if (layout[N]) return layout[N];
  const pt = [], out = []; for (let i = 0; i < N; i++) { let best = i % 2 * Math.PI; if (i > 5) { let far = -1; for (let q = 0; q < 48; q++) { const a = (i * 2.4 + q / 48 * 2 * Math.PI) % (2 * Math.PI), x = i * Math.cos(a), y = i * Math.sin(a), m = pt.reduce((s, [u, v]) => Math.min(s, (u - x) ** 2 + (v - y) ** 2), 1e9); if (m > far + 1e-9) { far = m; best = a; } } } pt.push([i * Math.cos(best), i * Math.sin(best)]); out.push(best); }
  return (layout[N] = out);
}
async function figHead(root) {
  const { ctrl, stage, legend } = frame(root, 'model');
  const st = { r: 'granite', D: 9.4, p: 5, s: '17', rpm: 5.6, lim: true, sel: 40, ang: 0 }, say = read(legend);
  const spin = h('div', { class: 'tb-spin' }), face_ = h('div', { class: 'tb-hface' }, spin), plots = h('div', { class: 'tb-draw' }), wrap = h('div', { class: 'tb-hwrap' }, face_, plots); stage.append(wrap);
  const pn = param('Turns a minute', 1, 14, st.rpm, 0.1, (v) => fmt(v, 1), (v) => { st.rpm = v; st.lim = false; setLim(false); again(); });
  const lim = chip('hold the outermost disc at its speed limit', true, (v) => { st.lim = v; again(); }), setLim = (v) => { lim.classList.toggle('on', v); lim.setAttribute('aria-pressed', v); };
  const ps = param('Look at cutter', 1, 63, st.sel, 1, (v) => 'no. ' + fmt(v), (v) => { st.sel = v; again(); });
  row(ctrl, seg(Object.entries(ROCKS).map(([k, v]) => [k, v[2]]), st.r, (v) => { st.r = v; again(); }), seg([['17', '17-inch discs'], ['19', '19-inch']], '17', (v) => { st.s = v; again(); }));
  row(ctrl, param('Diameter', 3, 14, st.D, 0.1, (v) => fmt(v, 1) + ' m', (v) => { st.D = v; again(); }), param('Penetration per turn', 1, 16, st.p, 0.1, (v) => fmt(v, 1) + ' mm', (v) => { st.p = v; again(); }), pn, ps); row(ctrl, lim);
  let o = null, N = 63;
  const pick = (e, f) => { const r = f(e); if (r == null || !o) return; let b = 0; o.c.forEach((c, i) => { if (Math.abs(c.r - r) < Math.abs(o.c[b].r - r)) b = i; }); if (b + 1 !== st.sel) { st.sel = b + 1; ps.set(b + 1); again(); } };
  const radius = (e) => { const q = face_.getBoundingClientRect(); return Math.hypot(e.clientX - q.x - q.width / 2, e.clientY - q.y - q.height / 2) / (q.width / 2) * st.D / 2 * 1.04; };
  face_.addEventListener('pointerdown', (e) => pick(e, radius)); face_.addEventListener('pointermove', (e) => e.pointerType === 'mouse' && pick(e, radius));
  const again = fit(stage, (W) => {
    const [ucs, bts] = ROCKS[st.r], [dd, T_, vL, load, nm] = DISCS[st.s]; if (st.lim) { st.rpm = rpmMax(vL, st.D); pn.set(Math.min(14, st.rpm)); }
    o = head({ D: st.D, p: st.p, ucs, bts, d: dd, T: T_, rpm: st.rpm }); if (o.N !== N) { st.sel = Math.max(1, Math.round(st.sel / N * o.N)); N = o.N; ps.querySelector('input').max = N; ps.set(st.sel); }
    const nar = W < 620, c = o.c[st.sel - 1], vm = vL / 60, sz = 400, k = sz / 2 / (st.D / 2 * 1.04), A = angles(o.N), g = svgBox(sz, sz, `Cutterhead with ${o.N} disc cutters, seen from the rock`), C = sz / 2;
    wrap.classList.toggle('nar', nar); face_.style.width = nar ? Math.min(W, 340) + 'px' : Math.round(Math.min(W * 0.46, 400)) + 'px';
    // the head: plate, tracks, discs with a tail as long as the way of the last half second
    g.append(S('circle', { cx: C, cy: C, r: st.D / 2 * k, fill: '#f1f4f8', stroke: STEEL, 'stroke-width': 2 }));
    for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4 + 0.3, r0 = st.D / 2 * k * 0.8, r1 = st.D / 2 * k * 0.97; g.append(S('path', { d: `M${C + r0 * Math.cos(a)} ${C + r0 * Math.sin(a)}L${C + r1 * Math.cos(a)} ${C + r1 * Math.sin(a)}`, stroke: '#cfd8e5', 'stroke-width': 9, 'stroke-linecap': 'round' })); }
    let rings = ''; o.c.forEach((q) => { const r = q.r * k; rings += `M${C - r} ${C}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`; }); g.append(S('path', { d: rings, fill: 'none', stroke: '#dde4ee', 'stroke-width': 0.7 }));
    const tail = Math.min(5.5, st.rpm / 60 * 2 * Math.PI * 0.5), half = Math.max(4, dd / 2000 * k), wd = Math.max(3.4, 0.09 * k); let t1 = '', t2 = '', d1 = '', d2 = '';
    o.c.forEach((q, i) => { const r = q.r * k, a = A[i], x = C + r * Math.cos(a), y = C + r * Math.sin(a), over = q.v > vm + 1e-6, b = a - tail, tr = `M${x.toFixed(1)} ${y.toFixed(1)}A${r.toFixed(1)} ${r.toFixed(1)} 0 ${tail > Math.PI ? 1 : 0} 0 ${(C + r * Math.cos(b)).toFixed(1)} ${(C + r * Math.sin(b)).toFixed(1)}`, tx = -Math.sin(a) * half, ty = Math.cos(a) * half, di = `M${(x - tx).toFixed(1)} ${(y - ty).toFixed(1)}L${(x + tx).toFixed(1)} ${(y + ty).toFixed(1)}`; if (over) { t2 += tr; d2 += di; } else { t1 += tr; d1 += di; } });
    const pa = (dv, col, w, op) => dv && g.append(S('path', { d: dv, fill: 'none', stroke: col, 'stroke-width': w, opacity: op, 'stroke-linecap': 'round' })); pa(t1, BLUE, 1.8, 0.3); pa(t2, WARM, 1.8, 0.4); pa(d1, BLUE, wd, 1); pa(d2, WARM, wd, 1);
    { const a = A[st.sel - 1], r = c.r * k, x = C + r * Math.cos(a), y = C + r * Math.sin(a), tx = -Math.sin(a), ty = Math.cos(a), L = 46; g.append(S('line', { x1: C, y1: C, x2: x, y2: y, stroke: INK, 'stroke-width': 1.6 }), S('circle', { cx: C, cy: C, r: 3.5, fill: INK }), S('path', { d: `M${x - tx * half} ${y - ty * half}L${x + tx * half} ${y + ty * half}`, stroke: INK, 'stroke-width': wd + 2.5, 'stroke-linecap': 'round' }), arrow(x - tx * (half + 3), y - ty * (half + 3), x - tx * (half + L), y - ty * (half + L), GOLD, 3)); }
    spin.replaceChildren(g);
    // ---- plots over the radius
    const w = nar ? W : W - Math.round(Math.min(W * 0.46, 400)) - 22, H = 400, p = svgBox(w, H, 'Speed of every cutter and running sums of thrust and torque over the distance from the centre'), x0 = 34, x1 = w - 10, X = scale([0, st.D / 2], [x0, x1]), ym = Math.max(4, Math.ceil(o.rim * 1.05)), Y1 = scale([0, ym], [164, 32]), Y2 = scale([0, 100], [354, 226]), xt = ticks(0, st.D / 2, w < 380 ? 4 : 6), sx = X(c.r);
    p.append(T(0, 13, 'Speed on the rock, m/s', { s: 12.5, w: 600 }), T(0, 206, 'Sum from the centre outwards, % of the total', { s: 12.5, w: 600 }));
    axisX(p, X, xt, 32, 164, () => ''); axisY(p, Y1, ticks(0, ym, 4), x0, x1, (v) => fmt(v)); axisX(p, X, xt, 226, 354, (v) => fmt(v, xt[1] % 1 ? (xt[1] * 10 % 1 ? 2 : 1) : 0), 'distance from the centre, m'); axisY(p, Y2, [0, 25, 50, 75, 100], x0, x1, (v) => fmt(v));
    p.append(S('path', { d: `M${sx} 32V164M${sx} 226V354`, stroke: INK, 'stroke-dasharray': '3 3' }), S('line', { x1: x0, x2: x1, y1: Y1(vm), y2: Y1(vm), stroke: WARM, 'stroke-width': 1.5, 'stroke-dasharray': '5 4' }), T(x0 + 5, Y1(vm) - 6, `limit of a ${nm} disc, ${fmt(vm, 2)} m/s`, { s: 11, c: WARM, cls: 'tb-t tb-halo' }));
    let a1 = '', a2 = ''; o.c.forEach((q) => { const m = `M${X(q.r).toFixed(1)} ${Y1(q.v).toFixed(1)}h0`; if (q.v > vm + 1e-6) a2 += m; else a1 += m; }); for (const [m, col] of [[a1, BLUE], [a2, WARM]]) if (m) p.append(S('path', { d: m, stroke: col, 'stroke-width': 5.5, 'stroke-linecap': 'round' }));
    p.append(line([[x0, Y2(0)], ...o.c.map((q) => [X(q.r), Y2(100 * q.F / o.thrust)])], { c: BLUE, w: 2.4 }), line([[x0, Y2(0)], ...o.c.map((q) => [X(q.r), Y2(100 * q.M / o.torque)])], { c: TEAL, w: 2.4 }));
    const at = (key, tot, y) => { const q = o.c.find((z) => z[key] / tot >= y) || o.c[0]; return [X(q.r), Y2(100 * q[key] / tot)]; }, l1 = at('F', o.thrust, 0.62), l2 = at('M', o.torque, 0.3); p.append(T(l1[0] - 8, l1[1] - 4, 'thrust', { s: 12, w: 600, c: BLUE, a: 'end', cls: 'tb-t tb-halo' }), T(l2[0] + 9, l2[1] + 8, 'torque', { s: 12, w: 600, c: TEAL, cls: 'tb-t tb-halo' }));
    p.append(S('circle', { cx: sx, cy: Y1(c.v), r: 5.5, fill: INK, stroke: '#fff', 'stroke-width': 1.5 }), S('circle', { cx: sx, cy: Y2(100 * c.F / o.thrust), r: 4.5, fill: BLUE, stroke: '#fff', 'stroke-width': 1.5 }), S('circle', { cx: sx, cy: Y2(100 * c.M / o.torque), r: 4.5, fill: TEAL, stroke: '#fff', 'stroke-width': 1.5 }));
    const rad = (e) => { const q = p.getBoundingClientRect(); return ((e.clientX - q.x) * w / q.width - x0) / (x1 - x0) * st.D / 2; }; p.addEventListener('pointerdown', (e) => pick(e, rad)); p.addEventListener('pointermove', (e) => e.pointerType === 'mouse' && pick(e, rad)); plots.replaceChildren(p);
    const mx = Math.max(...o.c.map((q) => q.Fn)), fast = o.c.filter((q) => q.v > vm + 1e-6).length;
    say(`<b>${o.N} cutters</b> add up to <b>${fmt(o.thrust / 1000, 1)} MN</b> of thrust and <b>${fmt(o.torque / 1000, 1)} MNm</b> of torque. At ${fmt(st.rpm, 1)} turns a minute that is <b>${fmt(o.kW)} kW</b> and <b>${fmt(o.mh, 1)} m</b> of tunnel an hour while it bores, ${fmt(o.se)} MJ per cubic metre. Cutter ${st.sel} runs ${fmt(c.r, 2)} m from the centre at <b>${fmt(c.v, 2)} m/s</b>, spins ${fmt(c.v * 60000 / (Math.PI * dd))} times a minute on its own axle and drags with ${fmt(c.Fr)} kN: ${fmt(c.Fr * c.r)} kNm of the torque. It rolls ${fmt(2 * Math.PI * c.r / st.p, 1)} km per metre of tunnel.${fast ? ` <b style="color:${WARM}">${fast} cutters are too fast</b> for their bearings.` : ''}${mx > load ? ` <b style="color:${WARM}">The push of ${fmt(mx)} kN is over the ${fmt(load)} kN limit</b> of the disc.` : ''}`);
  });
  if (!REDUCED) animate(face_, (dt) => { st.ang = (st.ang + dt * st.rpm * 6) % 360; spin.style.transform = `rotate(${st.ang.toFixed(2)}deg)`; });
}

// ================================================================================ torque grows with the cube of the diameter
// Herrenknecht reference pages (project "Machine Data" blocks), Wikipedia/Hitachi for Bertha is left out: no primary torque figure opened
const TQ = [['Gotthard, gripper', 9.58, 8526, 3500, 'rock'], ['Follo Line, double shield', 9.9, 11115, 4550, 'rock'], ['Crossrail', 7.08, 9800, 1920, 'epb'], ['Doha metro', 7.05, 4769, 1440, 'epb'], ['HS2 7.1 m', 7.08, 4680, 1280, 'epb'], ['HS2 8.5 m', 8.5, 10726, 3850, 'epb'], ['HS2 9.1 m', 9.08, 13389, 3500, 'epb'], ['HS2 9.8 m', 9.82, 14658, 3850, 'epb'],
  ['HS2 8.6 m', 8.56, 11971, 2800, 'vd'], ['HS2 10.2 m', 10.24, 16350, 3500, 'vd'], ['HS2 9.95 m', 9.95, 16460, 3850, 'vd'], ['Hong Kong 13.95 m', 13.95, 24256, 4900, 'slurry'], ['Hong Kong 17.63 m', 17.63, 27722, 5600, 'slurry'], ['Hong Kong 3.6 m pipe jacking', 3.605, 800, 400, 'slurry']];
const TC = { rock: ['rock machines', MUTED], epb: ['earth pressure balance', WARM], vd: ['variable density', GOLD], slurry: ['slurry', BLUE] };
async function figTorque(root) {
  const { ctrl, stage, legend } = frame(root, 'chart');
  const st = { y: 'torque', a: 14 }; const d = box(stage), say = read(legend);
  const al = param('Coefficient', 3, 30, st.a, 0.5, (v) => fmt(v, 1), (v) => { st.a = v; again(); });
  row(ctrl, seg([['torque', 'torque'], ['power', 'power'], ['alpha', 'torque ÷ D³']], 'torque', (v) => { st.y = v; al.style.display = v === 'torque' ? '' : 'none'; again(); }), al);
  const again = fit(stage, (W) => {
    const H = 380, svg = svgBox(W, H, 'Cutterhead torque against diameter for fourteen machines'), x0 = 44, x1 = W - 12, y0 = 34, y1 = H - 44, X = scale([3, 18.5], [x0, x1]);
    const max = { torque: 40, power: 6, alpha: 32 }[st.y], Y = scale([0, max], [y1, y0]), val = (m) => (st.y === 'torque' ? m[2] / 1000 : st.y === 'power' ? m[3] / 1000 : m[2] / m[1] ** 3);
    axisX(svg, X, [4, 6, 8, 10, 12, 14, 16, 18], y0, y1, (v) => fmt(v), 'diameter, m'); axisY(svg, Y, ticks(0, max, 5), x0, x1, (v) => fmt(v), { torque: 'cutterhead torque, MNm', power: 'cutterhead power, MW', alpha: 'torque ÷ D³, kNm per m³' }[st.y]);
    if (st.y === 'torque') { const pts = []; for (let D = 3; D <= 18.5; D += 0.1) { const v = st.a * D ** 3 / 1000; if (v <= max) pts.push([X(D), Y(v)]); } svg.append(line(pts, { c: TEAL, dash: '6 4' })); const e = pts[pts.length - 1]; svg.append(T(e[0] - 16, Math.max(y0 + 12, e[1] + 14), `T = ${fmt(st.a, 1)} · D³`, { s: 12, w: 600, c: TEAL, a: 'end' })); }
    const placed = [];
    [...TQ].sort((a, b) => b[1] - a[1]).forEach((m) => {
      const cx = X(m[1]), cy = Y(val(m)), c = S('circle', { cx, cy, r: 6, fill: TC[m[4]][1], stroke: '#fff', 'stroke-width': 1.5, tabindex: 0 });
      const show = (ev) => tip(ev, `<b>${m[0]}</b><br>${fmt(m[1], 2)} m · ${fmt(m[2])} kNm · ${fmt(m[3])} kW`); c.addEventListener('pointermove', show); c.addEventListener('pointerdown', show); c.addEventListener('pointerleave', (e) => tip(e, null)); svg.append(c);
      const lab = ['Gotthard, gripper', 'Crossrail', 'Doha metro', 'Hong Kong 13.95 m', 'Hong Kong 17.63 m', 'HS2 10.2 m', 'Follo Line, double shield'].includes(m[0]) && (W > 560 || /Hong Kong 1|Gott/.test(m[0]));
      if (lab) { const wd = m[0].length * 6.2, right = cx + 10 + wd > x1, bx = right ? cx - 10 - wd : cx + 10; let ly = cy + 4; while (placed.some((p) => Math.abs(p[1] - ly) < 14 && bx < p[0] + p[2] && p[0] < bx + wd)) ly += 14; placed.push([bx, ly, wd]); svg.append(S('text', { x: right ? cx - 10 : cx + 10, y: ly, 'font-size': 11, fill: INK, 'text-anchor': right ? 'end' : 'start', class: 'tb-t tb-halo' }, m[0])); }
    });
    d.set(svg);
  });
  const key = h('div', { class: 'tb-key' }, Object.values(TC).map(([n, c]) => h('span', {}, h('i', { style: 'background:' + c }), n))); legend.prepend(key);
  say('Tap a point for its numbers. The two large slurry machines lie far below the curve: they stir a liquid, where an earth pressure machine kneads a paste. Rock machines need thrust more than torque.');
}

// ================================================================================ thrust budget
async function figThrust(root) {
  const { ctrl, stage, legend } = frame(root, 'model');
  const st = { D: 7, L: 10, p: 2, mu: 0.25, t: 20 }; const d = box(stage), say = read(legend);
  const P = (n, a, b, k, s, f) => param(n, a, b, st[k], s, f, (v) => { st[k] = v; again(); });
  row(ctrl, P('Diameter', 3, 17.6, 'D', 0.1, (v) => fmt(v, 1) + ' m'), P('Shield length', 6, 16, 'L', 0.5, (v) => fmt(v, 1) + ' m'), P('Face pressure', 0, 12, 'p', 0.1, (v) => fmt(v, 1) + ' bar'), P('Depth of axis', 8, 80, 't', 1, (v) => fmt(v) + ' m'), P('Friction steel on soil', 0.05, 0.45, 'mu', 0.01, (v) => fmt(v, 2)));
  const again = fit(stage, (W) => {
    const o = thrust({ D: st.D, L: st.L, pAxis: st.p * 100, mu: st.mu, sigR: 0.75 * 9 * st.t }), parts = [['face', 'pressure on the bulkhead', BLUE], ['skin', 'friction on the shield skin', WARM], ['tools', 'pressing the tools into the soil', GOLD], ['tail', 'brushes sliding on the ring', '#8a6fb0'], ['backup', 'towing the back-up train', TEAL]];
    const tot = parts.reduce((a, [k]) => a + o[k], 0), nar = W < 520, H = 36 + parts.length * (nar ? 46 : 34) + 54, lw = nar ? 0 : 210, svg = svgBox(W, H, 'Parts of the thrust force'), X = scale([0, Math.max(...parts.map(([k]) => o[k]))], [0, W - lw - 104]);
    parts.forEach(([k, n, c], i) => { const y = 14 + i * (nar ? 46 : 34); svg.append(T(nar ? 0 : lw - 10, y + (nar ? 8 : 15), n, { s: 12.5, a: nar ? 'start' : 'end' }), S('rect', { x: lw, y: y + (nar ? 14 : 0), width: Math.max(1.5, X(o[k])), height: 20, fill: c, rx: 3 }), T(lw + X(o[k]) + 7, y + (nar ? 29 : 15), `${fmt(o[k] / 1000, 1)} MN · ${fmt(o[k] / tot * 100)} %`, { s: 11.5, c: MUTED })); });
    // jacks round the ring: how many 3 MN pairs
    const jacks = Math.ceil(tot * 1.5 / 3000), y = H - 34; svg.append(T(0, y + 4, `${jacks} jacks of 3 MN`, { s: 12, w: 600 })); const jx = 130, jw = Math.min(13, (W - jx) / jacks); for (let i = 0; i < jacks; i++) svg.append(S('rect', { x: jx + i * jw, y: y - 8, width: Math.max(2, jw - 3), height: 16, rx: 2, fill: i < tot / 3000 ? INK : '#c9d3e3' }));
    svg.append(T(jx, y + 24, 'dark: in use, pale: reserve of one half', { s: 11, c: MUTED })); d.set(svg);
    say(`Total <b>${fmt(tot / 1000, 1)} MN</b>, the weight of <b>${fmt(tot / 9.81)} tonnes</b>. It presses on the last ring with ${fmt(tot / 1000 / (Math.PI * (st.D - 0.4) * 0.04 * st.D), 1)} MPa if the ring is 4 % of the diameter thick, a small part of what the concrete can take when the shoes sit square.`);
  });
}

// ================================================================================ a day in the tunnel: time per ring, advance, muck
const REC = [[3.4, 172.4, 'Katoomba, 3.4 m'], [6.2, 124.7, 'Indianapolis, 6.2 m'], [8.4, 75.5, 'Channel Tunnel'], [9.8, 105.6, 'La Cabrera'], [12.4, 49.7, 'Legacy Way'], [13.77, 32.4, 'Eşme–Salihli']];
async function figCycle(root) {
  const { ctrl, stage, legend } = frame(root, 'model');
  const st = { D: 6.6, w: 1.4, v: 45, b: 35, u: 55, L: 5, k: 1 }; const d = box(stage), say = read(legend);
  const P = (n, a, b, k, s, f) => param(n, a, b, st[k], s, f, (v) => { st[k] = v; again(); });
  row(ctrl, P('Diameter', 3, 17.6, 'D', 0.1, (v) => fmt(v, 1) + ' m'), P('Ring width', 1, 2.4, 'w', 0.1, (v) => fmt(v, 1) + ' m'), P('Speed while boring', 5, 100, 'v', 1, (v) => fmt(v) + ' mm/min'), P('Building a ring', 10, 90, 'b', 1, (v) => fmt(v) + ' min'), P('Share of the day working', 10, 100, 'u', 1, (v) => fmt(v) + ' %'), P('Tunnel length', 0.5, 20, 'L', 0.1, (v) => fmt(v, 1) + ' km'));
  const again = fit(stage, (W) => {
    const tb = st.w * 1000 / st.v, cyc = tb + st.b, avail = 1440 * st.u / 100, rings = avail / cyc, m = rings * st.w, svg = svgBox(W, 214, 'Twenty-four hours of a tunnel boring machine as a strip of boring, ring building and standstill');
    const nar = W < 560, rowsN = nar ? 4 : 2, per = 1440 / rowsN, X = (t) => t / per * (W - 2), rh = nar ? 30 : 46, seq = []; const down = 1440 - avail, blocks = [[360, down * 0.45, 'maintenance shift'], [840, down * 0.3, 'waiting, repairs'], [1200, down * 0.25, 'logistics']]; let t = 0, bi = 0, phase = 0, rest = tb;
    while (t < 1440) { const nb = blocks[bi]; if (nb && t >= nb[0]) { seq.push([t, Math.min(1440, t + nb[1]), 'd', nb[2]]); t += nb[1]; bi++; continue; } const lim = nb ? nb[0] : 1440, e = Math.min(1440, lim, t + rest); seq.push([t, e, phase ? 'b' : 'v']); rest -= e - t; t = e; if (rest < 1e-6) { phase = 1 - phase; rest = phase ? st.b : tb; } }
    const C = { v: BLUE, b: GOLD, d: '#e3e8f0' };
    for (const [a, b, k, n] of seq) for (let r = Math.floor(a / per); r <= Math.floor((b - 1e-6) / per); r++) { const s = Math.max(a, r * per), e = Math.min(b, (r + 1) * per), y = 20 + r * (rh + 20); svg.append(S('rect', { x: X(s - r * per), y, width: Math.max(0.5, X(e - s) - 0.7), height: rh, fill: C[k] })); if (n && X(e - s) > n.length * 6.4) svg.append(T(X((s + e) / 2 - r * per), y + rh / 2 + 4, n, { s: 11, a: 'middle', c: MUTED })); }
    for (let r = 0; r < rowsN; r++) for (let q = 0; q <= per; q += nar ? 120 : 180) svg.append(T(Math.min(W - 26, X(q)), 15 + r * (rh + 20), fmt((r * per + q) / 60) + ' h', { s: 11, c: MUTED }));
    const y = 20 + rowsN * (rh + 20) + 10, K = [['v', 'boring'], ['b', 'building the ring'], ['d', 'standstill']]; let kx = 0; K.forEach(([k, n]) => { svg.append(S('rect', { x: kx, y, width: 11, height: 11, rx: 2, fill: C[k] }), T(kx + 16, y + 10, n, { s: 11.5, c: MUTED })); kx += 26 + n.length * 7; });
    svg.setAttribute('viewBox', `0 0 ${W} ${y + 18}`); d.set(svg);
    const A = Math.PI * st.D ** 2 / 4, bulk = A * m * 1.6, days = st.L * 1000 / m;
    say(`A ring takes ${fmt(tb)} + ${fmt(st.b)} = <b>${fmt(cyc)} minutes</b>, so <b>${fmt(rings, 1)} rings</b> or <b>${fmt(m, 1)} m a day</b>. The ${fmt(st.L, 1)} km take <b>${fmt(days / 30.4, 1)} months</b> after the learning curve. Each day ${fmt(A * m)} m³ of ground leave the tunnel, loosened to about ${fmt(bulk)} m³: <b>${fmt(bulk / 12)} lorries</b>, one every ${fmt(1440 / (bulk / 12), 1)} minutes day and night. While it bores, the head turns through ${fmt(A * st.v / 1000, 1)} m³ of ground a minute.`);
  });
}

// ================================================================================ records
async function figRecords(root) {
  const { ctrl, stage, legend } = frame(root, 'chart'); ctrl.remove(); const d = box(stage), say = read(legend);
  fit(stage, (W) => {
    const R = [['3–4 m', 172.4, 703, 2066, 'Robbins', 'Katoomba, Australia'], ['4–5 m', 128, 477, 1822, 'Robbins', 'SSC, Texas'], ['5–6 m', 99.1, 562, 2163, 'Robbins', 'Little Calumet, Chicago'], ['6–7 m', 124.7, 515.1, 1754, 'Robbins', 'Indianapolis'], ['7–8 m', 115.7, 428, 1482, 'Robbins', 'Kárahnjúkar, Iceland'], ['8–9 m', 75.5, 428, 1719, 'Robbins', 'Channel Tunnel'], ['9–10 m', 105.6, 435, 1600, 'Herrenknecht', 'La Cabrera, Spain'], ['10–11 m', 48.8, 235, 841.8, 'Robbins', 'Chicago; West Qinling'], ['11–13 m', 49.7, 248.8, 787.8, 'Herrenknecht', 'Legacy Way, Brisbane'], ['13–14 m', 32.4, 178.2, 721.8, 'Robbins', 'Eşme–Salihli, Turkey']];
    const nar = W < 560, rh = nar ? 42 : 30, H = 40 + R.length * rh, lw = nar ? 0 : 62, svg = svgBox(W, H, 'Best day and best month by machine diameter'), X = scale([0, 180], [lw, W - (nar ? 60 : 230)]);
    svg.append(T(lw, 14, nar ? 'bar: best day; mark: mean day of best month, m' : 'best day (bar) and the daily average of the best month (dark mark), m', { s: 11, c: MUTED }));
    R.forEach((r, i) => { const y = 26 + i * rh, by = y + (nar ? 15 : 0); svg.append(T(nar ? 0 : lw - 8, y + (nar ? 10 : 15), r[0] + (nar ? ` · ${r[5]}` : ''), { s: 11.5, a: nar ? 'start' : 'end' }), S('rect', { x: X(0), y: by, width: X(r[1]) - X(0), height: 19, rx: 3, fill: r[4] === 'Robbins' ? WARM : BLUE, opacity: 0.85 }), S('rect', { x: X(r[3] / 30.4) - 1.5, y: by - 2, width: 3, height: 23, fill: INK }), T(X(r[1]) + 6, by + 14, fmt(r[1], 1) + (nar ? '' : ` · ${r[5]}`), { s: 11.5, c: MUTED })); });
    d.set(svg);
  });
  legend.prepend(h('div', { class: 'tb-key' }, h('span', {}, h('i', { style: 'background:' + WARM }), 'Robbins'), h('span', {}, h('i', { style: 'background:' + BLUE }), 'Herrenknecht')));
  say('The list is kept by Robbins, one of the makers, and says it covers the whole industry; the day and month records of a row can come from different projects. Most of them are open rock machines in good rock.');
}

// ================================================================================ settlement trough
async function figSettle(root) {
  const { ctrl, stage, legend } = frame(root, 'model');
  const st = { D: 7.1, z0: 25, VL: 0.8, K: 0.5 }; const d = box(stage), say = read(legend);
  const P = (n, a, b, k, s, f) => param(n, a, b, st[k], s, f, (v) => { st[k] = v; again(); });
  const pk = P('Trough width K', 0.2, 0.7, 'K', 0.01, (v) => fmt(v, 2));
  row(ctrl, seg([['0.5', 'clay'], ['0.3', 'sand']], '0.5', (v) => { st.K = +v; pk.set(+v); again(); })); row(ctrl, P('Volume loss', 0.1, 4, 'VL', 0.05, (v) => fmt(v, 2) + ' %'), P('Diameter', 3, 17.6, 'D', 0.1, (v) => fmt(v, 1) + ' m'), P('Depth of axis', 10, 60, 'z0', 0.5, (v) => fmt(v, 1) + ' m'), pk);
  const again = fit(stage, (W) => {
    const o = trough(st), H = 330, svg = svgBox(W, H, 'Settlement trough above a tunnel'), hw = Math.min(70, W / 9), k = Math.min(W / (2 * Math.max(30, 3 * o.i)), (H - 96) / (st.z0 + st.D * 0.7)), X = (x) => W / 2 + x * k, gy = 78, ex = Math.min(60, (W < 560 ? 34 : 60) / Math.max(1, o.smax)) , Y = (s) => gy + s * ex * 0.9;
    const pts = []; for (let px = 0; px <= W; px += 4) pts.push([px, Y(o.s((px - W / 2) / k))]);
    svg.append(line([...pts, [W, H], [0, H]], { fill: SOIL, c: 'none' }), S('line', { x1: 0, x2: W, y1: gy, y2: gy, stroke: MUTED, 'stroke-dasharray': '4 4' }));
    // houses that sink and tilt with the ground
    let n = Math.floor(W / (hw * 1.9)); n -= 1 - n % 2; for (let i = 0; i < n; i++) { const a = (i + 0.5) * W / n - hw / 2, b = a + hw, ya = Y(o.s((a - W / 2) / k)), yb = Y(o.s((b - W / 2) / k)), ang = Math.atan2(yb - ya, hw) * 180 / Math.PI, hh = 24 + (i * 7) % 16, g = S('g', { transform: `translate(${a} ${ya}) rotate(${ang})` }); g.append(S('rect', { x: 0, y: -hh, width: hw, height: hh, fill: '#eef1f6', stroke: INK, 'stroke-width': 1.2 })); for (let w = 0; w < 3; w++) g.append(S('rect', { x: hw * (0.14 + w * 0.29), y: -hh + 7, width: hw * 0.14, height: 9, fill: '#b9c9e2' })); svg.append(g); }
    svg.append(line(pts, { c: WARM, w: 2.4 }), S('circle', { cx: W / 2, cy: gy + st.z0 * k, r: st.D / 2 * k, fill: '#fff', stroke: CONC, 'stroke-width': Math.max(3, st.D * k * 0.05) }), S('circle', { cx: W / 2, cy: gy + st.z0 * k, r: st.D / 2 * k + Math.max(2, st.D * k * 0.03), fill: 'none', stroke: INK }));
    const yt = Y(o.smax) + 18; svg.append(T(W / 2, yt, `${fmt(o.smax, 1)} mm`, { s: 14, w: 700, a: 'middle', c: WARM })); for (const s of [-1, 1]) if (o.i * k < W / 2 - 20) svg.append(S('line', { x1: X(s * o.i), x2: X(s * o.i), y1: gy, y2: gy + st.z0 * k, stroke: MUTED, 'stroke-dasharray': '2 4' })); svg.append(T(X(o.i) + 8, gy + st.z0 * k * 0.6, `i = ${fmt(o.i, 1)} m`, { s: 11, c: MUTED })); d.set(svg);
    say(`Settlement is drawn ${fmt(ex * 0.9 * 1000 / k)} times too large. Volume loss of ${fmt(st.VL, 2)} % is <b>${fmt(o.V, 2)} m³ per metre</b> of tunnel. The deepest point sinks <b>${fmt(o.smax, 1)} mm</b>; the steepest part, ${fmt(o.i, 1)} m to the side, tilts by <b>1 in ${fmt(1 / o.slope)}</b>. A house suffers from the tilt and the bend, not from sinking evenly.`);
  });
}

export const FIG = { ground: figGround, face: figFace, screw: figScrew, disc: figDisc, head: figHead, torque: figTorque, thrust: figThrust, cycle: figCycle, records: figRecords, settle: figSettle };
