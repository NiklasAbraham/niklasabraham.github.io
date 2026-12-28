// Oxygen converter: what moves and what is said. Used by the build (first picture) and by the page. Metres; vessel and ladles are cut in the plane y = 0, x runs from the tapping side to the charging side.
export const Z = 12.5, OUTER = [[-5.3, 2.3], [-4.9, 3.5], [-3.8, 4.25], [2.1, 4.25], [5.7, 2.2]], WALL = 0.78, RING = [-0.85, 0.85, 4.32, 5.25], HOLE = 3.15; // 11 m high, 11 m across with its ring
export const LADX = -3.5, LADZ = 1.42, LAD = [[0, 2.12], [5.6, 2.45]], CHL = [[-2.8, 2.12], [2.5, 2.42], [2.8, 2.6]], PARK = [13.1, 20.9], LIP = [6.1, 18.1], POT = 5.1, NOSE = [4.9, 15.75], CHY = -5.9, DECK = 10.5;
export const REC = { x0: -18.6, x1: -5.9, y: 3.6, z0: 0.6, z1: 18.1, a: -16.15, b: -6.55, t0: 10.5, t1: 16.7, c0: 2.2, c1: 9.1 }; // chart recorder: paper 0 to 22 minutes from a to b
export const xt = (t) => REC.a + (t / 22) * (REC.b - REC.a), zT = (T) => REC.t0 + ((Math.max(1300, Math.min(1900, T)) - 1300) / 600) * (REC.t1 - REC.t0), zC = (c) => REC.c0 + Math.sqrt(Math.max(0, Math.min(4.6, c)) / 4.6) * (REC.c1 - REC.c0);
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), mix = (a, b, u) => a + (b - a) * u, sm = (t, a, b) => { const u = clamp((t - a) / (b - a)); return u * u * (3 - 2 * u); }, D = Math.PI / 180;
const fmt = (v, d = 0) => v.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d }), F = (v) => Math.round(v * 100) / 100, H = (i, k) => { const v = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return v - Math.floor(v); };

export const CONTROLS = [
  { type: 'range', key: 'scrap', label: 'scrap in the charge', min: 0, max: 35, step: 1, value: 20 },
  { type: 'range', key: 'si', label: 'silicon in the hot metal', min: 0.2, max: 1, step: 0.05, value: 0.45 },
  { type: 'button', key: 'oxygen', label: 'Charge the converter' }, { type: 'button', key: 'tap', label: 'Tap it' },
  { type: 'range', key: 'min', label: 'or set the minute', min: 0, max: 22, step: 0.1, value: 0, aria: 'minute of the blow' },
];
export const format = (key, v) => (key === 'scrap' ? `${fmt(v)} %` : key === 'si' ? `${fmt(v, 2)} %` : fmt(v, 1));
export const PARTS = {
  shell: ['Converter', 'a tilting pot for up to 380 tonnes, about 11 metres high. It is drawn cut open'],
  lining: ['Brick lining', 'magnesia and carbon, in one works 75 to 80 centimetres thick and meant to last 3,000 heats or more'],
  bath: ['Bath', 'liquid iron on its way to steel. Its colour follows its temperature'],
  ring: ['Trunnion ring', 'carries the vessel and turns with it. The front bearing is left out'],
  drive: ['Tilting drive', 'motors and gears that turn the vessel to both sides'],
  block: ['Bearing block', 'the vessel hangs between two of these'],
  lance: ['Oxygen lance', 'cooled with water. It blows oxygen of more than 99 % purity, faster than sound'],
  guide: ['Guide of the lance', 'the lance rides up and down on it'],
  hood: ['Hood', 'catches the gas, which is mostly carbon monoxide'],
  duct: ['Gas duct', 'if air is kept away from the gas, it can be collected and used'],
  cooler: ['Gas cooler', 'takes the heat out of the gas'],
  fire: ['Flame', 'as strong as the carbon burns at this moment'],
  chute: ['Scrap chute', 'the scrap goes in first. It is the coolant, usually 15 to 25 % of a charge'],
  charge: ['Charging ladle', 'pours the liquid iron from the blast furnace onto the scrap'],
  crane: ['Charging crane', 'carries the ladle with the hot metal'],
  deck: ['Charging floor', 'people work up here, beside the mouth of the vessel'],
  ladle: ['Steel ladle', 'waits below for the tapping, on its own car'],
  hole: ['Tap hole', 'in the shoulder of the vessel. The steel leaves here and the slag stays behind'],
  pot: ['Slag pot', 'takes the slag, which leaves over the mouth'],
  track: ['Track', 'for the ladle car and the slag pot'],
  paper: ['Chart recorder', 'temperature above, carbon, silicon and phosphorus below. Grey bands are the target, dashed lines the forecast'],
  person: ['A person', '1.75 m tall, for scale'],
};

