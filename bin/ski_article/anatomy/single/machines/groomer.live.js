// Winch groomer cut open: what moves and what is said. Used by the build (first picture) and by the page.
// Metres. The machine stands still and drives towards +x, the ground runs under it towards -x. z = 0 is the finished snow; everything nearer than y = YC is cut away.
export const Z0 = 1.3, X0 = -2.7, X1 = 10.9, Y0 = -3.15, YC = 1.7; // block of piste: top, ends, back, cut
export const TW = [[-2.105, -0.457], [0.457, YC]], PITCH = 0.262, STRAPS = 7; // the two tracks (the near one is cut), distance of the crossbars, rubber belts
export const WHEELS = [3.11, 3.8, 4.49, 5.18], SPR = [2.42, 0.53, 0.33], IDL = [5.93, 0.47, 0.37], WR = 0.33, WZ = 0.4; // road wheels, sprocket, front wheel
export const DRUM = [3.72, 2.5], HEAD = [7.72, 2.5], ANCHOR = [11.85, 1.05], ROT = 1.4, RT = 0.25; // winch drum, head of the arm, anchor eye, tiller shaft
export const BOARD = { x0: 7.5, x1: 12.1, y: -3.3, z0: 1.9, z1: 4.75 };
const SLOW = 0.5, PASS = 25, START = 8.44, WIDTH = 5.5, OVER = 0.5; // the picture runs at half speed; metres of a pass; tiller width and overlap
const M = 13.49, G = 9.81, AREA = 2 * 1.648 * 3.6, COH = 2, TANF = 0.4, ROPE = 45, ENGINE = 382; // t; m²; kN/m² and friction of pressed snow (assumed); kN; kW
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), mix = (a, b, u) => a + (b - a) * u, sm = (t, a, b) => { const u = clamp((t - a) / (b - a)); return u * u * (3 - 2 * u); }, F = (v) => Math.round(v * 100) / 100, PI = Math.PI;
const fmt = (v, d = 0) => v.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d }), rnd = (i, k = 1) => { const v = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return v - Math.floor(v); };

export const CONTROLS = [
  { type: 'range', key: 'slope', label: 'slope', min: 0, max: 45, step: 1, value: 35 },
  { type: 'range', key: 'speed', label: 'speed', min: 2, max: 14, step: 0.5, value: 8 },
  { type: 'range', key: 'depth', label: 'tiller depth', min: 2, max: 12, step: 1, value: 6 },
  { type: 'button', key: 'pass', label: 'Run one pass' },
];
export const format = (key, v) => (key === 'slope' ? `${fmt(v)}°` : key === 'speed' ? `${fmt(v, 1)} km/h` : `${fmt(v)} cm`);
export const PARTS = {
  loose: ['Loose snow', 'what the skiers leave behind: bumps, heaps and hollows'],
  pile: ['Snow in front of the blade', 'rolls over itself and fills the hollows'],
  blade: ['Blade', '1.23 m high, with folding wings. Cylinders lift, tilt and turn it'],
  push: ['Push frame and cylinders', 'carry the blade and move it'],
  track: ['Track', '1.65 m wide, drawn cut. Metal crossbars on seven rubber belts press the snow. As drawn, 13.5 tonnes stand on 11.9 m² of track: about 11 kilopascals'],
  wheel: ['Road wheels', 'they roll on the rubber belts and spread the weight'],
  sprocket: ['Sprocket', 'an oil motor on each side turns it. Two motors, so the machine can turn on the spot'],
  engine: ['Diesel engine', 'six cylinders, 11.8 litres, 382 kilowatts'],
  pump: ['Hydraulic pumps', 'the engine turns pumps, and oil carries the power to tracks, tiller and winch'],
  hose: ['Oil lines', 'lead to the motors of the tracks and of the tiller'],
  exhaust: ['Exhaust', 'leaves above the roof, so that the driver keeps clean air'],
  fan: ['Cooler and fan', 'keep oil and engine from getting too hot'],
  cab: ['Cab', 'heated, and strong enough to protect the driver if the machine rolls over'],
  driver: ['Driver', 'steers with one hand and moves the blade with a joystick in the other'],
  gps: ['Antenna', 'satellites give the height of the machine. Minus the height of the bare ground, that is the depth of snow'],
  drum: ['Winch drum', 'holds 1,050 m of steel rope, 11 mm thick'],
  arm: ['Winch arm', 'turns, and leads the rope over the cab'],
  rope: ['Rope', 'breaks at 135 kilonewtons. The winch never pulls with more than 45'],
  anchor: ['Anchor', 'in reality up to 1,000 m up the slope'],
  tiller: ['Tiller shaft', 'a turning shaft with teeth. It breaks the snow into finer grains, which bond better'],
  cover: ['Tiller cover', 'cut open. The snow is thrown round inside it'],
  comb: ['Finisher', 'a flexible comb that presses the snow and draws the grooves'],
  cord: ['Corduroy', 'the finished piste. Now it should rest for at least about 8 hours'],
  milled: ['Milled layer', 'fine, even grains, as deep as the tiller reaches'],
  base: ['Old snow', 'layers of earlier nights, pressed hard'],
  soil: ['Ground', 'its height is known from a map made without snow'],
  board: ['Board', 'dark arrow: the slope pulls back. Grey: the snow holds. White: the winch adds the rest'],
  person: ['A person', '1.75 m tall, for scale'],
};

// --- ground and snow. u = place on the ground, x = place at the machine, u = x + s.run
export const soil = (u) => -0.62 + 0.09 * Math.sin(0.55 * u + 0.6) + 0.045 * Math.sin(1.63 * u);
const rough = (u, y) => 0.15 + 0.13 * Math.sin(2.0 * u + 0.9 * Math.sin(1.1 * y)) * Math.sin(1.75 * y + 0.6 + 0.6 * Math.sin(0.8 * u)) + 0.035 * Math.sin(4.3 * u + 1.7 * y) * Math.sin(3.7 * y - u);
export const bladeX = (y) => 8.05 + Math.max(0, Math.abs(y) - 1.25) * 0.857;
const pileH = (d) => (d < 0 ? 0 : 0.47 * Math.exp(-((d / 0.62) ** 2)));
const heap = (s) => s.work * clamp((s.run - s.from) / 1.6 + (s.steady ? 1 : 0));
const cutAt = (s, x, tx) => s.steady || x + s.run >= s.from + tx; // has the tool at tx worked the snow that is now at x?
function top(s, x, y) { // height of the snow in front of the blade, everywhere outside the tools
  const u = x + s.run, d = x - bladeX(y), side = 1 - sm(Math.abs(y), 1.95, 2.6); let h = rough(u, y);
  if (side > 0 && d >= 0) h += side * pileH(d) * heap(s) * (0.86 + 0.14 * Math.sin(3 * y + u)); return h;
}
function section(s, x) { // height of the snow in the cut face
  const u = x + s.run; if (x >= START) return top(s, x, YC); const old = rough(u, YC);
  if (x > 6.15) return cutAt(s, x, START) ? 0.012 * Math.sin(u * 9) + 0.02 : old;
  const press = (x > 2.75 ? Math.min(old, -0.035) : old * 0.25 - 0.02); // behind the tracks
  if (x > ROT) return cutAt(s, x, START) ? -0.035 : press; return cutAt(s, x, ROT) ? 0 : press;
}

