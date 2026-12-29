// Drive station of a detachable chairlift: what moves and what is said. Metres; the line runs along x, chairs come in on the far side (y < 0), go round the bullwheel at x = 0 and leave on the near side.
export const R = 3.3, RB = 2.75, ZG = 4.36, ZW = 4.2, X1 = 31, XS = 15, XB = 5, XO = 16.6, TX = 25, U = 1, SEATS = 6, TR = 0.24, ZT = 4.95, GS = 1.32, GRIP = { x: 19, y: 16.6, z: 2.75 * 1.32 }, LOAD = 2.6, GATE = -6.4, ROW = 1.95, REF = { vertical: 400, length: 1500 };
const PI = Math.PI, clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), mix = (a, b, u) => a + (b - a) * u, sm = (v, a, b) => { const u = clamp((v - a) / (b - a)); return u * u * (3 - 2 * u); }, F = (v) => Math.round(v * 10) / 10, range = (n, f) => Array.from({ length: n }, (_, i) => f(i));
const fmt = (v, d = 0) => v.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });

export const CONTROLS = [
  { type: 'range', key: 'v', label: 'speed of the rope', min: 2, max: 6, step: 0.5, value: 5 },
  { type: 'range', key: 'T', label: 'a chair every', min: 6, max: 12, step: 0.2, value: 7.2 },
  { type: 'button', key: 'stop', label: 'Stop the lift' },
];
export const format = (key, v) => (key === 'v' ? `${fmt(v, 1)} m/s` : `${fmt(v, 1)} s`);
export const PARTS = {
  rope: ['Haul rope', 'one endless loop of steel. The dark marks show how fast it runs'],
  chair: ['Chair', 'six seats on one hanger. It holds on to the rope only outside the station'],
  mark: ['The marked chair', 'the large grip in front opens and closes in step with this one'],
  wheel: ['Bullwheel', 'the driven wheel that pulls the rope. No chair touches it'],
  motor: ['Motor and gearbox', 'turn the bullwheel. Other lifts have a slow motor right on the wheel and no gearbox'],
  brake: ['Service brake', 'a disc on the motor shaft, for every normal stop'],
  ebrake: ['Emergency brake', 'grips the rim of the bullwheel itself, in case shaft or gearbox fail'],
  tyres: ['Tyres', 'press on top of the grip and carry the chair along. Each turns a little slower than the one before, on the way out a little faster'],
  rail: ['Running rail', 'carries the chairs round the bullwheel while they are off the rope'],
  ramp: ['Ramp', 'presses the lever of the grip down, and the jaw opens. One where the chairs come in, one where they leave'],
  tension: ['Tension cylinder', 'pushes the carriage with wheel and motor backwards and keeps the rope tight'],
  carriage: ['Tension carriage', 'the bullwheel and its motor can slide along the frame'],
  frame: ['Frame', 'carries the whole machine on two columns. Roof and side walls are left out'],
  belt: ['Loading belt', 'moves the skiers forward, so that the chair meets them more gently'],
  gate: ['Gates', 'open when the chair before has gone by'],
  queue: ['Skiers', 'six at a time, 1.75 m tall'],
  plan: ['The whole line', 'all chairs of a 1,500 m lift as dots, seen from above and to scale. The station is the short end at the left'],
  tower: ['First tower', 'lifts the rope'],
  sheave: ['Sheaves', 'small wheels with rubber rims that guide the rope. Closed grips pass over them'],
  hut: ['Operator', 'watches the boarding and can stop the lift'],
  power: ['Hydraulic unit and switch cabinets', 'oil pressure for the tension cylinder, current for the motor'],
  snow: ['Snow', 'groomed ground under the line'],
  person: ['A person', '1.75 m tall, for scale'],
  gbody: ['Fixed jaw', 'one forged piece with the arm that carries the hanger'],
  gjaw: ['Moving jaw and lever', 'one piece on a pin. When the roller goes down, the jaw swings away from the rope'],
  gspring: ['Coil springs', 'push the lever up and so hold the jaw shut. Holding on needs no power, only letting go does'],
  grope: ['Rope, cut through', 'six strands of steel wire around a core'],
  gramp: ['Ramp', 'the same ramp as in the station. It presses on the roller'],
  gstand: ['Stand', 'at this place the real grip carries the hanger with the chair'],
};