const CHARGE = 9.4, TAP = 12.4, RATE = 1.3; // seconds of the two scenes; minutes of blowing per second
export function init(args, phys) {
  const s = { set: {}, blow: phys.blow, scrap: 0.2, si: 0.45, phase: 'ready', u: 0, t: 0, run: 2, pose: null };
  s.R = s.blow({ scrap: s.scrap, si: s.si }); return s;
}
const go = (s, phase, u = 0) => { s.phase = phase; s.u = u; };
const at = (s, t = s.t) => { const R = s.R, i = clamp(Math.floor(t / 0.1 + 1e-6), 0, R.length - 2), a = R[i], b = R[i + 1], k = clamp((t - a.t) / (b.t - a.t || 1)), o = {}; for (const n of ['C', 'Si', 'P', 'T', 'FeO']) o[n] = mix(a[n], b[n], k); return o; };
const good = (q) => q.C >= 0.03 && q.C <= 0.12 && q.T >= 1640 && q.T <= 1690;
export function act(s, key, still) {
  if (still) { // no motion wanted: every press shows the next moment
    s.still = true; if (key === 'tap') return go(s, 'tapped', TAP); if (s.phase === 'ready' || s.phase === 'tapped') { s.t = 0; return go(s, 'charged', 9); } if (s.t >= 22) return; s.t = Math.min(22, Math.round((s.t + (s.t < 11.9 ? 2 : 0.5)) * 10) / 10); return go(s, 'held'); }
  if (key === 'tap') { if (s.t > 0 && ['stop', 'held'].includes(s.phase)) go(s, 'tap'); return; }
  if (s.phase === 'ready') go(s, 'charge'); else if (s.phase === 'tapped') { s.t = 0; go(s, 'charge', -2.2); } else if (s.phase === 'charge') go(s, 'charged'); else if (s.phase === 'blow') go(s, 'stop'); else if (['charged', 'stop', 'held'].includes(s.phase) && s.t < 22) go(s, 'blow');
}
export function step(s, dt, jump) {
  s.run += dt; s.u += dt; const n = s.set;
  if ((n.scrap !== undefined && n.scrap / 100 !== s.scrap) || (n.si !== undefined && n.si !== s.si)) { s.scrap = n.scrap !== undefined ? n.scrap / 100 : s.scrap; s.si = n.si ?? s.si; s.R = s.blow({ scrap: s.scrap, si: s.si }); if (s.phase !== 'stop' && s.phase !== 'held') { s.t = 0; go(s, 'ready'); } }
  if (n.min !== undefined) { s.t = n.min; delete n.min; go(s, s.t > 0 ? 'held' : 'charged'); s.mine = true; }
  if (s.phase === 'charge' && s.u >= CHARGE) go(s, 'charged');
  if (s.phase === 'blow' && s.u > 0.5) { s.t = Math.min(22, s.t + dt * mix(0.5, RATE, sm(at(s).C, 0.35, 1.3))); if (s.t >= 22) go(s, 'stop'); }
  if (s.phase === 'stop' && s.u > 2 && good(at(s))) go(s, 'tap');
  if (s.phase === 'tap' && s.u >= TAP) go(s, 'tapped');
  pose(s, dt, jump); slider(s);
}
// the minute slider follows the clock (the page script only knows the other way round)
function slider(s) {
  if (typeof document === 'undefined') return;
  s.root ??= [...document.querySelectorAll('.stl-one[data-machine=converter]')].find((r) => r.figure?.state === s); if (!s.root) return;
  const v = s.t.toFixed(1); if (s.shown === v) return; s.shown = v; const e = s.root.querySelector('input[data-c="min"]'); if (s.mine) { s.mine = false; return; } e.value = v; e.nextElementSibling.textContent = format('min', +v); e.setAttribute('aria-valuetext', format('min', +v));
}
// where every part should be now; the parts follow softly, so that a scene can be left at any moment
function pose(s, dt, jump) {
  const p = s.phase, u = s.u, c = p === 'charge', t = p === 'tap', up = ['charged', 'blow', 'held'].includes(p), w = { th: 0, lance: up ? 1 : 0, ct: 3, cy: 0, lad: 0, lt: 0, car: 0 };
  if (p === 'ready') w.th = 50; if (p === 'ready' || c) w.cy = 0; else w.cy = CHY;
  if (c) { w.th = 50 * (1 - sm(u, 7.6, 8.9)); w.lance = u > 9 ? 1 : 0; w.ct = 3 + 33 * (sm(u, 0.2, 1.5) - sm(u, 2.5, 3.2)); w.cy = u < -1.2 ? CHY : u < 2.9 ? 0 : CHY; w.lad = sm(u, 2.9, 4.2) - sm(u, 7.3, 8.4); w.lt = -(24 * sm(u, 3.6, 4.4) + 54 * clamp((u - 4.4) / 2.6) - 78 * sm(u, 7, 7.7)); if (u < 0) { w.car = -9.5 * (sm(u, -2.2, -1.2) - sm(u, -1.1, 0)); } }
  if (t) { w.th = -(62 * sm(u, 0.7, 1.8) + 34 * clamp((u - 1.8) / 4.6)) * (1 - sm(u, 7, 8.2)) + 108 * (sm(u, 8, 9.2) - sm(u, 11.2, 12.3)); }
  s.w = w; if (!s.pose || jump) { s.pose = { ...w }; return; } const k = 1 - Math.exp(-dt * 9); for (const n in w) s.pose[n] += (w[n] - s.pose[n]) * k;
}
// what is where: 0 to 1 each
function stock(s) {
  const p = s.phase, u = s.u, c = p === 'charge', o = { chute: 0, scrap: 1, iron: 1, hot: 1, steel: 0, slag: 0, slagIn: 1 };
  if (p === 'ready') Object.assign(o, { chute: 1, scrap: 0, iron: 0, slagIn: 0 });
  if (c) { const a = sm(u, 0.7, 2.4), b = clamp((u - 4.4) / 2.7); Object.assign(o, { chute: u < 0 ? sm(u, -1.9, -1.2) : 1 - a, scrap: a, iron: b, hot: 1 - b, slagIn: 0, steel: u < 0 ? 1 - sm(u, -1.25, -1.15) : 0, slag: u < 0 ? 1 - sm(u, -2.1, -0.9) : 0 }); if (u > 8.5) o.hot = sm(u, 8.5, 9.3); }
  if (p === 'tap') { const a = clamp((u - 1.9) / 4.7), b = clamp((u - 9) / 2.1); Object.assign(o, { scrap: 0, iron: 1 - a, steel: a, slag: b, slagIn: 1 - 0.93 * b }); }
  if (p === 'tapped') Object.assign(o, { scrap: 0, iron: 0, steel: 1, slag: 1, slagIn: 0.07 });
  o.stream = c && u > 4.4 && u < 7.15; o.tapping = p === 'tap' && u > 1.9 && u < 6.65; o.pour = p === 'tap' && u > 9 && u < 11.1; return o;
}
// on a phone the view goes to the charging side while the vessel is filled
export function pan(s) { s.px = s.px === undefined ? 0 : s.px; const w = s.phase === 'ready' || (s.phase === 'charge' && s.u < 8) ? 9 : 0; const k = 1 - Math.exp(-3.6 * Math.max(0, s.run - (s.pr ?? s.run))); s.pr = s.run; s.px = s.panned ? s.px + (w - s.px) * k : w; s.panned = true; return [s.px, 0]; }