// --- the loop of the track: hull of all wheels, walked by length, against the clock seen from the near side
const circle = ([x, z, r]) => Array.from({ length: 40 }, (_, i) => [x + (r + 0.025) * Math.cos((i * PI) / 20), z + (r + 0.025) * Math.sin((i * PI) / 20)]);
export const LOOP = (() => {
  const p = [...WHEELS.map((x) => [x, WZ, WR]), SPR, IDL].flatMap(circle).sort((a, b) => a[0] - b[0] || a[1] - b[1]), turn = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]), half = (l) => { const h = []; for (const q of l) { while (h.length > 1 && turn(h[h.length - 2], h[h.length - 1], q) <= 0) h.pop(); h.push(q); } h.pop(); return h; };
  const h = [...half(p), ...half([...p].reverse())], L = [0]; h.forEach((q, i) => { const n = h[(i + 1) % h.length]; L.push(L[i] + Math.hypot(n[0] - q[0], n[1] - q[1])); }); return { h, L, len: L[L.length - 1] };
})();
const NB = Math.round(LOOP.len / PITCH), STEP = LOOP.len / NB;
export function onLoop(q) { const { h, L, len } = LOOP; q = ((q % len) + len) % len; let i = 0; while (L[i + 1] < q) i++; const a = h[i], b = h[(i + 1) % h.length], d = L[i + 1] - L[i] || 1, u = (q - L[i]) / d, t = [(b[0] - a[0]) / d, (b[1] - a[1]) / d], x = a[0] + (b[0] - a[0]) * u, up = t[0] < -0.9 && a[1] > 0.6, sag = up ? 0.035 * Math.sin(PI * clamp((x - SPR[0]) / (IDL[0] - SPR[0]))) : 0; return { x, z: a[1] + (b[1] - a[1]) * u - sag, t, n: [t[1], -t[0]] }; }

export function init(args) { return { set: { slope: 35, speed: 8, depth: 6 }, slope: 35, speed: 8, depth: 6, run: 3.1, turn: 0.6, oil: 0, clock: 0, mode: 'steady', steady: true, from: 0, work: 1, t: 0, v: 8 }; }
export function act(s, key, still) {
  if (key !== 'pass') return; if (s.mode === 'pass' || s.mode === 'down') { s.mode = 'up'; s.t = 0; if (still) { s.mode = 'rest'; s.work = 0; } return; }
  s.steady = false; s.from = s.run + 0.001; s.mode = 'down'; s.t = 0; s.work = 0; s.v = 0; if (still) { s.run += 7.5; s.work = 1; s.mode = 'pass'; } // without motion: one look into the middle of the pass, the second press ends it
}
export function step(s, dt, jump) {
  const k = jump ? 1 : 1 - Math.exp(-dt * 6); for (const c of ['slope', 'speed', 'depth']) { s[c] += (s.set[c] - s[c]) * k; if (Math.abs(s[c] - s.set[c]) < 0.01) s[c] = s.set[c]; }
  s.t += dt; s.clock += dt; let go = 0;
  if (s.mode === 'steady') go = 1; else if (s.mode === 'down') { s.work = sm(s.t, 0.2, 1.3); if (s.t > 1.4) { s.mode = 'pass'; s.t = 0; } } else if (s.mode === 'pass') { go = sm(s.t, 0, 1); if (s.run - s.from >= PASS) { s.mode = 'up'; s.t = 0; } } else if (s.mode === 'up') { s.work = Math.min(s.work, 1 - sm(s.t, 0.5, 1.6)); if (s.t > 1.7) s.mode = 'rest'; }
  s.v += ((go ? s.speed * go : 0) - s.v) * (jump ? 1 : 1 - Math.exp(-dt * 5)); if (!go && s.v < 0.05) s.v = 0; s.run += (s.v / 3.6) * SLOW * dt; s.turn += dt * (s.mode === 'rest' ? 0 : 3.4) * Math.max(s.work, 0.15); s.oil += dt * (s.v > 0.1 ? 14 + s.v * 2 : 3);
}
export function forces(slope) { const a = (slope * PI) / 180, w = M * G, ask = w * Math.sin(a), hold = AREA * COH + w * Math.cos(a) * TANF, need = Math.max(0, ask - hold); return { w, ask, hold, need, winch: Math.min(ROPE, need) }; }
const depthNow = (s) => -soil(4.3 + s.run);
export function read(s) {
  const f = forces(s.set.slope), v = s.set.speed, ha = ((WIDTH - OVER) * v * 1000) / 10000, lift = (f.ask * v) / 3.6, on = s.mode === 'pass' || s.mode === 'down', done = Math.min(PASS, s.run - s.from);
  const a = `At ${fmt(v, v % 1 ? 1 : 0)} km/h the machine finishes <b>${fmt(ha, 1)} hectares an hour</b>, turns not counted${v > 9 ? ', but the snow is pressed less and stays uneven' : ''}. `;
  const b = s.set.slope === 0 ? 'On the flat nothing pulls it back.' : lift > ENGINE * 0.8 ? `Carrying its own weight up this slope so fast would take ${fmt(lift)} kilowatts, nearly all of the engine’s ${ENGINE}. In reality it goes slower.` : f.need > 0 ? `Here the snow would give way under the tracks. <b>The winch adds ${fmt(f.need)} kN</b> of the ${ROPE} it can pull, and the snow stays whole.` : f.ask > f.hold * 0.8 ? 'The tracks just hold. A little steeper, and they would dig themselves in without the rope.' : 'The tracks hold with ease, and the rope only has to be kept tight.';
  return { cells: [['piste per hour, without turns', `${fmt(ha, 1)} ha`], ['slope pulls with', `${fmt(f.ask)} kN`], ['snow can hold', `${fmt(f.hold)} kN`], ['winch must add', `${fmt(f.need)} kN`]], say: a + b,
    status: on ? `${fmt(Math.max(0, done))} of ${PASS} m · snow under the machine ${fmt(Math.round(depthNow(s) * 100))} cm` : s.mode === 'rest' || s.mode === 'up' ? 'pass done, blade and tiller are up' : `snow under the machine ${fmt(Math.round(depthNow(s) * 100))} cm`,
    buttons: { pass: { label: on ? 'Stop' : 'Run one pass' } } };
}

