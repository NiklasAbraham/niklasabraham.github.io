// The Alps in one block: the section as a function of time, and what is said about it. Used by the build (first picture) and by the page.
// Everything in kilometres (x from north to south along the section, z up from sea level, t in million years before today), drawn at 10 km = 1 unit.
export const DEEP = 140, WIDE = 11, LIFTED = 5, STAGE = [820, 559]; // depth of the block, its width in units, exaggeration above the sea, stage in px
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), mix = (a, b, u) => a + (b - a) * u, sm = (v, a, b) => { const u = clamp((v - a) / (b - a)); return u * u * (3 - 2 * u); };
const F = (v) => Math.round(v * 100) / 100;
// monotone cubic through [x, y] pairs, x rising: key sections run into each other without kinks and without overshooting
function curve(pts) { const n = pts.length, x = pts.map((p) => p[0]), y = pts.map((p) => p[1]), d = [], m = []; for (let i = 0; i < n - 1; i++) d.push((y[i + 1] - y[i]) / (x[i + 1] - x[i])); for (let i = 0; i < n; i++) m.push(i === 0 ? d[0] : i === n - 1 ? d[n - 2] : d[i - 1] * d[i] <= 0 ? 0 : (2 * d[i - 1] * d[i]) / (d[i - 1] + d[i])); return (v) => { if (v <= x[0]) return y[0]; if (v >= x[n - 1]) return y[n - 1]; let i = 0; while (x[i + 1] < v) i++; const h = x[i + 1] - x[i], u = (v - x[i]) / h, a = u * u, b = a * u; return (2 * b - 3 * a + 1) * y[i] + (b - 2 * a + u) * h * m[i] + (3 * a - 2 * b) * y[i + 1] + (b - a) * h * m[i + 1]; }; }
const age = (o) => curve(Object.keys(o).map((q) => [+q, o[q]]).sort((a, b) => a[0] - b[0]));

// ---- plates. Europe stands still, Adria comes. Ocean 250 km, 420 km of convergence from 84 to 35, 260 km since (Le Breton et al. 2021)
const SE = 600; // km of European crust from the north edge of the block to the edge of the ocean, before anything is pushed together
const ocean = age({ 0: 250, 130: 250, 145: 215, 154: 95, 163: 4, 170: 0 });
const tip = age({ 0: 235, 5: 255, 10: 280, 20: 340, 28: 389, 35: 430, 50: 558.6, 70: 730, 84: 850, 130: 850, 145: 815, 154: 695, 163: 604, 170: 600 }); // north end of the Adriatic plate
const adria = age({ 0: 115, 5: 122, 10: 135, 20: 160, 30: 177, 35: 180, 170: 180 });
const steep = age({ 0: 55, 35: 55, 50: 50, 65: 46, 76: 30, 84: 0, 170: 0 }), sag = age({ 0: 4.2, 20: 4, 32: 2, 45: 0.6, 84: 0, 170: 0 }), hinge = age({ 0: -88, 10: -88, 20: -86, 35: -72, 50: -60, 84: -50, 170: -50 }), bend = age({ 0: 165, 35: 200, 170: 220 });
const frontN = age({ 0: -112, 10: -100, 20: -86, 35: -58, 45: -48, 60: -36, 84: -3, 170: 0 }), frontS = age({ 0: 56, 10: 48, 20: 32, 35: 12, 84: 6, 170: 5 });
const mean = age({ 0: 2, 5: 2, 10: 1.9, 20: 1.55, 30: 1, 35: 0.45, 42: 0.05, 60: 0, 170: 0 }), rough = age({ 0: 1.5, 5: 1.25, 10: 1.1, 20: 0.85, 30: 0.5, 35: 0.25, 42: 0, 170: 0 }), land = age({ 0: 0.45, 8: 0.4, 16: 0.12, 19: -0.08, 24: 0.06, 30: -0.12, 35: -0.25, 60: -0.2, 170: -0.15 });
const JURA = [28, 74], fold = (t) => 1 - sm(t, 3.5, 12);
export const WAY = { total: (t) => tip(t) + adria(t), ocean: (t) => (t > 84 ? ocean(t) : clamp(tip(t) - SE, 0, 250)), moved: (t) => (t >= 84 ? 0 : 1030 - tip(t) - adria(t)) };
// thickness of the crust, before: Europe with its thinned margin, the Briançonnais rise and the ocean
const thickE = curve([[0, 30], [390, 30], [425, 15], [445, 20], [495, 20], [530, 13], [585, 9], [600, 7], [1200, 7]]), thickA0 = curve([[0, 8], [40, 28], [90, 31], [400, 31]]);
const depthE = (s, t) => { const c = thickE(s); if (s > SE) { const mid = SE + ocean(t) / 2, near = Math.abs(s - mid); return 2.6 + 1.7 * (t > 84 ? sm(near, 0, 110) * sm(t, 170, 140) : 1) ; } return 2 + (30 - c) * 0.12; };
const WE = curve([[0, 0.12], [385, 0.12], [425, 2.3], [450, 1.1], [490, 1.1], [540, 2.8], [600, 3.7]]);