// --- the rope and the way of the chairs
const SL = [[18.4, 0], [20.4, 0.42], [23, 0.42], [27, 0.28], [X1 + 1, 0.28]]; // slope of the rope along the line
export const slope = (x) => { if (x <= SL[0][0]) return 0; for (let i = 1; i < SL.length; i++) if (x <= SL[i][0]) return mix(SL[i - 1][1], SL[i][1], (x - SL[i - 1][0]) / (SL[i][0] - SL[i - 1][0])); return 0.28; };
const H = 0.1, TAB = (() => { const t = [[XS, 0, 0]]; for (let i = 1; i <= Math.round((X1 - XS) / H); i++) { const x = XS + i * H, m = slope(x - H / 2), p = t[i - 1]; t.push([x, p[1] + m * H, p[2] + H * Math.hypot(1, m)]); } return t; })();
export const rise = (x) => { if (x <= XS) return 0; const u = Math.min(TAB.length - 1.001, (x - XS) / H), i = Math.floor(u); return mix(TAB[i][1], TAB[i + 1][1], u - i); };
const LA = TAB[TAB.length - 1][2], xAt = (l) => { let a = 0, b = TAB.length - 1; while (b - a > 1) { const c = (a + b) >> 1; if (TAB[c][2] <= l) a = c; else b = c; } return mix(TAB[a][0], TAB[b][0], clamp((l - TAB[a][2]) / (TAB[b][2] - TAB[a][2]))); };
const D = XS - XB, Q1 = LA, Q2 = Q1 + D, Q3 = Q2 + XB, Q4 = Q3 + PI * R, Q5 = Q4 + XB, Q6 = Q5 + D, QE = Q6 + LA;
// a chair on its way: q metres after it came into the picture → place, heading, angle on the curve
function where(q) {
  if (q < Q1) { const x = xAt(LA - q); return { x, y: -R, z: rise(x), h: PI, side: -1 }; } if (q < Q3) return { x: Q3 - q, y: -R, z: 0, h: PI, side: -1 };
  if (q < Q4) { const t = -PI / 2 - (q - Q3) / R; return { x: R * Math.cos(t), y: R * Math.sin(t), z: 0, h: t - PI / 2, t, side: 0 }; }
  if (q < Q6) return { x: q - Q4, y: R, z: 0, h: 0, side: 1 }; const x = xAt(q - Q6); return { x, y: R, z: rise(x), h: 0, side: 1 };
}
export const speedAt = (d, V) => Math.sqrt(U * U + (V * V - U * U) * clamp(d / D)); // d = metres from the walking zone; even braking
const vOf = (q, V) => (q < Q1 || q > Q6 ? V : q < Q2 ? speedAt(Q2 - q, V) : q < Q5 ? U : speedAt(q - Q5, V));
const openAt = (x) => sm(x, 17.7, 17) * sm(x, 15.3, 15.95), outAt = (x) => sm(x, 17, 16.1); // lever pressed down; rope out of the jaw
const barAt = (w) => (w.side === 0 ? 1 : w.side < 0 ? sm(w.x, 13.5, 9.5) : 1 - sm(w.x, 4.6, 8.4)); // safety bar up = 1
// the rope as a line of points with their running length, in four parts for the painter
export const ROPE = (() => { const inn = (x, e) => { const u = clamp((XO + 0.4 - x) / 2), y = mix(R, RB, clamp((XO - x) / XO)); return [x, e * y, mix(ZG, ZW, u * u * (3 - 2 * u))]; }, far = [], fin = [], arc = [], near = [];
  for (let x = X1; x > XO; x -= 0.4) far.push([x, -R, ZG + rise(x)]); far.push([XO, -R, inn(XO, -1)[2]]); for (let i = 0; i <= 24; i++) fin.push(inn(XO * (1 - i / 24), -1)); for (let i = 0; i <= 40; i++) { const t = -PI / 2 - (i * PI) / 40; arc.push([RB * Math.cos(t), RB * Math.sin(t), ZW]); } for (const p of [...fin].reverse()) near.push([p[0], -p[1], p[2]]); for (const p of [...far].reverse()) near.push([p[0], -p[1], p[2]]);
  let s = 0, last = null; const out = {}; for (const [k, l] of [['far', far], ['fin', fin], ['arc', arc], ['near', near]]) out[k] = l.map((p) => { if (last) s += Math.hypot(p[0] - last[0], p[1] - last[1], p[2] - last[2]); last = p; return [...p, s]; }); out.len = s; return out; })();
const GAP = 1.6, MK = 0.42;
const cutRope = (l, a, b) => { const out = [], at = (s) => { let i = 1; while (i < l.length - 1 && l[i][3] < s) i++; const p = l[i - 1], q = l[i], u = clamp((s - p[3]) / (q[3] - p[3] || 1)); return [0, 1, 2].map((j) => mix(p[j], q[j], u)); }; a = Math.max(a, l[0][3]); b = Math.min(b, l[l.length - 1][3]); if (b - a < 0.02) return null; out.push(at(a)); for (const p of l) if (p[3] > a && p[3] < b) out.push(p); out.push(at(b)); return out; };
// tyres: [x, y, angle on the curve or null, metres from the walking zone]
export const TYRES = (() => { const far = range(33, (i) => [17 - i * 0.531, -R, null]), arc = range(19, (i) => { const t = -PI / 2 - ((i + 0.5) * PI) / 19; return [R * Math.cos(t), R * Math.sin(t), t]; }), near = range(33, (i) => [i * 0.531, R, null]); return { far, arc, near }; })();

