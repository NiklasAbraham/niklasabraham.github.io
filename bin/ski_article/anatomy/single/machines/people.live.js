// Who skis: a mountain foot in steps, one step per group, twenty people on each. 1 unit = 1 m. The data come in through init(args.who), read by people.mjs from notes/data/who_machine.json.
export const N = 20, MAX = 6, XE = 25.5, XM = 12.7, YB = 8, YT = 22.2, YE = YB + YT, HT = 9.6, SLOPE = 5.4, LIFT = { x: 21.6, y0: 7.2, y1: 1.1, h: 3.1 };
const COL = 1.05, SQ = 0.75, SN = 13.75, FRONT = 0.95, RANK = 0.95, SPEED = 3;
export const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), mix = (a, b, u) => a + (b - a) * u, ease = (u) => u * u * (3 - 2 * u), rnd = (i, k) => { const v = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return v - Math.floor(v); };
// height of the ground behind the steps: a flat square on the left, a slope on the right
export const hill = (x, y) => HT + SLOPE * ease(clamp((x - XM + 0.3) / 8)) * Math.pow(ease(clamp((YB - y + 1.2) / (YB + 2.6))) , 0.95);

export const CONTROLS = [];
export const format = (k, v) => String(v);
export const PARTS = { row0: ['', ''], row1: ['', ''], row2: ['', ''], row3: ['', ''], row4: ['', ''], row5: ['', ''],
  office: ['Ticket office', 'a hut with a counter. Skis lean in the rack beside it'], gate: ['Turnstile', 'the way from the square to the lift'], fountain: ['Village fountain', 'a round basin with two spouts'], bench: ['Bench', 'on the square, for those who only came to watch'], lift: ['Platter lift', 'drawn running empty, so that everybody you can count stands in a row'], slope: ['Snow slope', 'the foot of the run, combed by a groomer'], fence: ['Fence', 'marks the edge of the run'], trees: ['Spruce trees', 'about 4 m tall'], ground: ['Cut through the ground', 'snow, soil and layers of rock'] };
const pct = (v) => `${v}\u00a0%`, count = (v) => Math.round((v / 100) * N), UNIT_ = /\s+(\S+ a month)$/;
const rowsOf = (c, view) => (view === 'income' ? c.income.map(([l, v]) => [l.replace(UNIT_, ''), v]) : c.age);

export function init(args) {
  const who = args.who; place(Math.min(1.62, 10.6 / Math.ceil(Math.max(...who.flatMap((c) => [...c.age, ...(c.income ?? [])].map((q) => count(q[1])))) / 2))); CONTROLS.length = 0; for (const c of who) CONTROLS.push({ type: 'button', key: 'c' + c.id, label: c.name }); CONTROLS.push({ type: 'button', key: 'age', label: 'By age' }, { type: 'button', key: 'income', label: 'By income' });
  const s = { set: {}, who, i: 0, wish: 'age', run: 0, w: Array(MAX).fill(0), p: Array.from({ length: MAX }, () => Array.from({ length: N }, () => ({ s: 0, v: 0, wait: 0 }))) }; plan(s); return s;
}
export const viewOf = (s) => (s.wish === 'income' && s.who[s.i].income ? 'income' : 'age');
// new targets after a change; those next to the snow start first
function plan(s) {
  const c = s.who[s.i], v = viewOf(s); s.rows = rowsOf(c, v).slice(0, MAX);
  for (let r = 0; r < MAX; r++) { const q = s.rows[r], n = q ? count(q[1]) : 0; let k = 0; s.p[r].forEach((p, i) => { const g = i < n ? 1 : 0; if (p.g !== g) { p.g = g; p.wait = 0; p.k = k++; } }); const ch = s.p[r].filter((p) => p.k !== undefined); ch.forEach((p, i) => { p.wait = r * 0.12 + 0.16 * (p.g ? i : ch.length - 1 - i); delete p.k; });
    PARTS['row' + r] = q ? [v === 'age' ? `Aged ${q[0]}` : `Income ${q[0]}`, `${pct(q[1])} ski, drawn as ${n} of ${N} people`] : ['No step', `${c.name} has ${s.rows.length} groups in this view`]; }
}
export function act(s, key) { if (key === 'age' || key === 'income') s.wish = key; else { const i = s.who.findIndex((c) => 'c' + c.id === key); if (i < 0) return; s.i = i; } plan(s); }

