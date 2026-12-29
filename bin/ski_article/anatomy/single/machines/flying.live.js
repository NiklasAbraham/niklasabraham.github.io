// A ski-flying hill cut along its middle: Letalnica in Planica, from its FIS certificate. Path of the jumper from the equations of motion. Used by the build and by the page.
// Metres. x along the hill, 0 at the edge of the take-off table; z up, 0 at the edge. In the drawing x is moved by OX and z by OZ.
const RAD = Math.PI / 180, sn = (d) => Math.sin(d * RAD), cs = (d) => Math.cos(d * RAD), tn = (d) => Math.tan(d * RAD), clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), mix = (a, b, u) => a + (b - a) * u, F = (v) => Math.round(v * 100) / 100, r1 = (v) => Math.round(v * 10) / 10;
export const HILL = { gamma: 35, alpha: 11.5, r1: 130, t: 8.55, e1: 124.7, es: 28.1, s: 3.55, Kx: 170.45, Kz: -102, bP: 35.9, bK: 33.4, bL: 28.7, zu: -135 }, OX = 138, OZ = 172, WIDE = 78, OUT = 72; // OUT = how much of the outrun is drawn
// ---- profile
export const IN = (() => { const l = [[0, 0]], a = HILL.alpha, g = HILL.gamma; let x = 0, z = 0, d = 0; const n = (len, f, st) => { for (let i = 0; i < st; i++) { const b = f((i + 0.5) / st), q = len / st; x -= cs(b) * q; z += sn(b) * q; d += q; l.push([x, z, d]); } }; l[0].push(0); n(HILL.t, () => a, 4); const arc = HILL.r1 * (g - a) * RAD; n(arc, (u) => mix(a, g, u), 22); n(HILL.e1 - HILL.t - arc, () => g, 20); return l; })(); // [x, z, distance to the edge], from the edge upwards
export const LAND = (() => {
  const l = [], Px = HILL.Kx - 17 * cs(34.65), Pz = HILL.Kz + 17 * sn(34.65), z0 = -HILL.s, m0 = -tn(HILL.bP / 6), m1 = -tn(HILL.bP); for (let i = 0; i <= 60; i++) { const u = i / 60, a = u * u, b = a * u; l.push([u * Px, (2 * b - 3 * a + 1) * z0 + (b - 2 * a + u) * Px * m0 + (3 * a - 2 * b) * Pz + (b - a) * Px * m1]); }
  let x = Px, z = Pz; const N = 38, q = 57 / N; for (let i = 1; i <= N; i++) { const b = mix(HILL.bP, HILL.bL, (i - 0.5) / N); x += q * cs(b); z -= q * sn(b); l.push([x, z]); }
  const Lx = x, Lz = z, r = (Lz - HILL.zu) / (cs(4.5) - cs(HILL.bL)); for (let i = 1; i <= 30; i++) { const b = mix(HILL.bL, 4.5, i / 30); l.push([Lx + r * (sn(HILL.bL) - sn(b)), Lz - r * (cs(b) - cs(HILL.bL))]); } const U = l[l.length - 1]; l.push([U[0] + 130, U[1] - 130 * tn(4.5)]);
  let s = 0; l[0].push(0); for (let i = 1; i < l.length; i++) l[i].push((s += Math.hypot(l[i][0] - l[i - 1][0], l[i][1] - l[i - 1][1]))); return l; })(); // [x, z, distance along the snow from the edge]