// --- solids drawn in the page and in the build with the same few lines
const tag = (d, t) => (t === 4 ? `<path class="iso-top" d="${d}"/>` : `<path class="iso-shade" data-shade="${t}" d="${d}"/>`), ln = (d, t = 'mid') => `<path class="iso-line" data-tone="${t}" d="${d}"/>`;
export function solid(m, faces, tone = 'mid') { let f = '', l = ''; for (const [p, n] of faces) { if (m.g.dot(n, m.g.V) <= 1e-6) continue; const d = m.poly(p, true); f += tag(d, m.g.tone(n)); l += d; } return f + ln(l, tone); }
const local = (h) => { const c = Math.cos(h), s = Math.sin(h); return (a, b, z) => [a * c - b * s, a * s + b * c, z]; };
function brick(m, W, a0, a1, b0, b1, z0, z1, tone) { const p = (i, j, k) => W(i ? a1 : a0, j ? b1 : b0, k ? z1 : z0), o = W(0, 0, 0), n = (a, b, z) => m.g.sub(W(a, b, z), o), q = [[[p(0, 0, 1), p(1, 0, 1), p(1, 1, 1), p(0, 1, 1)], [0, 0, 1]], [[p(1, 0, 0), p(1, 1, 0), p(1, 1, 1), p(1, 0, 1)], n(1, 0, 0)], [[p(0, 0, 0), p(0, 1, 0), p(0, 1, 1), p(0, 0, 1)], n(-1, 0, 0)], [[p(0, 1, 0), p(1, 1, 0), p(1, 1, 1), p(0, 1, 1)], n(0, 1, 0)], [[p(0, 0, 0), p(1, 0, 0), p(1, 0, 1), p(0, 0, 1)], n(0, -1, 0)]]; return { d: m.g.dot(W((a0 + a1) / 2, (b0 + b1) / 2, (z0 + z1) / 2), m.g.V), h: solid(m, q, tone) }; }
// a straight bar between two points given in the chair's own directions; wb across, wn the other way
function beam(m, W, p, q, wb, wn, tone) { const g = m.g, A = W(...p), B = W(...q), o = W(0, 0, 0), ax = g.unit(g.sub(B, A)); let u = g.sub(W(0, 1, 0), o); if (Math.abs(g.dot(u, ax)) > 0.9) u = g.sub(W(1, 0, 0), o); u = g.unit(g.sub(u, g.mul(ax, g.dot(u, ax)))); const v = g.cross(ax, u), c = (e, i, j) => g.add(e, g.add(g.mul(u, (i * wb) / 2), g.mul(v, (j * wn) / 2))), side = (i, j, k, l, n) => [[c(A, i, j), c(B, i, j), c(B, k, l), c(A, k, l)], n], cap = (e, n) => [[c(e, 1, 1), c(e, 1, -1), c(e, -1, -1), c(e, -1, 1)], n];
  return { d: g.dot(g.mul(g.add(A, B), 0.5), g.V), h: solid(m, [side(1, 1, 1, -1, u), side(-1, 1, -1, -1, g.mul(u, -1)), side(1, 1, -1, 1, v), side(1, -1, -1, -1, g.mul(v, -1)), cap(B, ax), cap(A, g.mul(ax, -1))], tone) }; }
function round(m, W, a, b, r, z0, z1, tone = 'mid') { const p = m.S(W(a, b, z0)), q = m.S(W(a, b, z1)), k = m.g.k * m.s, x = r * k, y = x / 2, A = (sx) => `A${F(x)} ${F(y)} 0 0 ${sx} `, L = F(p[0] - x), Z = F(p[0] + x), yb = F(p[1]), yt = F(q[1]), mx = F(p[0] + x * 0.25), dy = y * 0.968;
  return { d: m.g.dot(W(a, b, (z0 + z1) / 2), m.g.V), h: tag(`M${L} ${yt}L${L} ${yb}${A(0)}${Z} ${yb}L${Z} ${yt}Z`, 3) + tag(`M${mx} ${F(q[1] + dy)}L${mx} ${F(p[1] + dy)}${A(0)}${Z} ${yb}L${Z} ${yt}Z`, 0) + `<path class="iso-top" d="M${L} ${yt}${A(1)}${Z} ${yt}${A(1)}${L} ${yt}Z"/>` + ln(`M${L} ${yt}L${L} ${yb}${A(0)}${Z} ${yb}L${Z} ${yt}M${L} ${yt}${A(1)}${Z} ${yt}${A(1)}${L} ${yt}`, tone) }; }
const paint = (l) => l.sort((a, b) => a.d - b.d).map((q) => q.h).join('');