// --- drawing helpers: solids from a few facets, in the four tones of the house
const shade = (m, n) => { const t = m.g.tone(n); return t === 4 ? 'class="iso-top"' : `class="iso-shade" data-shade="${t}"`; };
const kit = (m) => { // points with z above the finished snow
  const S = (p) => m.S([p[0], p[1], p[2] + Z0]), P = (l, c = true) => m.g.path(l.map(S), c), face = (l, n) => `<path ${shade(m, n)} d="${P(l)}"/>`, line = (d, t = 'mid') => (d ? `<path class="iso-line" data-tone="${t}" d="${d}"/>` : ''), fill = (d, c, t) => (d ? `<path class="ln ${c}${t ? ' t-' + t : ''}" d="${d}"/>` : '');
  const sees = (n) => m.g.dot(n, m.g.V) > 1e-6, sec = (l, c = true) => P(l.map(([x, z]) => [x, YC, z]), c);
  // round bar between two points, flat on the paper: body, dark lower side, outline
  const rod = (a, b, r, t = 'mid') => { const p = S(a), q = S(b), R = r * m.s * m.g.k, l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1; let n = [-(q[1] - p[1]) / l, (q[0] - p[0]) / l]; if (n[1] < 0 || (Math.abs(n[1]) < 0.02 && n[0] < 0)) n = [-n[0], -n[1]]; const o = (c, h) => [c[0] + n[0] * h * R, c[1] + n[1] * h * R]; const dir = [(q[0] - p[0]) / l * R * 0.45, (q[1] - p[1]) / l * R * 0.45], add = (c, e) => [c[0] + dir[0] * e, c[1] + dir[1] * e];
    const all = [o(p, 1), add(p, -1.0), o(p, -1), o(q, -1), add(q, 1), o(q, 1)]; return `<path class="iso-top" d="${m.g.path(all, true)}"/><path class="iso-shade" data-shade="0" d="${m.g.path([o(p, 1), o(p, 0.25), o(q, 0.25), o(q, 1)], true)}"/><path class="iso-shade" data-shade="2" d="${m.g.path([o(p, 0.25), o(p, -0.3), o(q, -0.3), o(q, 0.25)], true)}"/>` + line(m.g.path(all, true), t); };
  const cyl = (a, b, r, u = 0.55, t = 'mid') => { const c = a.map((v, i) => mix(v, b[i], u)); return rod(c, b, r * 0.5, t) + rod(a, c, r, t); }; // hydraulic cylinder
  return { S, P, face, line, fill, sees, sec, rod, cyl };
};
// one crossbar at loop place q
function bar(m, k, q, y0, y1) {
  const { x, z, t, n } = onLoop(q), pt = (a, h) => [x + t[0] * a + n[0] * h, z + t[1] * a + n[1] * h], A = pt(-0.055, 0.015), B = pt(-0.018, 0.125), C = pt(0.018, 0.125), D = pt(0.055, 0.015); let o = '', ln = '';
  if (k.sees([-n[0], 0, -n[1]])) { const l = [[A[0], y0, A[1]], [A[0], y1, A[1]], [D[0], y1, D[1]], [D[0], y0, D[1]]]; o += k.face(l, [-n[0], 0, -n[1]]); ln += k.P(l); }
  for (const [p, r] of [[A, B], [B, C], [C, D]]) { const no = [-(p[1] - r[1]), 0, -(r[0] - p[0])], nn = m.g.dot([no[0], 0, no[2]], [n[0], 0, n[1]]) < 0 ? [-no[0], 0, -no[2]] : no; if (!k.sees(nn)) continue; o += k.face([[p[0], y0, p[1]], [p[0], y1, p[1]], [r[0], y1, r[1]], [r[0], y0, r[1]]], nn); ln += k.P([[r[0], y0, r[1]], [r[0], y1, r[1]]], false) + k.P([[p[0], y0, p[1]], [p[0], y1, p[1]]], false); }
  return o + k.line(ln, 'mid') + `<path class="ln metal" d="${k.P([A, B, C, D].map((p) => [p[0], y1, p[1]]))}"/>`;
}
// which side of the loop: true = seen from outside (above, front), false = rear and below
const outer = (q) => { const { n } = onLoop(q); return n[0] * 0.612 + n[1] * 0.5 > 0.02; };
// rubber belts, still: strips along the loop between the crossbars
export function belts(m, [y0, y1], full, out) { const k = kit(m), w = 0.12, gap = 1.648 / STRAPS; let o = '', ln = ''; const N = 90;
  for (let j = 0; j < STRAPS; j++) { const a = full + gap * (j + 0.5) - w / 2, b = Math.min(y1, a + w); if (a > y1 - 0.02) continue; const tone = ['', '', '', '', '']; let e0 = [], e1 = []; const flush = () => { if (e0.length > 1) ln += k.P(e0, false) + k.P(e1, false); e0 = []; e1 = []; };
    for (let i = 0; i < N; i++) { const q0 = (LOOP.len * i) / N, q1 = (LOOP.len * (i + 1)) / N; if (outer((q0 + q1) / 2) !== out) { flush(); continue; } const p = onLoop(q0 + 1e-4), r = onLoop(q1 - 1e-4), nn = onLoop((q0 + q1) / 2).n, s = out ? 1 : -1; tone[Math.min(3, Math.max(0, m.g.tone([nn[0] * s, 0, nn[1] * s]) - 1))] += k.P([[p.x, a, p.z], [p.x, b, p.z], [r.x, b, r.z], [r.x, a, r.z]]); if (!e0.length) { e0.push([p.x, a, p.z]); e1.push([p.x, b, p.z]); } e0.push([r.x, a, r.z]); e1.push([r.x, b, r.z]); } flush();
    o += tone.map((d, i) => (d ? `<path class="gr-rub${i}" d="${d}"/>` : '')).join(''); }
  return o + k.line(ln, 'mid'); }

