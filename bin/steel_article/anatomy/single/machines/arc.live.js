// Electric arc furnace, cut along its middle (y = 0): what moves and what is said. Used by the build (first picture) and by the page.
// Metres. x runs from the slag door to the tap hole, y from the transformer to the reader. The furnace is drawn upright and carried by lean() and swing().
export const CZ = 8.3, RR = 4.5, TILT = 0.23, PIV = [1.2, -5], SWING = -1.4, TOP = 9.7, OUTR = 3.4, CAR0 = 3.9, CAR1 = 8.2, DECK = 0.72, TAP = 3.7;
export const ROD = 0.305, RODS = [[-0.541, -0.312], [0, 0.625], [0.541, -0.312]], LEN = 5.6, UPT = 10.35; // graphite rods of 61 cm on a circle of 1.25 m
export const HIN = [[-2.85, 7.25], [-2.6, 6.55], [-1.95, 6], [-1, 5.72], [0, 5.65], [1.2, 5.65], [2.4, 5.68], [3.3, 5.72], [4, 5.85], [4.1, 6.5]], HOUT = [[-3.33, 7.25], [-3.33, 6.35], [-2.85, 5.55], [-1.9, 5.1], [0, 4.97], [1.2, 4.97], [2.5, 4.97], [3.5, 4.97], [4.33, 5], [4.33, 6.5]];
export const CAV = [[-3.12, 9.7], [-3.12, 7.25], ...HIN, [3.95, 6.88], [3.12, 7], [3.12, 9.7]], FULL_Z = 6.78, BASKET = [10.25, 14.3, 2.85];
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), mix = (a, b, u) => a + (b - a) * u, sm = (t, a, b) => { const u = clamp((t - a) / (b - a)); return u * u * (3 - 2 * u); }, fmt = (v) => Math.round(v).toLocaleString('en-US');
const F = (v) => Math.round(v * 100) / 100, F1 = (v) => Math.round(v * 10) / 10, H = (i, k) => { const v = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return v - Math.floor(v); };

export const END = 31.5, POSTER = 11.7, ON = 9.2, OFF = 18.6, STEPS = [2.2, 4.1, 7, 9.1, 11.7, 14.4, 18, 22.4, 27.4, END];
export const CONTROLS = [{ type: 'button', key: 'heat', label: 'Start a heat' }];
export const format = (key, v) => String(v);
export const PARTS = {
  electrode: ['Graphite electrodes', 'three, one for each phase of the grid, 61 centimetres thick. They burn away as they work'],
  arc: ['Arc', 'far hotter than the steel has to become'],
  scrap: ['Scrap', 'the arcs eat their way down through it'],
  steel: ['Liquid steel', 'at the end a bit over 1,600 °C'],
  hearth: ['Hearth', 'a bowl of brick that holds the liquid steel'],
  panels: ['Water-cooled wall', 'tubes with water in them. The scrap shields them from the arcs at first'],
  burner: ['Burners', 'they help with gas and oxygen once the pile has sunk'],
  door: ['Slag door', 'here a manipulator takes samples and the temperature'],
  taphole: ['Tap hole', 'in the floor, at one side: slag stays behind'],
  roof: ['Roof', 'swings aside together with the electrodes'],
  arm: ['Electrode arms', 'they hold the rods and carry the current'],
  mast: ['Masts', 'they move the electrodes up and down'],
  cables: ['Cables', 'they hang loose, because arms and furnace move'],
  water: ['Cooling water', 'carries away part of the heat. Hoses follow the furnace when it tilts'],
  transformer: ['Transformer', 'high voltage in, very large currents out. It stands behind a wall'],
  duct: ['Fume duct', 'the dust goes to a filter'],
  cradle: ['Tilting cradle', 'the furnace rolls on curved feet like a rocking chair'],
  basket: ['Scrap basket', 'its floor opens like two jaws. Cut open here'],
  ladle: ['Ladle', 'takes one heat, here 130 tonnes'],
  probe: ['Manipulator', 'measures through the slag door, so that nobody has to stand there'],
  person: ['A person', '1.75 m tall, for scale'],
};