export const on = (l, c, v) => { let i = 1; const up = l[l.length - 1][c] > l[0][c]; while (i < l.length - 1 && (up ? l[i][c] < v : l[i][c] > v)) i++; const a = l[i - 1], b = l[i], u = clamp((v - a[c]) / (b[c] - a[c])); return [mix(a[0], b[0], u), mix(a[1], b[1], u), mix(a[2], b[2], u), Math.atan((a[1] - b[1]) / (b[0] - a[0])) / RAD]; }; // [x, z, distance, slope in degrees]
// ---- flight. Lift and drag areas in m²: see NOTES_flying.md
export const AIR = { v: [0.84, 0.53], par: [0.64, 0.53], none: [0, 0] }, RHO = 1.09, G = 9.81;
export function jump(o) { // o: gate (m below the top), wind (m/s up the hill), mass, style → path and result
  const [L, D] = AIR[o.style], P = []; let d = HILL.e1 - o.gate, v = 0, t = 0; const dt = 0.01, m = o.mass;
  while (d > 0 && t < 30) { const q = on(IN, 2, d), th = -q[3], kn = d < HILL.t ? 0 : d < HILL.t + HILL.r1 * (HILL.gamma - HILL.alpha) * RAD ? 1 / HILL.r1 : 0, n = G * cs(Math.abs(th)) + v * v * kn; v += (G * sn(Math.abs(th)) - 0.02 * n - (RHO * 0.2 * v * v) / 2 / m) * dt; d -= v * dt; t += dt; P.push({ t, x: q[0], z: q[1], v, th: Math.abs(th), ph: 0, n: n / G, al: 0, L: 0, D: (RHO * 0.2 * v * v) / 2 / m / G, h: 0, d: 0 }); }
  const t0 = t, v0 = v, up = 2.4, a0 = -HILL.alpha * RAD; let x = 0, z = 0, vx = v * Math.cos(a0) - up * Math.sin(a0), vz = v * Math.sin(a0) + up * Math.cos(a0), high = 0, fast = 0, land = null;
  while (t - t0 < 14) { const g = on(LAND, 0, x), wx = -o.wind * cs(g[3]), wz = o.wind * sn(g[3]), ux = vx - wx, uz = vz - wz, u = Math.hypot(ux, uz), f = clamp((t - t0) / 0.7), k = (RHO * u) / 2 / m, l = L * f, c = D * (o.style === 'none' ? 1 : 0.45 + 0.55 * f); vx += k * (-c * ux - l * uz) * dt; vz += (k * (-c * uz + l * ux) - G) * dt; x += vx * dt; z += vz * dt; t += dt; const q = on(LAND, 0, x), h = z - q[1], sp = Math.hypot(vx, vz), th = Math.atan2(-vz, vx) / RAD; high = Math.max(high, h); fast = Math.max(fast, sp); P.push({ t, x, z, v: sp, th, ph: 1, n: 0, al: Math.atan2(-uz, ux) / RAD, L: (k * l * u) / G, D: (k * c * u) / G, h: Math.max(0, h), d: q[2] }); if (h <= 0 && t - t0 > 0.3) { const vn = sp * sn(th - q[3]); land = { d: q[2], x, z, t: t - t0, v: sp, vn, el: (vn * vn) / 2 / G, ang: th - q[3] }; break; } }
  if (!land) land = { d: 999, x, z, t: 14, v: 0, vn: 0, el: 0, ang: 0 }; let e = land.x, w = land.v * cs(land.ang), tt = t; const stop = LAND[LAND.length - 2][0] + OUT - 8; while (e < stop && tt - t < 9) { const q = on(LAND, 0, e); w = Math.max(6, w + (G * sn(q[3]) - 0.05 * G - (RHO * 0.55 * w * w) / 2 / m - (e > LAND[LAND.length - 2][0] ? 7 : 0)) * 0.02); e += w * cs(q[3]) * 0.02; tt += 0.02; const p = on(LAND, 0, e); P.push({ t: tt, x: p[0], z: p[1], v: w, th: p[3], ph: 2, n: 0.9, al: 0, L: 0, D: 0, h: 0, d: p[2] }); }
  return { P, t0, v0, t1: t, end: tt, land, high, fast, o: { ...o } }; }