// where the twenty stand: on the square filled from the far left, on the snow from the fence; the way leads along the free lane behind the ranks
// on the snow they need room for skis and poles: as wide apart as the fullest row of all countries allows
const slot = (p, w) => { const q = N - 1 - p; return [[SQ + Math.floor(q / 2) * COL + (q % 2) * COL / 2, q % 2], [SN + Math.floor(p / 2) * w + (p % 2) * w / 2, p % 2]]; };
let SLOT = [], LEN = []; const LANE = 1, place = (w) => { SLOT = Array.from({ length: N }, (_, p) => slot(p, w)); LEN = SLOT.map((_, p) => way(p).reduce((a, v) => a + v, 0)); }, way = (p) => { const [a, b] = SLOT[p]; return [LANE + a[1] * RANK, b[0] - a[0], LANE + b[1] * RANK]; };
export function step(s, dt, jump) {
  s.run += dt; for (let r = 0; r < MAX; r++) { const g = r < s.rows.length ? 1 : 0; s.w[r] = jump ? g : clamp(s.w[r] + Math.sign(g - s.w[r]) * Math.min(Math.abs(g - s.w[r]), dt * 1.1)); }
  s.p.forEach((row) => row.forEach((p, i) => { const L = LEN[i], to = p.g * L; if (jump) { p.s = to; p.v = 0; return; } if (p.wait > 0) { p.wait -= dt; return; } const d = to - p.s; if (Math.abs(d) < 0.015) { p.s = to; p.v = 0; return; } const top = Math.min(SPEED, Math.sqrt(2 * 3.4 * Math.abs(d)) + 0.08); p.v = Math.min(top, Math.abs(p.v) + 4 * dt); p.s += Math.sign(d) * Math.min(Math.abs(d), p.v * dt); }));
}
export function read(s) {
  const c = s.who[s.i], v = viewOf(s), b = { age: { label: 'By age', off: v === 'age' }, income: { label: c.income ? 'By income' : 'No income data', off: !c.income || v === 'income' } }; for (const q of s.who) b['c' + q.id] = { label: q.name, off: q === c };
  const a = c.age, m = c.income, unit = m ? (UNIT_.exec(m[0][0]) || [])[1] : '', def = c.def.replace(/\s*\(100 minus never\)/, '');
  return { cells: [['all', pct(c.all)], ['youngest', pct(a[0][1])], ['oldest', pct(a[a.length - 1][1])], ['poorest', m ? pct(m[0][1]) : 'n/a'], ['richest', m ? pct(m[m.length - 1][1]) : 'n/a']],
    say: `<b>${c.name}, ${c.year}</b>: ${pct(c.all)} of people aged ${c.allNote} ski, and here that means “${def}”.`, status: v === 'income' ? `${unit ? `income in ${unit}` : 'by income'}, ${N} people a row` : c.income ? `by age, ${N} people a row` : `no income figures here for ${c.name}`, buttons: b };
}