// --- the scrap: pieces with a shape of their own, always the same ones
const KIND = ['beam', 'sheet', 'curl', 'plate', 'coil', 'angle', 'tube', 'bale', 'beam', 'sheet', 'curl', 'wheel', 'plate', 'angle', 'bar'];
function pieces() {
  const out = [], put = (x, y, z, i, big = 1) => out.push({ x, y, z, d: Math.hypot(x, y), kind: KIND[Math.floor(H(i, 1) * KIND.length)], a: H(i, 2) * 6.283, e: (H(i, 3) - 0.5) * 1.5, k: (0.8 + 0.45 * H(i, 4)) * big, i });
  let n = 0; const top = (x, y) => 9.3 - 0.1 * Math.hypot(x, y) + 0.25 * Math.sin(x * 2.1 + 1) * 0.6;
  for (const [y0, step] of [[-1.15, 0.72], [-0.32, 0.56]]) for (let z = 5.95; z < 9.5; z += step * 0.82) for (let x = -2.85; x < 2.95; x += step) { n++; const X = x + (H(n, 5) - 0.5) * 0.3, Z = z + (H(n, 6) - 0.5) * 0.26, half = Z > 7.25 ? 2.8 : 2.45 - (7.25 - Z) * 0.75; if (Math.abs(X) > half || Z > top(X, 0)) continue; put(X, y0 + H(n, 7) * 0.16, Z, n); }
  for (let y = -2.75; y < -0.5; y += 0.55) for (let x = -2.8; x < 2.9; x += 0.62) { n++; const X = x + (H(n, 5) - 0.5) * 0.3, Y = y + (H(n, 7) - 0.5) * 0.25; if (Math.hypot(X, Y) > 2.72) continue; put(X, Y, top(X, Y) - 0.05 - 0.2 * H(n, 6), n, 1.1); }
  return out;
}
const round = (r, n) => Array.from({ length: n }, (_, i) => [Math.cos((i / n) * 6.2832) * r, Math.sin((i / n) * 6.2832) * r]);
const SHAPE = { beam: [[[-0.17, -0.2], [0.17, -0.2], [0.17, -0.14], [0.035, -0.14], [0.035, 0.14], [0.17, 0.14], [0.17, 0.2], [-0.17, 0.2], [-0.17, 0.14], [-0.035, 0.14], [-0.035, -0.14], [-0.17, -0.14]], 1.05], sheet: [[[-0.5, 0], [-0.16, 0.16], [0.14, -0.06], [0.5, 0.12], [0.5, 0.155], [0.14, -0.025], [-0.16, 0.195], [-0.5, 0.035]], 0.72], plate: [[[-0.4, -0.03], [0.4, -0.03], [0.4, 0.03], [-0.4, 0.03]], 0.62], coil: [round(0.36, 14), 0.42], angle: [[[-0.18, -0.18], [0.2, -0.18], [0.2, -0.13], [-0.13, -0.13], [-0.13, 0.2], [-0.18, 0.2]], 1.1], tube: [round(0.13, 10), 1.15], bale: [[[-0.25, -0.22], [0.25, -0.22], [0.25, 0.22], [-0.25, 0.22]], 0.6], wheel: [round(0.31, 14), 0.17], bar: [round(0.05, 6), 1.5] };
// screen outlines of one piece, relative to its place; tones 0 to 4 as everywhere
function outline(g, s, p) {
  const [prof, L0] = SHAPE[p.kind] ?? [[], 0], ca = Math.cos(p.a), sa = Math.sin(p.a), ce = Math.cos(p.e), se = Math.sin(p.e), a = [ca * ce, sa * ce, se], u = [-sa, ca, 0], v = g.cross(a, u), O = g.S([0, 0, 0]), at = (q, r, l) => { const c = g.S([0, 1, 2].map((i) => (a[i] * l + u[i] * q + v[i] * r) * p.k * s)); return [c[0] - O[0], c[1] - O[1]]; };
  if (p.kind === 'curl') { const pts = Array.from({ length: 26 }, (_, i) => { const t = (i / 25) * 17; return at(Math.cos(t) * 0.12, Math.sin(t) * 0.12, (i / 25 - 0.5) * 0.85); }); return { curl: pts }; }
  const f = [], n3 = (q, r) => [0, 1, 2].map((i) => u[i] * q + v[i] * r), h = L0 / 2, near = g.dot(a, g.V) > 0 ? 1 : -1; let q = [];
  prof.forEach((c, i) => { const e = prof[(i + 1) % prof.length], n = n3(e[1] - c[1], c[0] - e[0]); if (g.dot(n, g.V) > 1e-6) q.push([g.dot(n3((c[0] + e[0]) / 2, (c[1] + e[1]) / 2), g.V), g.tone(n), [at(...c, -h), at(...e, -h), at(...e, h), at(...c, h)]]); });
  q.sort((x, y) => x[0] - y[0]); for (const x of q) f.push([x[1], x[2]]); f.push([g.tone(g.mul(a, near)), prof.map((c) => at(...c, h * near))]);
  const o = { faces: f }; if (p.kind === 'coil') o.lines = [0.29, 0.22].map((r) => round(r, 12).map((c) => at(...c, h * near))); if (p.kind === 'coil' || p.kind === 'tube' || p.kind === 'wheel') o.hole = round(p.kind === 'coil' ? 0.15 : p.kind === 'tube' ? 0.09 : 0.11, 10).map((c) => at(...c, h * near)); if (p.kind === 'wheel') o.lines = [round(0.23, 12).map((c) => at(...c, h * near))]; if (p.kind === 'bale') o.lines = [-0.12, 0.12].map((l) => [at(0.25, -0.22, l), at(0.25, 0.22, l), at(-0.25, 0.22, l), at(-0.25, -0.22, l)]);
  return o;
}
const path = (pts, X, Y, z = true) => { let d = `M${F1(pts[0][0] + X)} ${F1(pts[0][1] + Y)}`; for (let i = 1; i < pts.length; i++) d += `L${F1(pts[i][0] + X)} ${F1(pts[i][1] + Y)}`; return z ? d + 'Z' : d; };
function piece(o, X, Y, c) {
  if (o.curl) { const d = path(o.curl, X, Y, false); return `<path class="hl" d="${d}" style="fill:none;stroke:${c.edge};stroke-width:2.6px"/><path class="hl" d="${d}" style="fill:none;stroke:${c.shade[3]};stroke-width:1.4px"/>`; }
  const by = ['', '', '', '', '']; let all = ''; const cap = o.faces[o.faces.length - 1]; for (const [t, pts] of o.faces) { const d = path(pts, X, Y); all += d; if (pts !== cap[1]) by[t] += d; }
  return by.map((d, t) => (d ? `<path d="${d}" fill="${t === 4 ? c.top : c.shade[t]}"/>` : '')).join('') + `<path d="${path(cap[1], X, Y)}" fill="${cap[0] === 4 ? c.top : c.shade[cap[0]]}"/>` + (o.hole ? `<path d="${path(o.hole, X, Y)}" fill="${c.edge}"/>` : '') + `<path class="hl" d="${all}${(o.lines ?? []).map((l) => path(l, X, Y)).join('')}" style="fill:none;stroke:${c.edge}"/>`;
}

export function init(args, phys) { return { set: {}, t: POSTER, on: false, run: 2, fresh: true, p: pieces() }; }
export function act(s, key, still) {
  if (still) { if (s.fresh) { s.t = 0; s.fresh = false; } s.t = s.t >= END ? STEPS[0] : STEPS.find((v) => v > s.t + 0.01) ?? STEPS[0]; s.still = true; return; }
  if (s.fresh || s.t >= END) { s.t = 0; s.fresh = false; s.on = true; return; } s.on = !s.on;
}
export function step(s, dt, jump) { s.run += dt; if (s.on) { s.t += dt; if (s.t >= END) { s.t = END; s.on = false; } } }

// how far a column of scrap at the distance d from the middle has gone (0 whole, 1 melted)
const gone = (d, t) => { const far = Math.max(0, d - 0.95); return clamp((t - (ON + 0.1 + far * 0.8)) / (2.9 + far * 1.1)); };
const hTop = (x) => 9.4 - 0.1 * Math.abs(x) + 0.15 * Math.sin(x * 2.1 + 1), FLOORZ = (x) => 5.65 + Math.max(0, Math.abs(x) - 1) * 0.42;
export function stateOf(t) {
  const tap = clamp((t - 20.8) / 3.4), melt = sm(t, ON + 0.6, 16.9);
  const open = sm(t, 0.5, 2.1) - sm(t, 6.4, 8), lift = 0.55 * (sm(t, 0, 0.6) - sm(t, 7.9, 8.5)), centre = 5.7 + (hTop(0) - 5.7) * (1 - gone(0, t)), bath = t < ON ? 0.13 : 0.13 + 0.87 * melt * (1 - tap), zb = 5.65 + (FULL_Z - 5.65) * Math.pow(bath, 0.6);
  const work = Math.max(centre, zb) + 0.33, tip = t < 8.2 ? UPT : t < ON ? mix(UPT, hTop(0) + 0.4, sm(t, 8.2, ON)) : t < OFF ? work : mix(FULL_Z + 0.33, UPT, sm(t, OFF, 19.7));
  return { open, lift, tip, arc: t > ON - 0.05 && t < OFF, bath, melt, tap, flow: sm(t, 20.6, 20.9) * (1 - sm(t, 24, 24.25)), out: tap, th: TILT * (sm(t, 19.6, 21.2) - sm(t, 24.1, 25.4)), basket: 13 * (1 - sm(t, 1.5, 3.5) + sm(t, 5.4, 7.2)), jaws: sm(t, 3.6, 4) - sm(t, 5.4, 6.2), drop: t - 3.75, foam: sm(t, 15.8, 17) * (1 - sm(t, 18.6, 19.8)), burn: sm(t, 12.6, 13.4) * (1 - sm(t, 17.8, 18.4)),
    car: CAR0 + (CAR1 - CAR0) * (sm(t, 25, 26.4) - sm(t, 30.1, END)), hook: 21 * (1 - sm(t, 25.6, 26.9)), up: 21 * (sm(t, 27.3, 28.6) - sm(t, 28.8, 29.8)), gone: 21 * sm(t, 29.9, 31.2), full: t < 28.7 ? tap : 0, T: t < ON ? 1520 : t < 25 ? mix(1520, 1620, sm(t, 13, 18)) : 1600 };
}
// on a phone the view follows the roof, then the ladle
export function pan(s) { if (s.fresh) return [0, 0]; const t = s.t, a = sm(t, 0.5, 2) - sm(t, 6.4, 8), b = sm(t, 25, 26.4) - sm(t, 30.1, END); return [1.1 * a + 3.1 * b, 1.4 * b]; }

