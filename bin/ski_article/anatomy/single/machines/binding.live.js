// A release binding: what is drawn, what moves and what is said. Used by the build (first picture) and by the page.
// 1 unit = 1 cm. The ski with boot and binding stands in true size at y = 0; toe piece and heel piece stand cut open in front of it, M times as large.
export const M = 2.5, L = 32, ZS = 4.6, TOE = [44, 33, 3.2], HEEL = [7, 38, 4.4], RELT = 2.0, PHIC = 0.4, PRE = 0.35, SLOW = 1.7; // SLOW: seconds the boot takes to come out, slowed down for the eye
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), mix = (a, b, u) => a + (b - a) * u, ease = (u) => u * u * (3 - 2 * u), F = (v) => Math.round(v * 10) / 10, { sin, cos, PI, hypot } = Math;
// ISO 11088:1993, table B.1, column "boot sole 311 to 330 mm": setting, release torque in twist, in forward lean (N m)
export const TAB = [[2.5, 27, 102], [2.75, 31, 120], [3, 37, 141], [4, 43, 165], [5, 50, 194], [6, 58, 229], [7.5, 67, 271], [8.5, 78, 320], [10, 91, 380]];
export const torque = (z) => { let i = 1; while (i < TAB.length - 1 && TAB[i][0] < z) i++; const a = TAB[i - 1], b = TAB[i], u = (z - a[0]) / (b[0] - a[0]); return [mix(a[1], b[1], u), mix(a[2], b[2], u)]; };
export const CONTROLS = [{ type: 'range', key: 'z', label: 'setting (DIN number)', min: 3, max: 10, step: 0.5, value: 6, aria: 'setting of the binding' }, { type: 'range', key: 'load', label: 'torque on the leg', min: 0, max: 400, step: 5, value: 70, aria: 'torque on the leg in newton metres' }, { type: 'button', key: 'twist', label: 'Twist' }, { type: 'button', key: 'lean', label: 'Fall forward' }, { type: 'button', key: 'side', label: 'Push at the heel' }];
export const format = (key, v) => (key === 'z' ? v.toFixed(1) : `${Math.round(v)} N m`);
export const PARTS = { ski: ['Ski', 'a piece from the middle, cut off in front and behind'], boot: ['Boot', 'a stiff plastic shell with a sole of standard shape. It is the lever that passes every force on to the binding and the leg'], leg: ['Lower leg, cut', 'the shinbone and the thin calf bone. The setting is chosen so that the binding gives way before the shinbone does'],
  wing: ['Toe wings', 'two arms that hold the tip of the boot. When the leg is twisted the boot pushes one of them aside'], bar: ['Cross-bar and rod', 'the short end of the wing pulls the rod backwards, and the nut on it squeezes the spring'], tspring: ['Toe spring', 'pushes back against the twisting leg. The harder it was tightened, the later the wing opens'], nut: ['Adjusting nut', 'the screw moves it along. Its pointer shows the setting on the scale'], thouse: ['Toe housing, lid cut off', 'screwed to the ski'],
  heel: ['Heel body, near half cut away', 'turns about an axle. Its lip lies over the edge of the boot sole and holds the heel down'], hspring: ['Heel spring', 'presses the roller into the hollow of the cam'], cam: ['Cam', 'stands still. The heel body can only turn if its roller climbs over the hump. Behind the hump the spring throws it open'], roller: ['Roller and piston', 'run along the cam and squeeze the spring'], plug: ['Adjusting screw of the heel', 'tightens the heel spring'], sole: ['Edge of the boot sole', 'its shape is fixed by a standard, so that any boot fits'], pad: ['Sliding pad', 'lets the sole slip sideways even with the whole weight on it'], brake: ['Brake', 'two arms that swing down when the boot has gone, so that the ski stops'], arrow: ['The push', 'where the boot presses on the binding, longer when stronger'] };