const verdict = (q) => `<b>${good(q) ? 'A good heat.' : 'Off target.'}</b> Carbon ${fmt(q.C, 2)} %, ${fmt(q.T)} °C, ${fmt(Math.abs(q.FeO))} kg of iron burnt per tonne. ` + (good(q) ? 'Tap it.' : q.C > 0.12 ? (q.T > 1690 ? 'Too hot already. Charge more scrap next time.' : 'Too much carbon is left. Blow longer.') : q.C < 0.03 ? 'Blown too long: with the carbon gone, the oxygen burns iron and heats the bath.' : q.T > 1690 ? 'Too hot. Scrap is the coolant, so charge more of it.' : 'Too cold. Charge less scrap.');
export function read(s) {
  const q = at(s), p = s.phase, u = s.u, say = p === 'ready' ? 'Choose the scrap, then charge the converter. <b>Scrap goes in first, then liquid iron on top.</b> There is no burner and no heating.'
    : p === 'charge' ? (u < 3 ? `<b>Scrap slides in</b>: ${fmt(s.scrap * 100)} % of the charge. It is the coolant and takes up spare heat.` : '<b>Liquid iron runs onto the scrap.</b> It carries about 4.5 % carbon: fuel, like its silicon.')
    : p === 'charged' ? 'The vessel stands up and the lance is down. <b>Start the oxygen</b>, and stop it when the carbon is nearly gone.'
    : p === 'blow' ? (q.Si > 0.1 ? '<b>Silicon burns first</b> and gives a great deal of heat. The flame is still small.' : q.C > 0.55 ? '<b>Now the carbon burns</b>, mostly to carbon monoxide. The slag foams and a flame stands in the hood.' : q.C > 0.03 ? '<b>The flame sinks, the carbon is running out.</b> Stop when it is nearly gone.' : '<b>The carbon is gone.</b> The oxygen burns iron now.')
    : p === 'tap' && u > 7.4 ? '<b>The slag goes the other way</b>, over the mouth into its pot. ' + verdict(q).replace(/ Tap it\.$/, '').replace('Blow longer.', 'Tapped too early.') : p === 'tap' ? '<b>The vessel tips to the other side</b>, and the steel runs through a hole in its shoulder into the ladle.' : p === 'tapped' ? verdict(q).replace(/ Tap it\.$/, ' It is in the ladle.').replace('Blow longer.', 'Tapped too early.') : verdict(q);
  const status = { ready: 'ready to be charged', charge: u < 0 ? 'the next heat' : u < 3 ? 'charging scrap' : u < 7.3 ? 'charging liquid iron' : 'the vessel stands up', charged: 'charged, oxygen off', blow: `oxygen on, minute ${fmt(s.t, 1)}`, stop: `oxygen off at minute ${fmt(s.t, 1)}`, held: `stopped at minute ${fmt(s.t, 1)}`, tap: u < 7.4 ? 'tapping the steel' : 'pouring off the slag', tapped: 'tapped' }[p];
  const A = { ready: 'Charge the converter', charge: 'Skip the charging', charged: 'Start the oxygen', blow: 'Stop the oxygen', stop: 'Start the oxygen', held: 'Start the oxygen', tap: 'Start the oxygen', tapped: 'Charge the next heat' }[p];
  return { of: 'In the metal', cells: [['carbon', `${fmt(q.C, 2)} %`], ['silicon', `${fmt(q.Si, 2)} %`], ['phosphorus', `${fmt(q.P, 3)} %`], ['temperature', `${fmt(q.T)} °C`], ['oxygen blown for', `${fmt(s.t, 1)} min`]], status, say,
    buttons: { oxygen: { label: s.still && p === 'held' ? 'Blow a little longer' : A, off: p === 'tap' || (s.t >= 22 && p !== 'tapped') }, tap: { label: 'Tap it', off: !(s.t > 0 && (p === 'stop' || p === 'held')) } } };
}

