// Fan snow gun: what moves and what is said. Used by the build (first picture) and by the page. Metres; the gun is cut open in the plane y = GY, it blows towards +x.
export const GY = 1.75, PIV = [1.75, GY, 2.02], TILT = 32, SP = 0.85, RI = 0.45, RO = 0.5; // pivot of the tube and its place along the axis; inner and outer radius
export const RINGS = [{ s: 1.62, r: 0.59, n: 12, p: 0 }, { s: 1.71, r: 0.53, n: 12, p: 0.5 }, { s: 1.79, r: 0.472, n: 8, p: 0.25, nuc: true }];
export const FAN = { s: 0.32, hub: 0.15, tip: 0.432, n: 9 }, PILE = [5.2, GY], SPX = [2.82, 3.78, 4.74, 5.7], SPY = 3.42, BLK = 0.25, LAN = { foot: [4.05, 0.5], top: [4.62, 0.5, 2.95] };
const D = Math.PI / 180, TAU = Math.PI * 2, clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), mix = (a, b, u) => a + (b - a) * u, H = (i, k) => { const v = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return v - Math.floor(v); };
export const AX = [Math.cos(TILT * D), 0, Math.sin(TILT * D)], UP = [-Math.sin(TILT * D), 0, Math.cos(TILT * D)];
// a point of the gun: s along the axis from the inlet, r from the axis, t = angle from the top (sin t > 0 towards the viewer)
export const gp = (s, r, t) => { const q = s - SP, c = Math.cos(t) * r; return [PIV[0] + AX[0] * q + UP[0] * c, PIV[1] + Math.sin(t) * r, PIV[2] + AX[2] * q + UP[2] * c]; };
const F1 = (v) => Math.round(v * 10) / 10, num = (v, d = 0) => (Math.abs(v) < 0.5 * 10 ** -d ? 0 : v).toFixed(d).replace('-', '−');

export const CONTROLS = [
  { type: 'range', key: 'T', label: 'air temperature', min: -15, max: 2, step: 0.5, value: -6 },
  { type: 'range', key: 'rh', label: 'humidity of the air', min: 20, max: 100, step: 1, value: 70 },
  { type: 'range', key: 'd', label: 'droplet size', min: 100, max: 800, step: 10, value: 300, aria: 'droplet size in micrometres' },
];
export const format = (key, v) => (key === 'T' ? `${num(v, 1)} °C` : key === 'rh' ? `${v} %` : `${v} µm`);
export const PARTS = {
  shell: ['Housing', 'the tube that guides the air, drawn cut open along its length'],
  grille: ['Inlet', 'a grille keeps hands, branches and ice out of the fan'],
  fan: ['Fan', 'pushes the air that carries the droplets. Drawn far slower than it turns'],
  motor: ['Motor', 'electric, in the middle of the air stream, and it drives the fan directly'],
  vanes: ['Straightening vanes', 'take the spin out of the air, so that the jet stays narrow and flies far'],
  ring: ['Water nozzles', 'on two rings around the air stream. The rings are heated, or they would freeze shut'],
  nuc: ['Nucleator nozzles', 'mix a little water with compressed air. It freezes at once, and these ice seeds start the other droplets'],
  mount: ['Swivel mount', 'turns the gun to the side and tilts it'],
  comp: ['Compressor', 'makes the compressed air for the nucleators. In some guns the fan motor drives it'],
  valves: ['Valve block', 'lets the water through to the nozzle rings'],
  filter: ['Water filter', 'holds back sand and rust that would block the nozzles'],
  hydrant: ['Hydrant', 'one of many along the piste. The water comes from a pump house under high pressure'],
  hose: ['Water hose', 'from the hydrant to the filter'],
  power: ['Power box', 'the electric supply beside the piste, with the cable to the gun'],
  box: ['Control box', 'reads the weather mast and sets the valves. Its display shows the wet-bulb temperature'],
  mast: ['Weather mast', 'measures temperature, humidity and wind'],
  cart: ['Carriage', 'wheels for moving it, four jacks for standing still'],
  lance: ['Snow lance', 'the other kind of snow maker: no fan, only nozzles high on a pole. A typical one lets its droplets go about 10 metres up, so that they have time to freeze. In field tests at Davos lances laid down 3 to 18 m³ of snow an hour. Drawn far too short'],
  supply: ['Air and water for the lance', 'two lines come up from the ground'],
  jet: ['Jet', 'water leaves the rings as fine droplets and freezes on the way. A real gun throws them some 20 to 45 metres'],
  drop: ['Droplets, cut open', 'the same droplet at four moments, from the nozzle to the landing. The shell is ice, the dark core is still water'],
  pile: ['Snow pile', 'water still inside the beads drains away or freezes here, before a groomer spreads the snow'],
  person: ['A person', '1.75 m tall, for scale'],
};