export function init() { return { set: { z: 6, load: 70 }, mode: 'twist', load: 0, rel: 0, open: false, was: 70, t: 0, touched: false }; }
export function act(s, key, still) { if (!['twist', 'lean', 'side'].includes(key)) return; s.mode = key; s.set.load = key === 'side' ? 300 : 5 * Math.ceil(torque(s.set.z)[key === 'twist' ? 0 : 1] / 5 + 0.2); s.was = s.set.load; s.load = still ? s.set.load : 0; s.open = false; s.back = false; s.rel = 0; s.t = 0; s.touched = true; } // a button plays the whole fall: it turns the torque up as far as this fall needs
const limit = (s) => (s.mode === 'side' ? Infinity : torque(s.set.z)[s.mode === 'twist' ? 0 : 1]);
export function step(s, dt, jump) {
  const want = s.set.load, lim = limit(s); if (want !== s.was) { s.was = want; s.touched = true; if (s.open && want < lim) { s.open = false; s.rel = 0; s.load = Math.min(want, lim * 0.6); } s.back = false; }
  if (jump) { s.load = want; s.open = want >= lim; s.rel = s.open ? 1 : 0; return; }
  s.t += dt; if (!s.open) { const v = Math.max(want, 30) * 0.4 * dt, d = want - s.load; s.load += Math.abs(d) < v ? d : Math.sign(d) * v; if (s.load >= lim) { s.open = true; s.t = 0; } } else s.rel = clamp(s.rel + (s.back ? -dt / 0.9 : dt / SLOW));
  if (!s.touched && s.open && s.t > SLOW + 3) { s.back = true; if (!s.rel) { s.open = s.back = false; s.load = 0; s.t = 0; } } // until somebody touches it, the boot steps in again and the first experiment repeats
}
const N10 = (v) => `${Math.round(v / 10) * 10} N`;
export function read(s) {
  const [mz, my] = torque(s.set.z), q = s.open ? 0 : s.load, kg = (n) => Math.round(n / 9.81 / 5) * 5, tw = s.mode === 'twist', ln = s.mode === 'lean'; let say, st;
  if (tw) { say = s.open ? `At <b>${Math.round(mz)} N m</b> the wing gives way, the toe swings out and the heel slips off after it. The spring was pushed back by less than a centimetre.` : q < PRE * mz ? 'The spring was tightened beforehand, so a small twist moves nothing.' : `The boot leans on one wing and squeezes the spring. If the leg is let go now, it is pushed back to the middle. It opens at <b>${Math.round(mz)} N m</b>.`; st = s.open ? 'toe has opened' : 'toe holds'; }
  else if (ln) { say = s.open ? `At <b>${Math.round(my)} N m</b> the roller is over the hump, the spring throws the heel piece open, and the boot leaves heel first.` : q < PRE * my ? `The roller lies in its hollow. Thrown forward, the leg stands <b>${(my / mz).toFixed(1)} times</b> as much as twisted, so the heel holds that much longer.` : `The heel has lifted a little and the roller climbs the cam. It opens at <b>${Math.round(my)} N m</b>.`; st = s.open ? 'heel has opened' : 'heel holds'; }
  else { say = s.load < 1 ? 'No push yet.' : `The ski pushes the boot sideways exactly under the heel. That turns nothing at the toe, and nothing opens, <b>however strong it gets</b>. At the knee, half a metre higher, it arrives as ${Math.round(s.load)} N m.`; st = 'both hold'; }
  const b = {}; for (const [k, t] of [['twist', 'Twist'], ['lean', 'Fall forward'], ['side', 'Push at the heel']]) b[k] = { label: (k === s.mode ? '↻ ' : '') + t, off: false };
  return { cells: [['toe opens at', `${Math.round(mz)} N m`], ['heel opens at', `${Math.round(my)} N m`], ['sideways on the toe now', tw ? N10(q / 0.29) : '0 N'], ['upwards on the heel now', ln ? N10(q / 0.3) : '0 N']], say, status: st, buttons: b };
}