function tracks(m, s, k) {
  const phase = (s.run % STEP); let low = '', up = '', far = '', cut = ''; const L = [];
  for (let i = 0; i < NB; i++) { const q = i * STEP - phase, c = onLoop(q); L.push([q, c.x * 0.612 + c.z * 0.5, outer(q), c]); } L.sort((a, b) => a[1] - b[1]);
  for (const [q, , o, c] of L) { const b = bar(m, k, q, ...TW[1]); if (o) up += b; else low += b; if (c.z < 0.35) cut += `<path class="ln metal" d="${k.sec([[-0.055, 0.015], [-0.018, 0.125], [0.018, 0.125], [0.055, 0.015]].map(([a, h]) => [c.x + c.t[0] * a + c.n[0] * h, c.z + c.t[1] * a + c.n[1] * h]))}"/>`; if (o && (c.x > 5.6 || c.x < 2.6)) far += bar(m, k, q, ...TW[0]); else if (c.x < 2.6) far += bar(m, k, q, ...TW[0]); }
  m.html('trlow', low); m.html('trup', up); m.html('trfar', far);
  // wheels: the holes in the discs turn with the belt
  const hole = (x, z, r, n, a, r0, r1, y) => { let d = ''; for (let i = 0; i < n; i++) { const t = a + (i * 2 * PI) / n, h = (0.62 * PI) / n; d += k.P([[t - h, r0], [t + h, r0], [t + h * 1.15, r1], [t - h * 1.15, r1]].map(([w, q]) => [x + q * Math.cos(w), y, z + q * Math.sin(w)])); } return d; };
  const a = -s.run / WR; m.attr('spokes', 'd', WHEELS.map((x, i) => hole(x, WZ, WR, 5, a + i, 0.1, 0.2, WY)).join('') + hole(IDL[0], IDL[1], IDL[2], 6, (-s.run / IDL[2]), 0.12, 0.25, WY)); 
  const b = -s.run / SPR[2]; let teeth = ''; for (let i = 0; i < 12; i++) { const t = b + (i * PI) / 6, c = (w, r) => [SPR[0] + r * Math.cos(w), WY, SPR[1] + r * Math.sin(w)]; teeth += (i ? 'L' : 'M') + k.P([c(t - 0.16, 0.27), c(t - 0.07, 0.35), c(t + 0.07, 0.35), c(t + 0.16, 0.27)], false).slice(1); } m.attr('teeth', 'd', teeth + 'Z'); m.attr('bolts', 'd', hole(SPR[0], SPR[1], SPR[2], 6, b, 0.13, 0.18, WY + 0.05));
  return cut;
}
export const WY = 1.6; // near face of the wheels