// ---- slices of crust: home = where on the plate they lie (s from … to), off = when they are peeled off, poses = their middle lines in the stack, x measured from the tip of Adria
const SL = [
  { key: 'massif', cls: 'eu', home: [196, 246], th: 11, off: [21, 11], poses: { 0: [[6, -42], [-8, -37], [-21, -30], [-33, -21], [-43, -12], [-51, -5], [-58, -0.5]], 12: [[2, -32], [-10, -28], [-22, -23], [-34, -17], [-45, -12], [-54, -8], [-61, -5]] } },
  { key: 'deepnappe', cls: 'eu', home: [355, 400], th: 7, off: [30, 24], poses: { 0: [[4, -33], [-3, -28], [-12, -21], [-22, -14.5], [-31, -10.5], [-37, -9], [-41, -10.5]], 20: [[8, -36], [0, -30], [-9, -25], [-19, -21.5], [-30, -20.5], [-40, -21], [-46, -22]] } },
  { key: 'nappe', cls: 'eu', home: [400, 440], th: 6.5, off: [33, 27], poses: { 0: [[3, -25], [-1, -18.5], [-8, -11], [-18, -7], [-28, -4.8], [-35, -5], [-38, -6.5]], 20: [[9, -30], [1, -23], [-8, -17], [-19, -13.5], [-31, -12.5], [-42, -13.5], [-48, -15]] } },
  { key: 'rise', cls: 'eu', home: [445, 495], th: 6.5, off: [38, 31], poses: { 0: [[2, -17], [0, -10.5], [-6, -5], [-16, -1.6], [-27, -0.4], [-39, 0.2], [-48, -0.6]], 20: [[7, -23], [1, -16], [-7, -9.5], [-19, -6], [-32, -5.2], [-45, -6.5], [-54, -8.5]], 33: [[14, -25], [4, -20], [-7, -16], [-18, -13], [-29, -11], [-40, -10], [-50, -9.5]] } },
  { key: 'ophiolite', cls: 'oc', home: [625, 675], th: 3, off: [37.5, 34], slide: [45, 35.5, 205], poses: { 0: [[1, -11], [-0.8, -5.6], [-5, -0.8], [-14, 1.3], [-25, 1.8], [-36, 1.7], [-44, 1]], 20: [[5, -17], [0, -10], [-8, -4], [-19, -1], [-32, -0.3], [-44, -1.6], [-52, -3.6]], 33: [[12, -19], [3, -14], [-7, -10.5], [-18, -8], [-29, -6.4], [-40, -5.6], [-49, -5.6]] } },
  { key: 'helvetic', cls: 'se', home: [285, 350], th: 2.6, off: [30, 16], poses: { 0: [[-46, 0.5], [-54, 2.6], [-62, 2.2], [-71, 1], [-81, 0.2], [-91, -0.6], [-100, -1.8]], 14: [[-34, -9], [-44, -5.6], [-54, -3], [-64, -1.4], [-74, -0.6], [-83, -0.8], [-91, -1.8]] } },
  { key: 'austro', cls: 'ad', home: null, th: 5, off: [999, 998], poses: { 0: [[1, -5], [-1, -1], [-6, 2.6], [-15, 4.1], [-26, 4.1], [-34, 3.7], [-38, 3.2]], 20: [[4, -9], [1, -3], [-7, 2], [-18, 4.6], [-30, 5.2], [-41, 3.6], [-49, 1.4]], 35: [[9, -11], [3, -7], [-6, -4], [-16, -2], [-26, -0.8], [-36, -1], [-45, -1.8]], 60: [[24, -10], [18, -8], [11, -6.6], [4, -5.4], [-4, -4.6], [-11, -4.4], [-18, -4.8]], 84: [[40, -6.5], [34, -6.4], [27, -6.2], [20, -6], [13, -6], [6, -6.2], [0, -6.6]], 170: [[40, -6.5], [34, -6.4], [27, -6.2], [20, -6], [13, -6], [6, -6.2], [0, -6.6]] } },
].map((q) => ({ ...q, at: Array.from({ length: 7 }, (_, i) => [0, 1].map((c) => age(Object.fromEntries(Object.entries(q.poses).map(([t, l]) => [t, l[i][c]]))))) }));
const DOWN = SL.filter((q) => q.home && q.key !== 'ophiolite');