// --- drawing
const PAL = { white: ['#b9c2d0', '#cfd6e1', '#dfe4ec', '#eef1f6', '#ffffff'], grey: ['#98a4b7', '#aab4c4', '#bfc8d5', '#d2d9e3', '#e4e8ef'], steel: ['#7b879d', '#8f9bb0', '#a5b0c2', '#bcc5d3', '#d3dae4'], navy: ['#16294d', '#22365c', '#30456c', '#42587f', '#5a6f95'], cut: ['#c4ccd9', '#c4ccd9', '#c4ccd9', '#c4ccd9', '#c4ccd9'] };
const EDGE = '#1c2b48', SOFT = '#8d98ad';
const path = (d, fill, stroke = EDGE, w = 0.7, x = '') => (d ? `<path class="hl" d="${d}" style="fill:${fill};stroke:${stroke};stroke-width:${w}"${x}/>` : '');
// a prism between two outlines of 3D points; faces are culled by their normal and painted from far to near
function prism(m, A, B, pal, o = {}) {
  const g = m.g, n = A.length, ax = g.sub(B[0], A[0]); let N = [0, 0, 0]; for (let i = 0; i < n; i++) N = g.add(N, g.cross(g.sub(A[i], A[0]), g.sub(A[(i + 1) % n], A[0]))); const up = g.dot(N, ax) > 0 ? 1 : -1, c = PAL[pal], list = [];
  for (let i = 0; i < n; i++) { const j = (i + 1) % n, nn = g.mul(g.cross(g.sub(A[j], A[i]), ax), up); if (g.dot(nn, g.V) > 1e-7) list.push({ p: [A[i], A[j], B[j], B[i]], n: nn, d: g.dot(g.add(A[i], A[j]), g.V) }); }
  list.sort((a, b) => a.d - b.d); let s = list.map((f) => path(m.poly(f.p, true), c[g.tone(f.n)], o.soft ? c[g.tone(f.n)] : o.edge || EDGE, o.soft ? 0.9 : 0.6)).join('');
  const capB = g.dot(ax, g.V) > 0, cap = capB ? B : A; s += path(m.poly(cap, true), o.cap || c[g.tone(g.mul(ax, capB ? 1 : -1))], EDGE, 0.8);
  if (o.soft) { const e = list.map((f) => m.poly(capB ? [f.p[0], f.p[1]] : [f.p[3], f.p[2]])).join(''); s += path(e, 'none', EDGE, 0.7); const ends = list.slice(); let l = null, r = null; for (const f of ends) for (const k of [0, 1]) { const q = m.S(f.p[k])[0]; if (!l || q < l[0]) l = [q, f.p[k], f.p[k ? 2 : 3]]; if (!r || q > r[0]) r = [q, f.p[k], f.p[k ? 2 : 3]]; } if (l) s += path(m.poly([l[1], l[2]]) + m.poly([r[1], r[2]]), 'none', EDGE, 0.7); }
  return s;
}
const upright = (m, pts, z0, z1, pal, o) => prism(m, pts.map(([x, y]) => [x, y, z0]), pts.map(([x, y]) => [x, y, z1]), pal, o);
const across = (m, pts, y0, y1, pal, o) => prism(m, pts.map(([x, z]) => [x, y0, z]), pts.map(([x, z]) => [x, y1, z]), pal, o);
const rot2 = ([x, y], [cx, cy], a) => { const c = cos(a), q = sin(a), u = x - cx, v = y - cy; return [cx + u * c - v * q, cy + u * q + v * c]; };
const rect = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], ring = (x, y, r, n = 18) => Array.from({ length: n }, (_, i) => [x + r * cos((i / n) * 2 * PI), y + r * sin((i / n) * 2 * PI)]);
const tube = (m, d, r, fill, edge = EDGE) => { const w = 2 * r * m.g.k * m.s; return `<path class="hl" d="${d}" style="fill:none;stroke:${edge};stroke-width:${F(w + 1.3)};stroke-linecap:butt"/><path d="${d}" style="fill:none;stroke:${fill};stroke-width:${F(w)};stroke-linecap:butt"/>`; };
// a coil spring between two points: far half, whatever runs through it, near half
function spring(m, a, b, R, r, turns, inner = '') {
  const g = m.g, ax = g.unit(g.sub(b, a)), u = g.unit(g.cross(Math.abs(ax[2]) > 0.9 ? [1, 0, 0] : [0, 0, 1], ax)), v = g.cross(ax, u), n = 20, tot = Math.round(turns * n), P = [], side = []; for (let i = 0; i <= tot; i++) { const t = (i / n) * 2 * PI, q = g.add(g.mul(u, cos(t)), g.mul(v, sin(t))); P.push(g.add(g.add(a, g.mul(g.sub(b, a), i / tot)), g.mul(q, R))); side.push(g.dot(q, g.V) > 0); }
  let far = '', near = ''; for (let i = 0; i < tot;) { let j = i + 1; while (j < tot && side[j] === side[i]) j++; const d = m.poly(P.slice(i, j + 1)); if (side[i]) near += tube(m, d, r, '#f4f6fa'); else far += tube(m, d, r, '#98a4b7'); i = j; }
  return far + inner + near;
}