// skiers: sit = 0 standing on the snow … 1 on the seat; six side by side
const BY = range(SEATS, (i) => -1.3 + i * 0.52);
function skiers(m, W, sit) { const out = [], a = mix(0.42, -0.08, sit), kn = [mix(0.42, 0.36, sit), mix(0.46, 0.56, sit)], ft = [0.42 + sit * 0.05, mix(0.07, 0.16, sit)], hip = mix(0.86, 0.6, sit);
  for (const b of BY) { const tip = [ft[0] + 0.92, ft[1] + sit * 0.12], end = [ft[0] - 0.72, ft[1] - sit * 0.1 - 0.02]; const sk = (e) => m.poly([W(end[0], b + e, end[1]), W(ft[0], b + e, ft[1] - 0.03), W(tip[0] - 0.12, b + e, tip[1] - 0.04), W(tip[0], b + e, tip[1] + 0.07)]);
    out.push({ d: m.g.dot(W(ft[0], b, ft[1] - 0.25), m.g.V), h: `<path class="cl-ski" d="${sk(-0.1)}${sk(0.1)}"/>` }, beam(m, W, [ft[0], b, ft[1]], [kn[0], b, kn[1]], 0.3, 0.16), beam(m, W, [kn[0], b, kn[1]], [a, b, hip], 0.32, 0.18), round(m, W, a, b, 0.19, hip - 0.04, hip + 0.6, 'hi'), round(m, W, a, b, 0.125, hip + 0.62, hip + 0.89, 'hi')); }
  return out; }
// the chair: up = safety bar (0 down, 1 up), sit = -1 empty, 0…1 skiers sitting down, lev = grip lever pressed down 0…1
function chair(m, h, up, sit, lev) {
  const W = local(h), o = [], B = (...a) => o.push(brick(m, W, ...a)), L = (p, q, w, n, t) => o.push(beam(m, W, p, q, w, n, t));
  // grip on the rope or on the rail
  B(-0.26, 0.26, -0.16, 0.16, 4.24, 4.56, 'hi'); B(-0.46, 0.46, -0.12, 0.12, 4.6, 4.7, 'hi'); B(-0.16, 0.16, 0.16, 0.3, 4.36 - lev * 0.05, 4.5 - lev * 0.05, 'hi'); o.push(round(m, W, 0, 0.36, 0.09, 4.5 - lev * 0.14, 4.62 - lev * 0.14, 'hi'));
  L([0, 0.04, 4.24], [0, 0.04, 3.92], 0.2, 0.26, 'hi'); L([0, 0.04, 3.95], [-0.3, 0.04, 2.2], 0.13, 0.15, 'hi');
  B(-0.37, -0.23, -1.62, 1.62, 2.08, 2.2, 'hi'); for (const e of [-1.6, 1.6]) { L([-0.3, e, 2.08], [-0.36, e, 0.42], 0.07, 0.09, 'hi'); L([-0.33, e, 0.92], [0.22, e, 0.88], 0.07, 0.06); L([0.2, e, 0.88], [0.16, e, 0.46], 0.06, 0.06); }
  B(-0.12, 0, -1.56, 1.56, 0.32, 0.42);
  const pad = brick(m, W, -0.3, 0.24, -1.56, 1.56, 0.42, 0.52, 'hi'); pad.h += ln(BY.slice(1).map((b) => m.poly([W(-0.3, b - 0.26, 0.52), W(0.24, b - 0.26, 0.52), W(0.24, b - 0.26, 0.42)])).join(''), 'mid'); o.push(pad);
  for (const b of BY) L([-0.29, b, 0.56], [-0.42, b, 1.2], 0.47, 0.08, 'hi');
  const t = up * 1.75, c = Math.cos(t), s = Math.sin(t), P = (a, b, z) => [-0.32 + a * c - z * s, b, 1.42 + a * s + z * c]; for (const e of [-1.5, 1.5]) L(P(0, e, 0), P(0.78, e, -0.42), 0.05, 0.06, 'hi'); L(P(0.78, -1.5, -0.42), P(0.78, 1.5, -0.42), 0.07, 0.07, 'hi'); for (const b of [-1.04, 0, 1.04]) { L(P(0.78, b, -0.42), P(0.72, b, -1.24), 0.05, 0.05); L(P(0.72, b - 0.38, -1.26), P(0.72, b + 0.38, -1.26), 0.06, 0.06); }
  if (sit >= 0) o.push(...skiers(m, W, sit)); return paint(o);
}