// snow: top behind the machine, front heap, cut face, end face
const LEVELS = [0.05, 0.1, 0.15, 0.2, 0.26, 0.33, 0.41, 0.5];
function field(m, s, k, xs, ys, clipX, h) { // the rough snow, fixed to the ground: soft tones and height lines every few centimetres
  const tone = Array(9).fill(''); let iso = ''; const du = 0.2, i0 = Math.floor((xs[0] + s.run) / du), i1 = Math.ceil((xs[1] + s.run) / du), n = Math.max(2, Math.round((ys[1] - ys[0]) / 0.2)), dy = (ys[1] - ys[0]) / n;
  const row = (y) => { const l = Math.max(xs[0], clipX ? clipX(y) : -99), o = []; for (let i = i0; i <= i1; i++) { const x = clamp(i * du - s.run, l, xs[1]); o.push([x, y, h(x, y)]); } return o; }; let A = row(ys[0]);
  for (let j = 0; j < n; j++) { const B = row(ys[0] + (j + 1) * dy); for (let i = 1; i < A.length; i++) { const p = [A[i - 1], A[i], B[i], B[i - 1]]; if (p[1][0] - p[0][0] < 1e-3 && p[2][0] - p[3][0] < 1e-3) continue; const wx = Math.max(0.04, (p[1][0] - p[0][0] + p[2][0] - p[3][0]) / 2), gx = clamp((p[1][2] + p[2][2] - p[0][2] - p[3][2]) / 2 / wx, -1, 1), gy = (p[2][2] + p[3][2] - p[0][2] - p[1][2]) / 2 / dy, lum = -gx * 0.25 + gy * 0.95; // light from the back left
      tone[Math.round(clamp(5.5 - lum * 15, 0, 8))] += k.P(p);
      for (const [a, b, c] of [[p[0], p[1], p[2]], [p[0], p[2], p[3]]]) { const lo = Math.min(a[2], b[2], c[2]), hi = Math.max(a[2], b[2], c[2]); for (const L of LEVELS) { if (L <= lo || L >= hi) continue; const q = []; for (const [u, v] of [[a, b], [b, c], [c, a]]) if ((u[2] < L) !== (v[2] < L)) { const w = (L - u[2]) / (v[2] - u[2]); q.push([mix(u[0], v[0], w), mix(u[1], v[1], w), L]); } if (q.length === 2) iso += k.P(q, false); } } } A = B; }
  return tone.map((d, i) => (d ? `<path class="gr-sn${i}" d="${d}"/>` : '')).join('') + k.line(iso, 'lo');
}
const FAR = 9.05; // beyond the far end of the blade the snow is drawn before the blade up to here
const tracksOnly = (s) => (x, y) => { const a = Math.abs(y), h = rough(x + s.run, y); return a > 0.457 && a < 2.105 ? h * 0.25 - 0.02 : h * (a < 0.457 ? 0.6 : 1); };
function snow(m, s, k) {
  const look = `${F(s.run * 10)}|${F(s.work * 10)}|${F(s.depth)}|${s.from}|${s.steady}`; if (look === s.snowLook) return; s.snowLook = look; // standing still costs nothing
  const wide = -2.74, xs = clamp(s.from + ROT - s.run, X0, 1.2), done = s.steady ? X0 : xs; let o = '';
  // the strip that is finished: grooves along the way
  o += `<path class="iso-top" d="${k.P([[X0, Y0, 0], [8.6, Y0, 0], [8.6, YC, 0], [X0, YC, 0]])}"/><path class="gr-under" d="${k.P([[1.2, -2.2, 0], [6.75, -2.2, 0], [6.75, YC, 0], [1.2, YC, 0]])}"/>`;
  { let e = ''; for (let i = 0; i < 24; i++) { const y = -2.2 + i * 0.165, w = 0.35 + 0.5 * rnd(i, 71), P0 = 2.1, x = 8.3 - ((((rnd(i, 72) * P0 + s.run) % P0) + P0) % P0); e += k.P([[Math.max(6.5, x - w), y, 0], [Math.max(6.5, x), y, 0]], false); } o += k.line(e, 'lo'); } // streaks the blade leaves
  o += field(m, s, k, [X0, FAR], [Y0, wide], null, (x, y) => rough(x + s.run, y)) + field(m, s, k, [6.2, FAR], [wide, -2.3], null, (x, y) => top(s, x, y));
  if (done > X0 + 0.01) { o += field(m, s, k, [X0, done], [wide, YC], null, tracksOnly(s)); let d = ''; const g = 0.262, i0 = Math.ceil((X0 + s.run) / g); for (let i = i0; i * g - s.run < done; i++) { const x = i * g - s.run; d += k.P([[x, -2.1, 0.01], [x, -0.46, 0.01]], false) + k.P([[x, 0.46, 0.01], [x, YC, 0.01]], false); } o += k.line(d, 'mid'); }
  { const l = []; for (let i = 0; i <= 60; i++) { const x = X0 + ((FAR - X0) * i) / 60; l.push([x, Y0, rough(x + s.run, Y0)]); } const e = []; for (let i = 0; i <= 20; i++) { const y = Y0 + ((YC - Y0) * i) / 20; e.push([X0, y, y < wide ? rough(X0 + s.run, y) : done > X0 + 0.01 ? tracksOnly(s)(X0, y) : 0]); } o += k.line(k.P(l, false) + k.P(e, false), 'hi'); }
  m.html('back', o);
  let d = '', f = ''; if (done < 1.19) { for (let y = wide + 0.05, i = 0; y < YC; y += 0.1, i++) { d += k.P([[done, y, 0], [1.2, y, 0]], false); if (i % 1 === 0) f += k.P([[done, y, 0], [1.2, y, 0], [1.2, y + 0.042, 0], [done, y + 0.042, 0]]); } }
  m.attr('cord1', 'd', f || 'M0 0'); m.attr('cord2', 'd', d || 'M0 0');
  let c = ''; const sp = 0.31, j0 = Math.floor((X0 + s.run) / sp); for (let i = j0; i * sp - s.run < 0; i++) { const x = i * sp - s.run, y = wide + 0.1 + rnd(i) * (YC - wide - 0.2); if (x > done && x > X0 + 0.05) c += k.P([[x, y, 0.02], [x - 0.03, y, 0.02]], false); } m.attr('crumb', 'd', c || 'M0 0');
  // the heap and the bumps in front
  const h = (x, y) => top(s, x, y); let fr = field(m, s, k, [8.05, X1], [Y0, YC], (y) => (y < -2.301 ? FAR : bladeX(y)), h); // lumps rolling down the heap
  let lumps = ''; const H = heap(s); if (H > 0.3) for (let i = 0; i < 16; i++) { const y = -2.1 + rnd(i, 3) * 3.7, u = (rnd(i, 5) + s.run * (0.55 + 0.3 * rnd(i, 6))) % 1, dd = 0.12 + u * 0.95, x = bladeX(y) + dd, r = (0.035 + 0.05 * rnd(i, 7)) * Math.sin(PI * clamp(u, 0.02, 0.98)) ** 0.5, z = h(x, y) + r * 0.6, a = -s.run * 5 + i, p = [0, 1, 2, 3, 4].map((q) => { const w = a + (q * 2 * PI) / 5, rr = r * (0.8 + 0.35 * rnd(i * 7 + q)); return [x + rr * Math.cos(w), y - rr * Math.cos(w) * 0.6, z + rr * Math.sin(w)]; }); lumps += `<path class="ln gr-lump" d="${k.P(p)}"/>`; }
  m.html('front', fr); m.html('lumps', lumps);
  let r0 = [], bl = []; for (let i = 0; i <= 24; i++) { const y = Y0 + ((YC - Y0) * i) / 24; r0.push([X1, y, h(X1, y)]); } { const l = []; for (let i = 0; i <= 14; i++) { const x = FAR + ((X1 - FAR) * i) / 14; l.push([x, Y0, h(x, Y0)]); } m.attr('rim', 'd', k.P(r0, false) + k.P(l, false)); }
  // cut faces: long side and end
  const line = [], n = 150; for (let i = 0; i <= n; i++) { const x = X0 + ((X1 - X0) * i) / n; line.push([x, section(s, x)]); if (Math.abs(x - START) < 0.05) line.push([START, section(s, START + 1e-4)]); } line.sort((a, b) => a[0] - b[0]);
  const gr = []; for (let i = 0; i <= 50; i++) { const x = X0 + ((X1 - X0) * i) / 50; gr.push([x, soil(x + s.run)]); }
  const lay = (fr) => k.sec(gr.map(([x, z]) => [x, z * fr - 0.035 * Math.sin((x + s.run) * 1.1 + fr * 9) * (1 - fr)]), false);
  let hat = '', dots = '', big = '', stones = ''; const dz = 0.17, a0 = Math.floor((X0 - Z0 + s.run) / dz); for (let i = a0; i * dz - s.run < X1; i++) { const x = i * dz - s.run; let t = Z0 + soil(x + 0.7 + s.run); for (let q = 0; q < 3; q++) t = Z0 + soil(x + t + s.run); const t0 = Math.max(0, X0 - x), t1 = Math.min(t, X1 - x); if (t1 - t0 > 0.03) hat += k.sec([[x + t0, -Z0 + t0], [x + t1, -Z0 + t1]], false); }
  for (let i = Math.floor((X0 + s.run) / 0.8); i * 0.8 - s.run < X1; i++) { const u = (i + 0.2 + 0.6 * rnd(i, 21)) * 0.8, x = u - s.run, r = 0.05 + 0.07 * rnd(i, 22), z = soil(u) - 0.14 - 0.35 * rnd(i, 23); if (x - r * 1.5 < X0 || x + r * 1.5 > X1) continue; stones += k.sec([0, 1, 2, 3, 4, 5].map((q) => { const w = (q * PI) / 3 + rnd(i, 24), rr = r * (0.75 + 0.4 * rnd(i * 9 + q)); return [x + 1.4 * rr * Math.cos(w), z + rr * Math.sin(w)]; })); }
  // grains: every place has a fixed chance, the state of the snow decides whether it shows
  const cell = 0.075, D = s.depth / 100; for (let i = Math.floor((X0 + s.run) / cell); i * cell - s.run < X1; i++) { const xm = (i + 0.5) * cell - s.run, h0 = section(s, xm), g0 = soil(xm + s.run); for (let j = 0; j < 9; j++) { const id = i * 11 + j, x = (i + rnd(id, 31)) * cell - s.run; if (x < X0 + 0.02 || x > X1 - 0.02) continue; const z = h0 - 0.015 - rnd(id, 32) ** 1.7 * (h0 - g0 - 0.03), q = rnd(id, 33); const mill = x < ROT && cutAt(s, x, ROT) && z > -D, loose = z > 0.0 && x > (cutAt(s, x, START) ? START : -99);
    const p = mill ? 1 : loose ? 0.5 : z > -0.16 && x < 6 ? 0.42 : 0.13; if (q > p) continue; const t = k.sec([[x, z], [x + 0.006, z]], false); if (loose) big += t; else dots += t; } }
  if (cutAt(s, 0, ROT)) for (let i = Math.floor((Math.max(X0, s.steady ? X0 : done) + s.run) / 0.03); i * 0.03 - s.run < ROT; i++) { const x = (i + rnd(i, 41)) * 0.03 - s.run; if (x < X0 + 0.02) continue; dots += k.sec([[x, -0.01 - rnd(i, 42) * (D - 0.015)], [x + 0.006, -0.01 - rnd(i, 42) * (D - 0.015)]], false); }
  if (H > 0.3) for (let i = 0; i < 26; i++) { const w = -s.run * 2.2 / (0.4 + rnd(i, 51)) + i * 2.4, r = 0.05 + 0.13 * rnd(i, 52); dots += k.sec([[START + 0.33 + r * 1.25 * Math.cos(w), 0.24 + r * Math.sin(w)], [START + 0.35 + r * 1.25 * Math.cos(w), 0.24 + r * Math.sin(w)]], false); } // the roll in front of the blade
  const mill0 = s.steady ? X0 : done, ml = mill0 < ROT ? k.sec([[mill0, 0], [ROT, 0], [ROT, -D], [mill0, -D]]) : 'M0 0', bot = [[X1, -Z0], [X0, -Z0]];
  m.attr('fsoil', 'd', k.sec([...gr, ...bot])); m.attr('fhat', 'd', hat); m.attr('fstone', 'd', stones || 'M0 0'); m.attr('fsnow', 'd', k.sec([...line, ...[...gr].reverse()])); m.attr('flay', 'd', lay(0.3) + lay(0.52) + lay(0.76)); m.attr('fmill', 'd', ml); m.attr('fmline', 'd', mill0 < ROT ? k.sec([[mill0, -D], [ROT, -D]], false) : 'M0 0'); m.attr('fdots', 'd', dots || 'M0 0'); m.attr('fbig', 'd', big || 'M0 0'); m.attr('fedge', 'd', k.sec(line, false));
  const e = (pts, c = true) => k.P(pts.map(([y, z]) => [X1, y, z]), c), gz = soil(X1 + s.run), eg = [0, 1, 2, 3, 4, 5, 6].map((i) => [Y0 + ((YC - Y0) * i) / 6, gz + 0.03 * Math.sin(i * 1.7) * (i < 6 ? 1 : 0)]); let eh = ''; for (let y = Y0 - 1.3; y < YC; y += 0.24) { const t0 = Math.max(0, Y0 - y), t1 = Math.min(Z0 + gz, YC - y); if (t1 > t0) eh += e([[y + t0, -Z0 + t0], [y + t1, -Z0 + t1]], false); }
  m.attr('esoil', 'd', e([[Y0, -Z0], ...eg, [YC, -Z0]])); m.attr('ehat', 'd', eh); m.attr('esnow', 'd', e([...r0.map((p) => [p[1], p[2]]), ...[...eg].reverse()])); m.attr('elay', 'd', [0.3, 0.52, 0.76].map((v) => e(eg.map(([y, z]) => [y, z * v]), false)).join(''));
}