// ---- drawing
const r1 = (v) => String(Math.round(v * 10) / 10), line = (d, t = 'lo') => (d ? `<path class="iso-line" data-tone="${t}" data-free="" d="${d}"/>` : ''), area = (d, t) => `<path class="${t > 3 ? 'iso-top' : 'iso-shade'}" data-shade="${t}" d="${d}"/>`;
const hex = (a, b, u) => '#' + [1, 3, 5].map((i) => Math.round(mix(parseInt(a.slice(i, i + 2), 16), parseInt(b.slice(i, i + 2), 16), u)).toString(16).padStart(2, '0')).join('');
// one person around the feet, in pixels. kind: stand, ski, walk; t = 0 white … 4 navy; f = phase of the step 0…7
const poses = {};
export function person(q, kind, t, f, dir, look) {
  const key = [q.toFixed(2), kind, t, f, dir, look].join(); if (poses[key]) return poses[key];
  const U = (x, y, z) => [(x - y) * 0.70711 * q, ((x + y) * 0.35355 - z * 0.86603) * q], P = (...l) => l.map((p, i) => (i ? 'L' : 'M') + r1(p[0]) + ' ' + r1(p[1])).join(''), u = t / 4;
  const body = hex('#ffffff', '#1f3a6b', u), side = hex('#dfe4ec', '#132a54', u), leg = hex('#f3f5f9', '#2d4a7f', u), edge = hex('#33415e', '#e6ecf6', u);
  const limb = (d, w, c) => `<path class="pp-l" d="${d}" stroke="${edge}" stroke-width="${r1(w * q + 1.1)}"/><path class="pp-l" d="${d}" stroke="${c}" stroke-width="${r1(w * q)}"/>`, shape = (d, c, x = '') => `<path class="pp-s" d="${d}Z" fill="${c}" stroke="${edge}"${x}/>`;
  const walk = kind === 'walk', ski = kind === 'ski', sw = walk ? Math.sin((f / 8) * Math.PI * 2) : 0, lift = walk ? Math.abs(Math.cos((f / 8) * Math.PI * 2)) * 0.03 : 0;
  // across = the direction of the shoulders, ahead = where the person looks
  const A = walk ? (a, h, z) => U(h * dir, a, z + lift) : look % 3 === 1 && !ski ? (a, h, z) => U(h, -a, z) : (a, h, z) => U(a, h, z), far = walk ? -1 : look % 3 === 1 && !ski ? 1 : -1;
  let o = `<ellipse class="pp-g" cx="${r1(0.1 * q)}" cy="${r1(0.02 * q)}" rx="${r1(0.36 * q)}" ry="${r1(0.17 * q)}"/>`;
  if (ski) for (const a of [-0.13, 0.13]) o += `<path class="pp-l" stroke="#04204b" stroke-width="${r1(0.1 * q)}" d="${P(U(a, -0.62, 0.02), U(a, 0.56, 0.02), U(a, 0.74, 0.12))}"/>`;
  const legs = [far, -far].map((e) => { const h = walk ? sw * e * 0.33 : ski ? 0.02 : 0, k = walk ? 0.06 + Math.max(0, -sw * e) * 0.1 : ski ? 0.12 : 0.01; return limb(P(A(e * 0.1, h, 0.06), A(e * 0.1, h * 0.35 + k, 0.44), A(e * 0.08, 0, 0.82)), 0.12, leg); });
  const arm = (e) => { const h = walk ? -sw * e * 0.26 : ski ? 0.2 : [0.03, 0.02, 0.16, 0.05][look % 4], z = ski ? 1.0 : walk ? 0.93 : look % 4 === 2 ? 1.08 : 0.88; return (ski ? `<path class="pp-l" stroke="#04204b" stroke-width=".8" d="${P(A(e * 0.36, 0.26, 1.06), A(e * 0.42, 0.02, 0))}"/>` : '') + limb(P(A(e * 0.23, 0, 1.36), A(e * 0.31, h * 0.35, 1.12), A(e * (look % 4 === 2 && !walk && !ski ? 0.16 : 0.31), h, z)), 0.085, e === far ? side : body); };
  const carry = walk && t > 1 ? `<path class="pp-l" stroke="#04204b" stroke-width="${r1(0.1 * q)}" d="${P(A(0.24, -0.85, 1.72), A(0.24, 0.72, 1.3))}${P(A(0.32, -0.85, 1.68), A(0.32, 0.72, 1.26))}"/>` : '';
  const hem = look % 5 === 3 && !ski ? 0.56 : 0.76, w = 0.21, T = [A(-w, 0, 1.4), A(-0.1, 0, 1.47), A(0.1, 0, 1.47), A(w, 0, 1.4), A(w * 0.92, 0, hem), A(-w * 0.92, 0, hem)], th = 0.06 * q;
  const torso = shape(P(...T), body, ` stroke-width="${r1(0.11 * q + 1.1)}"`) + `<path d="${P(...T)}Z" fill="${body}" stroke="${body}" stroke-width="${r1(0.11 * q)}" stroke-linejoin="round"/>` + `<path d="${P(A(0.02, 0, 1.44), A(w, 0, 1.4), A(w * 0.92, 0, hem), A(0.02, 0, hem))}Z" fill="${side}" fill-opacity="${t ? 0.75 : 0.9}"/>` + `<path class="pp-t" d="${P(A(0.02, 0, 1.42), A(0.02, 0, hem))}" stroke="${hex('#9ea8ba', '#8fa3c4', u)}"/>`;
  const [hx, hy] = A(0, 0.02, 1.6), R = 0.125 * q, cap = t > 1, brim = cap ? 0.05 : 0.36, hat = cap || look % 2 === 0;
  const head = `<circle class="pp-s" cx="${r1(hx)}" cy="${r1(hy)}" r="${r1(R)}" fill="#fff" stroke="${edge}"/>` + `<path class="pp-s" d="M${r1(hx - R * 1.04)} ${r1(hy - R * brim)}A${r1(R * 1.1)} ${r1(R * 1.1)} 0 0 1 ${r1(hx + R * 1.04)} ${r1(hy - R * brim)}Z" fill="${cap ? body : hat ? '#dfe4ec' : '#aeb8c8'}" stroke="${edge}"/>` + (!cap && look % 4 === 0 ? `<circle class="pp-s" cx="${r1(hx)}" cy="${r1(hy - R * 1.25)}" r="${r1(R * 0.32)}" fill="#fff" stroke="${edge}"/>` : '') + (cap ? `<path class="pp-l" stroke="#8fa3c4" stroke-width="${r1(0.045 * q)}" d="M${r1(hx - R * 0.8)} ${r1(hy + R * 0.12)}H${r1(hx + R * 0.7)}"/>` : '');
  return (poses[key] = o + legs[0] + arm(far) + legs[1] + torso + arm(-far) + head + carry);
}