export function init(args, phys) {
  const s = { set: { v: 5, T: 7.2 }, v: 5, f: 1, on: true, chairs: [], due: 0, no: 0, rope: 0, slip: 0, belt: 0, wheel: 0, tyre: { far: TYRES.far.map(() => 0), arc: TYRES.arc.map(() => 0), near: TYRES.near.map(() => 0) }, cache: new Map(), pan: 0, kW: args.kW, open: 0, out: 0, gate: 0 };
  for (let i = 0; i < 3000; i++) { step(s, 0.05); const c = s.chairs.find((q) => q.mark); if (i > 1200 && c && c.q > Q6 + 1.6 && c.q < Q6 + 1.95) break; } s.pan = 1; return s;
}
export function step(s, dt, jump) {
  s.v = jump ? s.set.v : s.v + clamp(s.set.v - s.v, -0.7 * dt, 0.7 * dt);
  const aim = s.on ? 1 : 0; s.f = jump ? aim : s.f + clamp(aim - s.f, (-0.9 / s.v) * dt, (0.6 / s.v) * dt); // brake 0.9 m/s2, start 0.6 m/s2
  const d = dt * s.f, V = s.v; s.rope = (s.rope + V * d) % ROPE.len; s.wheel -= (V / RB) * d; s.belt = (s.belt + 0.55 * d) % 1000;
  s.chairs.forEach((c, i) => { let v = vOf(c.q, V); const a = s.chairs[i - 1]; if (a && c.q > Q1 && c.q < Q5) v = Math.min(v, Math.max(0, (a.q - c.q - 4) * 0.9)); c.q += v * d; }); // the tyres keep a distance of 4 m when the rope has just been made faster
  s.due -= d; if (s.due > s.set.T) s.due = s.set.T;
  if (s.due <= 0) { const o = -s.due * V; s.due += s.set.T; s.chairs.push({ q: o, n: s.no++, mark: !s.chairs.some((c) => c.mark && c.q < QE) }); } s.chairs = s.chairs.filter((c) => c.q < QE);
  for (const k of ['far', 'near', 'arc']) TYRES[k].forEach((t, i) => { s.tyre[k][i] = (s.tyre[k][i] + ((k === 'arc' ? U : speedAt(t[0] - XB, V)) * d) / TR) % (2 * PI); });
  const c = s.chairs.find((q) => q.mark), w = c && where(c.q); s.w = w; s.vm = c ? vOf(c.q, V) : V; s.open = w && w.side ? openAt(w.x) : 0; s.out = w ? (w.side ? outAt(w.x) : 1) : 0; s.slip += (V - s.vm) * d;
  const goal = w && w.x > 11 && c.q > Q3 || w && c.q < Q1 + 4 ? 1 : 0; s.pan += (goal - s.pan) * (1 - Math.exp(-dt * 0.9));
}
export const pan = (s) => [4.3 * s.pan, 0.2 * s.pan];

export function read(s) {
  const V = s.set.v, T = s.set.T, perHour = (SEATS * 3600) / T, kW = s.kW[Math.round((V - 2) * 2)][Math.round((T - 6) * 5)], time = REF.length / V, off = XO - XS, inside = 2 * (off / V + D / ((V + U) / 2)) + (2 * XB + PI * R) / U, still = !s.on && s.f < 0.01, w = s.w, min = Math.floor(time / 60), sec = Math.round(time % 60);
  const say = still ? `Everything stands still at once: rope, tyres, belt and every chair. In this model the tyres are geared to the rope, so the distances between the chairs stay the same, <b>${fmt(U * T, 1)}\u00a0m inside and ${fmt(V * T)}\u00a0m on the line</b>.`
    : `On the line the chairs are <b>${fmt(V * T)}\u00a0m apart and do ${fmt(V * 3.6)}\u00a0km/h</b>. In the station the same chairs crawl past the skiers at ${fmt(U * 3.6, 1)}\u00a0km/h, only <b>${fmt(U * T, 1)}\u00a0m</b> apart, while the rope runs on at full speed. A ride of ${fmt(REF.length)}\u00a0m takes ${min}\u00a0min${sec ? ` ${sec}\u00a0s` : ''}.`;
  let st = 'the marked chair is out on the line'; if (still) st = 'the lift stands'; else if (s.f < 0.98) st = s.on ? 'the lift starts, everything together' : 'the lift stops, everything together';
  else if (w) st = 'marked chair: ' + (w.side < 0 ? (w.x > 17.7 ? 'holds on to the rope' : w.x > 15.3 ? 'the ramp opens the grip' : w.x > XB ? 'off the rope, the tyres brake it' : 'at walking pace') : w.side === 0 ? 'round the bullwheel at walking pace' : w.x < LOAD ? 'the skiers wait for it' : w.x < XB ? 'six people sit down' : w.x < 15.3 ? 'the tyres speed it up' : w.x < 17.7 ? 'as fast as the rope, the grip closes' : 'holds on to the rope');
  return { cells: [['people per hour', fmt(perHour)], ['distance on the line', `${fmt(V * T)} m`], ['power', `${fmt(Math.round(kW / 5) * 5)} kW`], ['off the rope for', `${fmt(inside)} s`]], say, status: st, buttons: { stop: { label: s.on ? 'Stop the lift' : 'Start the lift' } } };
}
export function act(s, key) { if (key === 'stop') s.on = !s.on; }