// blade and linkages. The blade is a curved plate with two wings; its profile shows in the cut
export const PROF = [[0.13, 0], [0.05, 0.12], [0, 0.32], [-0.02, 0.6], [0.02, 0.86], [0.1, 1.06], [0.2, 1.2]];
function blade(m, s, k) {
  const up = 0.22 * (1 - s.work), cols = [[-2.3, bladeX(-2.3)], [-1.25, 8.05], [1.25, 8.05], [YC, bladeX(YC)]]; let o = '';
  const back = cols.map(([y, x]) => [y, x - 0.09]);
  // frame, cylinders behind the blade
  const z = up; let f = ''; for (const y of [-0.62, 0.62]) f += k.rod([6.4, y * 0.8, 0.45], [7.85, y, 0.32 + z], 0.085); f += k.rod([7.35, -0.75, 0.37 + z], [7.35, 0.75, 0.37 + z], 0.07); f += k.cyl([6.45, -0.25, 0.98], [7.55, -0.55, 0.42 + z], 0.065) + k.cyl([6.45, 0.25, 0.98], [7.55, 0.55, 0.42 + z], 0.065); for (const y of [-0.45, 0.45]) f += k.cyl([7.3, y, 0.45 + z], [7.95, y * 1.3, 0.92 + z], 0.055); f += k.cyl([7.5, 0.8, 0.45 + z], [8.2, 1.62, 0.55 + z], 0.055) + k.cyl([7.5, -0.8, 0.45 + z], [8.2, -1.62, 0.55 + z], 0.055); m.html('push', f);
  for (let c = 0; c < 3; c++) { const [ya, xa] = cols[c], [yb, xb] = cols[c + 1], t = [xb - xa, yb - ya], n0 = [t[1], -t[0]]; let ln = ''; // top rim, then the front from the top down
    for (let i = PROF.length - 1; i > 0; i--) { const [p, h] = PROF[i], [q, g] = PROF[i - 1], tilt = (p - q) / (h - g), nn = [n0[0], n0[1], -tilt * Math.hypot(...n0)]; o += k.face([[xa + p, ya, h + up], [xb + p, yb, h + up], [xb + q, yb, g + up], [xa + q, ya, g + up]], nn); ln += k.P([[xa + q, ya, g + up], [xb + q, yb, g + up]], false); }
    o += k.line(ln, 'faint') + k.face([[xa + 0.2, ya, 1.2 + up], [xb + 0.2, yb, 1.2 + up], [xb + 0.11, yb, 1.23 + up], [xa + 0.11, ya, 1.23 + up]], [0, 0, 1]);
    const N = c === 1 ? 7 : 3; let rib = ''; for (let i = 1; i < N; i++) { const u = i / N; rib += k.P(PROF.slice(2).map(([p, h]) => [mix(xa, xb, u) + p, mix(ya, yb, u), h + up]), false); } o += k.line(rib, 'lo') + k.line(k.P([[xa + 0.05, ya, 0.12 + up], [xb + 0.05, yb, 0.12 + up]], false), 'mid');
    o += k.line(k.P([...PROF.map(([p, h]) => [xa + p, ya, h + up]), ...[...PROF].reverse().map(([p, h]) => [xb + p, yb, h + up])]), 'hi'); }
  m.html('blade', o); // teeth of the cutting edge do not show: they are in the snow
  const x = bladeX(YC), th = 0.075; return `<path class="ln metal" d="${k.sec([...PROF.map(([p, h]) => [x + p, h + up]), [x + 0.11, 1.23 + up], ...[...PROF].reverse().slice(1).map(([p, h]) => [x + p - th, h + up]), [x + 0.02, up]])}"/>`;
}