// The functions of ski-phys-core.js arrive one by one, without the constants and helpers beside them. Here they are put back into one scope.
function bind(p) { const names = ['esat', 'wetBulb', 'droplet', 'frozen']; return new Function(`"use strict";const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),G0=${+p.G0};${names.map((n) => `const ${n}=${p[n].toString()};`).join('')}return{${names.join(',')}}`)(); }
const FALL = 10, WARM = -2, NP = 460; // height of the fall in metres, as in SLF 2019, Fig. 1.35, wet-bulb temperature above which the gun stays off
export function init(args, phys) { const s = { set: {}, phys: bind(phys), T: -6, rh: 70, d: 300, run: 0, fan: 0.35, spin: 1, p: 0.62, flat: 0, on: 1, cup: 0, flow: 0, r: 0.3, look: 0, hold: 0, x: 0 }; think(s); s.v = { ...s.goal }; return s; }
function think(s) {
  const o = { d: s.d, T: s.T, rh: s.rh }, q = s.phys.droplet(o); s.wb = s.phys.wetBulb(s.T, s.rh); s.q = q; s.air = FALL / q.fall; s.need = q.cool + q.freeze; s.ice = s.phys.frozen(o, s.air); s.lost = q.lost;
  s.state = s.wb > WARM ? 'warm' : s.air > 17 ? 'fine' : s.ice < 0.5 ? 'slush' : s.ice < 0.85 ? 'wet' : 'good';
  s.top = 0; if (s.state === 'slush' || s.state === 'wet') { let lo = 100, hi = s.d; const ok = (d) => s.phys.frozen({ d, T: s.T, rh: s.rh }, FALL / s.phys.droplet({ d, T: s.T, rh: s.rh }).fall) >= 0.85; if (ok(lo)) { for (let i = 0; i < 6; i++) { const m = (lo + hi) / 2; if (ok(m)) lo = m; else hi = m; } s.top = Math.round(lo / 10) * 10; } }
  s.goal = { c0: Math.min(9, q.cool / s.air), c1: Math.min(9, q.freeze / s.air), r: 0.375 * Math.sqrt(s.d / 800), flat: s.state === 'slush' ? 1 : s.state === 'wet' ? 0.45 : 0, drift: clamp((s.air - 12) / 18), on: s.state === 'warm' ? 0 : 1 };
}
const iceAt = (v, u) => (v.c1 > 8 ? 0 : clamp((u - v.c0) / v.c1));
export function step(s, dt, jump) {
  const n = s.set; let moved = false; for (const c of ['T', 'rh', 'd']) if (n[c] !== undefined && n[c] !== s[c]) { s[c] = n[c]; moved = true; } if (moved) { think(s); s.hold = 7; }
  const e = jump ? 1 : 1 - Math.exp(-dt * 5); for (const c in s.goal) s.v[c] += (s.goal[c] - s.v[c]) * e; if (jump) s.on = s.goal.on;
  s.spin += (s.goal.on - s.spin) * (jump ? 1 : 1 - Math.exp(-dt * 1.1)); s.fan = (s.fan + dt * 2.6 * s.spin) % TAU; s.run += dt * (0.25 + 0.75 * s.spin); s.flow += dt * s.spin; s.cup = (s.cup + dt * 1.7) % TAU;
  s.x = clamp(s.x + dt * (s.goal.on ? 0.45 : -0.45)); if (jump) s.x = s.goal.on;
  if (s.goal.on) s.p = Math.min(1, s.p + dt * 0.006 * ({ fine: 0.4, slush: 0.15 }[s.state] ?? 1)); s.hold = Math.max(0, s.hold - dt); s.t = (s.t || 0) + dt;
  const c = s.t % 24, want = s.hold > 0 ? 0.62 : c < 9 ? 0 : c < 20 ? 1 : 0; s.look += (want - s.look) * (jump ? 0 : 1 - Math.exp(-dt * 1.3));
}
export const pan = (s) => [s.look * 2.15, s.look * 0.32];