// the boot in its own centimetres: x from the back of the sole, y sideways, z from the bottom of the sole
const SHELL = [[1, 1.4, 5], [1.7, 2.8, 8], [4, 3.6, 10.6], [8, 3.9, 11.4], [12, 4.2, 11.2], [16, 4.6, 9.4], [20, 4.9, 7.7], [24, 4.9, 6.3], [27, 4.4, 5.3], [29, 3.5, 4.3], [30.2, 2.4, 3.3], [30.9, 0.9, 1.9]], CUFF = [[8.2, 6.9, 7.2, 4.5], [13, 7.1, 6.5, 4.6], [19, 8, 5.7, 4.7], [24, 9.3, 5.6, 4.9], [29, 10.6, 5.7, 5]];
export const soleOutline = (k = 1) => { const p = []; for (let i = -8; i <= 8; i++) { const t = (i / 8) * (PI / 2); p.push([L - 3.6 + 3.6 * cos(t) * k, 3.45 * sin(t)]); } p.push([22, 3.45], [16, 3], [8, 3], [3, 3.2]); for (let i = 1; i < 6; i++) { const t = PI / 2 + (i / 6) * PI; p.push([2.2 + 2.2 * cos(t), 3.2 * sin(t)]); } p.push([3, -3.2], [8, -3], [16, -3], [22, -3.45]); return p; };
const arch = (w, h, n = 18) => Array.from({ length: n + 1 }, (_, i) => { const t = (i / n) * PI, c = cos(t), q = sin(t); return [w * Math.sign(c) * Math.abs(c) ** 0.62, 2.8 + (h) * Math.abs(q) ** 0.72]; });
const ASIDE = 13; // where the free boot comes to stand, beside the ski
function pose(s) { // where the boot is. After the release: a = it turns or tips out of the half that has opened, b = it leaves the other half and comes to stand on the plate
  const [mz, my] = torque(s.set.z), u = (lim) => clamp((s.load / lim - PRE) / (1 - PRE)), a = s.open ? ease(clamp(s.rel / 0.42)) : 0, b = s.open ? ease(clamp((s.rel - 0.34) / 0.66)) : 0; let yaw = 0, pitch = 0, wing = 0, phi = 0, roll = 0;
  if (s.mode === 'twist') { const d = s.open ? RELT + 11 * a : RELT * u(mz); yaw = Math.asin(d / 29) - 0.3 * b; wing = d <= 3.2 ? d / 4.1 : 0.78 * (1 - ease(clamp((d - 3.2) / 2.5))); }
  if (s.mode === 'lean') { phi = s.open ? PHIC + 0.34 * a : PHIC * u(my); const h = 5.3 * sin(Math.min(phi, PHIC)) + 0.5 * (cos(Math.min(phi, PHIC)) - 1); pitch = (Math.asin(h / 30.5) + 0.42 * a) * (1 - b); }
  if (s.mode === 'side') roll = 0.1 * clamp(s.load / 200);
  const up = 0.5 * a * (1 - b) + 17 * b * (1 - b) - ZS * b ** 3; // over the edge of the ski, then down
  return { yaw, pitch, wing, phi, roll, lift: up, out: ASIDE * b, a, b };
}
const place = (p, zs) => (q) => { let [x, y, z] = q; if (p.pitch) { const a = x - 31, c = cos(p.pitch), d = sin(p.pitch); [x, z] = [31 + a * c + z * d, -a * d + z * c]; } if (p.yaw) [x, y] = rot2([x, y], [2.4, 0], p.yaw); return [x, y + p.out, z + zs + p.lift]; };
const loft = (m, rows, B, o) => m.g.sheet(rows.map((r) => r.map((q) => m.w(B(q)))), o);
function sole(m, p) { const B = place(p, ZS), o = soleOutline(); return `<g data-n="sole">${prism(m, o.map(([x, y]) => B([x, y, 0])), o.map(([x, y]) => B([x, y, 2.9])), 'grey', { soft: 1 })}</g>`; }
function boot(m, p) {
  const B = place(p, ZS), lean = (q) => { const a = p.roll, h = q[2] - 12; return h > 0 ? [q[0], q[1] - h * sin(a), q[2]] : q; }, C = (q) => B(lean(q)), el = (c, k = 1, n = 28) => Array.from({ length: n + 1 }, (_, i) => { const t = (i / n) * 2 * PI; return [c[1] + c[2] * k * cos(t), c[3] * k * sin(t), c[0] + 1.1 * cos(t) * (c[0] - 9) / 20]; });
  let s = loft(m, SHELL.map(([x, w, h]) => arch(w, h - 2.8 + 0.4).map(([y, z]) => [x, y, z])), B, { flip: -1, tone: 'hi', crease: 9 });
  // straps on the foot
  const strap = (x, wd, over = 1.03) => { const at = (xx) => { let i = 1; while (i < SHELL.length - 1 && SHELL[i][0] < xx) i++; const a = SHELL[i - 1], b = SHELL[i], u = (xx - a[0]) / (b[0] - a[0]); return arch(mix(a[1], b[1], u) * over, (mix(a[2], b[2], u) - 2.4) * over).slice(2, 13).map(([y, z]) => [xx, y, z]); }; const cl = (xx, k2) => at(xx).slice(0, 5).map(([a, y, z]) => [a, y * k2, 2.8 + (z - 2.8) * k2]); return `<g class="bn-strap">${loft(m, [at(x), at(x + wd)], B, { flip: -1, tone: 'hi', crease: 9 })}</g>${loft(m, [cl(x - 0.3, 1.05), cl(x + wd + 0.3, 1.05)], B, { flip: -1, tone: 'hi', crease: 9 })}`; };
  s += strap(18, 1.5) + strap(23, 1.4);
  // leg first, then the cuff around it
  const top = CUFF[4], leg = (z, k) => Array.from({ length: 25 }, (_, i) => { const t = (i / 24) * 2 * PI; return [mix(10.4, 12.2, (z - 28) / 10) + 4.3 * k * cos(t), 3.9 * k * sin(t), z]; });
  const rim = el(top), inner = el(top, 0.86), out = m.poly(rim.map(C), true), rings = CUFF.map((c) => el(c).map(C)), seen = (r, i) => { const n = m.g.sub(r[i], r.slice(0, 28).reduce((a, q) => m.g.add(a, m.g.mul(q, 1 / 28)), [0, 0, 0])); return n[0] * m.g.V[0] + n[1] * m.g.V[1] > 0; };
  const front = (r) => { const k = r.slice(0, 28).map((_, i) => seen(r, i)), a = k.findIndex((v, i) => v && !k[(i + 27) % 28]); let o = []; for (let i = 0; i < 28 && k[(a + i) % 28]; i++) o.push(r[(a + i) % 28]); return o; }, fr = rings.map(front);
  const cuffB = `<g class="bn-ne">${loft(m, CUFF.map((c) => el(c)), C, { flip: 1, wrap: true, tone: 'hi', crease: 9 })}</g>` + path(m.poly(fr[0]) + m.poly(fr.map((r) => r[0])) + m.poly(fr.map((r) => r[r.length - 1])), 'none');
  const legS = `<g data-n="leg">${loft(m, [leg(28.5, 1), leg(37.5, 0.95)], C, { flip: 1, wrap: true, tone: 'hi', crease: 9 })}${path(m.poly(leg(37.5, 0.95).map(C), true), '#f4f6fa')}${path(m.poly(Array.from({ length: 16 }, (_, i) => { const t = (i / 16) * 2 * PI, r = 1.25 + 0.22 * cos(3 * t); return C([13.4 + r * cos(t), 0.9 + r * sin(t), 37.5]); }), true), '#8f9bb0')}${path(m.poly(ring(11, -1.9, 0.62, 12).map(([x, y]) => C([x, y, 37.5])), true), '#8f9bb0')}</g>`;
  s += path(out, '#d2d9e3') + path(m.poly(inner.map(C), true), '#98a4b7') + legS + cuffB;
  // near lip of the liner again in front of the leg
  const lipI = rim.map((_, i) => i).filter((i) => cos((i / 28) * 2 * PI) + sin((i / 28) * 2 * PI) > -0.05 && i < 28).sort((i, j) => ((i + 10) % 28) - ((j + 10) % 28)); s += path(m.poly([...lipI.map((i) => C(rim[i])), ...lipI.slice().reverse().map((i) => C(inner[i]))], true), '#eef1f6');
  const band = (z, wd) => { const f = (zz) => { let i = 1; while (i < 4 && CUFF[i][0] < zz) i++; const p0 = CUFF[i - 1], p1 = CUFF[i], u = (zz - p0[0]) / (p1[0] - p0[0]), c = p0.map((v, j) => mix(v, p1[j], u)); return Array.from({ length: 15 }, (_, i2) => { const t = -0.7 + (i2 / 14) * 2.5; return [c[1] + c[2] * 1.03 * cos(t), c[3] * 1.03 * sin(t), c[0] + 1.1 * cos(t) * (c[0] - 9) / 20]; }); }; const cl = (zz, k2) => f(zz).slice(7, 13).map(([a, y, h]) => [CUFF[2][1] + (a - CUFF[2][1]) * k2, y * k2, h]); return `<g class="bn-strap">${loft(m, [f(z), f(z + wd)], C, { flip: 1, tone: 'hi', crease: 9 })}</g>${loft(m, [cl(z - 0.25, 1.05), cl(z + wd + 0.25, 1.05)], C, { flip: 1, tone: 'hi', crease: 9 })}`; };
  return `<g data-n="boot">${s}${band(14.5, 1.6)}${band(21.5, 1.6)}</g>`;
}