// borders of the steps for the present weights: y of the back, y of the front, height
export function steps(s) { const sum = s.w.reduce((a, v) => a + ease(v), 0) || 1; let y = YB, z = HT; return s.w.map((v) => { const u = ease(v) / sum, o = { u, a: y, b: y + YT * u, z, low: z - HT * u }; y = o.b; z = o.low; return o; }); }
const words = (m, x, z, y, size, t, cls, anchor = 'start') => `<text class="${cls}" transform="${m.xz(y)} translate(${m.f(x)} ${m.f(z)}) scale(.05 -.05)" font-size="${m.f(size * 20)}" text-anchor="${anchor}">${t}</text>`;
const EDGE = (y) => XM + 0.22 * Math.sin(y * 1.9) + 0.12 * Math.sin(y * 4.3 + 1);
export function paving(m, y0, y1, z) { let d = ''; const g = 0.74; for (let i = Math.ceil(y0 / g); i * g < y1 - 0.05; i++) { const y = i * g; if (y > y0 + 0.05) d += m.poly([[0, y, z], [EDGE(y), y, z]]); } for (let i = Math.floor(y0 / g); i * g < y1; i++) { const a = Math.max(y0, i * g), b = Math.min(y1, (i + 1) * g); if (b - a < 0.05) continue; for (let x = i % 2 ? 0.6 : 1.2; x < XM - 0.3; x += 1.2) d += m.poly([[x + (rnd(i, x) - 0.5) * 0.3, a, z], [x + (rnd(i, x) - 0.5) * 0.3, b, z]]); } return d; }
function terrace(m, r, o, q, view, len) {
  const { a, b, z, low } = o, ys = Array.from({ length: 13 }, (_, i) => mix(a, b, i / 12)), rise = z - low, B = 0.0; let s = '';
  s += area(m.poly([[0, a, z], [XE, a, z], [XE, b, z], [0, b, z]], true), 4) + `<path class="pp-pave" d="${m.poly([[0, a, z], ...ys.map((y) => [EDGE(y), y, z]), [0, b, z]], true)}"/>` + line(paving(m, a, b, z), 'faint');
  // combed snow and its grain
  let comb = '', grain = ''; for (let y = Math.ceil(a / 0.3) * 0.3; y < b - 0.08; y += 0.3) comb += m.poly([[EDGE(y) + 0.35 + rnd(Math.round(y * 10), 3) * 0.7, y, z], [XE - 0.25, y, z]]); s += line(comb, 'faint');
  for (let i = 0; i < 60; i++) { const y = mix(a, b, rnd(i, r + 40)), p = m.S([mix(EDGE(y) + 0.2, XE - 0.2, rnd(i, r + 20)), y, z]); grain += `M${r1(p[0])} ${r1(p[1])}h.01`; } s += `<path class="pp-grain" d="${grain}"/>` + line(m.poly(ys.map((y) => [EDGE(y), y, z])), 'mid');
  const wave = (y, k) => 0.55 * Math.sin(y * 0.55 + k * 2.1); let tr = '', pole = ''; for (let k = 0; k < 3; k++) for (const e of [0, 0.17]) tr += m.poly(Array.from({ length: 15 }, (_, i) => { const y = mix(a + 0.12, b - 0.02, i / 14); return [20.6 + k * 1.35 + e + wave(y, k), y, z]; })); s += `<path class="pp-track" d="${tr}"/>`;
  for (const y of [mix(a, b, 0.3), mix(a, b, 0.8)]) pole += m.poly([[XE - 0.35, y, z], [XE - 0.35, y, z + 1.3]]); s += `<path class="pp-post" d="${pole}"/>`;
  // front of the step: masonry under the square, packed snow under the slope
  s += area(m.poly([[0, b, z], [XE, b, z], [XE, b, low], [0, b, low]], true), 3) + `<path class="pp-snow" d="${m.poly([[XM, b, z], [XE, b, z], [XE, b, low], [XM, b, low]], true)}"/>`;
  let wall = ''; const h = 0.43, n = Math.max(1, Math.round(rise / h)); for (let i = 1; i <= n; i++) { const v = low + (rise * i) / n; if (i < n) wall += m.poly([[0, b, v], [XM, b, v]]); for (let x = i % 2 ? 0.5 : 0.95; x < XM - 0.2; x += 0.95) wall += m.poly([[x, b, v], [x, b, v - rise / n]]); } s += line(wall, 'faint');
  let fl = ''; for (let i = 0; i < 46; i++) { const p = m.S([mix(XM + 0.2, XE - 0.2, rnd(i, r + 60)), b, mix(low + 0.1, z - 0.25, rnd(i, r + 70))]); fl += `M${r1(p[0])} ${r1(p[1])}h.01`; } s += `<path class="pp-grain" d="${fl}"/>`;
  s += line(m.poly([[0, b, z - 0.12], [XM, b, z - 0.12]]) + m.poly([[XM, b, z], [XM, b, low]]), 'mid') + line(m.poly([[0, b, low], [XE, b, low]]), 'mid') + line(m.poly([[0, a, z], [0, b, z], [0, b, low]]) + m.poly([[0, b, z], [XE, b, z]]), 'hi');
  if (q && rise > 0.6) { // boards with the name of the group and its true share
    const t = view === 'age' ? `age ${q[0]}` : q[0], size = Math.min(1.45, rise * 0.78, 11.3 / (len * 0.6)), num = Math.min(1.6, rise * 0.84), mid = (z + low) / 2 + (rise < 1.4 ? 0.05 : -0.02), board = (x0, x1, hh) => `<path class="pp-board" d="${m.poly([[x0, b, mid - hh], [x1, b, mid - hh], [x1, b, mid + hh], [x0, b, mid + hh]], true)}"/>`, half = Math.min(rise / 2 - 0.1, num * 0.55), L = t.length * size * 0.6, M = pct(q[1]).length * num * 0.6;
    s += board(0.45, 0.45 + L + 0.5, half) + board(XM + 0.75, XM + 0.75 + M + 0.5, half) + words(m, 0.7, mid - size * 0.35, b, size, t, 'pp-word') + words(m, XM + 1, mid - num * 0.36, b, num, pct(q[1]), 'pp-num');
  }
  return s;
}
// the cut on the right: snow, soil, rock
function cut(m, st) {
  const top = []; for (let y = 0; y <= YB + 1e-6; y += 0.5) top.push([y, hill(XE, y)]); for (const o of st) if (o.u > 0.002) top.push([o.a, o.z], [o.b, o.z]); const D = 0.38, S2 = 0.95, X = (y, z) => [XE, y, z], end = (z) => { let y = 0; for (let i = 1; i < top.length; i++) { const [a, p] = top[i - 1], [b, q] = top[i]; if (p >= z) y = p === q || q >= z ? b : mix(a, b, (p - z) / (p - q)); } return y; };
  const low = (d) => { const l = []; for (const [y, z] of top) l.push([y, Math.max(0, z - d)]); return l; }, band = (d0, d1) => m.poly([...low(d0).map((p) => X(...p)), ...low(d1).reverse().map((p) => X(...p))], true);
  let s = area(m.poly([...top.map((p) => X(...p)), X(YE, 0), X(0, 0)], true), 1), rock = '', dots = ''; const lay = (y, k) => k * 0.72 + 0.25 * Math.sin(y / 3.1 + 0.8) + y * 0.07 - 1.4;
  for (let k = 0; k < 24; k++) { let run = []; const fl = () => { if (run.length > 1) rock += m.poly(run); run = []; }; for (let y = 0; y <= YE; y += 0.4) { const z = lay(y, k), i = top.findLastIndex ? top.findLastIndex((p) => p[0] <= y) : top.reduce((q, p, j) => (p[0] <= y ? j : q), 0), a = top[i], b = top[Math.min(top.length - 1, i + 1)], h = b[0] > a[0] ? mix(a[1], b[1], (y - a[0]) / (b[0] - a[0])) : a[1]; if (z > 0.06 && z < h - S2 - 0.06) { run.push(X(y, z)); if (k % 3 === 0 && Math.round(y / 0.4) % 4 === (k % 2 ? 0 : 2) && lay(y, k + 1) < h - S2) rock += m.poly([X(y, z), X(y, lay(y, k + 1))]); if (k % 3 === 1) { const p = m.S(X(y, z + 0.18 + 0.36 * rnd(k, y))); if (z + 0.6 < h - S2) dots += `M${r1(p[0])} ${r1(p[1])}h.01`; } } else fl(); } fl(); }
  for (let i = 0; i < 90; i++) { const y = rnd(i, 7) * YE, j = top.reduce((q, p, n) => (p[0] <= y ? n : q), 0), h = top[j][1], z = h - D - 0.1 - rnd(i, 8) * 0.4; if (z > 0.1 && y < YE - 0.1 && j >= Math.round(YB / 0.5)) { const p = m.S(X(y, z)); dots += `M${r1(p[0])} ${r1(p[1])}h.01`; } }
  s += line(rock, 'lo') + `<path class="pp-soil" d="${band(D, S2)}"/>` + `<path class="pp-grain2" d="${dots}"/>` + line(m.poly(low(S2).map((p) => X(...p))), 'mid') + `<path class="pp-white" d="${band(0, D)}"/>` + line(m.poly(low(D).map((p) => X(...p))), 'mid');
  return s + line(m.poly([X(0, 0), ...top.map((p) => X(...p)), X(YE, 0)], true), 'hi');
}
const RAIL = (m, y0, y1, z) => { let d = '', e = ''; const n = 3; for (let i = 0; i <= n; i++) { const y = mix(y0, y1, i / n); d += m.poly([[XM, y, z], [XM, y, z + 0.95]]); } for (const h of [0.3, 0.6, 0.9]) e += m.poly([[XM, y0, z + h], [XM, y1, z + h]]); return `<path class="pp-net" d="${e}"/><path class="pp-post" d="${d}"/>`; };