// ---------------------------------------------------------------- drawing
// convex solid from faces, painted by facing
function solid(m, faces, o = {}) { const g = m.g, all = faces.flat(), c = [0, 1, 2].map((i) => all.reduce((a, p) => a + p[i], 0) / all.length); let a = '', l = ''; for (const f of faces) { let n = g.cross(g.sub(f[1], f[0]), g.sub(f[2], f[1])); if (!o.open && g.dot(n, g.sub(f[0], c)) < 0) n = g.mul(n, -1); if (g.dot(n, g.V) <= 1e-9) continue; const d = m.poly(f, true), t = g.tone(n); a += t === 4 ? `<path class="iso-top" d="${d}"/>` : `<path class="iso-shade" data-shade="${t}" d="${d}"/>`; l += d; } return a + `<path class="iso-line" data-tone="${o.tone || 'mid'}" d="${l}"/>`; }
const quad = (P) => [[0, 1, 2, 3], [4, 5, 6, 7], [0, 1, 5, 4], [1, 2, 6, 5], [2, 3, 7, 6], [3, 0, 4, 7]].map((f) => f.map((i) => P[i]));
const box = (m, x0, y0, z0, x1, y1, z1, o) => solid(m, quad([[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0], [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]]), o);
// facets of a body of revolution between two angles, only those that face the reader
function skin(m, Q, prof, a0, a1, n, cls = '') {
  const g = m.g, s = m.s, grid = prof.map(([q, r]) => Array.from({ length: n + 1 }, (_, j) => g.at(Q, q * s, r * s, a0 + ((a1 - a0) * j) / n))), scr = grid.map((r) => r.map(g.S)), out = ['', '', '', '', ''], N = [], up = (i, j) => (N[i] && N[i][j] ? N[i][j] : null); let ed = '', cr = '';
  for (let i = 0; i < prof.length - 1; i++) { N.push([]); for (let j = 0; j < n; j++) { const v = g.cross(g.sub(grid[i + 1][j + 1], grid[i][j]), g.sub(grid[i + 1][j], grid[i][j + 1])), on = Math.hypot(...v) > 1e-9 && g.dot(v, g.V) > 0; N[i].push(on ? g.unit(v) : null); if (on) out[g.tone(v)] += g.path([scr[i][j], scr[i][j + 1], scr[i + 1][j + 1], scr[i + 1][j]], true); } }
  const mark = (p, q, a, b) => { if (!a && !b) return; if (!a || !b) ed += g.path([p, q]); else if (g.dot(a, b) < 0.92) cr += g.path([p, q]); };
  for (let i = 0; i < prof.length; i++) for (let j = 0; j < n; j++) mark(scr[i][j], scr[i][j + 1], up(i - 1, j), up(i, j)); for (let i = 0; i < prof.length - 1; i++) for (let j = 0; j <= n; j++) mark(scr[i][j], scr[i + 1][j], up(i, j - 1), up(i, j));
  return `<g class="${cls}">${g.tones(out)}<path class="iso-line" data-tone="lo" d="${cr}"/><path class="iso-line" data-tone="hi" d="${ed}"/></g>`;
}
const g_bolts = (m, Q, ring, a, e) => { let d = ''; const n = Math.max(2, Math.round((e - a) * 8)); for (let i = 0; i < n; i++) for (const q of [0.22, 0.78]) { const p = m.g.S(m.g.at(Q, mix(ring[0], ring[1], q) * m.s, ring[3] * m.s, a + ((i + 0.5) / n) * (e - a))); d += `M${F(p[0])} ${F(p[1])}h0`; } return `<path d="${d}" style="fill:none;stroke:#1c2b48;stroke-width:1.3px;stroke-linecap:round"/>`; };
const cutAt = (pts, lvl) => { const out = []; pts.forEach((p, i) => { const q = pts[(i + 1) % pts.length], a = p[1] <= lvl, b = q[1] <= lvl; if (a) out.push(p); if (a !== b) { const u = (lvl - p[1]) / (q[1] - p[1]); out.push([p[0] + (q[0] - p[0]) * u, lvl]); } }); return out; };
const areaOf = (pts) => Math.abs(pts.reduce((a, p, i) => { const q = pts[(i + 1) % pts.length]; return a + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2;
// a brick-lined vessel cut along its axis, tilted by th towards +x: outer profile [[along the axis, radius], …], areas of metal and slag in the cut face (m²), foam height on top
export function pot(m, { o, th = 0, outer, wall, floor = wall, metal = 0, slag = 0, foam = 0, T = 1350, n = 20, ring = null, cls = 'inner', shellW = 0.09, course = 0.42, under = '', over = null, names = {}, hot = null }) {
  const { g, s } = m, sn = Math.sin(th), cs = Math.cos(th), Q = { o: m.w([o[0], 0, o[1]]), a: [sn, 0, cs], u: [cs, 0, -sn], v: [0, 1, 0] }, at2 = ([q, r]) => [o[0] + sn * q + cs * r, o[1] + cs * q - sn * r];
  const s0 = outer[0][0] + floor, inner = [[s0, 0], ...outer.map(([q, r]) => [Math.max(q, s0), Math.max(0.05, r - wall)])], both = (l) => [...l.map(at2), ...[...l].reverse().map(([q, r]) => at2([q, -r]))], cav = both(inner), body = both([[outer[0][0], 0], ...outer]), zs = cav.map((p) => p[1]), lo0 = Math.min(...zs), hi0 = Math.max(...zs);
  const level = (area) => { let lo = lo0, hi = hi0; for (let i = 0; i < 16; i++) { const mid = (lo + hi) / 2; if (areaOf(cutAt(cav, mid)) < area) lo = mid; else hi = mid; } return lo; };
  const has = metal + slag > 0.04, l1 = metal > 0.04 ? level(metal) : lo0, lvl = has ? level(metal + slag) : null, top = has ? lvl + foam : null;
  const rAt = (q) => { if (q <= s0) return q < s0 - 0.02 ? 0 : inner[1][1]; for (let i = 1; i < inner.length; i++) if (q <= inner[i][0]) { const a = inner[i - 1], b = inner[i]; return b[0] === a[0] ? b[1] : mix(a[1], b[1], (q - a[0]) / (b[0] - a[0])); } return 0; };
  const surface = (z, col, x = '') => { const xs = cutAt(cav, z).filter((p) => Math.abs(p[1] - z) < 1e-6).map((p) => p[0]); if (xs.length < 2) return ''; const a = Math.min(...xs), b = Math.max(...xs), pts = [[a, 0, z]]; for (let i = 0; i <= 20; i++) { const k = (1 - Math.cos((i / 20) * Math.PI)) / 2, xx = mix(a, b, k), dx = xx - o[0], dz = z - o[1], q = dx * sn + dz * cs, r = dx * cs - dz * sn, R = rAt(q); pts.push([xx, -Math.sqrt(Math.max(0, R * R - r * r)), z]); } pts.push([b, 0, z]); return `<path class="hl" d="${m.poly(pts, true)}" style="fill:${col.fill};stroke:${col.edge}${x}"/>`; };
  // ring: the part of it that lies behind the vessel first, the part in front of the shell last
  let r1 = '', r2 = ''; if (ring) { const prof = [[ring[1], ring[2]], [ring[0], ring[2]], [ring[0], ring[3]], [ring[1], ring[3]], [ring[1], ring[2]]], fr = (t) => g.dot(g.add(g.mul(Q.u, Math.cos(t)), g.mul(Q.v, Math.sin(t))), g.V) > 0; let a = Math.PI, st = fr(a + 0.01); for (let i = 1; i <= 90; i++) { const t = Math.PI * (1 + i / 90), f = fr(t - 0.01); if (f !== st || i === 90) { const e = i === 90 ? 2 * Math.PI : t - Math.PI / 90, piece = `<g data-n="${names.ring || 'ring'}">${skin(m, Q, prof, a, e, Math.max(3, Math.round((e - a) * 7)))}${st && ring[3] > 4 ? g_bolts(m, Q, ring, a, e) : ''}</g>`; if (st) r2 += piece; else r1 += piece; a = e; st = f; } } }
  const rim = [...inner].reverse(), out = [[outer[0][0], 0], ...outer, [outer[outer.length - 1][0], outer[outer.length - 1][1] - wall]];
  const h1 = m.heat(Math.max(T, 1300)), hs = { fill: m.heat(1500).core, edge: h1.edge }, F2 = (p) => m.flat(p);
  let svg = r1 + skin(m, Q, rim, Math.PI, Math.PI * 2, n, cls) + (has ? surface(top, slag > 0.1 || foam > 0.1 ? hs : { fill: h1.core, edge: h1.edge }) : '') + under + skin(m, Q, out, Math.PI, Math.PI * 2, n) + r2;
  // cut face: shell, two layers of brick, melt
  let c = '', j = ''; const open = (p) => m.flat(p, false); for (let i = 1, k = 0; i < outer.length; i++) { const [q0, a0] = outer[i - 1], [q1, a1] = outer[i], L = Math.hypot(q1 - q0, a1 - a0), nn = Math.max(1, Math.round(L / course)); for (let y = 0; y <= nn; y++, k++) { const q = mix(q0, q1, y / nn), r = mix(a0, a1, y / nn); if (q < s0) continue; for (const e of [1, -1]) c += open([at2([q, e * (r - wall)]), at2([q, e * (r - shellW)])]); if (y < nn) { const q2 = mix(q0, q1, (y + 1) / nn), r3 = mix(a0, a1, (y + 1) / nn), d = k % 2 ? 0.36 : 0.62; for (const e of [1, -1]) j += open([at2([q, e * (r - wall * d)]), at2([q2, e * (r3 - wall * d)])]); } } }
  const w0 = outer[0][1] - 0.1, ni = Math.round((2 * w0) / 0.62); for (let i = 0; i <= ni; i++) c += open([at2([outer[0][0] + shellW, -w0 + (i / ni) * 2 * w0]), at2([s0, -w0 + (i / ni) * 2 * w0])]); c += open([at2([outer[0][0] + floor * 0.5, -w0 - 0.2]), at2([outer[0][0] + floor * 0.5, w0 + 0.2])]);
  const inP = outer.map(([q, r], i) => [q + (i ? 0 : shellW), r - shellW]), strip = F2([...both([[outer[0][0], 0], ...outer])]) + F2(both([[outer[0][0] + shellW, 0], ...inP]));
  let melt = ''; if (has) { const a = cutAt(cav, lvl); if (metal > 0.04) melt += `<path class="hl" d="${F2(cutAt(cav, l1))}" style="fill:${h1.fill};stroke:${h1.edge}"/>`; const above = (z0, z1) => { const p = cutAt(cav, z1).map(([x, z]) => [x, z]); return cutAt(p.map(([x, z]) => [x, -z]), -z0).map(([x, z]) => [x, -z]); }; if (slag > 0.04) melt += `<path class="hl"${names.slag ? ` data-n="${names.slag}"` : ''} d="${F2(above(l1, lvl))}" style="fill:${hs.fill};stroke:${h1.edge}"/>`; if (foam > 0.06) melt += `<path class="hl" d="${F2(above(lvl, top))}" style="fill:${m.heat(1500).fill};stroke:${h1.edge}"/>`; }
  svg += `<g transform="${m.xz(0)}"><path class="ln cut" fill-rule="evenodd" d="${F2(body)}${F2(cav)}" ${names.wall ? `data-n="${names.wall}"` : ''}/><path class="iso-line" data-tone="lo" data-free="" d="${c}${j}"/><path class="ln metal" fill-rule="evenodd" d="${strip}"/><g${names.bath ? ` data-n="${names.bath}"` : ''}>${melt}</g>${ring ? [1, -1].map((e) => `<g data-n="${names.ring || 'ring'}"><path class="ln metal" d="${F2([[ring[0], e * ring[2]], [ring[0], e * ring[3]], [ring[1], e * ring[3]], [ring[1], e * ring[2]]].map(at2))}"/><path class="ln void" d="${F2([[ring[0] + 0.16, e * (ring[2] + 0.13)], [ring[0] + 0.16, e * (ring[3] - 0.13)], [ring[1] - 0.16, e * (ring[3] - 0.13)], [ring[1] - 0.16, e * (ring[2] + 0.13)]].map(at2))}"/></g>`).join('') : ''}${over ? over({ at2, lvl, top, l1, cav, lo: lo0 }) : ''}</g>`;
  return { svg, at2, lvl, top, l1 };
}
const round = (p) => { let d = `M${F(p[0][0])} ${F(p[0][1])}`; const n = p.length, g = (i) => p[(i + n) % n]; for (let i = 0; i < n; i++) { const a = g(i - 1), b = g(i), c = g(i + 1), e = g(i + 2); d += `C${[b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6, c[0] - (e[0] - b[0]) / 6, c[1] - (e[1] - b[1]) / 6, c[0], c[1]].map(F).join(' ')}`; } return d + 'Z'; }; // soft closed outline
const flow = (pts, w0, w1) => { const L = [], R = []; pts.forEach((p, i) => { const a = pts[Math.max(0, i - 1)], c = pts[Math.min(pts.length - 1, i + 1)], l = Math.hypot(c[0] - a[0], c[1] - a[1]) || 1, w = mix(w0, w1, i / (pts.length - 1)), n = [(-(c[1] - a[1]) / l) * w, ((c[0] - a[0]) / l) * w]; L.push([p[0] + n[0], p[1] + n[1]]); R.unshift([p[0] - n[0], p[1] - n[1]]); }); return [...L, ...R]; };
const chunk = (x, z, a, i) => { const t = H(i, 9) * 6, n = 4 + (i % 3); return Array.from({ length: n }, (_, k) => [x + Math.cos(t + (k / n) * 6.283) * a * (0.7 + 0.5 * H(i, k)), z + Math.sin(t + (k / n) * 6.283) * a * (0.55 + 0.45 * H(i, k + 5))]); };

export function draw(m, s) {
  const p = s.pose, q = at(s), k = stock(s), t = s.run, th = p.th * D, on = s.phase === 'blow' || s.phase === 'held', oxy = on ? (s.phase === 'held' ? 1 : sm(s.u, 0.3, 0.7)) : 0;
  const nxt = at(s, Math.min(22, s.t + 0.4)), rate = clamp((q.C - nxt.C) / 0.4 / 0.36) * oxy, T = s.phase === 'ready' || s.phase === 'charge' ? 1350 : q.T, solidLeft = s.t < 13 ? 1 - s.t / 13 : 0, foam = 3.1 * Math.pow(rate, 0.8) * (0.94 + 0.06 * Math.sin(t * 2.1));
  const slagA = k.slagIn * (0.5 + 1.5 * clamp(s.t / 9) + 0.012 * Math.max(0, q.FeO)), hot = m.heat(1650), h15 = m.heat(1500), hT = m.heat(Math.max(1300, T));
  // the vessel with all that glows in it
  const tip = mix(18.95, 10.7, clamp(p.lance));
  const v = pot(m, { o: [0, Z], th, outer: OUTER, wall: WALL, metal: 10.6 * k.iron * (0.86 + 0.14 * (1 - s.scrap)), slag: k.iron > 0.02 || s.phase === 'tap' || s.phase === 'tapped' ? slagA : 0, foam, T, n: 26, ring: RING, names: { wall: 'lining', bath: 'bath' }, cls: s.t > 0 || s.phase === 'tap' ? 'inner warm' : 'inner', over: ({ at2, lvl, top, l1, lo }) => { let o = '';
    // scrap: on the lining, then in the bath, less of it every minute
    const amount = k.scrap * (s.scrap / 0.35) * solidLeft; if (amount > 0.01) { const n = Math.round(46 * amount); let d1 = '', d2 = ''; for (let i = 0; i < n; i++) { const row = Math.floor(i / 9), x = -2.3 + ((i % 9) + 0.5 * (row % 2) + 0.4 * H(i, 2)) * 0.52, bx = th > 0.15 ? 2.55 - H(i, 3) * 0.2 - row * 0.42 : x, bz = th > 0.15 ? -4 + (i % 9) * 0.62 + 0.3 * H(i, 4) : 0, P = th > 0.15 ? at2([bz, bx]) : [x, lo + 0.28 + row * 0.36 + 0.1 * H(i, 6)], c = m.flat(chunk(P[0], P[1], 0.24 * Math.sqrt(0.5 + 0.5 * solidLeft), i)); if (i % 2) d1 += c; else d2 += c; } const c1 = s.t > 0 ? m.heat(1050 + 20 * s.t) : { fill: '#8d97a9', edge: '#1c2b48' }; o += `<g data-n="bath"><path class="hl" d="${d1}" style="fill:${c1.fill};stroke:${c1.edge}"/><path class="hl" d="${d2}" style="fill:${s.t > 0 ? c1.fill : '#cdd4df'};stroke:${c1.edge}"/></g>`; }
    // tap hole through the shoulder on the tapping side
    const r0 = mix(OUTER[3][1], OUTER[4][1], (HOLE - 2.1) / 3.6), open = k.tapping; o += `<g data-n="hole"><path class="ln cut2" d="${m.flat([[HOLE - 0.42, -r0 - 0.35], [HOLE + 0.42, -r0 - 0.02], [HOLE + 0.14, -r0 + WALL + 0.12], [HOLE - 0.5, -r0 + WALL - 0.16]].map(at2))}"/><path class="ln ${open ? '' : 'void'}" d="${m.flat([[HOLE - 0.14, -r0 - 0.24], [HOLE + 0.14, -r0 - 0.13], [HOLE - 0.05, -r0 + WALL + 0.03], [HOLE - 0.31, -r0 + WALL - 0.08]].map(at2))}"${open ? ` style="fill:${hot.fill};stroke:${hot.edge}"` : ''}/></g>`;
    if (foam > 0.12 && lvl) { let b1 = '', b2 = ''; const w = 3.3; for (let i = 0; i < 74; i++) { const y = (H(i, 1) + t * (0.10 + 0.12 * H(i, 2))) % 1, z = lvl + y * foam, half = z < Z + 2.1 ? w : w - (z - Z - 2.1) * 0.57, x = (H(i, 3) * 2 - 1) * (half - 0.3), r = 0.07 + 0.17 * H(i, 4) * (0.6 + 0.4 * y); if (z + r > top) continue; const d = m.disc(x, z, r); if (i % 3) b1 += d; else b2 += d; } o += `<g pointer-events="none"><path class="hl" d="${b1}" style="fill:${h15.core};stroke:${h15.edge};stroke-opacity:.6"/><path class="hl" d="${b2}" style="fill:${hot.core};stroke:${h15.edge};stroke-opacity:.5"/></g>`; }
    if (oxy > 0.02 && lvl) { // jets, dent, gas bubbles, drops
      const z = l1 + 0.05, dent = 0.75 * oxy, wob = 0.06 * Math.sin(t * 21); o += `<g data-n="bath"><path class="hl" d="${m.flat([[-1.55, l1 + 0.12], [-1.1 + wob, z - dent * 0.65], [-0.55, z - dent], [0, z - dent * 0.55], [0.55, z - dent], [1.1 + wob, z - dent * 0.65], [1.55, l1 + 0.12]])}" style="fill:${hot.core};stroke:${hT.edge}"/></g>`;
      for (const e of [-1, 1]) o += `<path class="hl" d="${m.flat([[e * 0.06, tip], [e * 0.2, tip], [e * 1.05 + wob, z - dent * 0.7], [e * 0.38 + wob, z - dent * 0.8]])}" style="fill:#fff;stroke:${h15.edge};fill-opacity:.9" pointer-events="none"/>`;
      let b = '', d = ''; const nb = Math.round(26 * Math.max(0.15, rate)); for (let i = 0; i < nb; i++) { const y = (t * (0.5 + 0.3 * H(i, 7)) + H(i, 8)) % 1, x = (H(i, 5) * 2 - 1) * 2.7, zz = mix(Z - 4.35, l1 - 0.1, y); b += m.disc(x + 0.08 * Math.sin(t * 5 + i), zz, 0.05 + 0.09 * y); } o += `<path class="hl" d="${b}" style="fill:${hot.core};stroke:${hT.edge};stroke-opacity:.7" pointer-events="none"/>`;
      for (let i = 0; i < 40; i++) { const y = (t * (0.8 + (i % 5) * 0.12) + i * 0.171) % 1, a = (((i * 0.618) % 1) - 0.5) * 2.2, r = y * (2.6 + (i % 4)), x = Math.sin(a) * r, zz = z + 0.2 + Math.cos(a) * r * 1.35 - y * y * 1.9; if (Math.abs(x) > 3.2 - Math.max(0, zz - Z - 2.1) * 0.6 || zz < z) continue; d += `M${F(x)} ${F(zz)}l${F(Math.sin(a) * 0.28)} ${F(Math.cos(a) * 0.3 - y * 0.24)}`; } o += `<path class="hl" d="${d}" style="fill:none;stroke:${h15.edge};stroke-width:1.2px;opacity:${F(oxy)}" pointer-events="none"/>`; }
    if (k.tapping) { const a = at2([HOLE - 0.02, -r0 - 0.15]), b = LADZ + 0.5 + 4.6 * k.steel * 0.85, w = 0.17 + 0.02 * Math.sin(t * 17); o += `<path class="hl" d="${m.flat(flow([a, [a[0] - 0.12, a[1] - 0.8], [a[0] - 0.2, mix(a[1], b, 0.5)], [a[0] - 0.22, b]], w * 1.2, w))}" style="fill:${hot.fill};stroke:${hot.edge}" pointer-events="none"/>`; }
    if (k.pour) { const a = at2([5.7, 1.42]); o += `<path class="hl" d="${m.flat(flow([at2([5.3, 1.35]), a, [a[0] + 0.3, a[1] - 0.7], [a[0] + 0.42, 3.75]], 0.16, 0.2 + 0.02 * Math.sin(t * 15)))}" style="fill:${h15.core};stroke:${h15.edge}" pointer-events="none"/>`; }
    return o; } });
  m.html('vessel', v.svg);
  // flame between mouth and hood, and what flies past it
  let fr = ''; if (oxy > 0.02) {
    const w = 0.28 + 0.72 * rate, z0 = Math.min(17.6, (v.top ?? 14) + 0.1), z1 = mix(18.8, 21.7, rate), wide = (z) => (z < 18.3 ? mix(0.5, 1.22, sm(z, z0, 17)) : z < 20 ? mix(1.22, 1.9, sm(z, 18.3, 20)) : mix(1.9, 0.5, sm(z, 20, Math.max(20.5, z1)))) * w, N = 9;
    const tongue = (f, k) => { const L = [], R = []; for (let i = 0; i < N; i++) { const z = mix(z0, mix(z0, z1, f), i / (N - 1)), j = 0.05 + 0.13 * (i / N); L.push([-wide(z) * f + j * Math.sin(t * 9 - z * 2.6 + k), z]); R.unshift([wide(z) * f + j * Math.sin(t * 10 - z * 2.3 + k * 2), z]); } const up = [[-0.3 * w * f + 0.2 * Math.sin(t * 7 + k), mix(z0, z1, f) + 0.55 * rate * f], [0.25 * w * f, mix(z0, z1, f) + 0.2 * Math.sin(t * 8 + k)]]; return round([...L, ...up, ...R]); };
    fr = `<g transform="${m.xz(-0.02)}"><path class="hl" d="${tongue(1, 0)}" style="fill:${m.heat(1250).fill};stroke:${m.heat(1250).edge}"/><path d="${tongue(0.7, 1.3)}" style="fill:${h15.fill}"/><path d="${tongue(0.4, 2.1)}" style="fill:${hot.core}"/></g>`; }
  m.html('fire', fr);
  let sp = ''; if (oxy > 0.02) { const n = Math.round(3 + 20 * rate); for (let i = 0; i < n; i++) { const y = ((t * (0.6 + (i % 4) * 0.12) + i * 0.231) % 1) * 0.72, e = i % 2 ? 1 : -1, vx = 1.6 + H(i, 1) * (e < 0 ? 4 : 1.6), vz = 1 + H(i, 2) * 2, x = e * (1.4 + vx * y), z = 18.35 + vz * y - 5 * y * y; if (e > 0 && z < 18.1) continue; sp += `M${F(x)} ${F(z)}l${F(e * vx * 0.07)} ${F((vz - 12 * y) * 0.07)}`; } }
  // lance, its arm, its carriage and its two hoses
  const top = tip + 10.9, za = top - 0.75, cz = za, hose = (y, dx, w) => { const a = m.S([dx, y, top + 0.3]), b = m.S([4.42 + dx * 0.6, -6.2, 23.5]), c = m.S([1.8 + dx, y - 1.4, Math.min(top, 23.6) - 3.2 + dx]), d = `M${F(a[0])} ${F(a[1])}C${F(m.S([2.1, y, top + 0.4])[0])} ${F(m.S([2.1, y, top + 0.4])[1])} ${F(m.S([5.2, -3, Math.min(top, 24) - 4])[0])} ${F(m.S([5.2, -3, Math.min(top, 24) - 4])[1])} ${F(b[0])} ${F(b[1])}`; return `<path d="${d}" style="fill:none;stroke:#7f8aa0;stroke-width:${w}px;stroke-linecap:round"/><path d="${d}" style="fill:none;stroke:#f5f7fa;stroke-width:${w - 1.3}px;stroke-linecap:round"/>`; };
  const tube = (x0, x1, a, b, c) => `<path class="ln ${c}" d="${m.flat([[x0, a], [x1, a], [x1, b], [x0, b]])}"/>`, L = top - tip;
  m.html('lance', hose(0, 0.25, 4) + box(m, 2.75, -6.2, cz - 0.95, 4.25, -5.6, cz + 0.95) + box(m, 3.2, -5.6, cz - 0.3, 3.8, 0.6, cz + 0.3) + box(m, 0.3, 0.04, cz - 0.3, 3.2, 0.6, cz + 0.3) + hose(0.1, -0.05, 4)
    + `<g transform="${m.xz(0.05)}">${tube(-0.26, 0.26, tip + 0.5, top, 'cut')}<path class="iso-line" data-tone="lo" d="M-.13 ${F(tip + 0.5)}L-.13 ${F(top)}M.13 ${F(tip + 0.5)}L.13 ${F(top)}"/><path class="ln metal" d="${m.flat([[-0.26, tip + 0.5], [0.26, tip + 0.5], [0.3, tip + 0.1], [0.16, tip], [-0.16, tip], [-0.3, tip + 0.1]])}"/>${tube(-0.42, 0.42, cz - 0.34, cz + 0.34, 'metal')}${tube(-0.36, 0.36, top, top + 0.55, 'cut2')}</g>${sp ? `<g transform="${m.xz(0.3)}" data-n="fire"><path class="hl" d="${sp}" style="fill:none;stroke:${h15.edge};stroke-width:1.2px"/></g>` : ''}`);
  m.attr('flow', 'stroke-dashoffset', F(-t * 26 * oxy)); m.attr('flow', 'opacity', oxy > 0.02 ? '1' : '0'); m.attr('gas', 'stroke-dashoffset', F(-t * 22)); m.attr('gas', 'opacity', F(0.95 * rate));
  // scrap chute on its car
  const ca = p.ct * D, cy = p.cy, C = (x, y, z) => [NOSE[0] + x * Math.cos(ca) - z * Math.sin(ca), y + cy, NOSE[1] + x * Math.sin(ca) + z * Math.cos(ca)], W = 1.3, LN = 7.2, HT = 1.35, fl = 0.12;
  const back = solid(m, [[C(0, -W + 0.1, HT), C(LN, -W + 0.1, HT), C(LN, -W + 0.1, fl), C(0, -W + 0.1, fl)], [C(0, -W, fl), C(LN, -W, fl), C(LN, W, fl), C(0, W, fl)]], { open: true, tone: 'mid' }); let heap = ''; const full = k.chute * (0.25 + 0.75 * (s.scrap / 0.35)) * (s.scrap > 0 ? 1 : 0), front = s.phase === 'charge' && s.u > 0 ? 1 - k.chute : 0; if (full > 0.01) { let d1 = '', d2 = '', d3 = ''; const n = Math.round(26 + 84 * (s.scrap / 0.35)); for (let i = 0; i < n; i++) { const lay = i / n, x = 0.35 + H(i, 1) * (LN - 0.8) * (1 - 0.55 * front) , y = -W + 0.3 + H(i, 2) * (2 * W - 0.6), z = fl + 0.12 + lay * (HT * 0.45 + 1.05 * (s.scrap / 0.35)) * (1 - 0.5 * front); if (H(i, 3) > k.chute + 0.02) continue; const pp = m.S(C(x, y, z)), a = (0.2 + 0.16 * H(i, 4)) * m.s * m.g.k, c = chunk(pp[0], pp[1], a, i), d = m.g.path(c, true); if (i % 3 === 0) d1 += d; else if (i % 3 === 1) d2 += d; else d3 += d; } heap = `<path class="hl" d="${d1}" style="fill:#8d97a9;stroke:#1c2b48"/><path class="hl" d="${d2}" style="fill:#cdd4df;stroke:#1c2b48"/><path class="hl" d="${d3}" style="fill:#f5f7fa;stroke:#1c2b48"/>`; }
  const shellC = solid(m, [[C(0, W, HT), C(LN, W, HT), C(LN, W, 0), C(0, W, 0)], [C(LN, -W, 0), C(LN, W, 0), C(LN, W, HT), C(LN, -W, HT)]], { open: true, tone: 'hi' }), ribs = `<path class="iso-line" data-tone="lo" d="${[1.2, 2.4, 3.6, 4.8, 6].map((x) => m.poly([C(x, W, 0), C(x, W, HT)])).join('')}"/><path class="iso-line" data-tone="hi" d="${m.poly([C(0, -W, HT), C(LN, -W, HT), C(LN, W, HT)])}"/>`;
  const leg = (x, y, w, foot) => { const a = C(x, y, 0), b = [foot, y + cy, DECK + 1.05]; return solid(m, quad([[b[0] - w, b[1] - w, b[2]], [b[0] + w, b[1] - w, b[2]], [b[0] + w, b[1] + w, b[2]], [b[0] - w, b[1] + w, b[2]], [a[0] - w, a[1] - w, a[2]], [a[0] + w, a[1] - w, a[2]], [a[0] + w, a[1] + w, a[2]], [a[0] - w, a[1] + w, a[2]]])); };
  m.html('chute', [-0.95, 0.95].map((y) => leg(4.6, y, 0.17, 9.5) + leg(6.5, y, 0.13, 11.5)).join('') + back + heap + shellC + ribs); m.move('ccar', [0, cy, 0]);
  // scrap on its way into the mouth
  let fall = ''; if (s.phase === 'charge' && s.u > 0.8 && s.u < 2.6 && s.scrap > 0) { let d = ''; const n = Math.round(6 + 18 * (s.scrap / 0.35)); for (let i = 0; i < n; i++) { const y = (t * 1.5 + i / n) % 1, x = NOSE[0] + 0.4 - y * 4.2 + 0.5 * (H(i, 1) - 0.5), z = NOSE[1] + 0.5 - y * 3.4 - y * y * 1.6 + 0.8 * H(i, 2); d += m.flat(chunk(x, z, 0.24, i)); } fall = `<g transform="${m.xz(0.02)}"><path class="hl" d="${d}" style="fill:#cdd4df;stroke:#1c2b48"/></g>`; }
  // charging ladle on the crane
  const lt = p.lt * D, a = [Math.sin(lt), Math.cos(lt)], uu = [Math.cos(lt), -Math.sin(lt)], pc = [LIP[0] - a[0] * 2.8 + uu[0] * 2.3, LIP[1] - a[1] * 2.8 + uu[1] * 2.3], cx = mix(PARK[0], pc[0], clamp(p.lad)), czz = mix(PARK[1], pc[1], clamp(p.lad)), h13 = m.heat(1350), beamZ = czz + 3.9;
  const l = pot(m, { o: [cx, czz], th: lt, outer: CHL, wall: 0.28, floor: 0.32, metal: 15.4 * k.hot * (1.12 - s.scrap * 0.6), T: 1350, n: 18, ring: [0.55, 1.05, 2.42, 2.72], course: 0.5, names: { ring: 'charge' } }); let st = '';
  if (k.stream) { const lip = l.at2([2.8, -2.2]), e = [2.3, Math.max(8.4, v.top ?? 8.4)]; st = `<g transform="${m.xz(0.03)}"><path class="hl" d="${m.flat(flow([[lip[0] + 0.5, lip[1] + 0.25], [lip[0], lip[1] + 0.12], [lip[0] - 0.6, lip[1] - 0.55], [4.75, 16], [3.75, 13.6], [2.9, mix(13.6, e[1], 0.55)], [e[0], e[1]]], 0.2, 0.27 + 0.02 * Math.sin(t * 16)))}" style="fill:${h13.fill};stroke:${h13.edge}"/></g>`; }
  const strap = (y) => `<g transform="${m.xz(y)}"><path class="ln cut" d="${m.flat([[cx - 0.2, czz + 0.55], [cx + 0.2, czz + 0.55], [cx + 0.2, beamZ], [cx - 0.2, beamZ]])}"/><path class="ln metal" d="${m.disc(cx, czz + 0.8, 0.36)}"/><path class="ln cut2" d="${m.disc(cx, czz + 0.8, 0.15)}"/></g>`, GZ = 27, ropes = (ys) => `<path class="iso-line" data-tone="mid" d="${ys.map((y) => m.poly([[cx, y, beamZ + 0.7], [cx, y, GZ]])).join('')}"/>`;
  m.html('charge', strap(-2.85) + l.svg + strap(0.15) + box(m, cx - 0.35, -3.1, beamZ, cx + 0.35, 0.45, beamZ + 0.7, { tone: 'hi' }) + ropes([-2.1, -1.8, -0.8, -0.5]) + st + fall);
  m.html('crane', box(m, cx - 1.3, -11.7, 26.6, cx + 1.3, -10.95, GZ) + box(m, cx - 1.1, -11.2, GZ, cx - 0.35, 1.6, GZ + 1.2) + box(m, cx + 0.35, -11.2, GZ, cx + 1.1, 1.6, GZ + 1.2) + box(m, cx - 0.95, -2.7, GZ + 1.2, cx + 0.95, 0.1, GZ + 1.75) + box(m, cx - 0.55, -2.3, GZ + 1.75, cx + 0.55, -0.4, GZ + 2.35));
  // steel ladle on its car
  const X = LADX + p.car, wheel = (x) => `<g transform="${m.xz(1.45)}"><path class="ln cut2" d="${m.disc(x, 0.7, 0.36)}"/><path class="iso-line" data-tone="mid" d="M${F(x + Math.cos(-X / 0.36) * 0.36)} ${F(0.7 + Math.sin(-X / 0.36) * 0.36)}L${F(x - Math.cos(-X / 0.36) * 0.36)} ${F(0.7 - Math.sin(-X / 0.36) * 0.36)}"/></g>`;
  const sl = pot(m, { o: [X, LADZ], outer: LAD, wall: 0.28, floor: 0.34, metal: 17.2 * k.steel, slag: k.steel > 0.9 ? 1.1 * sm(k.steel, 0.9, 1) : 0, T: s.t > 0 ? q.T : 1650, n: 20, ring: [3.3, 3.8, 2.36, 2.7], names: { bath: 'ladle', ring: 'ladle' }, over: ({ lvl }) => (k.tapping && lvl ? `<path class="hl" d="${m.flat([[X - 0.75, lvl], [X - 0.4, lvl + 0.22], [X + 0.1, lvl + 0.16], [X + 0.5, lvl]])}" style="fill:${hot.core};stroke:${hot.edge}"/>` : '') });
  m.html('car', [-1.75, 1.75].map((d) => wheel(X + d)).join('') + box(m, X - 2.7, -1.75, 0.72, X + 2.7, 1.4, 1.16) + box(m, X - 2.25, -1.2, 1.16, X - 1.5, 0.25, 1.42) + box(m, X + 1.5, -1.2, 1.16, X + 2.25, 0.25, 1.42) + sl.svg);
  m.attr('potfill', 'd', k.slag > 0.03 ? disc3(m, POT, 0, 2.6 + 1.26 * k.slag, 0.75 + 0.62 * k.slag) : '');
  // the recorder: dashed what would come, drawn what has been, pens at the present minute
  if (s.paperKey !== `${s.scrap} ${s.si}`) { s.paperKey = `${s.scrap} ${s.si}`; const R = s.R.filter((_, i) => i % 3 === 0); s.ghost = [R.map((v) => [xt(v.t), zT(v.T)]), R.map((v) => [xt(v.t), zC(v.C)])]; }
  m.attr('ghost', 'd', s.ghost.map((l) => m.flat(l, false)).join('')); const past = s.R.filter((v, i) => v.t <= s.t && i % 2 === 0), now = { t: s.t, ...q }, line = (f) => m.flat([...past, now].map((v) => [xt(v.t), f(v)]), false); 
  m.attr('tt', 'd', s.t > 0 ? line((v) => zT(v.T)) : ''); m.attr('tc', 'd', s.t > 0 ? line((v) => zC(v.C)) : ''); m.attr('ts', 'd', s.t > 0 ? line((v) => zC(v.Si)) : ''); m.attr('tp', 'd', s.t > 0 ? line((v) => zC(v.P)) : '');
  const px = xt(s.t), nib = (z, c) => `<path class="ln metal" d="${m.flat([[px + 0.08, z], [px + 0.62, z + 0.3], [px + 0.62, z - 0.3]])}"/><circle class="hl" cx="${F(px)}" cy="${F(z)}" r=".17" style="fill:${c};stroke:#04204b"/>`;
  m.html('pens', `<path class="ln cut" d="${m.flat([[px + 0.42, 1.55], [px + 0.62, 1.55], [px + 0.62, 17.35], [px + 0.42, 17.35]])}"/>${nib(zT(q.T), m.heat(900).fill)}${nib(zC(q.C), '#04204b')}`);
}
function disc3(m, x, y, z, r) { return m.poly(Array.from({ length: 28 }, (_, i) => [x + Math.cos((i / 28) * 6.2832) * r, y + Math.sin((i / 28) * 6.2832) * r, z]), true); }