// toe piece in its own centimetres: x from the tip of the sole forwards, z from the bottom of the sole; k = size, o = place, cut = lid off
const PV = [2.3, 2.45];
function wingPts(side) { return [[2.0, 2.0], [3.0, 1.5], [2.95, 1.05], [2.45, 1.0], [2.2, 1.5], [1.7, 2.1], [-1.2, 3.7], [-1.9, 3.75], [-2.05, 4.35], [-1.2, 4.75], [1.5, 3.55], [2.7, 3.2], [3.0, 2.5]].map(([x, y]) => [x, y * side]); }
function toe(m, s, p, T, k, cut) {
  const P = ([x, y]) => [T[0] + x * k, T[1] + y * k], Z = (z) => T[2] + z * k, up = (pts, z0, z1, pal, o) => upright(m, pts.map(P), Z(z0), Z(z1), pal, o), tag = (n, svg) => `<g data-n="${n}">${svg}</g>`;
  const pull = 1.35 * sin(p.wing), nut = 8.0 - (s.set.z - 3) * 0.17, zc = 1.75, hw = 3.3, xe = 10.2, wing = (side) => { const a = side > 0 ? -p.wing : 0, pv = [PV[0], PV[1] * side], pts = wingPts(side).map((q) => rot2(q, pv, a)), c = rot2([-1.62, 3.7 * side], pv, a); return tag('wing', up(pts, 0.75, 2.3, 'white') + up(ring(c[0], c[1], 0.55, 14), 0.5, 2.55, 'steel', { soft: 1 }) + up(ring(pv[0], pv[1], 0.42, 14), 2.3, 2.6, 'steel', { soft: 1 })); };
  const out = [[1.2, -1.2], [1.2, -hw], [8.4, -hw], [xe, -2.1], [xe, 2.1], [8.4, hw], [1.2, hw], [1.2, 1.2]], base = up([[0.4, -3.1], [xe + 0.5, -3.1], [xe + 0.5, 3.1], [0.4, 3.1]], -1.6, -0.35, 'grey'); let v = tag('thouse', base);
  if (!cut) { v += wing(-1); return { back: v, front: wing(1) + tag('thouse', up([[1.6, -hw], [8.4, -hw], [xe, -2.1], [xe, 2.1], [8.4, hw], [1.6, hw]], -0.35, 3.1, 'white') + up([[5, -1.7], [8, -1.7], [8, 1.7], [5, 1.7]], 3.1, 3.35, 'grey')) + tag('nut', path(m.poly(ring(0, 1.3, 0.75, 16).map(([a, b]) => [T[0] + xe * k, T[1] + a * k, Z(b)]), true), '#8f9bb0') + path(m.poly([[T[0] + xe * k, T[1] - 0.6 * k, Z(1.3)], [T[0] + xe * k, T[1] + 0.6 * k, Z(1.3)]]), 'none')) }; }
  // cut open: floor and far walls, the works, then the near walls
  const zw = 1.3, W = 0.55, wallPal = 'white'; v += tag('thouse', up([[1.2, -hw], [xe, -hw], [xe, hw], [1.2, hw]].map(([x, y]) => [Math.min(x, xe - 0.2), y]), -0.35, -0.1, 'white') + up([[3.9, -hw], [8.4, -hw], [xe, -2.1], [xe - 0.5, -1.8], [8.2, -hw + W], [3.9, -hw + W]], -0.1, zc, wallPal, { cap: '#c4ccd9' }));
  v += wing(-1);
  const X = (x) => T[0] + x * k, ax = Z(zw), Y0 = T[1], A = (x, y = 0) => [X(x), Y0 + y * k, ax];
  // bar, wall, rod, spring, nut
  v += tag('bar', up(rect(1.95 - pull, -1.75, 2.42 - pull, 1.75), 0.7, 1.95, 'navy'));
  v += tag('thouse', up(rect(3.5, -hw + W, 4.0, hw - W), -0.1, zc, wallPal, { cap: '#c4ccd9' })) + tag('bar', tube(m, m.poly([A(2.4 - pull), A(3.6)]), 0.3 * k, '#5a6f95') );
  v += tag('tspring', spring(m, A(4.05), A(nut - pull), 1.05 * k, 0.19 * k, 6.5, tube(m, m.poly([A(4.0), A(nut - pull)]), 0.3 * k, '#5a6f95')));
  v += tag('nut', prism(m, ring(0, zw, 1.12, 20).map(([a, b]) => [X(nut - pull), Y0 + a * k, Z(b)]), ring(0, zw, 1.12, 20).map(([a, b]) => [X(nut - pull + 0.5), Y0 + a * k, Z(b)]), 'navy', { soft: 1 }) + tube(m, m.poly([A(nut - pull + 0.5), A(xe + 0.35 - pull)]), 0.3 * k, '#5a6f95'));
  // near walls
  const n1 = up([[8.4, hw], [xe, 2.1], [xe - 0.5, 1.8], [8.2, hw - W], [3.4, hw - W], [3.4, hw]], -0.1, zc, wallPal, { cap: '#c4ccd9' }), n2 = up([[xe - 0.5, -1.8], [xe, -2.1], [xe, 2.1], [xe - 0.5, 1.8]], -0.1, 0.75, wallPal, { cap: '#c4ccd9' });
  // scale of the setting on the near wall
  let tk = '', nm = ''; for (let q = 3; q <= 10; q++) { const x = 7.4 - (q - 3) * 0.17; tk += m.poly([[X(x), Y0 + hw * k, Z(0.35)], [X(x), Y0 + hw * k, Z(q % 7 === 3 ? 1.35 : 0.95)]]); }
  for (const q of [3, 10]) nm += `<text class="bn-n" transform="translate(${F((X(7.4 - (q - 3) * 0.17) + (q === 3 ? 0.35 : -0.35)) * 10) / 10} ${Z(0.4)}) scale(1 -1)" text-anchor="${q === 3 ? 'start' : 'end'}" font-size="2.1">${q}</text>`; nm = `<g transform="${m.xz(Y0 + hw * k + 0.02)}">${nm}</g>`;
  const px = 7.4 - (s.set.z - 3) * 0.17, ptr = path(m.poly([[X(px), Y0 + hw * k, Z(1.05)], [X(px - 0.22), Y0 + hw * k, Z(1.7)], [X(px + 0.22), Y0 + hw * k, Z(1.7)]], true), '#04204b');
  v += wing(1) + tag('thouse', n2 + n1 + path(tk, 'none', EDGE, 0.8) + nm) + tag('nut', ptr);
  return v;
}