// ---- the section at the time t
// how deep the base of Europe's crust lies under the high part of the range, as drawn (about 55 km today, Michailos et al. 2023)
const root = (t) => { const M = section(t); let q = Math.max(0, M.xa - 40); while (q < M.sEnd && M.at(q, M.moho(q))[0] < M.xa - 22) q += 2; return -M.at(q, M.moho(q))[1]; };
export function section(t) {
  const xa = tip(t), la = adria(t), end = xa + la, W = ocean(t), sb = xa + hinge(t), len = bend(t), thm = (steep(t) * Math.PI) / 180, thf = (sag(t) * Math.PI) / 180;
  // lower plate: a strip that bends down; nodes every 5 km along the plate
  const N = []; let x = 0, z = 0; const sEnd = SE + W; for (let s = 0; s <= sEnd + 0.01; s += 5) { const a = thf * sm(s, 40, 150) + (thm - thf) * sm(s, sb, sb + len); if (s) { x += Math.cos(a) * 5; z -= Math.sin(a) * 5; } N.push([x, z, Math.sin(a), Math.cos(a)]); }
  const torn = sm(-t, -34, -27) * 260, at = (s, h) => { const q = clamp(s / 5, 0, N.length - 1.001), i = Math.floor(q), u = q - i, a = N[i], b = N[i + 1], sn = mix(a[2], b[2], u), cs = mix(a[3], b[3], u), dn = s > SE + 12 ? torn : 0; return [mix(a[0], b[0], u) + sn * h + cs * dn, mix(a[1], b[1], u) + cs * h - sn * dn]; };
  const peeled = (s) => { let d = 0; for (const q of DOWN) d += q.th * (1 - sm(t, q.off[1], q.off[0])) * sm(s, q.home[0] - 12, q.home[0] + 6) * (1 - sm(s, q.home[1] - 6, q.home[1] + 12)); return d; };
  const top = (s) => -depthE(s, t) - peeled(s), moho = (s) => -depthE(s, t) - thickE(s);
  const age0 = t > 84 ? t : 84, lith = (s) => { const base = 100 - 25 * sm(s, 380, 600); if (s < SE - 60) return base; const far = Math.abs(s - SE - W / 2), warm = sm(age0, 84, 165), thin = 16 + 60 * sm(far, 0, 60 + 80); return mix(base, thin, warm * sm(s, SE - 60, SE)); };
  // surface
  const xn = xa + frontN(t), xs = xa + frontS(t), H = mean(t), R = rough(t), young = sm(-t, -84, -60) * sm(t, 33, 42);
  const seaE = (q) => { if (q > SE && t > 84) { const mid = SE + W / 2; return -(2.6 + 1.6 * sm(Math.abs(q - mid), 0, 110) * sm(-t, -168, -140)); } return q > SE ? -4.2 : -WE(q); };
  const seaA = (q) => -0.12 - (t > 84 ? 3.2 : 2.6 * sm(t, 25, 60)) * (1 - sm(q, 4, 42)), late = sm(-t, -42, -22);
  const flat = (q) => { const eu = mix(seaE(q), Math.max(seaE(q) * (1 - late), land(t)), sm(-t, -46, -34)), ad = mix(seaA(q - xa), 0.09, sm(-t, -9, -2)); const base = mix(eu, ad, t > 84 && W < 40 ? (q > xa ? 1 : 0) : sm(q, xa - 8, xa + 6)); return base - young * 2 * Math.exp(-(((q - xn) / 16) ** 2)); };
  const rise = (q) => { const u = (q - xn) / (xs - xn); return u <= 0 || u >= 1 ? 0 : sm(u, 0, 0.42) * (1 - sm(u, 0.62, 1)); };
  const jf = fold(t), jr = (q) => jf * sm(q, JURA[0] - 2, JURA[0] + 10) * (1 - sm(q, JURA[1] - 10, JURA[1] + 2));
  return { t, xa, la, end, W, sEnd, at, top, moho, lith, xn, xs, H, R, flat, rise, jr, jf, torn, thm };
}
// folds of the Jura, as height above the undisturbed bed, km
const wave = (q) => 0.62 * (0.5 - 0.5 * Math.cos(((q - JURA[0]) / 9.2) * 2 * Math.PI)) ** 1.4;
// ---- relief: ridged noise that rides with the Adriatic plate, so that a peak stays the same peak
const hash = (i, j) => { const v = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return v - Math.floor(v); }, vn = (x, y) => { const i = Math.floor(x), j = Math.floor(y), u = sm(x - i, 0, 1), v = sm(y - j, 0, 1); return mix(mix(hash(i, j), hash(i + 1, j), u), mix(hash(i, j + 1), hash(i + 1, j + 1), u), v); };
const ridge = (x, y) => { let a = 0.62, f = 1, s = 0; for (let o = 0; o < 4; o++) { const r = 1 - Math.abs(2 * vn(x * f + 13.7 * o, y * f + 5.3 * o) - 1); s += a * r * r; f *= 2.1; a *= 0.42; } return s / 1.02; };
const pulse = (t) => (t >= 2.6 || t <= 0 ? 0 : 0.5 - 0.5 * Math.cos((((2.6 - t) / 2.6) * 4) * 2 * Math.PI));
export function ground(M, x, y) { // y in km across the block; → [height of rock, height of ice or null]
  const inner = sm(110 - y, 0, 14), wob = inner * (22 * (vn(y / 26, 21) - 0.5) + 10 * (vn(y / 8, 31) - 0.5)), q = x - M.xa, r = M.rise(x + wob); let z = M.flat(x) + M.H * r, ice = null;
  if (r > 0.001) { const n = ridge(q / 31 + 40, y / 27 + 9) - 0.42, cut = sm(-M.t, -2.6, -0.1), v = n < 0 ? n * (1 + 0.55 * cut) : n * (1 + 0.25 * cut), k = M.R * Math.min(1, r * 1.5); z += v * 2.5 * k; if (M.t < 40) { const floor = (0.45 + 0.25 * r) * M.H * r * 0.75; if (z < floor) z = mix(z, floor, 0.85); } const p = pulse(M.t); const lvl = 1.95 * r + 0.55 * p + (p < 0.05 ? 9 : 0) - 0.5 * (1 - p); if (p > 0.05 && z < lvl && r > 0.12) ice = lvl; }
  if (z < -0.6) z = M.flat(clamp(x + inner * (30 * (vn(y / 24, 3) - 0.5) + 16 * (vn(y / 9, 7) - 0.5)), 0, M.end)) + inner * 0.5 * (vn(x / 14, y / 14) - 0.5), z = Math.min(z, -0.05); else if (M.t < 40 && r < 0.05) z += inner * 0.34 * (vn(x / 23, y / 21) - 0.5) * sm(M.t, 3, 18) * sm(-M.t, -35, -29);
  const j = M.jr(x); if (j > 0) z += j * wave(x) * (0.8 + 0.4 * vn(y / 30, x / 40)) + 0.18 * j;
  return [z, ice];
}