// tiller: shaft with teeth, cover open on the near half, flexible finisher behind it
const ARC = Array.from({ length: 11 }, (_, i) => ((-20 + 23 * i) * PI) / 180);
function tiller(m, s, k) {
  const lift = 0.2 * (1 - s.work), zr = RT - (s.depth / 100) * s.work + lift, yo = -0.1, R = 0.35, y0 = -2.74; let o = '', cut = '';
  const at = (a, r) => [ROT + r * Math.cos(a), zr + r * Math.sin(a)]; const hinge = at(ARC[10], R), tip = [0.05, 0.015 + lift * 0.8], comb = Array.from({ length: 9 }, (_, i) => { const u = i / 8; return [mix(hinge[0], tip[0], u), mix(hinge[1], tip[1], u) + 0.09 * Math.sin(PI * u) * (1 - u) - 0.03 * Math.sin(PI * u)]; });
  let c = '', ln = ''; for (let i = 1; i < 9; i++) { const a = comb[i - 1], b = comb[i], n = [a[1] - b[1], 0, a[0] - b[0]]; c += k.face([[a[0], y0, a[1]], [a[0], YC, a[1]], [b[0], YC, b[1]], [b[0], y0, b[1]]], n); } for (let y = y0 + 0.2; y < YC; y += 0.2) ln += k.P(comb.slice(1).map(([x, z]) => [x, y, z]), false); let nip = ''; for (let y = y0 + 0.1; y < YC; y += 0.1) nip += k.P([[tip[0] + 0.14, y, tip[1] + 0.03], [tip[0], y, tip[1]]], false);
  m.html('comb', c + k.line(ln, 'lo') + k.line(nip, 'hi') + k.line(k.P([...comb.map(([x, z]) => [x, y0, z]), ...[...comb].reverse().map(([x, z]) => [x, YC, z])]), 'hi') + k.line(k.P([[comb[4][0], y0, comb[4][1]], [comb[4][0], YC, comb[4][1]]], false), 'mid'));
  // inside of the rear wall over the whole width, then the shaft, then the whole cover on the far half
  const wall = (a, b, ya, yb, out) => { let t = '', q = ''; for (let i = a; i < b; i++) { const p = at(ARC[i], R), r = at(ARC[i + 1], R), w = (ARC[i] + ARC[i + 1]) / 2, n = [Math.cos(w), 0, Math.sin(w)]; if (out ? !k.sees(n) : k.sees(n)) continue; t += out ? k.face([[p[0], ya, p[1]], [p[0], yb, p[1]], [r[0], yb, r[1]], [r[0], ya, r[1]]], n) : `<path class="void" d="${k.P([[p[0], ya, p[1]], [p[0], yb, p[1]], [r[0], yb, r[1]], [r[0], ya, r[1]]])}"/>`; q += k.P([[r[0], ya, r[1]], [r[0], yb, r[1]]], false); } return t + k.line(q, 'faint'); };
  o += wall(0, 10, yo, YC, false); { const p = at(ARC[6], R), q = at(ARC[6], R - 0.04); o += k.line(k.P([[p[0], yo, p[1]], [p[0], YC, p[1]]], false), 'hi') + k.line(k.P([[q[0], yo, q[1]], [q[0], YC, q[1]]], false), 'mid'); }
  const n = 40, back = [], front = []; for (let i = 0; i < n; i++) { const y = yo + 0.08 + ((YC - yo - 0.1) * i) / n, w = -s.turn + i * 2.4, v = [Math.cos(w), 0, Math.sin(w)], p = [[-0.11, 0.1], [0.02, RT], [0.13, 0.1]].map(([dw, r]) => [ROT + r * Math.cos(w + dw * 1.6), y, zr + r * Math.sin(w + dw * 1.6)]); (k.sees(v) ? front : back).push(`<path class="ln gr-tooth" d="${k.P(p)}"/>`); }
  const cg = m.g, W = m.w([ROT, yo, zr + Z0]), core = cg.turn({ o: W, a: [0, 1, 0], u: [1, 0, 0], v: [0, 0, -1] }, [[0, 0.115 * m.s], [(YC - yo) * m.s, 0.115 * m.s]], 0, 2 * PI, 20); o += back.join('') + core + front.join('');
  o += wall(0, 10, y0, yo, true); const end = [...ARC.map((a) => at(a, R)), ...[...ARC].reverse().map((a) => at(a, R - 0.04))]; o += `<path class="ln metal" d="${k.P(end.map(([x, z]) => [x, yo, z]))}"/>`; let br = ''; for (const y of [-2.2, -1.65, -1.1, -0.55]) br += k.P(ARC.slice(1, 8).map((a) => { const p = at(a, R); return [p[0], y, p[1]]; }), false); o += k.line(br, 'mid') + k.line(k.P([[at(ARC[0], R)[0], y0, at(ARC[0], R)[1]], [at(ARC[0], R)[0], yo, at(ARC[0], R)[1]]], false), 'hi');
  m.html('tiller', o);
  // carrier behind the machine: beam on the cover, two arms, a cylinder
  const zt = zr + R + 0.09, bx = ROT - 0.02; m.html('carrier', k.rod([bx, -1.35, zt], [bx, 1.05, zt], 0.075) + k.rod([bx, -0.38, zt], [2.32, -0.38, 0.72], 0.07) + k.rod([bx, 0.38, zt], [2.32, 0.38, 0.72], 0.07) + k.cyl([2.3, 0, 1.0], [bx + 0.1, 0, zt + 0.06], 0.07));
  // the cut: shaft with teeth, cover and finisher in section
  const ring = (r, q = 20) => k.sec(Array.from({ length: q }, (_, i) => [ROT + r * Math.cos((i * 2 * PI) / q), zr + r * Math.sin((i * 2 * PI) / q)])); let t = ''; for (let i = 0; i < 6; i++) { const w = -s.turn + (i * PI) / 3; t += `<path class="ln gr-tooth" d="${k.sec([[w - 0.3, 0.1], [w - 0.02, RT], [w + 0.1, RT - 0.01], [w + 0.34, 0.1]].map(([a, r]) => at(a, r)))}"/>`; }
  let fly = ''; if (s.work > 0.5) for (let i = 0; i < 46; i++) { const w = -s.turn * (0.75 + 0.2 * rnd(i, 61)) + i * 2.399, r = RT + 0.055 * rnd(i, 62) - 0.03 * rnd(i, 64), p = at(w, r); fly += k.sec([p, [p[0] + 0.008, p[1]]], false); }
  const half = [...ARC.slice(6).map((a) => at(a, R)), ...[...ARC.slice(6)].reverse().map((a) => at(a, R - 0.04))], th = comb.map(([x, z]) => [x, z + 0.0]), un = [...comb].reverse().map(([x, z], i) => [x, z - (i ? 0.035 : 0)]);
  return `<g data-n="tiller"><path class="iso-line gr-grain" data-tone="hi" d="${fly || 'M0 0'}"/>${t}<path class="ln metal" d="${ring(0.115)}"/><path class="ln cut" d="${ring(0.05, 12)}"/></g><path class="ln metal" d="${k.sec(half)}"/><path class="ln metal" d="${k.sec([...th, ...un])}"/>`;
}