export const PLAN = { x0: 13.4, x1: 29.4, y0: 4.62, y1: 5.02 };
const NS = { far: 4, cur: 3, near: 7 };
export function draw(m, s) {
  // rope marks
  const r0 = s.rope % GAP; for (const k of ['far', 'fin', 'arc', 'near']) { const l = ROPE[k]; let d = ''; for (let a = Math.floor((l[0][3] - r0) / GAP) * GAP + r0 - GAP; a < l[l.length - 1][3]; a += GAP) { const c = cutRope(l, a, a + MK); if (c) d += m.poly(c, false); } m.attr(`rm-${k}`, 'd', d || 'M0 0'); }
  // bullwheel spokes, tyres, belt, gates
  if (s.wheel !== s.wAt) { s.wAt = s.wheel; const o = []; for (let i = 0; i < 8; i++) { const W0 = local(s.wheel + (i * PI) / 4); o.push(brick(m, W0, 0.5, RB - 0.34, -0.1, 0.1, ZW - 0.08, ZW + 0.06, 'mid')); } m.html('spokes', paint(o)); let b = ''; for (let i = 0; i < 24; i++) { const t = s.wheel + (i * PI) / 12, c = Math.cos(t), n = Math.sin(t); b += m.poly([[c * (RB - 0.28), n * (RB - 0.28), ZW + 0.14], [c * (RB - 0.1), n * (RB - 0.1), ZW + 0.14]]); } m.attr('rim', 'd', b);
    for (const [k, y] of [['far', -R + 0.09], ['near', R + 0.09]]) { let d = ''; TYRES[k].forEach((t, i) => { const a = (k === 'far' ? 1 : -1) * s.tyre[k][i]; for (const e of [0, PI]) d += m.poly([[t[0] + Math.cos(a + e) * 0.05, y, ZT + Math.sin(a + e) * 0.05], [t[0] + Math.cos(a + e) * 0.2, y, ZT + Math.sin(a + e) * 0.2]]); }); m.attr(`ty-${k}`, 'd', d); }
    let l = ''; for (let i = 0; i < 12; i++) { const x = -0.7 + ((i * 0.4 + s.belt) % 4.8); l += m.poly([[x, 1.62, 0.07], [x, 4.98, 0.07]]); } m.attr('beltl', 'd', l); }
  // the whole line, drawn small on the plate: one dot for each chair, to scale along the line
  { const k = (PLAN.x1 - PLAN.x0) / REF.length, gap = s.v * s.set.T; let d = ''; const dot = (x, y) => { const p = [PLAN.x0 + x * k, y, 0.02]; d += m.poly([p, p]); }; let nearest = 0; for (const c of s.chairs) if (c.q > Q6) nearest = Math.max(nearest, c.q - Q6); else if (c.q > Q1) dot(0, PLAN.y0 + (PLAN.y1 - PLAN.y0) * clamp((c.q - Q1) / (Q6 - Q1)));
    for (let x = nearest % gap; x < REF.length; x += gap) dot(x, PLAN.y1); for (let x = LA + s.due * s.v; x < REF.length; x += gap) dot(x, PLAN.y0); for (const c of s.chairs) if (c.q <= Q1) dot(Q1 - c.q, PLAN.y0); m.attr('plan', 'd', d); }
  // the time of each chair before it reaches the start of the near side decides where its six skiers are
  const near = [], far = [], cur = []; let e = 99;
  for (const c of s.chairs) { const w = where(c.q), t = c.q > Q1 + D && c.q < Q5 ? (c.q - Q4) / U : c.q >= Q5 ? 99 : -99, on = w.side > 0 && w.x >= LOAD; const tr = t >= -7.7 && !on;
    if (t >= -7.7) e = Math.min(e, t === 99 ? 90 : t + 7.7); if (tr) { const x = t > -3.4 ? LOAD - (LOAD - t * U) * 0.55 : mix(GATE, LOAD - (LOAD + 3.4) * 0.55, clamp((t + 7.7) / 4.3)); near.push({ x, y: R, z: 0, key: 'row', o: 1, n: 'queue' }); }
    const sit = on ? Math.round(sm(w.x, LOAD, LOAD + 0.8) * 8) / 8 : -1, up = Math.round(barAt(w) * 10) / 10, lev = w.side ? Math.round(openAt(w.x) * 4) / 4 : 0, hd = w.side === 0 ? Math.round((w.h * 180) / PI / 1.5) * 1.5 : w.side < 0 ? 180 : 0, it = { ...w, key: `${hd}|${up}|${sit}|${lev}`, a: [(hd * PI) / 180, up, sit, lev], o: clamp((X1 - w.x) / 2.2), n: c.mark ? 'mark' : 'chair', mark: c.mark };
    if (w.side < 0) far.push(it); else if (w.side > 0) near.push(it); else (w.t > -PI * 1.29 ? cur : near).push(it); }
  const give = (name, list) => { list.sort((a, b) => a.x - b.x || a.y - b.y); for (let i = 0; i < NS[name]; i++) { const q = list[i], k = `${name}${i}`; if (!q) { m.html(k, ''); continue; } let h = s.cache.get(q.key); if (!h) { h = q.key === 'row' ? paint(skiers(m, local(0), 0)) : chair(m, ...q.a); s.cache.set(q.key, h); } let full = h; if (q.mark) { const kk = 'm' + q.key; full = s.cache.get(kk); if (!full) s.cache.set(kk, (full = `<g class="cl-mark" data-n="mark">${h}</g>`)); } else { const kk = 'n' + q.key; full = s.cache.get(kk); if (!full) s.cache.set(kk, (full = `<g data-n="${q.n}">${h}</g>`)); } m.html(k, full); m.move(k, [q.x, q.y, q.z]); m.attr(k, 'opacity', String(Math.round(q.o * 20) / 20)); } };
  cur.sort((a, b) => a.y - b.y); give('far', far); give('cur', cur); give('near', near);
  // the queue moves up when a row has gone; gates
  const row = s.cache.get('row') ?? s.cache.set('row', paint(skiers(m, local(0), 0))).get('row'), u = sm(e, 0.5, 2.6); for (const i of [0, 1]) { m.html(`q${i}`, row); m.move(`q${i}`, [GATE - ROW * (i + 1 - u), R, 0]); } m.attr('q1', 'opacity', String(Math.round(u * 20) / 20));
  if (e >= 2.6 || e < 0) { m.move('q0', [GATE, R, 0]); m.move('q1', [GATE - ROW, R, 0]); m.attr('q1', 'opacity', '1'); }
  const ga = Math.round((sm(e, -0.1, 0.5) - sm(e, 1.7, 2.5)) * 10) / 10, gx = GATE + 1.32; m.html('gates', paint(BY.flatMap((b) => [-1, 1].map((k) => { const W = local(0), y = R + b + k * 0.26, a = ga * 1.4; return beam(m, W, [gx, y, 0.95], [gx + Math.sin(a) * 0.22, y - k * Math.cos(a) * 0.22, 0.95], 0.04, 0.05, 'hi'); }))));
  grip(m, s);
}