// ---- words
const KNOTS = [[0, 170], [130, 145], [180, 130], [240, 84], [430, 50], [530, 35], [690, 20], [800, 10], [870, 5], [910, 2.6], [1000, 0]];
export const when = (p) => { let i = 1; while (i < KNOTS.length - 1 && KNOTS[i][0] < p) i++; const [a, b] = [KNOTS[i - 1], KNOTS[i]]; return mix(a[1], b[1], (p - a[0]) / (b[0] - a[0])); };
const many = (t) => (t < 0.02 ? 'today' : `${t < 10 ? t.toFixed(1) : Math.round(t)} million years ago`);
export const CONTROLS = [{ type: 'button', key: 'play', label: 'Play from the start' }, { type: 'range', key: 'time', label: 'time', aria: 'time, from 170 million years ago to today', min: 0, max: 1000, step: 1, value: 1000 }];
export const format = (key, v) => many(when(+v));
export const PARTS = {
  eucrust: ['European crust', 'old granite and gneiss, about 30 km thick where nothing has squeezed it. The darker band is its lower part'],
  eumantle: ['Mantle under Europe', 'the stiff part of the mantle. Together with the crust it is the plate that goes down'],
  ocean: ['Ocean crust', 'about 7 km of basalt and gabbro, made on the floor of the lost ocean'],
  adcrust: ['Adriatic crust', 'the edge of a small plate that once belonged to Africa'],
  admantle: ['Mantle under Adria', 'the stiff part of the mantle under the southern plate'],
  soft: ['Soft mantle', 'hot rock, solid, but it creeps. The plates move over it'],
  cover: ['Sea-floor beds', 'limestone, marl and clay laid down in warm seas. Many ski mountains are made of it'],
  pile: ['Schists of the deep sea', 'mud and sand from the ocean, scraped off and kneaded in between the slices'],
  helvetic: ['Helvetic nappes', 'beds of the European shelf, peeled off and pushed north over their own basement'],
  massif: ['Outer massif', 'a block of European basement pushed up late, as in the Aar and Mont Blanc massifs'],
  nappe: ['Penninic nappes', 'slices of the thinned European edge, stacked and folded'],
  rise: ['Briançonnais slice', 'an underwater rise between two deep troughs, now high in the stack'],
  ophiolite: ['Slice of ocean floor', 'went down with the plate, came back up, and lies between two continents, as around Zermatt'],
  austro: ['Slice of Adria', 'the edge of the southern plate, pushed north over everything else. The upper Matterhorn is carved from such a slice, its foot is ocean floor'],
  molasse: ['Rubble of the Alps', 'gravel, sand and mud washed out of the rising mountains into the basins on both sides'],
  water: ['Sea', 'drawn to scale: even the deep ocean is thin beside the crust'],
  relief: ['Surface', 'heights above the sea are drawn five times too large. Peaks and valleys are invented, not mapped'],
  pin: ['The ringed rock', 'one piece of ocean floor, followed through time. Today it is ground under ski slopes'],
  flags: ['Ski slopes today', 'they lie on all of these rocks: shelf limestone, ocean floor, old basement'],
  runner: ['South end of the block', 'Europe is held still. The ruler shows how far the Adriatic side has come'],
};
export function init(args) { return { set: { time: 1000 }, p: 1000, run: false, args }; }
export function act(s, key, still) { if (still) { const stops = [0, 180, 380, 530, 690, 870, 1000], n = stops.find((v) => v > s.p + 1); s.p = s.set.time = n ?? 0; s.push = true; return; } if (s.run) s.run = false; else { if (s.p >= 999) s.p = 0; s.run = true; } s.push = true; }
export function step(s, dt, jump) { if (s.run) { if (s.set.time !== s.told && s.told !== undefined) { s.run = false; s.p = s.set.time; } else { s.p = Math.min(1000, s.p + dt * 26); s.set.time = s.told = Math.round(s.p); s.push = true; if (s.p >= 1000) s.run = false; } } else { s.told = undefined; s.p = jump ? s.set.time : Math.abs(s.set.time - s.p) < 0.6 ? s.set.time : s.p + (s.set.time - s.p) * (1 - Math.exp(-dt * 9)); } }
const SAY = [
  [160, 'Middle Jurassic', 'Europe and Adria drift apart. Their edges are already <b>stretched thin</b>, and a sea lies over them.'],
  [130, 'an ocean opens', 'Hot rock rises in the gap and becomes <b>new ocean floor</b>. The ocean is called Piemont-Liguria, and at its widest it has about 250 km of true ocean crust.'],
  [84.01, 'a quiet ocean', 'For tens of millions of years little happens here. <b>Mud and lime settle</b> on both shelves, and they will be the limestone walls of the Alps.'],
  [48, 'the ocean goes down', 'Adria moves north and <b>the ocean floor sinks beneath it</b>. Watch the ringed piece: it goes deep into the mantle with the plate.'],
  [35, 'the last of the ocean', 'The ocean is almost gone. A slice of its floor tears off and <b>comes back up</b>, while the thinned edge of Europe follows it down.'],
  [21, 'the continents collide', 'Continental crust is too light to sink far. <b>It peels off in slices</b> that stack up and fold. The heavy ocean plate tears off, and rubble fills the basin in the north.'],
  [6, 'the stack grows', 'The outer massifs are pushed up from below, and the shelf beds slide north over them. <b>Rivers carry rock away nearly as fast as it rises.</b> Late in this time the push reaches the Jura and folds it.'],
  [2.6, 'the Jura is folded', 'The push has reached <b>the Jura</b>, far out in the foreland. The Alps are high, but their valleys are still narrow river valleys.'],
  [0.02, 'the ice ages', 'Ice fills the valleys and melts again, <b>many more times than the four drawn here</b>. It widens and deepens them, and leaves steep walls and shelves.'],
  [-1, 'today', 'Europe and Adria have <b>come 680 km closer</b>, and this block has shrunk from 1,030 km to 350 km. The rest lies stacked in the mountains, was worn away, or hangs below them. The ringed ocean floor carries ski slopes.'],
];
const round = (v, n) => String(Math.round(v / n) * n).replace(/(\d)(\d{3})$/, '$1,$2');
export function read(s) { const t = when(s.p), S = SAY.find((q) => t >= q[0]) ?? SAY[SAY.length - 1], w = WAY.ocean(t);
  return { of: 'In this block', cells: [['time', t < 0.02 ? 'today' : `${t < 10 ? t.toFixed(1) : Math.round(t)} Ma ago`], ['ocean crust between the plates', w < 3 ? 'none' : `${round(w, 10)} km`], ['Adria has come closer by', `${round(WAY.moved(t), 10)} km`], ['base of the crust under the range', t > 35 ? 'no range yet' : `about ${round(root(t), 5)} km`]], status: S[1], say: S[2], buttons: { play: { label: s.run ? 'Stop' : s.p >= 999 || s.p <= 0 ? 'Play from the start' : 'Play on' } } }; }

// ---- drawing
const Q = (z) => (DEEP + (z > 0 ? z * LIFTED : z)) / 10; // km above the sea → units above the plate
const pt = ([x, z]) => F(x / 10) + ' ' + F(Q(z)), poly = (l, close = true) => 'M' + l.map(pt).join('L') + (close ? 'Z' : '');
const smooth = (l, k = 4) => { const xs = curve(l.map((p, i) => [i, p[0]])), zs = curve(l.map((p, i) => [i, p[1]])), out = []; for (let i = 0; i <= (l.length - 1) * k; i++) out.push([xs(i / k), zs(i / k)]); return out; };
export function draw(m, s) {
  const t = when(s.p), key = Math.round(s.p * (s.run ? 1.15 : 10)) + (s.run ? 0.5 : 0); if (s.key !== key) { s.key = key; paint(m, s, section(t), t); }
  camera(m, s, t);
  if (typeof document !== 'undefined') { s.root ??= [...document.querySelectorAll('.stl-one[data-machine=alps]')].find((e) => e.figure?.state === s); if (s.root && s.push) { s.push = false; const i = s.root.querySelector('input[data-c=time]'), v = String(Math.round(s.p)); if (i.value !== v) { i.value = v; const w = format('time', s.p); i.nextElementSibling.textContent = w; i.setAttribute('aria-valuetext', w); } } }
}
// the view follows the block: wide while the plates are far apart, close when the mountains are there. The ruler on the plate keeps the scale honest
function camera(m, s, t) {
  if (typeof document === 'undefined') { m.attr('root', 'viewBox', box(m, t, false)); return; }
  const small = (s.root?.querySelector('.si-stage').clientWidth ?? 999) < 560, v = box(m, t, small); if (v === s.view) return;
  if (!s.root) { Promise.resolve().then(() => { s.view = null; s.root = [...document.querySelectorAll('.stl-one[data-machine=alps]')].find((e) => e.figure?.state === s); if (s.root) { new ResizeObserver(() => { s.view = null; camera(m, s, when(s.p)); }).observe(s.root.querySelector('.si-stage')); m.attr('root', 'viewBox', box(m, when(s.p), s.root.querySelector('.si-stage').clientWidth < 560) + ' '); } }); return; }
  s.view = v; m.attr('root', 'viewBox', v);
}
function box(m, t, small) { const L = WAY.total(t) / 10, xa = tip(t) / 10, a = m.S([0, WIDE, 0]), b = m.S([L, 0, 0]), c = m.S([0, 0, 17]), d = m.S([L, WIDE + 4, -2]); let x0 = a[0] - 34, x1 = b[0] + 34, y0 = c[1] - 14, y1 = d[1] + 16;
  if (small) { const f = m.S([xa - 5, WIDE, 7]), w = mix(330, 268, sm(-t, -20, -4)), h = w; return [f[0] - w * 0.54, f[1] - h * 0.5, w, h].map((v) => v.toFixed(1)).join(' '); }
  const r = STAGE[0] / STAGE[1]; let w = Math.max(x1 - x0, (y1 - y0) * r); w = Math.min(w, STAGE[0]); const h = w / r; return [clamp((x0 + x1) / 2 - w / 2, -90, STAGE[0] - w), clamp((y0 + y1) / 2 - h / 2, 0, STAGE[1] - h), w, h].map((v) => v.toFixed(1)).join(' '); }