// winch: rope layers on the drum, marks that turn, rope with a break to the anchor
function winch(m, s, k) {
  const [x, z] = DRUM, a = s.run / 0.36, y = 0.52; let d = ''; for (let i = 0; i < 6; i++) { const t = a + (i * PI) / 3; d += k.P([[x + 0.14 * Math.cos(t), y, z + 0.14 * Math.sin(t)], [x + 0.42 * Math.cos(t), y, z + 0.42 * Math.sin(t)]], false); } m.attr('drumspin', 'd', d);
  const h = [HEAD[0] + 0.06, 0, HEAD[1] + 0.13], e = [ANCHOR[0] - 0.13, 0, ANCHOR[1]], at = (u) => h.map((v, i) => mix(v, e[i], u) - (i === 2 ? 0.1 * Math.sin(PI * u) * (1 - 0.8 * clamp(forces(s.slope).winch / 20)) : 0)), piece = (u, v) => Array.from({ length: 7 }, (_, i) => at(mix(u, v, i / 6)));
  const len = Math.hypot(e[0] - h[0], e[2] - h[2]), b0 = 0.665, b1 = 0.705; let marks = ''; for (let i = 0; i < 9; i++) { const u = ((((i * 0.6 - s.run) / 5.4) % 1) + 1) % 1; if (u > b0 - 0.01 && u < b1 + 0.01) continue; const p = at(u), q = at(Math.min(1, u + 0.02)); marks += k.P([p, q], false); }
  const zig = (u) => { const p = at(u); return k.P([[p[0] - 0.05, 0, p[2] - 0.17], [p[0] + 0.05, 0, p[2] - 0.05], [p[0] - 0.05, 0, p[2] + 0.05], [p[0] + 0.05, 0, p[2] + 0.17]], false); };
  const tight = forces(s.slope).winch > 0; m.attr('rope', 'd', k.P(piece(0, b0), false) + k.P(piece(b1, 1), false)); m.attr('rope', 'data-tight', tight ? '1' : '0'); m.attr('ropemark', 'd', marks); m.attr('zig', 'd', zig(b0) + zig(b1));
}

// board: machine on the slope with three arrows, and the snow under it
function board(m, s, k) {
  const f = forces(s.slope), key = `${F(s.slope)}|${Math.round(depthNow(s) * 100)}`; if (key === s.bd) return; s.bd = key; const B = BOARD, a = (s.slope * PI) / 180, X = (u, v) => k.P([[u, B.y + 0.001, v]], false), ox = B.x0 + 0.28, oz = B.z0 + 0.26, L = 2.5, c = Math.cos(a), sn = Math.sin(a), pt = ([p, q]) => [ox + p, B.y, oz + q], P = (l, z = true) => k.P(l.map(pt), z), on = (u, h) => [u * c - h * sn, u * sn + h * c];
  let o = `<path class="ln gr-wedge" d="${P([[0, 0], [L * c, 0], [L * c, L * sn]])}"/>` + (s.slope > 2 ? k.line(P(Array.from({ length: 9 }, (_, i) => [0.62 * Math.cos((a * i) / 8), 0.62 * Math.sin((a * i) / 8)]), false), 'mid') : '');
  { const C = 1.42, q = (l) => P(l.map(([u, h]) => on(C + u * 1.5, h * 1.5 + 0.02))); o += `<path class="ln cut2" d="${q([[-0.23, 0], [0.23, 0], [0.29, 0.07], [0.23, 0.14], [-0.23, 0.14], [-0.29, 0.07]])}"/><path class="ln" style="fill:#fff" d="${q([[-0.19, 0.14], [-0.19, 0.23], [0.03, 0.23], [0.03, 0.33], [0.19, 0.33], [0.23, 0.14]])}"/>`; }
  const arrow = (u, h, len, cls) => { if (Math.abs(len) < 0.03) return ''; const e = Math.sign(len), t = u + len, hh = Math.min(0.085, Math.abs(len) * 0.8), w = hh * 0.4, q = Math.min(0.13, Math.abs(len) * 0.6) * e; return `<path class="${cls}" d="${P([on(u, h - w), on(t - q, h - w), on(t - q, h - hh), on(t, h), on(t - q, h + hh), on(t - q, h + w), on(u, h + w)])}"/>`; }, U = 0.0095; // metres on the board for one kilonewton
  o += arrow(0.95, 0.14, -Math.min(0.92, f.ask * U), 'gr-ask') + arrow(1.9, 0.14, Math.min(f.ask, f.hold) * U, 'gr-hold') + arrow(1.9 + Math.min(f.ask, f.hold) * U, 0.14, f.winch > 0.5 ? Math.max(0.15, f.winch * U) : 0, 'gr-win');
  const u = m.s / 100, text = (x, z, t, size, cls, an = 'start') => `<g transform="${m.g.lay(m.w([x, B.y, z + Z0]), [u, 0, 0], [0, 0, -u])}"><text font-size="${size}" class="${cls}" text-anchor="${an}">${t}</text></g>`;
  o += text(B.x1 - 0.2, B.z1 - 0.62, `${fmt(s.slope)}°`, 58, 'gr-n', 'end') + text(B.x1 - 0.2, B.z1 - 0.9, 'slope', 24, 'gr-u', 'end') + text(B.x1 - 0.2, B.z0 + 0.62, `${fmt(Math.round(depthNow(s) * 100))}<tspan font-size="30"> cm</tspan>`, 50, 'gr-n', 'end') + text(B.x1 - 0.2, B.z0 + 0.34, 'snow below', 24, 'gr-u', 'end'); m.html('board', o);
}

export function draw(m, s) {
  const k = kit(m), cutTrack = tracks(m, s, k); snow(m, s, k); const cb = blade(m, s, k), ct = tiller(m, s, k); m.html('cutT', cutTrack); m.html('cutB', cb); m.html('cutF', ct); winch(m, s, k); board(m, s, k);
  // the measured snow: a dashed plumb line from the machine to the ground, in the cut face
  const x = 4.3, g = soil(x + s.run); m.attr('plumb', 'd', k.sec([[x, -0.06], [x, g]], false)); m.attr('plumb2', 'd', k.sec([[x - 0.12, g], [x + 0.12, g]], false) + k.sec([[x - 0.12, -0.05], [x + 0.12, -0.05]], false));
  m.attr('oil', 'stroke-dashoffset', F(-s.oil)); const t = s.clock * 5; m.attr('fan', 'd', Array.from({ length: 6 }, (_, i) => { const w = t + (i * PI) / 3, p = (a, r) => [2.375, 0.05 + r * Math.cos(a), 1.32 + r * Math.sin(a)]; return k.P([p(w, 0.05), p(w - 0.12, 0.23), p(w + 0.32, 0.23)]); }).join(''));
}