const SAY = [
  [0.01, 'ready for the next heat', 'The steel is out and an empty ladle is back in place. <b>The next heat can begin.</b>'],
  [2.3, 'the roof swings aside', '<b>The roof swings aside</b> with the electrodes. A little steel has stayed in from the last heat.'],
  [5.5, 'the basket opens', '<b>A basket drops the scrap</b>: cut beams, sheets, turnings, coils. The furnace drawn here takes two such loads for 130 tonnes, only one is shown.'],
  [8.1, 'the roof closes', 'The basket leaves and <b>the roof closes</b> again.'],
  [9.2, 'the electrodes come down', '<b>Three graphite rods, 61 centimetres thick</b>, come down on the pile. Then the voltage is switched on and the arcs strike.'],
  [12.5, 'the arcs eat into the pile', '<b>The arcs eat their way down</b> through the pile, with a noise like continuous thunder. The scrap at the wall still shields the tubes from them.'],
  [16.6, 'the pile sinks into the pool', '<b>The scrap collapses into a pool.</b> Now oxygen and burners help along.'],
  [18.6, 'all melted, under foaming slag', 'Everything is liquid. <b>Slag foams up around the arcs</b> while the steel gets its last heat.'],
  [20.4, 'power off, the furnace tilts', 'The power is off. <b>50 to 60 minutes after the last tapping</b> the furnace begins to tilt.'],
  [24.3, 'tapping, a bit over 1,600 °C', '<b>The steel runs into the ladle</b> through a hole in the floor, at a bit over 1,600 °C. The slag stays behind.'],
  [27.2, 'the ladle rolls out', '<b>130 tonnes of steel</b> roll out from under the furnace. The fine work is done in the ladle.'],
  [31.49, 'the crane changes the ladle', 'A crane takes the full ladle away and brings an empty one. After that the round begins again with new scrap.'],
  [99, 'ready for the next heat', 'The steel is out and an empty ladle is back in place. <b>The next heat can begin.</b>'],
];
export function read(s) {
  const t = s.t, q = stateOf(t), say = SAY.find((v) => t <= v[0]) ?? SAY[SAY.length - 1], e = clamp((t - ON) / (OFF - ON)), m = t < ON ? 0 : q.melt;
  const status = s.fresh ? 'in the middle of a heat' : !s.on && !s.still && t < END ? `stopped: ${say[1]}` : say[1];
  return { of: 'One heat, a furnace for 130 tonnes', cells: [['electricity so far, per tonne', t < ON || t >= END ? '0 kWh' : 390 * e < 12 ? 'about 5 kWh' : `${fmt(Math.round(340 * e / 5) * 5)} to ${fmt(Math.round(390 * e / 5) * 5)} kWh`], ['scrap melted', t < 3.9 || t >= END ? 'none yet' : t < ON || m < 0.01 ? 'none yet' : `${fmt(m * 100)} %`], ['power', q.arc ? 'on' : 'off'], ['steel in the ladle', q.full > 0.005 ? `${fmt(130 * q.full)} t` : 'none']],
    status, say: s.fresh ? '<b>Three arcs eat into a pile of scrap.</b> Press the button to see a whole heat, from the basket to the ladle.' : say[2], buttons: { heat: { label: s.fresh ? 'Start a heat' : s.still ? (t >= END ? 'Next heat' : 'Next step') : s.on ? 'Stop' : t >= END ? 'Next heat' : 'Go on' } } };
}

export function lean(p, th) { const sn = Math.sin(th), cs = Math.cos(th), dz = p[2] - CZ; return [RR * th + cs * p[0] + sn * dz, p[1], CZ + cs * dz - sn * p[0]]; }
export function swing(p, q) { const a = SWING * q.open, c = Math.cos(a), k = Math.sin(a), dx = p[0] - PIV[0], dy = p[1] - PIV[1]; return lean([PIV[0] + c * dx - k * dy, PIV[1] + k * dx + c * dy, p[2] + q.lift], q.th); }