export function draw(m, s) {
  const st = steps(s), view = viewOf(s), key = `${s.i}${view}${s.w.map((v) => v.toFixed(3))}`, q = m.g.k * m.s;
  if (s.drawn !== key) { s.drawn = key; m.attr('root', 'data-income', s.who[s.i].income ? 'yes' : 'no'); m.html('cut', cut(m, st)); const len = Math.max(...s.rows.map((q) => q[0].length)) + (view === 'age' ? 4 : 0); st.forEach((o, r) => m.html(`t${r}`, o.u > 0.004 ? terrace(m, r, o, s.rows[r], view, len) : '')); s.moved = true; }
  st.forEach((o, r) => {
    if (o.u < 0.004) { for (let j = 0; j <= N; j++) m.html(`q${r}_${j}`, ''); return; }
    const deep = clamp((o.b - o.a - 3.7) / 0.9), y2 = o.b - mix(0.8, FRONT, deep), y1 = y2 - mix(0.76, RANK, deep), list = s.p[r].map((p, i) => {
      const [a, b] = SLOT[i], w = way(i), yy = (k) => (k ? y2 : y1), lane = y1 - LANE, L = LEN[i], look = Math.floor(rnd(i + r * 31, 5) * 60); let x, y, dir = p.g ? 1 : -1;
      if (p.s <= w[0]) { x = a[0]; y = mix(yy(a[1]), lane, p.s / w[0]); } else if (p.s < w[0] + w[1]) { x = a[0] + p.s - w[0]; y = lane; } else { x = b[0]; y = mix(lane, yy(b[1]), (p.s - w[0] - w[1]) / w[2]); }
      const on = p.s >= L - 0.001, off = p.s <= 0.001, t = on ? 4 : off ? 0 : Math.round(4 * clamp((x - XM + 1) / 2)), kind = on ? 'ski' : off ? 'stand' : 'walk';
      return { x, y, svg: person(q, kind, t, kind === 'walk' ? Math.floor(p.s / 0.17) % 8 : 0, dir, look), k: x > XM && y > y1 - 0.3 ? 2 : 0 };
    }); list.push({ x: XM, y: 0, k: 1, svg: null }); list.sort((a, b) => a.k - b.k || a.y - b.y || a.x - b.x);
    list.forEach((p, j) => { const n = `q${r}_${j}`; if (p.svg === null) { m.move(n, [0, 0, 0]); m.html(n, RAIL(m, y1 - 0.35, o.b - 0.12, o.z)); } else { m.html(n, p.svg); const v = m.S([p.x, p.y, o.z]); m.attr(n, 'transform', `translate(${v[0].toFixed(1)} ${v[1].toFixed(1)})`); } }); m.attr(`q${r}`, 'opacity', m.f(ease(clamp(s.w[r] * 2 - 1))));
  });
  // the lift: hangers go up on one side of the rope and come back on the other; water in the fountain
  const len = LIFT.y0 - LIFT.y1, n = 5, ph = ((s.run * 0.7) / len) % (2 / n); let up = '', dn = ''; for (let i = 0; i < n; i++) { const u = ((i * 2) / n + ph) % 2, back = u > 1, k = back ? 2 - u : u, y = mix(LIFT.y0, LIFT.y1, k), x = LIFT.x + (back ? 0.55 : -0.55), z = rope(k), g = z - 1.9; const d = m.poly([[x, y, z], [x, y + 0.12, z - 0.5], [x, y + 0.12, g]]), p = m.S([x, y + 0.12, g]); const e = `<path class="pp-hang" d="${d}"/><ellipse class="pp-disc" cx="${r1(p[0])}" cy="${r1(p[1])}" rx="${r1(0.2 * q)}" ry="${r1(0.11 * q)}"/>`; if (back) dn += e; else up += e; }
  m.html('hangA', up); m.html('hangB', dn); m.attr('jet', 'stroke-dashoffset', (-(s.run * 9) % 60).toFixed(1));
}
export const rope = (k) => mix(hill(LIFT.x, LIFT.y0), hill(LIFT.x, LIFT.y1), k) + LIFT.h + 0.12;