// --- the large grip. u to the right, v up, in the plane x = GRIP.x; the middle of the closed-in rope is 0, 0
const PV = [0.72, 1.55], RR = 0.46;
const arc = (cx, cy, r, a, b, n = 12) => range(n + 1, (i) => { const t = ((a + ((b - a) * i) / n) * PI) / 180; return [cx + r * Math.cos(t), cy + r * Math.sin(t)]; });
const at = (dx) => ([u, v]) => [GRIP.x + dx * GS, GRIP.y - u * GS, GRIP.z + v * GS];
// a plate of any outline (counter-clockwise seen by the reader), from depth x0 to the front x1
export function slabX(m, pts, x0, x1, { cls = 'cl-cut', tone = 'hi' } = {}) {
  const g = m.g, B = at(x0), A = at(x1), n = pts.length, vis = [], q = []; const area = pts.reduce((a, p, i) => { const k = pts[(i + 1) % n]; return a + p[0] * k[1] - k[0] * p[1]; }, 0); if (area < 0) pts = [...pts].reverse();
  for (let i = 0; i < n; i++) { const a = pts[i], b = pts[(i + 1) % n], nn = [0, -(b[1] - a[1]), -(b[0] - a[0])]; vis.push(g.dot(nn, g.V) > 1e-9); if (vis[i]) q.push({ d: g.dot(B(a), g.V) + g.dot(B(b), g.V), f: [B(a), B(b), A(b), A(a)], n: nn }); }
  let l = ''; for (let i = 0; i < n; i++) { const p = (i + n - 1) % n; if (vis[i]) l += m.poly([B(pts[i]), B(pts[(i + 1) % n])]); const a = pts[p], b = pts[i], c = pts[(i + 1) % n], turn = Math.abs(Math.atan2((b[0] - a[0]) * (c[1] - b[1]) - (b[1] - a[1]) * (c[0] - b[0]), (b[0] - a[0]) * (c[0] - b[0]) + (b[1] - a[1]) * (c[1] - b[1]))); if (vis[i] !== vis[p] || (vis[i] && turn > 0.5)) l += m.poly([B(b), A(b)]); }
  return q.sort((a, b) => a.d - b.d).map((o) => { const d = m.poly(o.f, true), t = g.tone(o.n); return tag(d, t); }).join('') + ln(l, tone) + `<path class="ln ${cls}" d="${m.poly(pts.map(A), true)}"/>`;
}
const disc = (m, c, r, x, cls, n = 28) => `<path class="ln ${cls}" d="${m.poly(arc(c[0], c[1], r, 0, 360, n).slice(1).map(at(x)), true)}"/>`;
export const BODY = [...arc(0, 0, RR, 74, 214), [-0.4, -0.6], [-0.66, -0.56], [-0.92, -0.2], [-1, 0.42], [-3.15, 0.42], [-3.15, 0.8], [-1.05, 0.8], [-0.62, 1.15], ...arc(PV[0], PV[1], 0.44, 170, -10), [0.95, 1.1], [0.42, 0.8]];
const JAW = [...arc(0, 0, RR, -34, 52), [0.5, 0.74], [0.42, 1.3], ...arc(PV[0], PV[1], 0.36, 200, 150, 4), [-0.35, 2.32], [-3.7, 2.42], [-3.7, 2.78], [-0.3, 2.78], ...arc(PV[0], PV[1], 0.4, 70, 0, 8), [1.12, 0.9], [1.05, -0.2], [0.72, -0.62], [0.42, -0.6]];
const turn = (a) => { const c = Math.cos(a), s = Math.sin(a); return ([u, v]) => [PV[0] + (u - PV[0]) * c - (v - PV[1]) * s, PV[1] + (u - PV[0]) * s + (v - PV[1]) * c]; };
const SP = [-1.45, -2.45];
function spring(m, u, v0, v1) { const X = -0.45, r = 0.34, n = 5.5, N = 88, back = [], front = [], G = m.g; let cur = null, last = null; for (let i = 0; i <= N; i++) { const t = (i / N) * n * 2 * PI, p = at(X + r * Math.sin(t))([u - r * Math.cos(t), mix(v0 + 0.06, v1 - 0.06, i / N)]), f = Math.sin(t) * G.V[0] + Math.cos(t) * G.V[1] > 0; if (f !== last) { const o = cur; cur = []; if (o) cur.push(o[o.length - 1]); (f ? front : back).push(cur); last = f; } cur.push(p); }
  const wire = (l) => { const d = l.map((p) => m.poly(p, false)).join(''); return `<path class="cl-w1" d="${d}"/><path class="cl-w2" d="${d}"/>`; }; return wire(back) + '@' + wire(front); }