// heel piece: x from the back of the sole, z from its bottom
const AX = [-4.4, 2.6], TH0 = (160 * PI) / 180, UX = [cos(TH0), sin(TH0)], NX = [sin(TH0), -cos(TH0)];
const CUP = [[-1.6, 3.1], [0.9, 3.1], [0.95, 3.8], [0.2, 4.9], [-1.6, 5.7]], BODY = [[-0.15, 0.7], [-0.15, 3.1], [-1.6, 3.1], [-1.6, 5.7], [-4, 6.1], [-7, 6.5], [-11.2, 7.3], [-11.9, 6.9], [-12.8, 4.5], [-12.5, 3.9], [-6.4, 1.2], [-5.6, 0.7]];
const CREST = 0.8, R0 = 1.2;
export const cam = (f) => (f <= 0 ? R0 + 0.25 * clamp(-f / 0.3) : f < PHIC ? R0 + CREST * ease(f / PHIC) : f < PHIC + 0.24 ? R0 + CREST * (1 - 1.05 * ease((f - PHIC) / 0.24)) : R0 - 0.04);
function heel(m, s, p, T, k, cut, lug = '') {
  const tag = (n, svg) => `<g data-n="${n}">${svg}</g>`, W = ([x, z]) => [T[0] + x * k, T[2] + z * k], R = (q) => rot2(q, AX, p.phi), Y = (pts, y0, y1, pal, o) => across(m, pts.map(W), T[1] + y0 * k, T[1] + y1 * k, pal, o), at = (q, y = 0) => { const [x, z] = W(q); return [x, T[1] + y * k, z]; }, seam = (y, col) => path(m.poly([[-1.75, 3.3], [-1.4, 3.3], [-1.4, 5.45], [-1.75, 5.5]].map((q) => at(R(q), y)), true), col, 'none', 0);
  let v = tag('plug', Y([[-13, -1.6], [0.6, -1.6], [0.6, -0.5], [-13, -0.5]], -3, cut ? 0 : 3, 'grey'));
  if (!cut) { const ear = (y0, y1) => Y([[-6.2, -0.5], [-2.6, -0.5], [-3.6, 3.4], [-5.2, 3.4]], y0, y1, 'grey'); v += ear(-3.1, -2.6) + tag('heel', Y(BODY.map(R), -2.6, 2.6, 'white') + Y([[-6.5, 6.7], [-6.2, 7.3], [-10.4, 8.1], [-11.2, 7.6]].map(R), -1.5, 1.5, 'grey')) + ear(2.6, 3.1) + tag('cam', path(m.poly(ring(AX[0], AX[1], 0.6, 14).map((q) => at(q, 3.1)), true), '#8f9bb0')); return [v, tag('heel', Y(CUP.map(R), -2.6, 2.6, 'white') + seam(2.6, '#eef1f6'))]; }
  const ax = (r, h = 0) => [AX[0] + UX[0] * r + NX[0] * h, AX[1] + UX[1] * r + NX[1] * h], rf = cam(p.phi), roll = 0.5, plug = 7.15 - (s.set.z - 3) * 0.13;
  v += tag('heel', Y(BODY.map(R), -2.8, 0, 'white', { cap: '#c4ccd9' })) + lug + tag('heel', Y(CUP.map(R), -2.8, 0, 'white', { cap: '#c4ccd9' }) + seam(0, '#c4ccd9'));
  // the hollow for spring and cam, seen into: its far wall is darker
  const hol = [ax(1.4, 1.35), ax(7.9, 1.35), ax(7.9, -1.35), ax(1.4, -1.35)].map(R), room = ring(AX[0], AX[1], 2.25, 28), inBody = path(m.poly(room.map((q) => at(q)), true), '#8f9bb0') + path(m.poly(hol.map((q) => at(q)), true), '#8f9bb0') + path(m.poly([hol[0], hol[1]].map((q) => at(q)).concat([hol[1], hol[0]].map((q) => { const a = at(q); return [a[0], a[1] - 0.9 * k, a[2]]; }).slice(0, 0))), 'none');
  v += tag('heel', inBody);
  // the cam on its foot, fixed to the ski
  const prof = Array.from({ length: 72 }, (_, i) => { const t = (i / 72) * 2 * PI; let f = t - TH0; if (f < -0.9) f += 2 * PI; const r = f > -0.5 && f < 1.3 ? cam(f) : R0 + 0.12; return [AX[0] + r * cos(t), AX[1] + r * sin(t)]; });
  v += tag('cam', Y([[-5.7, -0.5], [-3.1, -0.5], [-3.6, 1.9], [-5.1, 1.9]], -0.5, 0.25, 'steel') + Y(prof, -0.6, 0.25, 'steel', { soft: 1 }) + path(m.poly(ring(AX[0], AX[1], 0.42, 14).map((q) => at(q, 0.25)), true), '#ffffff'));
  // plug, spring, piston, roller travel with the body
  const c = R(ax(rf + roll)), pa = R(ax(rf + roll + 0.45)), pb = R(ax(rf + roll + 1.0)), pe = R(ax(plug)), pf = R(ax(plug + 0.75)), hd = R(ax(plug + 1.3)), disc = (r0, r1, h, pal) => Y([ax(r0, h), ax(r1, h), ax(r1, -h), ax(r0, -h)].map(R), -0.7, 0.45, pal);
  v += tag('plug', disc(plug, plug + 0.7, 1.28, 'navy') + tube(m, m.poly([at(pf), at(R(ax(9.0)))]), 0.42 * k, '#5a6f95'));
  v += tag('hspring', spring(m, at(pb), at(pe), 0.98 * k, 0.2 * k, 6, tube(m, m.poly([at(pb), at(R(ax(rf + roll + 2.6)))]), 0.34 * k, '#5a6f95')));
  v += tag('roller', disc(rf + roll + 0.25, rf + roll + 1.0, 1.15, 'navy') + Y(ring(c[0], c[1], roll, 18), -0.6, 0.5, 'white', { soft: 1 }) + path(m.poly(ring(c[0], c[1], 0.17, 10).map((q) => at(q, 0.5)), true), '#04204b'));
  return v;
}
const arrow = (m, a, dir, len) => { if (len < 0.8) return ''; const g = m.g, b = g.add(a, g.mul(dir, len)), w = Math.abs(dir[2]) > 0.5 ? [0.707, -0.707, 0] : [dir[1], -dir[0], 0], pt = (t, h) => g.add(g.add(a, g.mul(dir, t)), g.mul(w, h)), hd = Math.min(2.4, len * 0.6); return `<g data-n="arrow">${path(m.poly([pt(0, -0.45), pt(len - hd, -0.45), pt(len - hd, -1.25), b, pt(len - hd, 1.25), pt(len - hd, 0.45), pt(0, 0.45)], true), '#04204b', '#ffffff', 1)}</g>`; };