// ---- controls and words
export const CONTROLS = [{ type: 'button', key: 'go', label: 'Jump again' }, { type: 'button', key: 'style', label: 'skis: in a V' }, { type: 'range', key: 'gate', label: 'start gate', min: 0, max: 28, step: 1, value: 5 }, { type: 'range', key: 'wind', label: 'wind along the hill', min: -3, max: 3, step: 0.5, value: 0 }, { type: 'range', key: 'mass', label: 'weight with kit', min: 58, max: 85, step: 1, value: 68 }];
export const format = (key, v) => { v = +v; return key === 'gate' ? (v ? `${v} m below the top` : 'at the top') : key === 'wind' ? (v ? `${Math.abs(v).toFixed(1)} m/s from ${v > 0 ? 'the front' : 'behind'}` : 'none') : `${v} kg`; };
export const PARTS = {
  inrun: ['In-run', '124.7 m long from the highest gate, 35 degrees steep, then a curve of 130 m radius into the table. The skis run in two iced grooves'],
  gate: ['Start gate', 'the beam the jumper sits on. The jury moves it down when the jumps get too long: 30 places over 28 metres'],
  table: ['Take-off table', '8.6 m long, and it points down by 11.5 degrees. Nobody jumps upwards here. Its edge is 3.6 m above the snow'],
  knoll: ['Knoll', 'the flat upper part of the landing hill. Whoever loses the air lands here'],
  slope: ['Landing hill', 'up to 36 degrees steep, close to the angle at which the jumper comes down'],
  k: ['K-point, 200 m', 'below this line the hill begins to flatten'],
  hs: ['Hill size, 240 m', 'the end of the zone made for landing. Beyond it the slope bends to the flat'],
  wr: ['World record, 254.5 m', 'Domen Prevc, on this hill, 30 March 2025'],
  tower: ['Judges’ tower', 'five judges give points for style, others measure the distance'],
  rock: ['Mountain', 'the ground is drawn, not surveyed'],
  snow: ['Snow', 'about one metre on the profile. In the cut it is drawn thicker than it is'],
  wood: ['Forest', 'trees about 20 m high'],
  flight: ['Flight', 'path of this jump. One dot for every second in the air'],
  ghost: ['Earlier jumps', 'the last ones you made with other settings'],
  lens: ['Lens', 'follows the jumper from the side, about twenty times as large as the hill. Arrows are forces: weight down, lift and drag from the air'],
  people: ['Outrun', 'spectators stand along the flat end, where the jumper brakes'],
};
const STYLES = ['v', 'par', 'none'], NAME = { v: 'skis: in a V', par: 'skis: parallel', none: 'no air: a stone' };
export function init(args) { const set = Object.fromEntries(CONTROLS.filter((c) => c.type === 'range').map((c) => [c.key, c.value])); const s = { set, style: 'v', clock: 0, old: [], args }; s.key = keyOf(s); s.j = jump({ ...set, style: s.style }); s.clock = s.j.t0 + 4.2; return s; }
const keyOf = (s) => [s.set.gate, s.set.wind, s.set.mass, s.style].join();
export function act(s, key, still) { if (key === 'style') { s.style = STYLES[(STYLES.indexOf(s.style) + 1) % 3]; } s.clock = still ? s.j.t0 + 3 : Math.max(0, s.j.t0 - 1.6); s.wait = 0; }
export function step(s, dt, jumpTo) { const key = keyOf(s); if (key !== s.key) { if (s.j) { s.old.push(s.j); s.old = s.old.slice(-3); } s.key = key; s.j = jump({ ...s.set, style: s.style }); s.wait = 0; s.clock = jumpTo ? s.j.t0 + Math.min(4.2, s.j.land.t * 0.6) : Math.max(0, s.j.t0 - 1.6); } if (jumpTo) return; if (s.clock < s.j.end) s.clock += dt; else { s.wait = (s.wait || 0) + dt; if (s.wait > 3.5) { s.clock = 0; s.wait = 0; } } }
const now = (s) => { const P = s.j.P; let a = 0, b = P.length - 1; while (b - a > 1) { const c = (a + b) >> 1; if (P[c].t <= s.clock) a = c; else b = c; } return P[a]; };
export const pan = null;
export function read(s) {
  const p = now(s), J = s.j, l = J.land, d = Math.round(l.d * 2) / 2, el = l.el;
  const eq = el < 0.95 ? `${Math.round(el * 10) * 10} cm` : `${el.toFixed(1)} m`;
  let say = `Off the table at <b>${(J.v0 * 3.6).toFixed(0)} km/h</b>, <b>${l.t.toFixed(1)} seconds</b> in the air, landing at <b>${d.toFixed(1)} m</b> with ${(l.v * 3.6).toFixed(0)} km/h. `;
  if (s.style === 'none') say += 'Without the push of the air the path is a plain parabola. The rest of the distance is flying.'; else if (l.d > 258) say += `That is beyond the zone made for landing. The hill flattens there, and the jumper meets it as if after a fall from <b>${eq}</b>. The jury would lower the gate.`; else if (l.d > 240) say += `Beyond the hill size. The landing feels like a fall from ${eq}, because the hill is already flattening.`; else if (l.d < 120) say += `The jumper came down on the upper part of the hill. The landing feels like a fall from ${eq}.`; else say += `Hill and flight path meet at only ${l.ang.toFixed(0)} degrees, so the landing feels like a fall from <b>${eq}</b>.`;
  return { cells: [['speed', `${Math.round(p.v * 3.6)} km/h`], ['height over the snow', `${p.ph === 1 ? p.h.toFixed(1) : '0.0'} m`], ['distance', `${p.ph ? Math.round(p.ph === 1 ? p.d : l.d) : 0} m`], ['air carries', p.ph === 1 ? `${Math.round(Math.hypot(p.L, p.D) * 100)} % of the weight` : 'nothing yet'.slice(0, p.ph ? 0 : 11) || 'landed']], say, status: p.ph === 0 ? 'on the in-run' : p.ph === 1 ? 'in the air' : 'landed', buttons: { go: { label: 'Jump again' }, style: { label: NAME[s.style] } } };
}
// ---- picture
const at = (m, x, z, y = WIDE) => m.S([x + OX, y, z + OZ]);
export const LENS = { c: [634, 150], r: 128, k: 37 }; // place and size on the stage in px, px per metre
export function draw(m, s) {
  const J = s.j, p = now(s), trail = (P, upto) => { const l = []; let last = null; for (const q of P) { if (q.ph !== 1 || q.t > upto) continue; const c = at(m, q.x, q.z); if (!last || Math.hypot(c[0] - last[0], c[1] - last[1]) > 3) l.push((last = c)); } return l.length > 1 ? m.g.path(l) : ''; };
  m.html('ghost', s.old.map((j, i) => `<path class="gh" d="${trail(j.P, 1e9)}"/>`).join(''));
  const c = at(m, p.x, p.z), dots = J.P.filter((q, i) => q.ph === 1 && q.t <= s.clock && i && Math.floor(q.t - J.t0) !== Math.floor(J.P[i - 1].t - J.t0)).map((q) => at(m, q.x, q.z)).map((q) => `<circle class="sec" cx="${r1(q[0])}" cy="${r1(q[1])}" r="1.9"/>`).join('');
  m.html('path', `<path class="fly" d="${trail(J.P, s.clock)}"/>${dots}`);
  const q = on(IN, 2, HILL.e1 - s.set.gate), g0 = m.S([q[0] + OX, WIDE - 5, q[1] + OZ + 0.6]), g1 = m.S([q[0] + OX, WIDE + 2.4, q[1] + OZ + 0.6]); m.html('gate', `<path class="beam" d="M${r1(g0[0])} ${r1(g0[1])}L${r1(g1[0])} ${r1(g1[1])}"/>`);
  if (p.ph === 2 || s.clock > J.t1) { const e = at(m, J.land.x, J.land.z); m.html('mark', `<path class="fl" d="M${r1(e[0])} ${r1(e[1])}l0 -21"/><path class="fg" d="M${r1(e[0])} ${r1(e[1] - 21)}l10 3l-10 3.4Z"/>`); } else m.html('mark', '');
  const me = at(m, p.x, p.z + 1.2, WIDE - (p.ph ? 0 : 1.5)); m.html('me', `<circle class="ring" cx="${r1(me[0])}" cy="${r1(me[1])}" r="6"/><circle class="man" cx="${r1(me[0])}" cy="${r1(me[1])}" r="2.4"/><path class="lead" d="M${r1(me[0] + (LENS.c[0] - me[0]) * 6 / Math.hypot(LENS.c[0] - me[0], LENS.c[1] - me[1]))} ${r1(me[1] + (LENS.c[1] - me[1]) * 6 / Math.hypot(LENS.c[0] - me[0], LENS.c[1] - me[1]))}L${LENS.c.map((v, i) => r1(v - ((v - me[i]) * (LENS.r + 1)) / Math.hypot(LENS.c[0] - me[0], LENS.c[1] - me[1]))).join(' ')}"/>`);
  m.html('lensin', lens(s, p, J));
}
// the jumper from the side, metres in the lens's own frame: origin at the binding, y up
function lens(s, p, J) {
  const K = LENS.k, X = (v) => r1(v * K), Y = (v) => r1(-v * K), P = (l, z) => 'M' + l.map((q) => X(q[0]) + ' ' + Y(q[1])).join('L') + (z ? 'Z' : ''), rot = (l, d, o = [0, 0]) => l.map(([x, y]) => [o[0] + x * cs(d) - y * sn(d), o[1] + x * sn(d) + y * cs(d)]), out = [];
  const tf = p.ph === 1 ? p.t - J.t0 : 0, left = p.ph === 1 ? J.t1 - p.t : 9, f = p.ph === 1 ? clamp(tf / 0.8) * clamp(left / 0.45 + 0.1) : 0;
  // the snow under the jumper, true to scale, with a mark on every metre
  const src = p.ph === 0 ? IN : LAND, gz = (x) => (p.ph === 0 ? on(IN, 0, Math.min(0, x))[1] : x < 0 ? (x > -HILL.t ? -x * tn(HILL.alpha) : 99) : on(LAND, 0, x)[1]), span = 5.6, line = []; for (let i = -14; i <= 14; i++) { const x = p.x + (i / 14) * span; if (p.ph === 0 && x > 0) continue; line.push([(i / 14) * span, gz(x) - p.z]); } if (p.ph === 0 && p.x > -span) line.push([-p.x, 0 - p.z], [-p.x, -9]);
  const vis = line.filter((q) => q[1] < 40); if (vis.length > 1) { const a = vis[0], b = vis[vis.length - 1]; out.push(`<path class="gr" d="${P([...vis, [b[0], -9], [a[0], -9]], true)}"/><path class="gl" d="${P(vis)}"/>`); if (p.ph) { let tk = ''; for (let i = Math.ceil((p.d || 0) - 6); i < (p.d || 0) + 7; i++) { if (i < 0) continue; const q = on(LAND, 2, i), a2 = [q[0] - p.x, q[1] - p.z], ln = i % 5 ? 0.16 : 0.34; tk += P([a2, [a2[0] - sn(q[3]) * ln, a2[1] - cs(q[3]) * ln]]); if (i % 5 === 0 && Math.hypot(...a2) < 4.2) out.push(`<text class="gt" x="${X(a2[0] - sn(q[3]) * 0.75)}" y="${Y(a2[1] - cs(q[3]) * 0.75 - 0.14)}">${i}</text>`); } out.push(`<path class="tk" d="${tk}"/>`); } }
  // posture: ski angle against the horizon, lean of the legs, bend of the hip
  const crouch = p.ph === 0, off = crouch && p.d === 0 && p.x > -4 ? clamp((p.x + 4) / 4) : 0, stone = s.style === 'none', ski = crouch ? -p.th : p.ph === 2 ? -p.th : mix(-p.th * 0.6 - 4, -p.al + 31, f), body = crouch ? mix(-p.th + 62, -p.th + 80, off) : p.ph === 2 ? 84 - p.th * 0.55 : mix(66, -p.al + 52, f), back = crouch ? mix(-p.th + 4, -p.th + 50, off) : p.ph === 2 ? 78 - p.th * 0.3 : mix(48, -p.al + 41, f);
  const skiL = 2.45, prof = [[-1.0, 0], [1.28, 0], [1.42, 0.05], [1.45, 0.1], [1.38, 0.09], [1.24, 0.05], [-1.0, 0.05]], hip = [], far = p.ph === 1 && !stone && s.style === 'v' ? f : 0;
  const skiPath = (d, o) => `<path class="sk" d="${P(rot(prof, d, o), true)}"/>`; out.push(skiPath(ski + 0.6 * far, [0.03, 0.03 + 0.11 * far]));
  const limb = (a, b, w0, w1) => { const d = Math.atan2(b[1] - a[1], b[0] - a[0]), n = [-Math.sin(d), Math.cos(d)]; return `<path class="bd" d="${P([[a[0] + n[0] * w0, a[1] + n[1] * w0], [b[0] + n[0] * w1, b[1] + n[1] * w1], [b[0] - n[0] * w1, b[1] - n[1] * w1], [a[0] - n[0] * w0, a[1] - n[1] * w0]], true)}"/><circle class="bd" cx="${X(b[0])}" cy="${Y(b[1])}" r="${r1(w1 * K)}"/>`; };
  const toe = rot([[0.12, 0.09]], ski)[0], heel = rot([[-0.16, crouch || p.ph === 2 ? 0.09 : 0.09 + 0.07 * f]], ski)[0], ank = [mix(heel[0], toe[0], 0.35) , mix(heel[1], toe[1], 0.35) + 0.1], dir = (d, l, o) => [o[0] + cs(d) * l, o[1] + sn(d) * l];
  const knee = dir(crouch ? mix(-p.th + 42, body, off) : body, 0.44, ank), hp = dir(crouch ? mix(-p.th + 142, body, off) : p.ph === 2 ? body + 22 : body, 0.44, knee), sh = dir(back, 0.5, hp), head = dir(back + (crouch ? 12 : 16), 0.24, sh), hand = crouch ? dir(-p.th + mix(184, 200, off), 0.56, sh) : p.ph === 2 ? dir(8 - p.th, 0.6, sh) : dir(back + 180 - 9, 0.58, sh);
  out.push(`<path class="bt" d="${P([rot([[-0.17, 0.05]], ski)[0], rot([[0.15, 0.05]], ski)[0], toe, dir(body, 0.24, ank), [ank[0] - 0.1, ank[1] + 0.16], heel], true)}"/>`, limb(sh, hand, 0.05, 0.035), limb(ank, knee, 0.06, 0.075), limb(knee, hp, 0.08, 0.1), limb(hp, sh, 0.105, 0.115), `<circle class="hd" cx="${X(head[0])}" cy="${Y(head[1])}" r="${r1(0.145 * K)}"/><path class="vz" d="${P([dir(back + 30, 0.14, head), dir(back - 28, 0.14, head)])}"/>`, skiPath(ski - 0.6 * far, [0, -0.02 - 0.1 * far]));
  // forces, one body weight = 1.5 m of arrow, from the middle of the body
  const c = [mix(knee[0], sh[0], 0.55), mix(knee[1], sh[1], 0.55)], U = 1.5, arrow = (v, cls, name, dx = 0, dy = 0) => { const l = Math.hypot(...v) * U; if (l < 0.12) return ''; const e = [c[0] + v[0] * U, c[1] + v[1] * U], d = Math.atan2(v[1], v[0]) / RAD, h = [dir(d + 157, 0.26, e), e, dir(d - 157, 0.26, e)]; return `<path class="ar ${cls}" d="${P([c, e])}"/><path class="ah ${cls}" d="${P(h, true)}"/><text class="at" x="${X(e[0]) + dx}" y="${Y(e[1]) + dy}">${name}</text>`; };
  out.push(arrow([0, -1], 'we', 'weight', 6, 0)); if (p.ph === 1) { const a = -p.al; out.push(arrow([-sn(a) * p.L, cs(a) * p.L], 'li', 'lift', -16, -8), arrow([-cs(a) * p.D, -sn(a) * p.D], 'dr', 'drag', -30, -7)); } if (p.ph === 0) out.push(arrow([sn(p.th) * p.n * 0.999, cs(p.th) * p.n].map((v) => v * 0.98), 'li', p.n > 1.2 ? `snow ${p.n.toFixed(1)} g` : 'snow', 6, 2));
  return `<g transform="translate(${LENS.c[0]} ${LENS.c[1] - (p.ph === 2 ? 8 : 20)})">${out.join('')}</g>`;
}