// a droplet as a ball with its upper front eighth cut out: outside in soft tones, on the three faces ice and the water left inside
function ball(m, c, r, f) {
  const g = m.g, k = g.k * m.s, [x, y] = m.S(c), R = r * k, wet = [176, 193, 222], ice = [252, 253, 255], ink = [66, 94, 142], u = clamp(f * 3), col = (a, b, q) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * q)).join()})`, sh = (q) => col(col1(wet, ice, u), u > 0.5 ? [186, 196, 213] : [128, 146, 182], q), n = (v) => v.toFixed(1);
  let o = `<circle cx="${n(x)}" cy="${n(y)}" r="${n(R)}" style="fill:${sh(0.55)}" class="ln"/>`; for (const [d, e, q] of [[0.1, 0.89, 0.36], [0.17, 0.78, 0.2], [0.25, 0.62, 0.08], [0.33, 0.42, 0]]) o += `<circle cx="${n(x - R * d * 0.75)}" cy="${n(y - R * d)}" r="${n(R * e)}" style="fill:${sh(q)}"/>`;
  const core = Math.cbrt(1 - f) * r, E = [[1, 0, 0], [0, 1, 0], [0, 0, 1]], pt = (a, b, q, t) => { const v = [0, 1, 2].map((i) => c[i] + (E[a][i] * Math.cos(t) + E[b][i] * Math.sin(t)) * q); return m.S(v); }, arc = (a, b, q) => Array.from({ length: 13 }, (_, i) => pt(a, b, q, (i / 12) * Math.PI / 2)), mid = m.S(c), P = g.path;
  const faces = [[0, 1, 0.0], [0, 2, 0.1], [1, 2, 0.2]]; let lines = '', cry = '';
  for (const [a, b, dark] of faces) { o += `<path d="${P([mid, ...arc(a, b, r)], true)}" style="fill:${col([255, 255, 255], [205, 213, 226], dark * 2.2)}"/>`; if (core > r * 0.04) { o += `<path d="${P([mid, ...arc(a, b, core)], true)}" style="fill:${col(ink, [28, 48, 88], dark * 2)}"/>`; lines += P(arc(a, b, core)); }
    if (r - core > r * 0.05) for (let i = 1; i < 8; i++) { const t = (i / 8) * Math.PI / 2, j = r * 0.97, w = Math.max(core + r * 0.02, r * (i % 2 ? 0.5 : 0.3)); if (j - w > 0.012) cry += P([pt(a, b, w, t), pt(a, b, j, t)]); } }
  return o + `<path d="${cry}" class="ln t-lo"/><path d="${lines}" class="ln" style="stroke:#1c2b48"/><path d="${faces.map(([a, b]) => P(arc(a, b, r))).join('')}${E.map((_, i) => P([mid, pt(i, (i + 1) % 3, r, 0)])).join('')}" class="ln"/>`;
}
const col1 = (a, b, u) => a.map((v, i) => v + (b[i] - v) * u);

// the pile: height over a point of the ground, a little uneven
const heap = (s) => { const f = s.v.flat; return { h: 0.86 * Math.cbrt(s.p) ** 1.3 * (1 - 0.6 * f), a: 1.0 * Math.cbrt(s.p) * (1 + 0.12 * f), b: 0.84 * Math.cbrt(s.p) * (1 + 0.12 * f) }; };
const bump = (t) => 1 + 0.045 * Math.sin(t * 2 + 1) + 0.025 * Math.sin(t * 3 + 0.4), prof = (q) => { const u = 1 - q; return u < 0.8 ? u * 1.08 : 0.864 + (1 - ((1 - u) / 0.2) ** 2) * 0.1; };
const onPile = (z, q, t) => { const w = q * mix(1, bump(t), q); return [PILE[0] + Math.cos(t) * z.a * w, PILE[1] + Math.sin(t) * z.b * w, z.h * Math.max(0, prof(q))]; };
const world = (m, p) => [m.at[0] + p[0] * m.s, m.at[1] + p[1] * m.s, m.at[2] + p[2] * m.s];
const shade = (q, f = 0) => `rgb(${[208, 215, 227].map((v, i) => Math.round((v + (254 - v) * Math.min(1, q * 1.12)) * (1 - f * [0.12, 0.08, 0.02][i]))).join()})`;
function hull(p) { p = [...p].sort((a, b) => a[0] - b[0] || a[1] - b[1]); const h = (l) => { const o = []; for (const q of l) { while (o.length > 1 && (o[o.length - 1][0] - o[o.length - 2][0]) * (q[1] - o[o.length - 2][1]) - (o[o.length - 1][1] - o[o.length - 2][1]) * (q[0] - o[o.length - 2][0]) <= 0) o.pop(); o.push(q); } return o.slice(0, -1); }; return [...h(p), ...h(p.reverse())]; }
function pile(s, m) {
  const z = heap(s), n = 40, rows = 9, grid = Array.from({ length: rows + 1 }, (_, i) => Array.from({ length: n + 1 }, (_, j) => world(m, onPile(z, i / rows, (j / n) * TAU)))), poly = (l) => m.poly(l, true); let o = '';
  if (s.v.flat > 0.02) for (const [k, op] of [[1.34, 0.16], [1.2, 0.2]]) o += `<path d="${poly(Array.from({ length: 48 }, (_, j) => { const t = (j / 48) * TAU, w = bump(t + 0.7) ** 2 * k; return [PILE[0] + Math.cos(t) * z.a * w, PILE[1] + Math.sin(t) * z.b * w, 0.004]; }))}" style="fill:#5f7cab;fill-opacity:${(op * s.v.flat).toFixed(2)};stroke:#5f7cab;stroke-opacity:${(0.6 * s.v.flat).toFixed(2)}" class="hl"/>`;
  // only facets that face the viewer, in ten soft tones, and one outline round them
  const g = m.g, lev = {}, pts = []; for (let i = 0; i < rows; i++) for (let j = 0; j < n; j++) { const q = [grid[i][j], grid[i][j + 1], grid[i + 1][j + 1], grid[i + 1][j]], c = g.unit(g.cross(g.sub(q[2], q[0]), g.sub(q[1], q[3]))), k = c[2] < 0 ? g.mul(c, -1) : c; if (g.dot(k, g.V) <= 0) continue; const e = Math.round(clamp(g.dot(k, g.L) * 1.15) * 12), d = g.path(q.map(g.S), true); lev[e] = (lev[e] || '') + d; pts.push(...q.map(g.S)); }
  o += `<path d="${g.path(hull(pts), true)}" style="fill:#f1f4f8"/>`; for (const e in lev) o += `<path d="${lev[e]}" style="fill:${shade(e / 12, s.v.flat)};stroke:${shade(e / 12, s.v.flat)};stroke-width:.5"/>`; o += `<path d="${g.path(hull(pts), true)}" class="ln t-mid"/>`; let a = '', b = '';
  for (let i = 0; i < 210; i++) { const t = H(i, 1) * TAU, q = Math.sqrt(H(i, 2)) * 0.97; if (Math.sin(t) * 0.6 + Math.cos(t) * 0.6 < -0.45 && q > 0.35) continue; const [x, y] = m.S(onPile(z, q, t)), d = `M${F1(x)} ${F1(y)}h0`; if (i % 3) a += d; else b += d; }
  return o + `<path d="${a}" class="sg-st"/><path d="${b}" class="sg-st sg-sb"/>`;
}
// fan blades, twisted, nearer ones later
function fan(s, m) {
  const g = m.g, list = []; for (let i = 0; i < FAN.n; i++) { const t = s.fan + (i / FAN.n) * TAU, L = (q) => { const r = mix(FAN.hub, FAN.tip, q), w = mix(0.27, 0.23, q), h = mix(0.075, 0.03, q), b = 0.1 * q; return [[FAN.s - h, r, t - w + b], [FAN.s + h, r, t + w + b]]; }, rows = [0, 0.5, 1].map(L), P = rows.map((q) => q.map((v) => gp(...v))); list.push([Math.cos(t) * 0.1 + Math.sin(t) * 0.6, P]); }
  list.sort((a, b) => a[0] - b[0]); let o = '';
  for (const [, P] of list) { const w = P.map((q) => q.map((v) => world(m, v))); let n = g.cross(g.sub(w[2][1], w[0][0]), g.sub(w[2][0], w[0][1])); if (g.dot(n, g.V) < 0) n = g.mul(n, -1); const out = [P[0][0], P[1][0], P[2][0], P[2][1], P[1][1], P[0][1]]; o += `<path class="ln sg-b${g.tone(n)}" d="${m.poly(out, true)}"/>`; }
  return o;
}
// the jet: every droplet flies from its nozzle over the top of the arc down to the pile
const cub = (a, b, c, d, u) => { const w = 1 - u; return w * w * w * a + 3 * w * w * u * b + 3 * w * u * u * c + u * u * u * d; };
const HEADS = RINGS.flatMap((R) => R.nuc ? [] : Array.from({ length: R.n }, (_, i) => gp(R.s + 0.05, R.r, ((i + R.p) / R.n) * TAU)));
const NUCS = Array.from({ length: 8 }, (_, i) => gp(RINGS[2].s + 0.05, RINGS[2].r, ((i + RINGS[2].p) / 8) * TAU));
const line = (P, u, k, E) => [0, 1, 2].map((j) => cub(P[j], P[j] + AX[j] * 1.5 + k[j], [4.95, PILE[1], 3.45][j] + k[j], E[j], u));
function way(s, z, i, u) {
  const P0 = HEADS[i % HEADS.length], k = [0, 1, 2].map((j) => P0[j] - (PIV[j] + AX[j] * (1.7 - SP))), a = H(i, 3), t = H(i, 4) * TAU, q = Math.sqrt(H(i, 5)) * 0.85, dr = i % 5 < 5 * s.v.drift * 0.8, E = dr ? [PILE[0] + 0.55 + a * 0.75, PILE[1] + (H(i, 6) - 0.5) * 2.2, 1.0 + H(i, 7) * 1.5] : onPile(z, q, t);
  return line(P0, u, [k[0] * 0.8, k[1] * 0.8, k[2] * 0.8 + (H(i, 8) - 0.5) * 0.5], E);
}
function jet(s, m) {
  const z = heap(s), b = ['', '', ''], S = m.S, v = s.v; let near = '';
  if (s.x > 0.01) for (let i = 0; i < NP; i++) { const ph = H(i, 9) + s.run * 0.3 * (0.85 + 0.3 * H(i, 10)), u0 = ph - Math.floor(ph); const u = 1 - (1 - u0) ** 1.35; if (u > s.x * 1.4 || (s.v.on < 0.5 && u < 1 - s.x)) continue; const p = S(way(s, z, i, u)), f = iceAt(v, u);
    if (u < 0.16) { const q = S(way(s, z, i, Math.max(0, u - 0.035))); near += `M${F1(q[0])} ${F1(q[1])}L${F1(p[0])} ${F1(p[1])}`; } else b[f < 0.12 ? 0 : f < 0.93 ? 1 : 2] += `M${F1(p[0])} ${F1(p[1])}h0`; }
  // spray cones at the nozzles, seeds from the nucleators
  let sp = '', nu = ''; if (s.x > 0.05 && s.v.on > 0.3) { for (const h of HEADS) for (const e of [-0.07, 0, 0.07]) { const l = 0.2, a = S(h), c = S([h[0] + AX[0] * l, h[1] + e * 0.9, h[2] + AX[2] * l + Math.abs(e) * 0.3]); sp += `M${F1(a[0])} ${F1(a[1])}L${F1(c[0])} ${F1(c[1])}`; } NUCS.forEach((h, i) => { for (let k = 0; k < 4; k++) { const u = (H(i, k) + s.run * 1.3) % 1, c = S([h[0] + AX[0] * u * 0.5, h[1] + (H(k, i) - 0.5) * 0.12 * u, h[2] + AX[2] * u * 0.5]); nu += `M${F1(c[0])} ${F1(c[1])}h0`; } }); }
  // the veil: few layers on purpose. Sixteen thin ones were rounded to whole colour steps by the browser and turned violet
  const sz = 0.7 + (v.r / 0.42) * 1.9; let veil = ''; const C0 = gp(1.75, 0, 0), k = m.g.k * m.s, mid = Array.from({ length: 25 }, (_, i) => S(line(C0, (i / 24) * Math.min(1, s.x), [0, 0, 0], [PILE[0], PILE[1], z.h * 0.7])));
  if (s.x > 0.1) for (const [w, end] of Array.from({ length: 8 }, (_, i) => [1.24 - i * 0.111, 0.66 + 0.34 * Math.sqrt(i / 7)])) { const n = Math.round(end * 24), L = [], Q = []; for (let i = 0; i <= n; i++) { const p = mid[i], a = mid[Math.max(0, i - 1)], c = mid[Math.min(24, i + 1)], l = Math.hypot(c[0] - a[0], c[1] - a[1]) || 1, e = Math.sqrt(1 - clamp(1 - i / 2.5) ** 2) * Math.sqrt(1 - clamp((i - n + 5) / 5) ** 2), r = k * w * (0.42 + 0.34 * (i / 24)) * e, nx = -(c[1] - a[1]) / l * r, ny = (c[0] - a[0]) / l * r; L.push([p[0] + nx, p[1] + ny]); Q.unshift([p[0] - nx, p[1] - ny]); } veil += `<path d="${m.g.path([...L, ...Q], true)}"/>`; }
  return `<g style="fill:#6f87b0;fill-opacity:${(0.034 * v.on).toFixed(3)};pointer-events:none">${veil}</g><path d="${sp}" class="sg-w" style="stroke-opacity:.45"/><path d="${near}" class="sg-w"/><path d="${b[0]}" class="sg-p" style="stroke:#48689c;stroke-width:${F1(sz + 0.6)}px"/><path d="${b[1]}" class="sg-p" style="stroke:#8390a8;stroke-width:${F1(sz + 1.4)}px"/><path d="${b[1]}" class="sg-p" style="stroke:#fff;stroke-width:${F1(sz + 0.3)}px"/><path d="${b[1]}" class="sg-p" style="stroke:#48689c;stroke-width:${F1(sz * 0.55)}px"/><path d="${b[2] + nu}" class="sg-p" style="stroke:#8390a8;stroke-width:${F1(sz + 1.3)}px"/><path d="${b[2] + nu}" class="sg-p" style="stroke:#fff;stroke-width:${F1(sz + 0.1)}px"/>`;
}
function lance(s, m) {
  if (s.x < 0.03) return ''; let a = '', b = ''; const [x, y, z] = [LAN.top[0] + 0.22, LAN.top[1], LAN.top[2] + 0.02];
  for (let i = 0; i < 110; i++) { const ph = H(i, 21) + s.run * 0.24, u = ph - Math.floor(ph); if (u > s.x) continue; const e = H(i, 22), r = 0.62 * Math.sqrt(H(i, 23)), t = H(i, 24) * TAU, p = m.S([x + (0.35 + 0.65 * e) * (1 - (1 - u) ** 1.9) + Math.cos(t) * r * u * 0.5, y + Math.sin(t) * r * u * 0.55, z + 0.3 * u * (1 - u) * 2 * e - (z - 0.03) * u ** 2.1]), d = `M${F1(p[0])} ${F1(p[1])}h0`; if (iceAt(s.v, u) < 0.5) a += d; else b += d; }
  return `<path d="${a}" class="sg-p" style="stroke:#48689c;stroke-width:1.6px"/><path d="${b}" class="sg-p" style="stroke:#8390a8;stroke-width:2.7px"/><path d="${b}" class="sg-p" style="stroke:#fff;stroke-width:1.5px"/>`;
}
const face = (m, y, x, z, t, size, cls = 'sg-t', an = 'middle') => `<g transform="${m.xz(y)}"><text transform="translate(${x} ${z}) scale(1 -1)" font-size="${size}" text-anchor="${an}" class="${cls}">${t}</text></g>`;

export function draw(m, s) {
  m.html('fan', fan(s, m)); m.html('jet', jet(s, m)); m.html('lspray', lance(s, m));
  const key = [s.p.toFixed(2), s.v.flat.toFixed(2)].join(); if (key !== s.pk) { s.pk = key; m.html('pile', pile(s, m)); }
  SPX.forEach((x, i) => { const f = iceAt(s.v, i / 3); m.html(`sp${i}`, ball(m, [x, SPY, BLK + 0.03 + s.v.r], s.v.r, f)); m.html(`sl${i}`, face(m, SPY + 0.3, x, 0.075, `${num((s.air * i) / 3, s.air > 14.9 ? 0 : 1)} s`, 0.155)); });
  m.html('disp', face(m, 2.35, 0.75, 0.815, num(s.wb, 1) + '°', 0.1));
  m.attr('water', 'stroke-dashoffset', (-s.flow * 26 % 9).toFixed(1)); m.attr('amps', 'stroke-dashoffset', (-s.flow * 18 % 9).toFixed(1));
  const c = m.args.cup; let o = ''; for (let i = 0; i < 3; i++) { const t = s.cup + (i * TAU) / 3, e = [c[0] + Math.cos(t) * 0.13, c[1] + Math.sin(t) * 0.13, c[2]], a = m.S(c), b = m.S(e); o += `<path class="ln" d="${m.g.path([a, b])}"/><circle class="ln" style="fill:#e3e7ee" cx="${F1(b[0])}" cy="${F1(b[1])}" r="${F1(0.036 * m.g.k * m.s)}"/>`; } m.html('cups', o);
}
const sec = (v) => (v < 10 ? `${num(v, 1)} s` : isFinite(v) && v < 999 ? `${num(v)} s` : 'never');
export function read(s) {
  const pc = s.ice < 1 ? Math.min(99, Math.round(s.ice * 100)) : 100, W = `${num(s.wb, 1)} °C`, warm = s.state === 'warm', dryPlus = s.T >= 0 && !warm;
  const small = s.top ? `Below about ${s.top} µm they would freeze in time.` : 'It takes colder or drier air.';
  const say = { warm: s.wb >= 0 ? `<b>Too warm.</b> The gun stays off, because water stays water in this air.${s.rh > 45 ? ' Drier air would help: droplets cool as they evaporate.' : ''}` : `<b>Too warm.</b> The air takes the heat out of the droplets too slowly, so the gun stays off. In this model it starts at a wet-bulb temperature of −2 °C.`,
    slush: `<b>Slush.</b> Most of the water is still liquid when it lands. ${small}`,
    wet: `<b>Wet snow.</b> The droplets land with a shell of ice and a core of water. ${small}`,
    good: s.ice > 0.995 ? `<b>Good snow.</b> ${dryPlus ? 'The air is not even below zero, but it is dry, and droplets cool as they evaporate.' : 'The droplets are frozen through before they land.'} ${s.air / s.need > 2.5 ? 'There is time to spare, so the drops could be larger.' : ''}` : `<b>Good snow.</b> Almost all of the water is ice when it lands, and the rest freezes in the pile.`,
    fine: `<b>Too fine.</b> The droplets freeze at once, but they fall so slowly that wind carries them off the piste. About ${num(s.lost * 100)} % of the water evaporates.` }[s.state];
  return { cells: [['wet-bulb temperature', W], ['needs to freeze', sec(s.need)], ['time in the air', sec(s.air)], ['frozen on landing', `${pc} %`]], say, status: warm ? 'gun off' : 'gun running' };
}