// the ground in thirteen even tones from shadow to light, bare rock and snow
const INKS = [['#8d99ae', '#aab4c5', '#c4ccd8', '#dde2ea', '#eef1f5'], ['#a3aec0', '#bcc5d3', '#d5dbe5', '#eff2f6', '#ffffff']], ink = (n) => { const l = INKS[n >= 20 ? 1 : 0], v = (n % 20) / 3, k = Math.min(3, Math.floor(v)), u = v - k, c = (h, i) => parseInt(h.slice(i, i + 2), 16); return '#' + [1, 3, 5].map((i) => Math.round(c(l[k], i) + (c(l[k + 1], i) - c(l[k], i)) * u).toString(16).padStart(2, '0')).join(''); };
function paint(m, s, M, t) {
  const W = M.W, { xa, end, at, top, moho, lith, xn, xs } = M, DB = -DEEP - 40, set = (k, d) => m.attr(k, 'd', d || 'M0 0');
  const span = (a, b, n) => Array.from({ length: n + 1 }, (_, i) => a + ((b - a) * i) / n), strip = (a, b, hi, lo, n = Math.max(3, Math.round((b - a) / 5))) => { const l = span(a, b, n); return [...l.map((q) => at(q, hi(q))), ...l.reverse().map((q) => at(q, lo(q)))]; };
  const sTop = M.sEnd, two = SE + 12;
  // Adria: crust thickness by distance from its tip, top and Moho
  const late = sm(-t, -40, -8), aThick = (q) => mix(thickA0(q), 29 + 3 * sm(q, 0, 60), sm(-t, -45, -20)), po = sm(-t, -30, -3), aTop = (q) => mix(-2.2 - 1.6 * (1 - sm(q, 0, 40)), mix(0.6, -1.5, sm(q, 20, 60)) - 6 * po * sm(q, 34, 74) + 1.2 * po * (1 - sm(q, 0, 40)), late), aMoho = (q) => aTop(q) - aThick(q) + 6 * po * sm(q, 34, 74) * 0.7;
  const aQ = span(0, M.la, 26), aX = (q) => xa + q;
  set('softp', `M0 0L${F(end / 10)} 0L${F(end / 10)} 14L0 14Z`);
  const aL = 92, aBase = (q) => mix(mix(70, aL, sm(q, 0, 60)), mix(2 + lith(sTop), aL, sm(q, 0, 70)), sm(t, 66, 84)); const north = 55 * sm(-t, -62, -45); const reach = t > 84 && W > 1 ? 16 : north; set('admantle', poly([[xa - reach, t > 84 ? aMoho(0) : -30], ...aQ.map((q) => [aX(q), aMoho(q)]), ...[...aQ].reverse().map((q) => [aX(q), -aBase(q)]), [xa - reach, -aBase(0)]]));
  set('adcrust', poly([...aQ.map((q) => [aX(q), aTop(q)]), ...[...aQ].reverse().map((q) => [aX(q), aMoho(q)])]));
  set('adlower', poly([...aQ.map((q) => [aX(q), mix(aTop(q), aMoho(q), 0.56)]), ...[...aQ].reverse().map((q) => [aX(q), aMoho(q)])]));
  // marks in Adria: short strokes leaning one way, they travel with the plate
  let ha = '', hm = ''; for (let i = 0; i < 22; i++) for (let j = 0; j < 3; j++) { const q = ((i + (j % 2 ? 0.75 : 0.25)) / 22) * M.la, x = aX(q), z = mix(aTop(q), aMoho(q), 0.13 + j * 0.15); if (z < 1) ha += poly([[x - 1.6, z - 1.6], [x + 1.6, z + 1.6]], false); } for (let i = 0; i < 9; i++) for (let j = 0; j < 3; j++) { const q = ((i + (j % 2 ? 0.8 : 0.3)) / 9) * M.la, z = -46 - j * 15; if (z > -aBase(q) + 4) hm += poly([[aX(q), z], [aX(q) + 7, z]], false); } set('adhatch', ha); set('admarks', hm); let sf = ''; for (let i = 0; i < end / 11; i++) for (let j = 0; j < 7; j++) sf += poly([[i * 11 + (j % 2) * 5.5 + 2, -(DEEP - 5 - j * 11)], [i * 11 + (j % 2) * 5.5 + 2.2, -(DEEP - 5 - j * 11)]], false); set('softdots', sf);
  // thrusts in the Southern Alps, they lean to the south
  let th = ''; const sa = 1 - sm(t, 12, 30); if (sa > 0.02) for (const [q, w] of [[16, 1], [30, 0.85], [44, 0.65]]) th += poly(smooth([[aX(q + 10 * sa), 2], [aX(q + 4 * sa), -3 * sa], [aX(q - 8 * sa), -8 * w * sa - 1], [aX(q - 22 * sa), -13 * w * sa - 1]]), false); set('thrusts', th);
  // kneaded deep-sea rock between the plates; the lower plate is painted over its lower end
  const vert = sm(-t, -40, -14), lowz = mix(-52, -46, vert), deepest = (() => { let q = Math.max(0, xa - 60); while (q < sTop - 5 && at(q, top(q))[1] > lowz) q += 4; const p = at(q, top(q)); return [p[0] - xa, p[1]]; })(), con = [[0, 6], [mix(16, 0, vert), mix(-7, -10, vert)], [mix(34, 3, vert), mix(-16, -20, vert)], [mix(34, 3, vert) * 0.45 + deepest[0] * 0.55, mix(-16, -20, vert) * 0.45 + deepest[1] * 0.55 + 2], deepest], wed = sm(-t, -84, -70);
  set('pile', wed < 0.01 ? '' : poly([[xn, 8], ...con.map(([q, z]) => [xa + q, z]), [xa + deepest[0] - 14, deepest[1] - 12], [xn, -40]])); let fo = ''; if (wed > 0.3) for (let i = 1; i < 8; i++) { const u = i / 8, l = con.map(([q, z], j) => [mix(xn + 4 + j * (xa - xn) * 0.2, xa + q, u), z - (1 - u) * 5 * j]); fo += poly(smooth(l, 3), false); } set('pilefold', fo);
  // lower plate: mantle, crust, lower crust; the ocean part is a piece of its own and tears off
  const eEnd = Math.min(SE, sTop), lo = (q) => Math.min(moho(q) - 1, -2 - lith(q)), whole = M.torn < 0.01; set('eumantle', poly(strip(0, whole ? sTop : eEnd + 12, moho, lo))); set('ocmantle', whole ? '' : poly(strip(two, sTop, moho, lo)));
  set('eucrust', poly(strip(0, eEnd, top, moho))); const mid = (q) => mix(top(q), moho(q), 0.55 + 0.1 * sm(q, 380, 430)); set('eulower', poly(strip(0, eEnd, mid, moho))); set('ocean', sTop > SE + 1 ? poly(strip(SE, two, top, moho)) + (sTop > two + 1 ? poly(strip(two, sTop, top, moho)) : '') : '');
  let he = '', oc = '', em = ''; for (let i = 0; i < 74; i++) { const q = 5 + i * 8.1; if (q > SE - 6) break; for (let j = 0; j < 2; j++) { const w = q + j * 4, h = mix(top(w), mid(w), 0.3 + j * 0.42), a = 1.1; if (thickE(w) < 14) continue; he += poly([at(w - a, h), at(w + a, h)], false) + poly([at(w, h - a), at(w, h + a)], false); } } for (let q = SE + 4; q < sTop; q += 6) oc += poly([at(q, top(q) - 2.4), at(q, moho(q) + 0.6)], false); for (let i = 0; i < 48; i++) for (let j = 0; j < 3; j++) { const q = i * 18 + (j % 2 ? 9 : 2); if (q + 7 > sTop) continue; const h = moho(q) - 12 - j * 16; if (h < lo(q) + 5) continue; em += poly([at(q, h), at(q + 7, h)], false); } set('euhatch', he); set('ochatch', oc); set('eumarks', em);
  // basin fill, beds of the shelf with the folds of the Jura
  const bX = Math.min(eEnd, xn + 34), bed = (h) => span(0, bX, Math.round(bX / 2.6)).map((q) => { const p = at(q, top(q) + h * (1 - 0.65 * sm(q, 385, 425))); return [p[0], p[1] + (h ? M.jr(p[0]) * (wave(p[0]) + 0.1) : 0)]; }), low = bed(0);
  set('molasse', t < 46 ? poly([...low, [low[low.length - 1][0], 9], [0, 9]]) + poly([...aQ.filter((q) => q > 12).map((q) => [aX(q), aTop(q)]), [end, 9], [aX(12), 9]]) : '');
  const cov = (h) => aQ.map((q) => [aX(q), aTop(q) + h]); let bl = '', gr = ''; set('cover', poly([...low, ...bed(2).reverse()]) + (sTop > SE ? poly(strip(SE, Math.min(sTop, Math.max(SE + 1, xn)), (q) => top(q) + 0.5, top)) : '') + poly([...cov(0), ...cov(2.1).reverse()])); for (const h of [0.7, 1.35, 2]) bl += poly(bed(h), false); for (const h of [0.7, 1.4, 2.1]) bl += poly(cov(h), false); set('beds', bl);
  if (t < 46) { for (let i = 0; i < 240; i++) { const north = i < 150, x = north ? hash(i, 3) * (xn + 20) : mix(aX(24), end, hash(i, 3)), z = north ? mix(-0.3, -8, hash(i, 4)) : mix(-0.3, -8, hash(i, 4)); if (z > (north ? at(x, top(x) + 2.4)[1] : aTop(x - xa) + 2.6)) gr += poly([[x, z], [x + 0.7, z]], false); } } set('gravel', gr);
  // the slices
  for (const q of SL) { const u = q.home ? 1 - sm(t, q.off[1], q.off[0]) : 1, l = q.at.map(([fx, fz], i) => { const f = [xa + fx(t), fz(t)]; if (!q.home) return f; const g = q.slide ? sm(-t, -q.slide[0], -q.slide[1]) : 0, w = mix(q.home[1], q.home[0], i / 6) - g * (q.slide?.[2] ?? 0), h = at(w, -depthE(w, t) - q.th / 2 + sm(g, 0, 0.12) * q.th * 1.3 + (q.cls === 'se' ? q.th * 0.8 : 0)); return [mix(h[0], f[0], u), mix(h[1], f[1], u)]; });
    if (q.home && q.home[0] > sTop - 60) { set(q.key, ''); set(q.key + 'v', ''); if (q.key === 'ophiolite') s.pin = null; continue; }
    const c = smooth(l, 5), n = c.length - 1, off = (e) => c.map((p, i) => { const a = c[Math.max(0, i - 1)], b = c[Math.min(n, i + 1)], d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, w = i / n, tap = Math.min(1, 0.35 + w * 3) * Math.sqrt(clamp((1 - w) * 6 + 0.02)), h = (q.th / 2) * tap * e; return [p[0] + ((b[1] - a[1]) / d) * h, p[1] - ((b[0] - a[0]) / d) * h]; });
    const seen = q.home ? F(sm(-t, -(q.slide ?? q.off)[0] - 5, -(q.slide ?? q.off)[0])) : 1; m.attr(q.key, 'opacity', seen); m.attr(q.key + 'v', 'opacity', seen);
    set(q.key, poly([...off(1), ...off(-1).reverse()])); let v = ''; if (q.cls === 'se') v = poly(off(0.35), false) + poly(off(-0.35), false); else if (q.cls === 'oc') { const a = off(0.8), b = off(-0.8); for (let i = 1; i < n; i += 2) v += poly([a[i], b[i]], false); } else if (q.cls === 'ad') { const a = off(0.55), b = off(-0.55); for (let i = 1; i < n - 1; i += 2) v += poly([a[i], b[i + 1]], false); } else { const a = off(0); for (let i = 2; i < n; i += 3) v += poly([[a[i][0] - 1.1, a[i][1]], [a[i][0] + 1.1, a[i][1]]], false) + poly([[a[i][0], a[i][1] - 1.1], [a[i][0], a[i][1] + 1.1]], false); }
    set(q.key + 'v', v); if (q.key === 'ophiolite') s.pin = mixAt(c, 0.6);
  }
  // ---- surface: rows from back to front, in each row from north to south; neighbours of one tone are one path
  const X = [0], fine = [Math.max(0, xn - 10), Math.min(end, xs + 10)]; while (X[X.length - 1] < end - 0.1) { const x = X[X.length - 1], j = M.jf > 0.02 && x >= JURA[0] - 4 && x < JURA[1] + 2, d = j ? 3.07 : M.R > 0.02 && x >= fine[0] - 0.1 && x < fine[1] ? 3.2 : x > 330 && x < M.xa + 60 && t > 34 ? 7 : t < 46 && t > 2.6 ? 6 : 14; X.push(Math.min(end, x + d)); if (end - X[X.length - 1] < 2) X[X.length - 1] = end; }
  const level = (v) => { const at = [-0.12, 0.1, 0.31, 0.52, 0.7]; if (v <= at[0]) return 0; for (let k = 0; k < 4; k++) if (v < at[k + 1]) return k + (v - at[k]) / (at[k + 1] - at[k]); return 4; };
  const NY = s.run ? 26 : 34, Y = span(0, WIDE * 10, NY), G = Y.map((y) => X.map((x) => ground(M, x, y))), Zt = (g) => Math.max(0, g[1] ?? g[0]), P3 = G.map((r, j) => r.map((g, i) => [X[i] / 10, Y[j] / 10, Q(Zt(g))])), scr = P3.map((r) => r.map(m.S)), r1 = (v) => Math.round(v * 10) / 10; let out = '', dots = '', waves = '';
  // sea and coast are cut along the line where the depth is reached (a cell is clipped, not coloured whole), so that shores and depths run smoothly
  const BANDS = [[0, 'w'], [0.5, 'w w1'], [1.6, 'w w2'], [2.9, 'w w3'], [3.9, 'w w4']], waveAt = new Set(), cutAt = (q, h, L, over) => { const o = []; for (let k = 0; k < 4; k++) { const a = q[k], b = q[(k + 1) % 4], u = (h[k] - L) * over, v = (h[(k + 1) % 4] - L) * over; if (u >= 0) o.push(a); if (u >= 0 !== v >= 0) { const f = u / (u - v); o.push([a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f]); } } return o; };
  for (let j = 0; j < NY; j++) { const band = ['', '', '', '', '']; let shore = '', run = '', kind = null; const flush = () => { if (run) out += typeof kind === 'number' ? `<path style="fill:${ink(kind)};stroke:${ink(kind)}" d="${run}"/>` : `<path class="${kind}" d="${run}"/>`; run = ''; }; let from = -1;
    for (let i = 0; i < X.length - 1; i++) { const g = [G[j][i], G[j][i + 1], G[j + 1][i + 1], G[j + 1][i]], a = P3[j][i], b = P3[j][i + 1], c = P3[j + 1][i + 1], d = P3[j + 1][i], n = m.g.cross(m.g.sub(c, a), m.g.sub(d, b)); if (m.g.dot(n, m.g.V) <= 0) continue;
      const mixed = g.some((q) => q[0] <= 0) && g.every((q) => q[1] === null) && g.every((q) => q[0] < 0.25), wet = g.every((q) => q[0] <= 0), icy = g.filter((q) => q[1] !== null).length > 2, hgt = (g[0][0] + g[2][0]) / 2, tone = m.g.tone(n), shade = m.g.dot(m.g.unit(n), m.g.L), snow = t < 2.6 && hgt > 2.3 && !icy, deep = wet ? -(g[0][0] + g[1][0] + g[2][0] + g[3][0]) / 4 : 0, kd = wet ? (deep < 0.5 ? 'w' : deep < 1.6 ? 'w w1' : deep < 2.9 ? 'w w2' : deep < 3.9 ? 'w w3' : 'w w4') : icy ? 20 + Math.round(Math.max(1.6, level(shade)) * 3) : (snow ? 20 : 0) + Math.round(level(shade) * 3); const q = [scr[j][i], scr[j][i + 1], scr[j + 1][i + 1], scr[j + 1][i]];
      if (wet || mixed) { const dp = g.map((v) => -v[0]), low = Math.min(...dp), high = Math.max(...dp); BANDS.forEach(([L], k) => { if (high <= L) return; if (k + 1 < BANDS.length && low >= BANDS[k + 1][0]) return; const c = low >= L ? q : cutAt(q, dp, L, 1); if (c.length > 2) band[k] += 'M' + c.map((p) => r1(p[0]) + ' ' + r1(p[1])).join('L') + 'Z'; }); if (mixed && !wet) { const c = cutAt(q, dp, 0, -1); if (c.length > 2) shore += 'M' + c.map((p) => r1(p[0]) + ' ' + r1(p[1])).join('L') + 'Z'; } }
      else { if (kd !== kind) { flush(); kind = kd; } run += 'M' + q.map((p) => r1(p[0]) + ' ' + r1(p[1])).join('L') + 'Z'; }
      if (snow && tone > 2 && hash(i, j) < 0.75) dots += dot((q[0][0] + q[2][0]) / 2 + (hash(i, j + 50) - 0.5) * 3, (q[0][1] + q[2][1]) / 2); if (wet && j > 0 && i > 1 && i < X.length - 3 && j % 3 === 1 && hash(Math.round(X[i] / 16), j) < 0.34 && Math.round(X[i] / 16) !== Math.round(X[i - 1] / 16) && !waveAt.has(Math.round(X[i] / 16) - 1 + ':' + j)) { const p = q[0]; waveAt.add(Math.round(X[i] / 16) + ':' + j); waves += `M${r1(p[0])} ${r1(p[1])}q2 -1.4 4 0t4 0`; } }
    flush(); out += band.map((d, k) => (d ? `<path class="${BANDS[k][1]}" d="${d}"/>` : '')).join('') + (shore ? `<path class="g4" d="${shore}"/>` : ''); if (dots) { out += `<path class="st" d="${dots}"/>`; dots = ''; } }
  if (t < 33) { const f = 1 - sm(t, 24, 33); let rv = ''; for (const [y0, dir, bend] of [[26, -1, 3], [71, -1, 8], [48, 1, 5], [88, 1, 12]]) { const a = dir < 0 ? xn + 16 : xs - 14, b = dir < 0 ? 0 : end, L = []; for (let i = 0; i <= 60; i++) { const u = i / 60, x = mix(a, b, u); if (dir < 0 && M.jf > 0.3 && x < JURA[1] + 6) break; const y = clamp(y0 + 26 * (vn(u * 5 + bend, bend) - 0.5) + 5 * Math.sin(u * 13 + bend), 3, 104), g = ground(M, x, y); if (g[0] <= 0) break; if (g[1] !== null) continue; L.push(m.S([x / 10, y / 10, Q(g[0])])); } if (L.length > 2) rv += m.g.path(L); } if (rv) out += `<path class="rv" d="${rv}" opacity="${F(f)}"/>`; }
  if (waves) out += `<path class="wv" d="${waves}"/>`; m.html('relief', out);
  // outline of the top, cut line in front, the cut of the block and the sea in front
  const front = G[NY], cutTop = X.map((x, i) => [x, Zt(front[i])]), rock = X.map((x, i) => [x, front[i][0]]); m.attr('cutshape', 'd', `M0 0L` + cutTop.map(pt).join('L') + `L${F(end / 10)} 0Z`); set('ground', poly(rock, false)); set('sea', rock.some((p) => p[1] < 0) ? poly([...rock.map((p) => [p[0], Math.min(0, p[1])]), [end, 0], [0, 0]]) : ''); set('icecut', front.some((g) => g[1] !== null) ? poly([...cutTop, ...[...rock].reverse()]) : ''); set('edge', `M0 0L` + cutTop.map(pt).join('L') + `L${F(end / 10)} 0Z`);
  m.attr('rim', 'd', m.g.path(scr.map((r) => r[0])) + m.g.path(scr[0]) + m.g.path(scr.map((r) => r[r.length - 1])));
  // south end of the block
  const E = end / 10, e0 = M.la, zz = (z) => F(Q(z)), eTop = Y.map((y, j) => [y / 10, Q(Zt(G[j][X.length - 1]))]), eb = (a, b) => `M0 ${zz(a)}L${WIDE} ${zz(a)}L${WIDE} ${zz(b)}L0 ${zz(b)}Z`; m.attr('endface', 'transform', m.yz(E));
  const surf = `M0 0L${eTop.map((p) => F(p[0]) + ' ' + F(p[1])).join('L')}L${WIDE} 0Z`; set('eall', surf); set('esoft', `M0 0L${WIDE} 0L${WIDE} 14L0 14Z`); set('eframe', `M${WIDE} 0L0 0L0 ${F(eTop[0][1])}`); const tz = Math.min(-0.05, aTop(e0)), cz = Math.min(0, tz + 2.1), mz = aMoho(e0), lz = mix(tz, mz, 0.56); set('esea', t > 9 ? eb(0, Math.min(0, M.flat(end))) : ''); set('ecover', eb(cz, tz)); set('ecrust', eb(tz, mz)); set('elower', eb(lz, mz)); set('emantle', eb(mz, -aL)); let eh = '', ek = ''; for (let i = 0; i < 9; i++) for (let j = 0; j < 3; j++) { const y = (i + (j % 2 ? 0.75 : 0.25)) * (WIDE / 9), z = mix(tz, mz, 0.13 + j * 0.15); eh += `M${F(y - 0.16)} ${F(Q(z) - 0.16)}l.32 .32`; } for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) ek += `M${F((i + (j % 2 ? 0.7 : 0.25)) * (WIDE / 4))} ${zz(-46 - j * 15)}l.7 0`; let es = ''; for (let i = 0; i < 10; i++) for (let j = 0; j < 4; j++) es += `M${F(i * 1.1 + (j % 2) * 0.55 + 0.2)} ${zz(-(DEEP - 5 - j * 11))}l.02 0`; set('esdots', es); set('ehatch', eh); set('emarks', ek);
  // the ringed rock, flags on the surface, runner on the ruler
  const pin = s.pin; if (!pin) m.html('pin', ''); else { const g0 = ground(M, pin[0], WIDE * 10)[0], out1 = pin[1] > g0, z = out1 ? g0 - 0.12 : pin[1], c = m.S([pin[0] / 10, WIDE, Q(z)]), r = 4.4; m.html('pin', `<circle class="pinh" cx="${r1(c[0])}" cy="${r1(c[1])}" r="${r + 1.6}"/><circle class="pin" cx="${r1(c[0])}" cy="${r1(c[1])}" r="${r}"/><circle class="pind" cx="${r1(c[0])}" cy="${r1(c[1])}" r="1.5"/>`); }
  const show = 1 - sm(t, 0.05, 0.5); m.attr('flags', 'opacity', F(show)); m.html('flags', show < 0.02 ? '' : [[-88, 84], [-70, 62], [-34, 96], [-22, 58], [22, 80], [30, 40]].map(([q, y]) => { let best = null; for (let i = -3; i <= 3; i++) { const g = ground(M, xa + q + i * 2, y)[0]; if (!best || g > best[1]) best = [xa + q + i * 2, g]; } const a = m.S([best[0] / 10, y / 10, Q(best[1])]), h = 15; return `<path class="mast" d="M${r1(a[0])} ${r1(a[1])}l0 ${r1(-h)}"/><path class="flag" d="M${r1(a[0])} ${r1(a[1] - h)}l7.5 2.4l-7.5 2.6Z"/>`; }).join(''));
  m.move('runner', [end / 10 - 35, 0, 0]);
}
const mixAt = (c, u) => { const q = u * (c.length - 1), i = Math.min(c.length - 2, Math.floor(q)); return [mix(c[i][0], c[i + 1][0], q - i), mix(c[i][1], c[i + 1][1], q - i)]; }, dot = (x, y) => `M${Math.round(x * 10) / 10} ${Math.round(y * 10) / 10}l.1 0`;