export function draw(m, s) {
  const beat = [Math.floor(s.run * 30), Math.floor(s.t * 30), s.on].join(); if (s.beat === beat) return; s.beat = beat; // 30 pictures a second are enough, Safari paints every one anew
  const t = s.t, q = stateOf(t), g = m.g, k = m.s, S = m.S, still = (key, v, fn) => { s.memo ??= {}; if (s.memo[key] === v) return; s.memo[key] = v; fn(); };
  const LE = (p) => lean(p, q.th), SW = (p) => swing(p, q), P = (T, pts, c = true) => g.path(pts.map((p) => S(T(p))), c), f4 = (v) => v.toFixed(4);
  const lay = (T, y = 0) => { const o = S(T([0, y, 0])), a = S(T([1, y, 0])), b = S(T([0, y, 1])); return `matrix(${f4(a[0] - o[0])} ${f4(a[1] - o[1])} ${f4(b[0] - o[0])} ${f4(b[1] - o[1])} ${o[0].toFixed(2)} ${o[1].toFixed(2)})`; };
  const frame = (T, o) => { const O = m.w(T(o)), ax = (d) => g.unit(g.sub(m.w(T(g.add(o, d))), O)); return { o: O, a: ax([0, 0, 1]), u: ax([1, 0, 0]), v: ax([0, 1, 0]) }; };
  const turn = (T, o, prof, a0, a1, n, opt) => g.turn(frame(T, o), prof.map(([z, r]) => [z * k, r * k]), a0, a1, n, opt), PI = Math.PI, line = (d, tone = 'lo', x = '') => `<path class="iso-line" data-tone="${tone}" d="${d}"${x}/>`;
  function box(T, x0, y0, z0, x1, y1, z1, tone = 'mid') { const c = [[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0], [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]].map((p) => m.w(T(p))); let o = '', l = ''; for (const f of [[0, 3, 2, 1], [4, 5, 6, 7], [0, 1, 5, 4], [2, 3, 7, 6], [1, 2, 6, 5], [3, 0, 4, 7]]) { const v = f.map((i) => c[i]), n = g.cross(g.sub(v[1], v[0]), g.sub(v[2], v[1])); if (g.dot(n, g.V) <= 1e-6) continue; const d = g.poly(v, true), e = g.tone(n); o += e === 4 ? `<path class="iso-top" d="${d}"/>` : `<path class="iso-shade" data-shade="${e}" d="${d}"/>`; l += d; } return o + line(l, tone); }
  function tube(T, pts, r, tone = 'mid') { const c = pts.map((p) => m.w(T(p))), n = 12; let u = null; const grid = c.map((p, i) => { const d = g.unit(g.sub(c[Math.min(c.length - 1, i + 1)], c[Math.max(0, i - 1)])); if (!u) u = g.unit(g.cross(Math.abs(d[2]) > 0.9 ? [0, 1, 0] : [0, 0, 1], d)); u = g.unit(g.sub(u, g.mul(d, g.dot(u, d)))); const v = g.cross(d, u); return Array.from({ length: n + 1 }, (_, j) => { const a = (j / n) * 2 * PI; return g.add(p, g.add(g.mul(u, Math.cos(a) * r * k), g.mul(v, Math.sin(a) * r * k))); }); }); return g.sheet(grid, { wrap: true, tone, crease: 0.9 }); }
  const cable = (pts, w = 3) => { const d = g.path(pts.map(S)); return `<path class="hl" d="${d}" style="fill:none;stroke:#5a6680;stroke-width:${w}px"/><path class="hl" d="${d}" style="fill:none;stroke:#dfe4ec;stroke-width:${w - 1.5}px"/>`; };
  const TH = q.th.toFixed(4), SK = [q.open, q.lift, q.th].map((v) => v.toFixed(4)).join(), ARC = q.arc ? 1 : 0, wob = (i) => (ARC ? 0.05 * Math.sin(s.run * (2.3 + i * 0.7) + i * 2) : 0), clampZ = (i) => q.tip + wob(i) + 4.55;

  // --- ladle on its car, and the crane that changes it
  const X = q.car, h = m.heat(q.T), LK = [X, q.hook, q.up, q.gone, q.full].map((v) => v.toFixed(3)).join();
  still('ladle', LK, () => {
    const I = (p) => p, wheel = (x) => `<g transform="${m.xz(1.32)}"><path class="ln cut2" d='${m.disc(x, 0.4, 0.3)}'/><path class="ln" d='M${F(x + 0.3 * Math.cos(X * 3.3))} ${F(0.4 + 0.3 * Math.sin(-X * 3.3))}L${F(x - 0.3 * Math.cos(X * 3.3))} ${F(0.4 - 0.3 * Math.sin(-X * 3.3))}'/></g>`;
    m.html('car', box(I, X - 2.05, -1.7, 0.34, X + 2.05, 1.2, DECK) + [-1.4, 1.4].map((d) => wheel(X + d)).join('') + box(I, X - 1.9, -1.3, DECK, X - 1.35, 0, DECK + 0.28) + box(I, X + 1.35, -1.3, DECK, X + 1.9, 0, DECK + 0.28));
    const z = DECK + 0.18 + q.up, v = m.vessel({ o: [X, z], outer: [[0, 1.62], [2.95, 1.86]], wall: 0.27, floor: 0.32, area: 6.95 * q.full, T: q.T, slag: 0, n: 20, ring: [1.75, 2.1, 1.8, 2.06] });
    const surf = q.full > 0.02 && v.lvl ? `<path class="hl" d="${g.path(Array.from({ length: 21 }, (_, i) => { const a = PI + (i / 20) * PI, r = 1.38 + 0.08 * (v.lvl - z) - 0.02; return S([X + Math.cos(a) * r, Math.sin(a) * r, v.lvl]); }), true)}" style="fill:${h.core};stroke:${h.edge}"/>` : '';
    const cut = v.svg.lastIndexOf('<g transform='), lad = v.svg.slice(0, cut) + surf + v.svg.slice(cut);
    const hk = q.hook < 20.9 || q.up > 0 ? (() => { const up = Math.max(q.hook, q.gone) + q.up, zt = DECK + 0.18 + 1.92 + up, plate = (y) => `<g transform="${m.xz(y)}"><path class="ln cut2" d='${m.flat([[X - 0.16, zt - 0.3], [X + 0.16, zt - 0.3], [X + 0.16, zt + 2.6], [X - 0.16, zt + 2.6]])}'/></g>`; return [plate(-2.15), plate(0.12) + `<g transform="${m.xz(0.12)}"><path class="ln" style="fill:#fff" d='${m.disc(X, zt, 0.2)}'/></g>` + box(I, X - 0.26, -2.4, zt + 2.6, X + 0.26, 0.3, zt + 3.1) + line([-2, -1.7, -0.5, -0.2].map((y) => g.path([S([X, y, zt + 3.1]), S([X, y, zt + 26])])).join(''), 'mid')]; })() : ['', ''];
    m.html('ladle', hk[0] + lad + hk[1]);
  });

  // --- foot, rockers, tilting cylinder
  still('cradle', TH, () => {
    const seg = (y) => { const pts = []; for (let i = 0; i <= 14; i++) { const a = -0.62 + (i / 14) * 1.24; pts.push([Math.sin(a) * RR, y, CZ - Math.cos(a) * RR]); } return [...pts, [2.62, y, 4.75], [-2.62, y, 4.75]]; };
    const roll = (y0, y1) => { const a = seg(y0), b = seg(y1); let o = ''; for (let i = 0; i < 15; i++) { const v = [a[i], a[i + 1], b[i + 1], b[i]].map((p) => m.w(LE(p))), n = g.cross(g.sub(v[1], v[0]), g.sub(v[2], v[1])), c = g.dot(n, [0, 0, 1]) > 0 && i < 14 ? g.mul(n, -1) : n; if (Math.abs(g.dot(g.unit(n), g.V)) > 0.02 && (i === 14 ? c[0] > 0 : g.dot(g.dot(n, [0, 0, 1]) < 0 ? n : g.mul(n, -1), g.V) > 0)) o += `<path class="iso-shade" data-shade="1" d="${g.poly(v, true)}"/>`; } return o + `<path class="ln cut2" d="${P(LE, b)}"/><path class="ln t-lo" style="fill:none" d="${P(LE, b.map(([x, y, z]) => [x * 0.86, y, z * 0.86 + 4.5 * 0.14 + 0.02]))}"/>`; };
    m.html('cradle', roll(-3.1, -2.7) + box(LE, -3.5, -5.7, 4.72, 2.9, -0.02, 4.98) + roll(-0.45, -0.02) );
    const a = [-3.05, -0.25, 1.1], b = LE([-3.2, -0.25, 4.72]), mid = [0, 1, 2].map((i) => mix(a[i], b[i], 0.62)), d = g.path([a, mid].map(S)), e = g.path([mid, b].map(S));
    m.html('piston', `<path class="hl" d="${e}" style="fill:none;stroke:#1c2b48;stroke-width:4.6px"/><path class="hl" d="${e}" style="fill:none;stroke:#fff;stroke-width:3.2px"/><path class="hl" d="${d}" style="fill:none;stroke:#1c2b48;stroke-width:10px"/><path class="hl" d="${d}" style="fill:none;stroke:#e3e7ee;stroke-width:8.6px"/>`);
  });

  // --- shell: the back half from inside, wall of tubes, then the flat cut (built once, only laid again)
  still('shell', TH, () => {
    let o = turn(LE, [0, 0, 0], [[4.97, 0], [5.1, 1.9], [5.55, 2.85], [6.35, OUTR], [7.25, OUTR], [TOP - 0.16, OUTR]], PI, 2 * PI, 26, { inside: 'arcback' });
    o += turn(LE, [0, 0, 0], [[TOP - 0.16, 3.4], [TOP - 0.16, 3.62], [TOP, 3.62], [TOP, 3.12], [7.25, 3.12]], PI, 2 * PI, 26, { inside: 'arcwall' });
    const arc = (r, z, a = PI, b = 2 * PI) => P(LE, Array.from({ length: 25 }, (_, i) => { const u = a + ((b - a) * i) / 24; return [Math.cos(u) * r, Math.sin(u) * r, z]; }), false);
    let tubes = '', joints = ''; for (let z = 7.4; z < TOP - 0.05; z += 0.21) tubes += arc(3.1, z); for (let i = 1; i < 8; i++) { const u = PI + (i / 8) * PI, c = Math.cos(u) * 3.1, d = Math.sin(u) * 3.1; joints += P(LE, [[c, d, 7.27], [c, d, TOP]], false); }
    o += `<g data-n="panels">${line(tubes, 'lo')}${line(joints, 'mid')}</g>`;
    // the brick bowl behind the cut
    o += `<g data-n="hearth">${turn(LE, [0, 0, 0], [[5.65, 0], [5.72, 1], [6, 1.95], [6.55, 2.6], [7.25, 2.85], [7.25, 3.12]], PI, 2 * PI, 26, { inside: 'arcbowl' })}${line(arc(2.72, 6.9) + arc(2.6, 6.55) + arc(2.28, 6.25), 'lo')}</g>`;
    for (const u of [1.1, 1.25]) { const c = Math.cos(u * PI), d = Math.sin(u * PI), z = 8; o += `<g data-n="burner"><path class="ln" style="fill:#5d6880" d="${P(LE, Array.from({ length: 10 }, (_, i) => { const a = (i / 10) * 2 * PI; return [c * 3.08 - d * 0.17 * Math.cos(a), d * 3.08 + c * 0.17 * Math.cos(a), z + 0.17 * Math.sin(a)]; }))}"/></g>`; }
    m.html('shell', o);
    // the side of the shell that shows its outside stands in front of what is in the furnace
    m.html('shellr', turn(LE, [0, 0, 0], [[6.35, OUTR], [7.25, OUTR], [TOP - 0.16, OUTR], [TOP - 0.16, 3.62], [TOP, 3.62], [TOP, 3.12]], 1.72 * PI, 2 * PI, 12, {}) + line(P(LE, Array.from({ length: 8 }, (_, i) => { const u = (1.75 + (i / 7) * 0.25) * PI; return [Math.cos(u) * OUTR, Math.sin(u) * OUTR, 7.25]; }), false) + [1.8, 1.88].map((u) => P(LE, [[Math.cos(u * PI) * OUTR, Math.sin(u * PI) * OUTR, 7.25], [Math.cos(u * PI) * OUTR, Math.sin(u * PI) * OUTR, TOP - 0.16]], false)).join(''), 'faint'));
    m.html('nose', box(LE, 3.35, -0.95, 4.97, 4.36, -0.01, 7.2) + `<g transform="${lay(LE)}"><path d='M3 5.7L3.3 5.72L4 5.85L4.1 6.5L3.95 6.88L3.12 7L3 7Z' fill="#cad1dc"/></g>`); m.attr('cut', 'transform', lay(LE));
  });
  m.attr('tapplate', 'transform', `translate(${F(0.75 * sm(t, 20.3, 20.7) * (1 - sm(t, 24.3, 24.8)))} 0)`);

  // --- bath: level from the area left in the leaning bowl
  const BK = [TH, q.bath.toFixed(3), Math.round(q.T / 10), q.foam.toFixed(2), q.foam > 0 ? Math.floor(s.run * 12) : 0].join();
  still('bath', BK, () => {
    const cav = CAV.map(([x, z]) => { const p = LE([x, 0, z]); return [p[0], p[2]]; }), cut = (lvl) => { const o = []; cav.forEach((p, i) => { const e = cav[(i + 1) % cav.length], a = p[1] <= lvl, b = e[1] <= lvl; if (a) o.push(p); if (a !== b) { const u = (lvl - p[1]) / (e[1] - p[1]); o.push([p[0] + (e[0] - p[0]) * u, lvl]); } }); return o; }, area = (l) => Math.abs(l.reduce((a, p, i) => { const e = l[(i + 1) % l.length]; return a + p[0] * e[1] - e[0] * p[1]; }, 0)) / 2;
    let lo = 4, hi = 9; const want = 5.9 * q.bath; for (let i = 0; i < 20; i++) { const c = (lo + hi) / 2; if (area(cut(c)) < want) lo = c; else hi = c; } s.lvl = lo;
    const flat = cut(lo), xs = flat.filter((p) => Math.abs(p[1] - lo) < 1e-5).map((p) => p[0]), a = Math.min(...xs), b = Math.max(...xs); s.span = [a, b];
    const half = (z, cls) => { const [a, b] = s.span, c = (a + Math.min(b, a + 5.75)) / 2, r = (Math.min(b, a + 5.75) - a) / 2; return `<path class="hl" d="${g.path([...Array.from({ length: 21 }, (_, i) => { const u = PI + (i / 20) * PI; return S([c + Math.cos(u) * r, Math.sin(u) * Math.min(2.75, r * 1.02), z]); }), S([b, 0, z])], true)}" style="${cls}"/>`; };
    let foam = ''; const top = lo + 0.6 * q.foam, sl = m.heat(1480);
    if (q.foam > 0.02) { const f = cut(top), xf = f.filter((p) => Math.abs(p[1] - top) < 1e-5).map((p) => p[0]), c = Math.min(...xf), d = Math.max(...xf); s.span = [c, d]; let bumps = '', bub = ''; for (let i = 0; i <= 15; i++) { const r = 0.16 + 0.07 * Math.sin(i * 2.3 + s.run * 1.4); bumps += m.disc(mix(c + 0.2, d - 0.2, i / 15), top - 0.03, r); } for (let i = 0; i < 44; i++) { const v = (s.run * 0.45 + H(i, 2)) % 1, x = mix(c + 0.3, d - 0.3, H(i, 1)); bub += m.disc(x, mix(lo + 0.06, top - 0.06, v), 0.03 + 0.05 * H(i, 3)); }
      m.html('pool', half(top, `fill:${sl.core};stroke:${sl.edge}`)); foam = `<path class="hl" d='${bumps}' style="fill:${sl.core};stroke:${sl.edge}"/><path d='${m.flat(f)}' style="fill:${sl.core}"/><path class="hl" d='${bub}' style="fill:#fff6da;stroke:${sl.edge}"/>`; } else m.html('pool', half(lo, `fill:${h.core};stroke:${h.edge}`));
    m.html('bath', `<g transform="${m.xz(0)}"><path class="hl" d='${m.flat(flat)}' style="fill:${h.fill};stroke:${h.edge}"/></g>`.replace('<path', () => `${foam}<path`));
  });

  // --- scrap: in the basket, falling, in the furnace
  const tick = t >= ON && t < 18 ? Math.floor(t * 20) : t > 3 && t < 6.2 ? Math.floor(t * 40) : t < 3.8 ? 'full' : 'rest';
  s.form ??= s.p.map((p) => outline(g, k, p)); s.order ??= s.p.map((p, i) => [g.dot([p.x, p.y, p.z], g.V), i]).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
  const LIFT = BASKET[0] - 5.55, fell = (p) => { const u = Math.max(0, q.drop - (p.z - 5.8) * 0.26 - 0.12 * H(p.i, 8)); return Math.min(LIFT, 7.5 * u * u); }, cold = m.heatTones(20);
  const loaded = t < 3.75 && t < END, inFurnace = t > 3.75 && t < 17.2;
  still('pile', [tick, BK].join(), () => {
    let o = ''; const tone = {}, colour = (T) => { const n = Math.round(T / 40) * 40; return (tone[n] ??= n < 60 ? cold : m.heatTones(n)); };
    if (inFurnace) {
      // the mass behind the pieces, by columns
      if (t > 5.2 && t < 17) { const pts = []; for (let i = 0; i <= 40; i++) { const x = mix(-3.05, 3.05, i / 40), f0 = FLOORZ(x); pts.push([x, f0 + (hTop(x) - 0.32 - f0) * (1 - gone(Math.abs(x), t)) * (t < ON ? 1 : clamp((3.1 - Math.abs(x)) / mix(0.1, 0.7, sm(t, ON, 13))))]); } const T = t < ON ? 20 : mix(300, 1250, sm(t, ON, 15.5)), c = m.heatTones(T); o += `<path d="${g.path([...pts.map(([x, z]) => S([x, -0.5, z])), S([2.6, -0.5, 6.3]), S([1, -0.5, 5.7]), S([-1, -0.5, 5.7]), S([-2.6, -0.5, 6.3])], true)}" style="fill:${t < ON + 0.3 ? '#8f99ab' : c.shade[0]}"/>`; }
      for (const i of s.order) { const p = s.p[i], f = FLOORZ(p.x), up = LIFT - fell(p); let x = p.x, z = p.z + up, T = 20; if (up > LIFT - 0.4) continue; const n = gone(p.d, t);
        if (n > 0) { const part = (p.z - f) / (hTop(p.x) - f); if (p.d < 1.15) { const left = (1 - n) - part; if (left < 0) continue; T = 1480 - 1500 * left; } else { z = p.z - (hTop(p.x) - f) * n; if (z < Math.max(f - 0.1, s.lvl + 0.02)) continue; x = p.x * (1 - 0.14 * n); T = 240 + 1240 * n - 260 * clamp(part); } }
        if (t > ON) { const near = Math.hypot(p.d - 0.6, p.z - q.tip), glow = 1350 * Math.exp(-near * 0.95) * sm(t, ON, ON + 1.2), low = 900 * Math.exp(-(z - s.lvl) * 1.5) * sm(t, ON + 1, ON + 4); T = clamp((0.86 + 0.26 * H(p.i, 9)) * Math.max(T, 40 + 240 * sm(t, ON, 14) + glow, low), 20, 1500); }
        if (z < s.lvl + 0.05 && t > ON) continue; const c = S([x, p.y, z]); o += piece(s.form[i], c[0], c[1], colour(T)); }
    } m.html('pile', o);
  });
  // drops of steel that run down through the pile
  let dr = ''; if (t > ON + 0.5 && t < 16.5) for (let i = 0; i < 16; i++) { const v = (s.run * 0.9 + H(i, 4)) % 1, x = (H(i, 5) - 0.5) * 2.6, z0 = Math.max(q.tip - 0.3, s.lvl), z = mix(z0, s.lvl, v); if (z0 - s.lvl > 0.3) dr += `M${F(x)} ${F(z)}l0 -.16`; } m.html('drops', dr ? `<g transform="${m.xz(0)}"><path class="hl" d='${dr}' style="fill:none;stroke:${m.heat(1600).core};stroke-width:1.8px"/></g>` : '');

  // --- burners
  let bu = ''; if (q.burn > 0.02) { const c = m.heat(1300), c2 = m.heat(1600); for (const u of [1.1, 1.25]) { const a = Math.cos(u * PI), d = Math.sin(u * PI), l = (1.15 + 0.12 * Math.sin(s.run * 9 + u * 5)) * q.burn, at = (r, z, e = 0) => S([a * r - d * e, d * r + a * e, z]).map(F1).join(' '), fl = (L, w) => `M${at(3.05, 8 + w * 0.6)}Q${at(3.05 - L * 0.5, 7.86 + w * 1.5)} ${at(3.05 - L, 7.5)}Q${at(3.05 - L * 0.5, 7.7 - w)} ${at(3.05, 8 - w * 0.6)}Z`; bu += `<path class="hl" d="${fl(l, 0.16)}" style="fill:${c.fill};stroke:${c.edge}"/><path d="${fl(l * 0.6, 0.09)}" fill="${c2.core}"/>`; } } m.html('flames', bu);

  // --- roof with its duct elbow
  still('roof', SK, () => {
    const prof = [[9.72, 3.5], [9.95, 3.5], [10.42, 2.5], [10.68, 1.2], [10.92, 1.2], [10.92, 0]], a0 = PI, a1 = 2 * PI; let l = '', r = ''; for (const [z, q0] of [[10.07, 3.24], [10.2, 2.97], [10.33, 2.7], [10.47, 2.27], [10.53, 1.95], [10.6, 1.6]]) { const c = frame(SW, [0, 0, 0]); const see = (u) => { const n = g.add(g.add(g.mul(c.u, Math.cos(u) * 0.42), g.mul(c.v, Math.sin(u) * 0.42)), g.mul(c.a, 0.9)); return g.dot(n, g.V) > 0; }; let run = []; for (let i = 0; i <= 30; i++) { const u = a0 + (i / 30) * PI; if (see(u)) run.push([Math.cos(u) * q0, Math.sin(u) * q0, z]); } if (run.length > 1) l += P(SW, run, false); }
    for (let i = 1; i < 8; i++) { const u = PI + (i / 8) * PI; r += P(SW, [[3.5, 9.95], [2.5, 10.42], [1.2, 10.68]].map(([d, z]) => [Math.cos(u) * d, Math.sin(u) * d, z]), false); }
    m.html('roof', turn(SW, [0, 0, 0], prof, a0, a1, 30, {}) + line(l, 'lo') + line(r, 'faint') + RODS.filter((c) => c[1] < 0).map(([x, y]) => `<path class="ln" style="fill:#8d97a9" d="${P(SW, Array.from({ length: 18 }, (_, i) => [x + Math.cos((i / 18) * 2 * PI) * 0.38, Math.min(0, y + Math.sin((i / 18) * 2 * PI) * 0.38), 10.92]))}"/>`).join(''));
    const el = [[-1.95, -1.35, 10.4], [-1.95, -1.35, 11.1]]; for (let i = 1; i <= 8; i++) { const a = (i / 8) * (PI / 2); el.push([-1.95 - 0.9 * (1 - Math.cos(a)), -1.35, 11.1 + 0.9 * Math.sin(a)]); } el.push([-3.7, -1.35, 12]);
    m.html('elbow', turn(SW, [-1.95, -1.35, 0], [[10.42, 0.72], [10.62, 0.72], [10.62, 0]], 0, 2 * PI, 20, {}) + tube(SW, el, 0.52)); m.attr('roofcut', 'transform', lay(SW));
  });

  // --- masts, arms, rods, cables: every phase moves on its own
  const col = (i) => box(SW, RODS[i][0] - 0.17, -5.1, 9, RODS[i][0] + 0.17, -4.76, clampZ(i) - 0.2);
  m.html('mast', [0, 1, 2].map(col).join('') + box(SW, -1.15, -5.45, 4.98, 1.15, -4.4, 9.6) + line(P(SW, [[-1.15, -4.4, 6.4], [1.15, -4.4, 6.4], [1.15, -5.45, 6.4]], false) + P(SW, [[-1.15, -4.4, 8], [1.15, -4.4, 8], [1.15, -5.45, 8]], false), 'lo') + [0, 1, 2].map((i) => box(SW, RODS[i][0] - 0.24, -4.74, 9.6, RODS[i][0] + 0.24, -4.5, 9.95)).join(''));
  still('hoses', TH, () => m.html('hoses', [[9.1, 0], [8.3, 0.35], [7.5, 0.7]].map(([z, d]) => { const a = LE([2.42, -2.42, z]), b = [3.3 + d, -5.9, 7.2 - d * 1.2]; return cable(Array.from({ length: 13 }, (_, j) => { const u = j / 12; return [mix(a[0], b[0], u), mix(a[1], b[1], u), mix(a[2], b[2], u) - 1.1 * 4 * u * (1 - u)]; }), 4.2); }).join('')));
  const arm = (i) => { const [x, y] = RODS[i], z = clampZ(i); return box(SW, x - 0.15, -5.75, z - 0.2, x + 0.15, y - 0.3, z + 0.18); };
  const rod = (i, part) => { const [x, y] = RODS[i], lo = q.tip + wob(i), z = clampZ(i), cy = (z0, z1, r, T) => { if (T) { const c = m.heatTones(T); return `<g style="--anatomy-paper:${c.shade[2]};--anatomy-shade-0:${c.shade[0]};--anatomy-shade-1:${c.shade[1]};--anatomy-shade-2:${c.shade[2]};--anatomy-shade-3:${c.shade[3]};--anatomy-top:${c.top};--anatomy-hi:${c.edge};--anatomy-mid:${c.edge}">${turn(SW, [x, y, 0], [[z0, 0], [z0, r], [z1, r], [z1, 0]], 0, 2 * PI, 16, {})}</g>`; } return turn(SW, [x, y, 0], [[z0, 0], [z0, r], [z1, r], [z1, 0]], 0, 2 * PI, 16, {}); };
    const warm = t > ON ? sm(t, ON, ON + 1.5) * (1 - sm(t, 25, 31)) : s.fresh ? 1 : 0, c = [], N = [1500, 1150, 850, 640]; let a = lo; if (warm > 0.05) for (const T of N) { c.push(cy(a, a + 0.3, ROD, 20 + (T - 20) * warm)); a += 0.3; }
    return `${c.join('')}<g class="graphite">${cy(a, z, ROD)}</g>` + line([1.9, 3.8].map((d) => { const v = []; for (let j = 0; j <= 8; j++) { const u = -PI / 4 + (j / 8) * PI; v.push([x + Math.cos(u) * ROD, y + Math.sin(u) * ROD, lo + d]); } return P(SW, v, false); }).join(''), 'lo', q.open > 0.01 ? ' opacity="0"' : '') + turn(SW, [x, y, 0], [[z - 0.32, 0], [z - 0.32, 0.46], [z + 0.3, 0.46], [z + 0.3, 0]], 0, 2 * PI, 18, {}) + `<g class="graphite">${cy(z + 0.3, lo + LEN, ROD)}</g>`; };
  m.html('rod0', rod(0)); m.html('arm0', arm(0)); m.html('arm1', arm(1)); m.html('arm2', arm(2)); m.html('rod2', rod(2)); m.html('rod1', rod(1));
  m.html('cables', [0, 1, 2].map((i) => { const a = SW([RODS[i][0], -5.75, clampZ(i)]), b = [-0.9 + i * 0.62, -7.2, 8.6], sag = 1.6 + 0.12 * (15.4 - a[2]); return [0, 0.16].map((d) => cable(Array.from({ length: 13 }, (_, j) => { const u = j / 12; return [mix(a[0], b[0], u) + d, mix(a[1], b[1], u), mix(a[2], b[2], u) - sag * 4 * u * (1 - u) * (1 - 0.35 * u)]; }))).join(''); }).join(''));

  // --- arcs
  let ar = ''; if (q.arc) { const c = m.heat(1650), f = Math.floor(s.run * 9); const low = Math.max(s.lvl, t < 12.4 ? q.tip - 0.42 : s.lvl); for (const [i, [x, y]] of RODS.map((e, i) => [i, e])) { const z = q.tip + wob(i), n = (e) => (H(f * 3 + i, e) - 0.5) * 0.16, p = (dx, zz) => S([x + dx, y, zz]), w = 0.2; ar += `<path class="hl" d="${g.path([p(-0.1, z), p(0.1, z), p(w + n(1), mix(z, low, 0.5)), p(w * 1.7 + n(2), low), p(-w * 1.7 + n(3), low), p(-w + n(4), mix(z, low, 0.5))], true)}" style="fill:${c.core};stroke:${c.edge}"/><path class="hl" d="${g.path([p(0, z), p(n(5), mix(z, low, 0.4)), p(-n(6), mix(z, low, 0.7)), p(n(7), low)])}" style="fill:none;stroke:#fff;stroke-width:2px"/>`; }
    let sp = ''; for (let i = 0; i < 20; i++) { const v = (s.run * (0.8 + 0.3 * H(i, 1)) + H(i, 2)) % 1, a = (H(i, 3) - 0.5) * 2.6, r = 0.3 + v * 1.15, x = Math.sin(a) * r, z = low + 0.12 + Math.cos(a) * r * 0.75 - v * v * 0.6; if (z > low) { const e = S([x, 0.3, z]); sp += `M${F1(e[0])} ${F1(e[1])}l${F1(Math.sin(a) * 4)} ${F1(-Math.cos(a) * 3 + v * 4)}`; } } ar += `<path class="hl" d="${sp}" style="fill:none;stroke:${c.edge};stroke-width:1.1px"/>`; } m.html('arcs', ar);

  // --- the stream of steel
  let st = ''; if (q.flow > 0.01) { const o = LE([TAP, 0, 4.95]), z1 = DECK + 0.5 + 2.4 * q.full, w = 0.15 * q.flow, j = 0.02 * Math.sin(s.run * 13); st = `<g transform="${m.xz(0.02)}"><path class="hl" d='${m.flat([[o[0] - w, o[2] + 0.05], [o[0] + w, o[2] + 0.05], [o[0] + w * 1.1 + j, z1], [o[0] - w * 1.1 + j, z1]])}' style="fill:${h.fill};stroke:${h.edge}"/><path class="hl" d='M${F(o[0] - w * 0.3)} ${F(o[2])}L${F(o[0] - w * 0.3 + j)} ${F(z1)}' style="fill:none;stroke:${h.core};stroke-width:1.6px"/></g>`; let sp = ''; for (let i = 0; i < 14; i++) { const v = (s.run * 1.3 + H(i, 1)) % 1, a = (H(i, 2) - 0.5) * 2, e = S([o[0] + a * v * 1.1, 0.05, z1 + 0.8 * v - 1.5 * v * v + 0.1]); if (v < 0.8) sp += `M${F1(e[0])} ${F1(e[1])}l${F1(a * 2)} ${F1(-2 + 5 * v)}`; } st += `<path class="hl" d="${sp}" style="fill:none;stroke:${h.edge};stroke-width:1.1px"/>`; } m.html('stream', st);

  // --- basket: back half, jaws, scrap in it, ropes of the crane
  const dz = q.basket, [b0, b1, br] = BASKET; still('basket', [dz.toFixed(3), q.jaws.toFixed(3), tick === 'rest' ? 1 : tick].join(), () => {
    if (dz > 12.9) { m.html('jaws', ''); m.html('basket', ''); return; } const U = (p) => [p[0], p[1], p[2] + dz];
    const jaw = [-1, 1].map((e) => { const an = 1.15 * q.jaws, R = ([d, y, z]) => { const x = e * (br - d), c = Math.cos(an), n = Math.sin(an), dx = d, dzz = z; return U([e * (br - (dx * c + dzz * n)), y, b0 - dx * n + dzz * c]); }, q0 = []; for (let i = 0; i <= 10; i++) { const u = (i / 10) * (PI / 2); q0.push([br - Math.cos(u) * br, -Math.sin(u) * br, 0]); } const plate = [...q0, [br, 0, 0]], low = [[0, 0, 0], [br, 0, 0], [br, 0, -0.16], [0.4, 0, -0.16]]; return `<path class="ln" style="fill:#d9dee7" d="${g.path(plate.map((p) => S(R(p))), true)}"/><path class="ln cut2" d="${g.path(low.map((p) => S(R(p))), true)}"/>`; }).join('');
    m.html('jaws', jaw); let o = turn(U, [0, 0, 0], [[b0, br], [b1 - 0.25, br], [b1 - 0.25, br + 0.16], [b1, br + 0.16], [b1, br - 0.08]], PI, 2 * PI, 26, {});
    const rib = (z) => P(U, Array.from({ length: 25 }, (_, i) => [Math.cos(PI + (i / 24) * PI) * (br - 0.03), Math.sin(PI + (i / 24) * PI) * (br - 0.03), z]), false); o += line(rib(b0 + 1.1) + rib(b0 + 1.2) + rib(b0 + 2.4) + rib(b0 + 2.5), 'lo');
    if (t < 6) for (const i of s.order) { const p = s.p[i], up = LIFT - fell(p); if (up < LIFT - 0.4) continue; const c = S(U([p.x * 0.93, p.y, p.z + up])); o += piece(s.form[i], c[0], c[1], cold); }
    o += [-1, 1].map((e) => `<path class="ln cut2" d="${P(U, [[e * br, 0, b0], [e * br, 0, b1], [e * (br + 0.16), 0, b1], [e * (br + 0.16), 0, b1 - 0.25], [e * (br + 0.07), 0, b1 - 0.25], [e * (br + 0.07), 0, b0]])}"/>`).join('');
    const hz = b1 + 1.75; o += `<path class="hl" d="${P(U, [[-br, -0.05, b1 - 0.5], [-br * 0.8, -0.05, b1 + 0.7], [0, -0.05, hz], [br * 0.8, -0.05, b1 + 0.7], [br, -0.05, b1 - 0.5]], false)}" style="fill:none;stroke:#1c2b48;stroke-width:5px"/><path class="hl" d="${P(U, [[-br, -0.05, b1 - 0.5], [-br * 0.8, -0.05, b1 + 0.7], [0, -0.05, hz], [br * 0.8, -0.05, b1 + 0.7], [br, -0.05, b1 - 0.5]], false)}" style="fill:none;stroke:#eceff4;stroke-width:3.6px"/>`;
    o += box(U, -0.35, -0.4, hz - 0.1, 0.35, 0.3, hz + 0.6) + line([-0.25, -0.08, 0.08, 0.25].map((x) => g.path([S(U([x, -0.05, hz + 0.6])), S(U([x, -0.05, hz + 14]))])).join(''), 'mid'); m.html('basket', o);
  });
}