function rope(m, c, slip, x0, x1, face) { // a piece of rope with six strands; slip turns the pattern, which is what a rope running past looks like
  const g = m.g, P = (t, x) => at(x)([c[0] + RR * Math.cos(t), c[1] + RR * Math.sin(t)]), vis = (t) => -Math.cos(t) * g.V[1] + Math.sin(t) * g.V[2] > 0, ed = Math.atan2(g.V[2], -g.V[1]); // direction of the reader
  const a0 = ed - PI / 2, a1 = ed + PI / 2; let body = tag(m.poly([P(a0, x0), P(a1, x0), P(a1, x1), P(a0, x1)], true), 2) + tag(m.poly([...range(13, (i) => P(a0 + ((a1 - a0) * i) / 12, x0)), ...range(13, (i) => P(a1 - ((a1 - a0) * i) / 12, x1))], true), 2), l = ''; const K = 1.5;
  for (let j = 0; j < 12; j++) { let c1 = []; for (let i = 0; i <= 26; i++) { const x = mix(x0, x1, i / 26), t = (j * PI) / 6 * 2 + K * x + slip * K, on = vis(t); if (on) c1.push(P(t, x)); if (!on || i === 26) { if (c1.length > 1) l += m.poly(c1, false); c1 = []; } } if (j >= 5) break; }
  if (!face) return body + ln(l, 'mid') + ln(m.poly([P(a0, x0), P(a0, x1)]) + m.poly([P(a1, x0), P(a1, x1)]) + m.poly(range(13, (i) => P(a0 + ((a1 - a0) * i) / 12, x0)), false), 'hi'); let end = disc(m, c, RR, x1, 'cl-rope'); const ph = K * x1 + slip * K; for (let j = 0; j < 6; j++) { const t = ph + ((j + 0.5) * PI) / 3, q = [c[0] + RR * 0.655 * Math.cos(t), c[1] + RR * 0.655 * Math.sin(t)]; end += disc(m, q, RR * 0.32, x1, 'cl-strand', 14) + `<path class="cl-wire" d="${range(6, (k) => { const a = t + (k * PI) / 3, o = at(x1)([q[0] + 0.085 * Math.cos(a), q[1] + 0.085 * Math.sin(a)]); return m.poly([o, o]); }).join('')}"/>`; } end += disc(m, c, RR * 0.31, x1, 'cl-core', 14);
  return body + ln(l, 'mid') + ln(m.poly([P(a0, x0), P(a0, x1)]) + m.poly([P(a1, x0), P(a1, x1)]) , 'hi') + end;
}
function grip(m, s) {
  const o = s.open, th = 0.27 * o, T = turn(th), out = s.out, drop = [-0.12 * sm(out, 0.6, 1), -1.5 * out], key = [o.toFixed(3), out.toFixed(3), (s.slip % 100).toFixed(2)].join(); if (key === s.gk) return; s.gk = key;
  const roll = T([-3.95, 2.6]), top = roll[1] + 0.3, name = (n, h) => `<g data-n="${n}">${h}</g>`, sp = SP.map((u) => { const e = T([u, 2.36]); return spring(m, u, 0.84, e[1] - 0.02).split('@'); });
  const rampV = top + (1 - sm(o, 0, 0.12)) * 0.42;
  m.html('g-rope', rope(m, drop, s.slip * 0.22, -2.2, 0, false)); m.html('g-end', rope(m, drop, s.slip * 0.22, 0.02, 0.16, true));
  m.html('g-ramp', slabX(m, [[-4.85, rampV], [-3.35, rampV], [-3.35, rampV + 0.34], [-4.85, rampV + 0.34]], -0.75, 0.1, {}));
  m.html('g-lever', name('gspring', sp.map((q) => q[0]).join('') + SP.map((u) => slabX(m, [[u - 0.09, 0.8], [u + 0.09, 0.8], [u + 0.09, 1.62], [u - 0.09, 1.62]], -0.54, -0.36, { cls: 'cl-pin' })).join('') + sp.map((q) => q[1]).join('')) + name('gjaw', slabX(m, arc(roll[0], roll[1], 0.3, 0, 354, 26), -0.62, -0.02, { cls: 'cl-roll' }) + slabX(m, JAW.map(T), -0.62, 0.02, { cls: 'cl-jaw' }) + disc(m, roll, 0.11, 0.03, 'cl-pin', 14) + slabX(m, arc(PV[0], PV[1], 0.17, 0, 348, 18), 0.02, 0.1, { cls: 'cl-pin' })));
}