export function draw(m, s) {
  const p = pose(s), key = `${s.mode}${s.set.z}${F(s.load)}${s.rel.toFixed(3)}`; if (key === s.key) return; s.key = key;
  const [mz, my] = torque(s.set.z), t1 = toe(m, s, p, [L, 0, ZS], 1, false), gone = s.open ? ease(s.rel) : 0;
  const h1 = heel(m, s, p, [0, 0, ZS], 1, false); const free = p.b > 0, wide = p.a > 0.2 && s.mode === 'twist', shadow = free ? path(m.poly(soleOutline().map(([x, y]) => rot2([x, y], [2.4, 0], p.yaw)).map(([x, y]) => [x, y + p.out, 0.03]), true), `rgba(28,43,72,${(0.2 * p.b ** 2).toFixed(2)})`, 'none', 0) : '';
  m.html('heel1', h1[0] + (free ? h1[1] : '')); m.html('toe0', t1.back); m.html('sole', free || wide ? (free ? '' : h1[1]) : sole(m, p) + h1[1]); m.html('boot', free || wide ? '' : boot(m, p)); m.html('toe1', t1.front); // a boot that has left stands in front of everything on the ski
  // brake: two arms, up while the boot stands on the pedal
  const br = (y) => { const a = 0.12 + 0.75 * gone, q = (r) => [9 - r * cos(a), y, 3.4 - r * sin(a) + 0.9 * (1 - gone)]; return tube(m, m.poly([[12, y, 4.1], q(0), q(9)]), 0.28, '#e4e8ef') + tube(m, m.poly([q(7.4), q(10.2)]), 0.5, '#5a6f95'); }; m.html('brakeA', br(-5)); m.html('brakeB', br(5));
  // the two enlarged works, with the tip and the heel of the sole that act on them
  const T = TOE, H = HEEL, dy = p.yaw ? 29 * sin(p.yaw) : 0, so = soleOutline().map(([x, y]) => [x - L, y]).filter(([x]) => x > -8), cutS = [[-6.5, 3.2], ...so.filter(([x]) => x > -6.4).sort((a, b) => b[1] - a[1]), [-6.5, -3.2]].map((q) => rot2(q, [-29.6, 0], s.mode === 'twist' ? Math.asin((s.open ? RELT : 29 * sin(p.yaw)) / 29) : 0)), tz = T[2] + 0.2 * M, tipY = s.mode === 'twist' ? 5 * p.a * M : 0, fade = (v, svg) => (v > 0.02 ? `<g opacity="${clamp(v).toFixed(2)}">${svg}</g>` : '');
  const tip = fade(1 - 1.6 * p.b, `<g data-n="sole">${upright(m, cutS.map(([x, y]) => [T[0] + x * M, T[1] + y * M + tipY]), tz, tz + 1.7 * M, 'grey', { cap: '#d9dfe8' })}</g>`), big = toe(m, s, p, T, M, true); m.html('bigtoe', p.a > 0.3 && s.mode === 'twist' ? big + tip : tip + big);
  const ph = Math.min(p.pitch, 0.24), h = 30.5 * sin(ph), lug = [[0, 0], [4.4, 0], [4.7, 1.2], [4.3, 2.1], [4.6, 2.9], [0, 2.9]].map(([x, z]) => { const a = ph; return [x + z * sin(a), z * cos(a) - x * sin(a) + h]; });
  m.html('bigheel', heel(m, s, p, H, M, true, fade(1 - Math.max(p.b * 1.6, s.mode === 'lean' ? p.a * 0.8 : 0), `<g data-n="sole">${across(m, lug.map(([x, z]) => [H[0] + x * M, H[2] + z * M]), H[1] - 2.8 * M, H[1], 'grey', { cap: '#aab4c4' })}</g>`)));
  const q = s.open ? 0 : s.load; m.html('push', (free || wide ? (wide && !free ? sole(m, p) : shadow + sole(m, p)) + boot(m, p) : '') + (s.mode === 'twist' ? arrow(m, [L - 3, 5.2 + dy, ZS + 1.4], [0, 1, 0], 13 * clamp(q / 91)) : s.mode === 'lean' ? arrow(m, [-1.2, 7, ZS + 1], [0, 0, 1], 15 * clamp(q / 300)) : arrow(m, [2.4, 4.6, ZS + 0.6], [0, 1, 0], 14 * clamp(q / 300))));
}
