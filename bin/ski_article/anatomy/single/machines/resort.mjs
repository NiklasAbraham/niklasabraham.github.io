// A ski area on one plate, over 24 hours. What stands still is drawn here, what moves is in resort.live.js, which also holds the shape of the ground.
// The ground is a height field that never hides itself from this camera. So everything on it is painted in bands from the ridge to the front edge (ORD), and by x + y inside a band.
import { H, X1, Y1, VAL, RUN, LINE, GA, WX, TOWERS, CABINS, ropeZ, FANS, LANCES, SEG, CARS, CARPET, POND, shore, ANCHOR, TOWER2, DAY, rnd, noise, rough } from './resort.live.js';

export const TITLE = 'A ski area over 24 hours';
export const LABEL = 'A model of a mountain flank, cut out as one block. A wide run and a steep run come down through forest to a valley station with hotel, garage and car park. A gondola runs up between them on towers. High on the flank a reservoir and a pump house are cut open, and a buried pipe leads from them to snow guns beside the runs. A clock runs through the day: skiers, last run, groomers, snow guns, avalanche control, opening.';
export const HINT = 'Move the clock, or point at a part';
export const KEYS = 'Ski area over 24 hours. Arrow keys name the parts one after the other, Escape ends it.';
export const CAPTION = 'An invented area, not a real one. People, cabins, machines and trees are to the scale of the ruler, but the ground between them is strongly compressed: real runs are far longer and less steep, the mountain is far higher. The hours and the air temperature are assumed for a clear winter day. Cars, skiers and machines move at their own pace, not at that of the clock. In a real area guns run only when the air is cold enough and snow is needed, and after a snowfall groomers go out again before dawn.';
export const USES = [];
const BX = [-2.5, 122.5], BY = [-2.5, 82.5], DIAL = [66, 116, 0.2], DR = 15.5;
export const VIEW = { width: 820, pad: 8, maxHeight: 760, points: [[BX[0], BY[1], -1.8], [BX[1], BY[0], -1.8], [BX[1], BY[1], -2.2], [13, 3, 62], [DIAL[0] + DR * 0.72, DIAL[1] + DR * 0.72, -2]], phone: [-30, -34, 46, 40] };
export const CSS = `
.stl-one .rs-sky{fill:#5d6c8c}.stl-one .rs-star{fill:none;stroke:#fff;stroke-width:1.7px;stroke-linecap:round}
.stl-one .rs-dark{fill:#33466e;stroke:none;pointer-events:none}.stl-one .rs-lamp{fill:#fff;fill-opacity:.62;stroke:none}
.stl-one .rs-ski{fill:none;stroke:#1c2b48;stroke-width:.65px;stroke-linecap:round}
.stl-one .rs-leg,.stl-one .rs-body,.stl-one .rs-pat{fill:none;stroke-linecap:round;stroke-width:1.9px;stroke:#5a6985}.stl-one .rs-body{stroke-width:2.7px;stroke:#1c2b48}.stl-one .rs-pat{stroke-width:3.4px;stroke:#04204b}
.stl-one .rs-head{fill:none;stroke:#1c2b48;stroke-width:2.5px;stroke-linecap:round}
.stl-one .rs-glass{fill:#8d9ab2;stroke:#1c2b48;stroke-width:.5px}.stl-one .rs-tread{fill:none;stroke:#7f8aa0;stroke-width:.5px}
.stl-one .rs-rope{fill:none;stroke:#1c2b48;stroke-width:.8px}
.stl-one .rs-cable{fill:none;stroke:#1c2b48;stroke-width:.9px}.stl-one .rs-lay{fill:none;stroke:#aeb8c8;stroke-width:.9px;stroke-dasharray:1.6 10.4}
.stl-one .rs-heap{fill:#fff;stroke:#7f8aa0;stroke-width:.6px}.stl-one .rs-heapsh{fill:#e3e7ee}.stl-one .rs-dot{fill:none;stroke:#7f8aa0;stroke-width:.9px;stroke-linecap:round}
.stl-one .rs-fog{fill:none;stroke:#5d7096;stroke-width:1.25px;stroke-linecap:round}.stl-one .rs-veil{fill:#8fa3c4;fill-opacity:.2}
.stl-one .rs-ring,.stl-one .rs-flash{fill:none;stroke:#04204b;stroke-width:1.1px;stroke-linecap:round}
.stl-one .rs-bed{fill:#dfe4ec;stroke:none}.stl-one .rs-crown{fill:none;stroke:#1c2b48;stroke-width:.9px}.stl-one .rs-block{fill:#fff;stroke:#5a6985;stroke-width:.6px}.stl-one .rs-puff{fill:#fff;stroke:#5a6985;stroke-width:1.1px}.stl-one .rs-puff2{fill:#fff}.stl-one .rs-curl{fill:none;stroke:#adb5c4;stroke-width:.6px}
.stl-one .rs-water{fill:#a9bbd6;stroke:#1c2b48;stroke-width:.6px}.stl-one .rs-ripple{fill:none;stroke:#fff;stroke-width:.8px}.stl-one .rs-deep{fill:#7f97bd;stroke:#1c2b48;stroke-width:.6px}
.stl-one .rs-wet{fill:none;stroke:#2f5597;stroke-width:1.5px;stroke-dasharray:7 5;stroke-linecap:round}.stl-one .rs-wet2{fill:none;stroke:#4a6a9a;stroke-width:1px;stroke-dasharray:4 3.2;stroke-linecap:round}
.stl-one .rs-co{fill:none;stroke:#b4bdcc;stroke-width:.5px}.stl-one .rs-tr{fill:none;stroke:#9ea8ba;stroke-width:.55px}
.stl-one .rs-run{fill:#fff;stroke:#7f8aa0;stroke-width:.55px}
.stl-one .rs-ta{fill:#d3dae4;stroke:#46536e;stroke-width:.55px;stroke-linejoin:round}.stl-one .rs-tb{fill:#9ca8bd}.stl-one .rs-tw{fill:#fff}.stl-one .rs-tl{fill:none;stroke:#5a6985;stroke-width:.45px}.stl-one .rs-ts{fill:#33466e;fill-opacity:.1}
.stl-one .rs-soil{fill:#d9dee7;stroke:none}.stl-one .rs-snow{fill:#fff;stroke:#1c2b48;stroke-width:.6px}.stl-one .rs-bore{fill:none;stroke:#1c2b48;stroke-width:6px;stroke-linecap:butt;stroke-linejoin:round}.stl-one .rs-bore2{fill:none;stroke:#fff;stroke-width:4.8px;stroke-linejoin:round}
.stl-one .rs-belt{fill:none;stroke:#7f8aa0;stroke-width:4.4px;stroke-dasharray:1 6}
.stl-one[data-machine=resort] .si-ctrl label{flex-basis:70%}.stl-one[data-machine=resort] .si-ctrl{column-gap:.6rem}.stl-one .rs-win{stroke:#5a6985;stroke-width:.45px}.stl-one .rs-beam{fill:#fff;fill-opacity:.6}
@media (max-width:620px){.stl-one[data-machine=resort] .s1-say{min-height:7.8em}.stl-one[data-machine=resort] .si-ctrl{gap:.4rem .5rem}.stl-one[data-machine=resort] .si-ctrl button{padding:.45rem .55rem}}
`;

const range = (n, f) => Array.from({ length: n }, (_, i) => f(i)), r1 = (v) => String(Math.round(v * 10) / 10), TAU = Math.PI * 2, clamp = (v, a, b) => Math.max(a, Math.min(b, v)), mix = (a, b, u) => a + (b - a) * u;

// spruce trees: five shapes, drawn around the foot of the trunk in pixels for a tree of 8 m
const PX = 5.37, TREES = 6;
function tree(i) {
  const h = (7 + rnd(i, 1) * 2.6) * 0.866 * PX, w = (1.55 + rnd(i, 2) * 0.55) * PX * (i === 5 ? 0.75 : 1), n = 6 + (i % 2), L = [], Rt = [], y0 = -h * 0.09, line = [], snow = [];
  for (let k = 0; k < n; k++) { const u = (k + 1) / n, y = -h + (h + y0) * u ** 0.92, q = w * u ** 0.85, a = q * (0.9 + rnd(i * 9 + k, 3) * 0.22), b = q * (0.9 + rnd(i * 9 + k, 4) * 0.22), nx = q * 0.5; L.push([-a, y + rnd(k, i) * 0.8], [-nx, y - 1.1]); Rt.push([b, y + rnd(k, i + 9) * 0.8], [nx, y - 1.1]); if (k < n - 1) line.push([[-a * 0.86, y - 0.3], [-a * 0.3, y + 0.7], [a * 0.1, y - 0.2], [b * 0.45, y + 0.8], [b * 0.85, y - 0.1]]); const yt = y - (h / n) * 0.62; snow.push([[-a * 0.97, y - 0.2], [-a * 0.42, yt + 0.4], [-a * 0.06, yt], [a * 0.02, y - (h / n) * 0.22], [-a * 0.4, y - (h / n) * 0.1]]); }
  L.pop(); Rt.pop(); const P = (p, c) => p.map((v, j) => (j ? 'L' : 'M') + r1(v[0]) + ' ' + r1(v[1])).join('') + (c ? 'Z' : ''), top = [0, -h];
  return `<g id="resort-t${i}" class="stl-one" data-m="resort"><path class="rs-ts" d="${P([[-1, 0.4], [w * 1.4, -2.4], [w * 3, -5.6], [w * 1.9, -1], [w * 0.5, 1.6]], true)}"/><path class="rs-ta" d="${P([[-0.9, y0], [-0.9, 0.5], [0.9, 0.5], [0.9, y0]], true)}${P([top, ...L, [0, y0 + 1.2], ...Rt.reverse()], true)}"/><path class="rs-tb" d="${P([top, [w * 0.06, -h * 0.5], [w * 0.12, y0 + 0.8], ...Rt], true)}"/><path class="rs-tw" d="${snow.map((s) => P(s, true)).join('')}"/><path class="rs-tl" d="${line.map((s) => P(s)).join('')}"/></g>`;
}
export const DEFS = range(TREES, tree).join('');

// lines of equal value on a grid of the ground, as rings (closed at the border) or open lines
const NX = 120, NY = 76;
function trace(F, level, closed) {
  const o = closed ? 1 : 0, W = NX + 1 + 2 * o, D = NY + 1 + 2 * o, val = [], at = (i, j) => [clamp(i - o, 0, NX), clamp(j - o, 0, NY)];
  for (let j = 0; j < D; j++) for (let i = 0; i < W; i++) val.push(closed && (!i || !j || i === W - 1 || j === D - 1) ? -1e9 : F[(j - o) * (NX + 1) + i - o]);
  const link = new Map(), pt = new Map(), cross = (a, b) => { const k = a < b ? a * 1e6 + b : b * 1e6 + a; if (!pt.has(k)) { const p = at(a % W, Math.floor(a / W)), q = at(b % W, Math.floor(b / W)), t = (level - val[a]) / (val[b] - val[a]); pt.set(k, [mix(p[0], q[0], t), mix(p[1], q[1], t)]); } return k; };
  const tri = (a, b, c) => { const e = []; for (const [p, q] of [[a, b], [b, c], [c, a]]) if (val[p] > level !== val[q] > level) e.push(cross(p, q)); if (e.length === 2) for (const [x, y] of [e, [e[1], e[0]]]) (link.get(x) ?? link.set(x, []).get(x)).push(y); };
  for (let j = 0; j < D - 1; j++) for (let i = 0; i < W - 1; i++) { const a = j * W + i; tri(a, a + 1, a + W + 1); tri(a, a + W + 1, a + W); }
  const used = new Set(), out = [], walk = (k) => { const l = [k]; used.add(k); for (let c = k; ;) { const n = link.get(c).find((v) => !used.has(v)); if (n === undefined) break; used.add(n); l.push(n); c = n; } return l.map((v) => pt.get(v)); };
  for (const [k, v] of link) if (v.length === 1 && !used.has(k)) out.push(walk(k)); for (const k of link.keys()) if (!used.has(k)) out.push(walk(k)); return out;
}
function thin(pts, tol) { if (pts.length < 3) return pts; const [a, b] = [pts[0], pts[pts.length - 1]], l = Math.hypot(b[0] - a[0], b[1] - a[1]); let m = 0, at = 0; for (let i = 1; i < pts.length - 1; i++) { const p = pts[i], d = l < 1e-6 ? Math.hypot(p[0] - a[0], p[1] - a[1]) : Math.abs((b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0])) / l; if (d > m) { m = d; at = i; } } return m <= tol ? [a, b] : [...thin(pts.slice(0, at + 1), tol).slice(0, -1), ...thin(pts.slice(at), tol)]; }

export function build(b) {
  const { g, k } = b, G = (x, y, d = 0) => [x, y, H(x, y) + d], flat = (pts, c, tol = 0.25) => g.path(thin(pts.map(b.S), tol), c), field = (fn) => { const F = []; for (let j = 0; j <= NY; j++) for (let i = 0; i <= NX; i++) F.push(fn(i, j)); return F; };
  // an item with a place in the painter's order of its own; what is built inside fn is sorted by depth
  const put = (ord, name, fn, o = {}) => { const it = b.group(name, [ord, 0, 0], fn, o); it.shapes = []; return it; }, draw = (ord, name, svg, o = {}) => b.emit(name, [ord, 0, 0], svg, [], o);
  const ORD = (band, x, y) => band * 100 + (x + y) / 2.5, sh = (t, d) => `<path class="${t > 3 ? 'iso-top' : 'iso-shade'}" data-shade="${t}" d="${d}"/>`, ln = (d, t = 'mid') => `<path class="iso-line" data-tone="${t}" data-free="" d="${d}"/>`;

  // --- sky behind the model: darkens at night
  draw(-5000, 'sky', `<path data-k="sky" class="rs-sky" d="M-400 -400H1400V1400H-400Z"></path><path data-k="stars" class="rs-star" d="${range(46, (i) => { const x = 20 + rnd(i, 90) * 780, y = 12 + rnd(i, 91) * 250, m = 190 - x * 0.02; return x > 330 && x < 560 && y > 40 ? '' : x < 330 && y > 170 - x * 0.35 + 40 ? '' : x > 560 && y > 60 + (x - 560) * 0.7 ? '' : `M${r1(x)} ${r1(y)}h.01`; }).join('')}"></path>`);
  b.base({ x0: BX[0], y0: BY[0], x1: BX[1], y1: BY[1], t: 1.1, foot: 0.7, label: 'machines to scale', labelX: 88, ruler: { from: 2, to: 32, big: 10 } });

  // --- the ground: white paper, tones of light in smooth areas, contour lines, rock on the ridge
  const xs = range(121, (i) => i), ys = range(77, (i) => i), hz = field(H), lit = field((x, y) => { const e = 1.6, n = g.unit([-(H(x + e, y) - H(x - e, y)) / (2 * e), -(H(x, y + e) - H(x, y - e)) / (2 * e), 1]); return -g.dot(n, g.L); });
  const rim = [...ys.map((y) => G(0, y)).reverse(), ...xs.map((x) => G(x, 0)), ...ys.map((y) => G(X1, y)), ...xs.map((x) => G(x, Y1)).reverse()], area = flat(rim, true, 0.12), ring = (F, lv, tol) => trace(F, lv, true).filter((l) => l.length > 9).map((l) => flat(l.map(([x, y]) => G(x, y)), true, tol)).join('');
  const on = (x, y) => RUN.some((r) => x > r.x0 && x < r.x1 + 3 && Math.abs(y - r.c(x)) < r.w(x) + 0.4), flatland = (x, y) => x > 95 || (x > 19 && x < 38 && y > 63) || (x > 42 && x < 54 && y > 67) || (x < 14 && y > 27 && y < 50);
  let cont = '', bold = ''; for (let z = 6; z < 60; z += 2) for (const l of trace(hz, z, false)) { let part = []; const flush = () => { if (part.length > 4) { const d = flat(part.map(([x, y]) => G(x, y)), false, 0.3); if (z % 10) cont += d; else bold += d; } part = []; }; for (const p of l) if (on(...p) || flatland(...p)) flush(); else part.push(p); flush(); }
  let rock = '', rockD = '', stip = []; for (let i = 0; i < 5200; i++) { const x = rnd(i, 100) * 119 + 0.5, y = rnd(i, 101) * 75 + 0.5; if (on(x, y) || flatland(x, y)) continue; const e = 0.6, gx = (H(x + e, y) - H(x - e, y)) / (2 * e), gy = (H(x, y + e) - H(x, y - e)) / (2 * e), s = Math.hypot(gx, gy), z = H(x, y);
    if (y < 11 && s > 0.72 && z > 18 && noise(x / 2.6, y / 2) > -0.25 && !(x > 30 && x < 47 && y > 6)) { const l = 0.5 + rnd(i, 102) * 1.5, w = (rnd(i, 103) - 0.5) * 0.7, p = [G(x, y), G(x - (gx / s) * l * 0.5 + w * 0.4, y - (gy / s) * l * 0.5 + 0), G(x - (gx / s) * l + w * 0.2, y - (gy / s) * l)]; const d = g.path(p.map(b.S)); if (rnd(i, 104) > 0.6) rockD += d; else rock += d; } else if (i % 4 === 0) stip.push(G(x, y)); }
  draw(0, 'ground', `<path class="iso-top" d="${area}"/>` + sh(3, ring(lit, -0.62)) + sh(2, ring(lit, -0.5)) + sh(1, ring(lit, -0.38)) + sh(0, ring(lit, -0.25)) + ln(cont, 'faint') + ln(bold, 'lo') + b.dots(stip, 0.42, 'lo') + ln(rock, 'lo') + ln(rockD, 'mid') + ln(flat(rim.slice(0, 198), false, 0.12), 'hi'), { n: 'ridge' });

  // --- the runs: outline, combed lines, tracks
  RUN.forEach((R, i) => { const st = (u, v) => { const x = mix(R.x0, R.x1, u); return G(x, R.c(x) + v * R.w(x)); }, edge = [...range(70, (j) => st(j / 69, -1)), ...range(9, (j) => { const a = (j / 8 - 0.5) * Math.PI; const x = R.x1 + Math.cos(a) * 2.2; return G(x, R.c(R.x1) + Math.sin(a) * R.w(R.x1)); }), ...range(70, (j) => st(1 - j / 69, 1))];
    let s = `<path class="rs-run" d="${flat(edge, true, 0.1)}"/>`; const n = i ? 12 : 17, tr = i ? 6 : 9, wob = (q, u) => (0.6 * Math.sin(u * (34 + 26 * rnd(q, 31 + i)) + q * 2.1) * (0.35 + 0.5 * rnd(q, 32)) + (rnd(q, 33 + i) - 0.5) * 0.9);
    for (let j = 0; j < SEG; j++) { const a = j / SEG, c = (j + 1) / SEG; s += `<path data-k="co${i}_${j}" class="rs-co" d="${range(n, (q) => { const v = -0.93 + (1.86 * q) / (n - 1); return flat([st(a, v), st((a + c) / 2, v), st(c, v)], false, 0.12); }).join('')}"></path><path data-k="tr${i}_${j}" class="rs-tr" d="${range(tr, (q) => flat(range(6, (e) => { const u = mix(a, c, e / 5); return st(u, clamp(wob(q, u), -0.94, 0.94)); }), false, 0.15)).join('')}"></path>`; }
    draw(20 + i, `run${i}`, s, { n: i ? 'steep' : 'piste' });
    // marker poles along both edges
    draw(24 + i, 'poles', ln(range(15, (j) => [-1, 1].map((v) => { const p = st((j + 0.5) / 15, v * 1.02); return b.poly([p, [p[0], p[1], p[2] + 1.7]]); }).join('')).join(''), 'hi') + b.dots(range(15, (j) => [-1, 1].map((v) => { const p = st((j + 0.5) / 15, v * 1.02); return [p[0], p[1], p[2] + 1.7]; })).flat(), 0.8, 'hi'), { n: i ? 'steep' : 'piste' }); });
  draw(30, 'dark', `<path data-k="dark" class="rs-dark" d="${area}"></path>`);

  cutFaces(b, { draw, put, G, flat, sh, ln, xs, ys });
  water(b, { draw, put, G, flat, ln });
  forest(b, { draw, G, ORD });
  lift(b, { draw, put, G, ln, ORD });
  guns(b, { draw, put, G, ln, ORD });
  high(b, { draw, put, G, ln, ORD });
  valley(b, { draw, put, G, ln, ORD, sh });
  dial(b, { draw, put, ln });

  // --- what moves, each in its band
  const mv = (ord, key, o = {}) => draw(ord, key, b.slot(key), o), fog = (ord, i, n) => draw(ord, `fog${i}`, `<path data-k="veil${i}" class="rs-veil"></path><path data-k="fog${i}" class="rs-fog"></path>`, { n });
  mv(60, 'mound0', { n: 'fan' }); mv(61, 'mound1', { n: 'lance' }); mv(290, 'slab'); mv(300, 'ski0'); mv(302, 'gro0'); fog(305, 0, 'fan'); mv(690, 'ski1'); mv(692, 'gro1'); fog(890, 1, 'lance'); mv(892, 'ski2');
  return { pond: 1, dial: DIAL };
}

// the two cut faces: snow, soil, bent layers of rock
function cutFaces(b, { draw, flat, sh, ln }) {
  const { g } = b, SOIL = 1.1, ROCK = 2.7, fold = (u) => 3.6 * Math.sin(u / 15 + 0.6) + 1.6 * Math.sin(u / 6.1) + u * 0.17;
  const side = (at, U, tone, hole) => { // at(u, z) → point on the face
    const top = (u) => at(u, 1e9)[2], us = range(U + 1, (i) => i), band = (d0, d1) => flat([...us.map((u) => at(u, top(u) - d0)), ...[...us].reverse().map((u) => at(u, top(u) - d1))], true, 0.12), roof = (u) => Math.min(top(u) - ROCK, hole ? hole(u) : 99);
    let s = sh(tone, flat([...us.map((u) => at(u, top(u))), at(U, 0), at(0, 0)], true, 0.12)) + `<path class="rs-soil" d="${band(SOIL, ROCK)}"/>`, bed = '', fill = '', pts = [], fault = '';
    const step = 3.1, z = (q, u) => q * step + fold(u) - 16 + (u > (U > 100 ? 63 : 200) ? -1.7 : 0);
    for (let q = 0; q < 24; q++) { let run = []; const flush = () => { if (run.length > 2) bed += flat(run, false, 0.15); run = []; }; for (let u = 0; u <= U; u += 1) { const v = z(q, u); if (v > 0.25 && v < roof(u) - 0.1 && u !== 63) run.push(at(u, v)); else flush(); } flush();
      const kind = q % 4, ok = (u, v) => u > 0.2 && u < U - 0.2 && v > 0.3 && v < roof(u) - 0.25; if (kind === 1) { for (let r = 1; r < 3; r++) for (let u = 0.6; u < U; u += 1.1) if (rnd(u * 9 + r, q) > 0.35) { const v = z(q, u) + (step * r) / 3; if (ok(u, v) && ok(u + 0.7, v)) fill += b.poly([at(u, v), at(u + 0.6, z(q, u + 0.6) + (step * r) / 3)]); } } else if (kind === 2) { for (let u = 0.9; u < U; u += 0.75) for (let r = 0; r < 2; r++) { const v = z(q, u) + step * (0.15 + 0.7 * rnd(u * 7 + r, q + 50)); if (ok(u, v)) pts.push(at(u, v)); } }
      else if (kind === 3) { for (let u = 1; u < U; u += 2.3) for (let r = 0; r < 2; r++) { const w = u + (r ? 1.15 : 0), v0 = z(q, w) + (step * r) / 2, v1 = z(q, w) + (step * (r + 1)) / 2; if (ok(w, v0) && ok(w, v1)) fill += b.poly([at(w, v0), at(w, v1)]); } let run2 = []; const fl = () => { if (run2.length > 1) fill += flat(run2, false, 0.15); run2 = []; }; for (let u = 0; u <= U; u += 1.5) { const v = z(q, u) + step / 2; if (ok(u, v)) run2.push(at(u, v)); else fl(); } fl(); } }
    if (U > 100) fault = ln(b.poly([at(61.4, 0.2), at(63, 7), at(64.4, roof(64.4))]), 'hi');
    const sd = range(U * 3, (i) => { const u = rnd(i, 70 + U) * U; return at(u, top(u) - SOIL - 0.15 - rnd(i, 71) * (ROCK - SOIL - 0.3)); });
    s += ln(fill, 'lo') + ln(bed, 'mid') + b.dots(pts, 0.4, 'mid') + fault + b.dots(sd, 0.45, 'mid') + ln(flat(us.map((u) => at(u, top(u) - ROCK)), false, 0.12), 'mid') + `<path class="rs-snow" d="${band(0, SOIL)}"/>` + ln(flat([at(0, top(0)), at(0, 0), at(U, 0), at(U, top(U))], false, 0.01), 'hi'); return s; };
  const bowl = (u) => (u > POND.x0 - 1 && u < POND.x1 + 1 ? POND.top - POND.deep - 0.9 - 0 : 99) , pump = (u) => (u > 43 && u < 53 ? 17.6 : 99);
  draw(40, 'cutRight', side((u, z) => [X1, u, Math.min(z, H(X1, u))], Y1, 0), { n: 'rock' });
  draw(41, 'cutLeft', side((u, z) => [u, Y1, Math.min(z, H(u, Y1))], X1, 3, (u) => Math.min(bowl(u), pump(u))), { n: 'rock' });
}

// reservoir, pump house and pipe, all opened by the front cut
function water(b, { draw, put, G, flat, ln }) {
  const { g } = b, Y = Y1, top = POND.top, bot = top - POND.deep, rim = shore(top), low = shore(bot), rows = range(4, (i) => shore(top - (POND.deep * (i + 0.6)) / 4)), [a, c] = [rim[0][0], rim[26][0]], [d, e] = [low[0][0], low[26][0]];
  const deck = shore(top).map(([x, y, z], i) => { const m = (a + c) / 2, q = 1.13; return [m + (x - m) * q, Y - (Y - y) * 1.18, z]; });
  const liner = `<path class="iso-top" d="${b.poly(deck, true)}"/>` + ln(b.poly(deck), 'mid') + `<path class="iso-shade" data-shade="1" d="${b.poly([...rim, [e, Y, bot], [d, Y, bot]], true)}"/>` + `<path class="iso-shade" data-shade="0" d="${b.poly(low, true)}"/>` + ln(rows.map((r) => b.poly(r)).join('') + range(9, (i) => b.poly([rim[1 + i * 3], low[1 + i * 3]])).join(''), 'lo') + ln(b.poly(rim), 'hi');
  const wall = [[a - 0.9, Y, top], [a, Y, top], [d, Y, bot], [e, Y, bot], [c, Y, top], [c + 0.9, Y, top], [e + 0.5, Y, bot - 0.8], [d - 0.5, Y, bot - 0.8]];
  draw(44, 'reservoir', liner + b.slot('pond') + b.slot('pondcut') + `<path class="iso-shade" data-shade="2" d="${b.poly(wall, true)}"/>` + ln(b.poly(wall, true), 'hi') + ln(range(26, (i) => { const u = i / 26, x = mix(d, e, u); return b.poly([[x, Y, bot - 0.8], [x + 0.5, Y, bot]]); }).join(''), 'mid'), { n: 'reservoir' });
  const fence = deck.map(([x, y, z]) => [x, y, z]).filter((_, i) => i % 2 === 0); draw(46, 'fence', ln(fence.map((p) => b.poly([p, [p[0], p[1], p[2] + 1.4]])).join('') + [0.7, 1.4].map((u) => b.poly(fence.map((p) => [p[0], p[1], p[2] + u]))).join(''), 'lo'), { n: 'reservoir' });
  // the main: up under the reservoir and down along the slope, with a riser at every second lance
  const Z = (x) => H(x, Y) - 3.5, down = [[51.5, 17.4], ...range(22, (i) => 53.5 + i * 1.95).map((x) => [x, Math.min(17.2, Z(x))])].map(([x, z]) => [x, Y, Math.max(0.9, z)]), up = [[44.5, 17.4], [42, 17.6], [38, 19.2], [30, 19.6], [22, 20], [18.6, 22], [17, 26], [15.6, H(15.6, Y) - 3.4]].map(([x, z]) => [x, Y, z]), suck = [[34.2, 21.5], [38, 20.9], [41, 20.4], [44.5, 20.4]].map(([x, z]) => [x, Y, z]);
  const main = b.poly(G2(down)) + b.poly(up) + b.poly(suck), riser = LANCES.filter(([x]) => x > 53).map(([x]) => { const z = Math.max(0.9, Math.min(17.2, Z(x))); return b.poly([[x, Y, z + 0.3], [x, Y, H(x, Y) - 0.3]]); }).join('') + b.poly([[15.6, Y, H(15.6, Y) - 3.4], [15.6, Y, H(15.6, Y) - 0.3]]);
  draw(48, 'main', `<path class="rs-bore" d="${main}"/><path class="rs-bore" style="stroke-width:4px" d="${riser}"/><path class="rs-bore2" d="${main}"/><path class="rs-bore2" style="stroke-width:2.8px" d="${riser}"/><path data-k="wet" class="rs-wet" d="${b.poly(suck) + b.poly(up) + b.poly(G2(down)) + riser}"></path>`, { n: 'pipe' });
  // branches under the snow, drawn as dashes on it
  const across = (x) => range(14, (i) => G(x, mix(Y, RUN[0].c(x) - RUN[0].w(x) - 1.2, i / 13), 0)), along = (r, s, x0, x1) => range(24, (i) => { const x = mix(x0, x1, i / 23); return G(x, r.c(x) + s * (r.w(x) + 1.2), 0); });
  draw(28, 'branch', `<path data-k="wet2" class="rs-wet2" d="${flat(across(57), false)}${flat(along(RUN[0], -1, 57, 25), false)}${flat(along(RUN[0], -1, 57, 79), false)}${flat(along(RUN[1], 1, 15.6, 82), false)}${flat([G(15.6, Y), G(15.6, RUN[1].c(15.6) + RUN[1].w(15.6) + 1.2)], false)}${LANCES.filter(([x]) => x > 53 && x !== 57).map(([x, y]) => flat([G(x, Y), G(x, (Y + y) / 2), G(x, y)], false)).join('')}"></path>`, { n: 'pipe' });
  // pump house: roof and side wall stand, the front is taken off
  const x0 = 43.4, x1 = 53, y0 = 69.2, z0 = 16.4, z1 = 23.8, t = 0.4, P = (x, y, z) => [x, y, z], q = (cls, pts) => `<path class="${cls[0] === 't' ? 'iso-top' : 'iso-shade'}" data-shade="${cls}" d="${b.poly(pts, true)}"/>` + ln(b.poly(pts, true), 'mid');
  let s = q('1', [P(x0 + t, y0 + t, z0), P(x1 - t, y0 + t, z0), P(x1 - t, y0 + t, z1), P(x0 + t, y0 + t, z1)]) + q('0', [P(x0 + t, y0 + t, z0), P(x0 + t, Y, z0), P(x0 + t, Y, z1), P(x0 + t, y0 + t, z1)]) + q('t', [P(x0 + t, y0 + t, z0), P(x1 - t, y0 + t, z0), P(x1 - t, Y, z0), P(x0 + t, Y, z0)]);
  s += ln(range(5, (i) => b.poly([P(x0 + t, y0 + t, z0 + 1.2 * i + 1), P(x1 - t, y0 + t, z0 + 1.2 * i + 1)])).join(''), 'lo'); draw(870, 'pumproom', s, { n: 'pump' });
  put(871, 'pumps', () => { for (let i = 0; i < 3; i++) { const x = x0 + 1.9 + i * 2.6, y = 73.8; b.box('bed', x - 0.75, y - 1.7, z0, x + 0.75, y + 1.9, z0 + 0.35, { r: 0, tone: 'lo' }); b.rod('motor', [x, y - 1.5, z0 + 1.1], [x, y + 0.3, z0 + 1.1], 0.62, { seams: range(5, (j) => [0.3 + j * 0.3, 0.62]) }); b.turned('pump', [x, y + 0.4, z0 + 1.1], [0, 1, 0], [[0, 0.3], [0.1, 0.78], [0.8, 0.78], [0.9, 0.35], [1.4, 0.35]], { tone: 'hi' }); b.rod('riser', [x, y + 0.8, z0 + 1.7], [x, y + 0.8, z0 + 3.4], 0.2, {}); } b.rod('header', [x0 + 0.8, 74.4, z0 + 3.6], [x1 - 0.7, 74.4, z0 + 3.6], 0.3, { tone: 'hi' }); }, { n: 'pump' });
  put(872, 'pumpshell', () => { b.box('wall', x1 - t, y0, 19.4, x1, 73, z1, { r: 0, tone: 'hi' }); b.plateX('roof', [[y0 - 0.6, z1], [74, z1 + 0.8], [74, z1 + 1.3], [y0 - 0.6, z1 + 0.5]], x0 - 0.5, x1 + 0.5, { tone: 'hi' }); }, { n: 'pump', over: `<path class="iso-shade" data-shade="2" d="${b.poly([P(x0, Y, z0 - 0.4), P(x1, Y, z0 - 0.4), P(x1, Y, z0), P(x0 + t, Y, z0), P(x0 + t, Y, z1 + 0.05), P(x0, Y, z1 + 0.05)], true)}"/>` + ln(b.poly([P(x0, Y, z0 - 0.4), P(x1, Y, z0 - 0.4), P(x1, Y, z1), P(x1 - t, Y, z1), P(x1 - t, Y, z0), P(x0 + t, Y, z0), P(x0 + t, Y, z1), P(x0, Y, z1)], true), 'hi') });
}
const G2 = (l) => l;

function forest(b, { draw, G, ORD }) {
  const list = []; for (let i = 0; i < 9000 && list.length < 470; i++) {
    const x = rnd(i, 200) * 118 + 1, y = rnd(i, 201) * 73.6 + 1; if (rough(x, y) < 0.72) continue; if (Math.abs(y - LINE) < 5.4 && x > 12) continue;
    const z = H(x, y), up = clamp((z - 26) / 9, 0, 1), e = 1, sl = Math.hypot(H(x + e, y) - H(x - e, y), H(x, y + e) - H(x, y - e)) / 2; if (rnd(i, 202) < up * 1.05 || sl > 1.15 || z > 35) continue;
    if (x > 16 && x < 41 && y > 61) continue; if (x > 41 && x < 55 && y > 66) continue; if (x > 64 && x < 97 && y > 59.5) continue; if (x > 94) continue; if (x > 29 && x < 48 && y < 22) continue;
    if ([...FANS, ...LANCES].some(([a, c]) => Math.hypot(a - x, c - y) < 2.3) || TOWERS.some((t) => Math.hypot(t - x, LINE - y) < 4)) continue; if (noise(x / 8 + 3, y / 8) < -0.62) continue;
    const size = (0.62 + rnd(i, 203) * 0.5) * (1 - 0.42 * up), gap = 1.9 * size + 0.35; if (list.some((t) => Math.hypot(t[0] - x, t[1] - y) < gap)) continue; list.push([x, y, size, i]); }
  for (let i = 0; i < 26; i++) { const x = 96 + rnd(i, 210) * 23, y = 0.8 + rnd(i, 211) * 4.2; if (!list.some((t) => Math.hypot(t[0] - x, t[1] - y) < 1.9)) list.push([x, y, 0.7 + rnd(i, 212) * 0.4, i]); }
  for (const [x, y] of [[101.4, 73], [101.8, 60.5], [119, 57.6], [119, 46.5], [119, 36.6]]) list.push([x, y, 0.8, x * 3 | 0]);
  const band = (x, y) => (y < RUN[0].c(x) ? 1 : y < LINE ? 4 : y < RUN[1].c(x) ? 6 : 7);
  list.sort((p, q) => p[0] + p[1] - q[0] - q[1]); const lots = {}; for (const [x, y, size, i] of list) { const B = x > 95 && y > 30 ? 7 : band(x, y), p = b.S(G(x, y)), u = `<use href="#resort-t${i % TREES}" transform="translate(${r1(p[0])} ${r1(p[1])}) scale(${size.toFixed(2)})"/>`; const o = Math.floor(ORD(B, x, y)); (lots[o] ??= []).push(u); }
  for (const [o, l] of Object.entries(lots)) draw(+o + 0.5, 'trees', l.join(''), { n: 'forest' });
}

// gondola: two stations, towers, rope, cabins
function lift(b, { draw, put, G, ln, ORD }) {
  const line = (y) => b.poly(range(101, (i) => { const x = mix(WX[0], WX[1], i / 100); return [x, y, ropeZ(x)]; }));
  const cab = (key, ord) => { const it = b.moving(key, [ord, 0, 0], [[0, 0, 0]], () => { const pane = (pts) => `<path class="rs-glass" d="${b.poly(pts, true)}"/>`; b.box('body', -1.25, -1.05, -3.75, 1.25, 1.05, -1.45, { r: 0.34, tone: 'hi', extra: pane([[-0.92, 1.05, -2.85], [-0.1, 1.05, -2.85], [-0.1, 1.05, -1.8], [-0.92, 1.05, -1.8]]) + pane([[0.1, 1.05, -2.85], [0.92, 1.05, -2.85], [0.92, 1.05, -1.8], [0.1, 1.05, -1.8]]) + pane([[1.25, 0.7, -2.85], [1.25, -0.7, -2.85], [1.25, -0.7, -1.8], [1.25, 0.7, -1.8]]) + ln(b.seg([[0, 1.05, -3.7], [0, 1.05, -1.55]], [[-0.9, 1.05, -3.2], [0.9, 1.05, -3.2]], [[1.25, 0.7, -3.2], [1.25, -0.7, -3.2]]), 'mid') }); b.box('frame', -0.5, -0.12, -1.45, 0.5, 0.12, -1.28, { r: 0, tone: 'lo' }); b.bar('hang', [0, 0, -1.3], [0, 0, 0.1], 0.2, 0.2, { tone: 'hi' }); b.box('grip', -0.45, -0.16, -0.12, 0.45, 0.16, 0.22, { r: 0, tone: 'hi' }); }, { n: 'gondola' }); it.shapes = []; };
  draw(449, 'ropeF', `<path class="rs-cable" d="${line(LINE - GA)}"/><path data-k="ropeF" class="rs-lay" d="${line(LINE - GA)}"></path>`, { n: 'gondola' }); for (let i = 0; i < CABINS; i++) cab(`cf${i}`, 450 + i * 0.1);
  TOWERS.forEach((x, i) => { const z = H(x, LINE), t = ropeZ(x), sl = (ropeZ(x + 1.6) - ropeZ(x - 1.6)) / 3.2; put(500 + i * 0.1, 'tower', () => { b.box('foot', x - 0.95, LINE - 0.95, z - 0.4, x + 0.95, LINE + 0.95, z + 0.45, { r: 0.1 }); b.turned('mast', [x, LINE, z + 0.45], [0, 0, 1], [[0, 0.62], [(t - z) * 0.5, 0.5], [t - z + 0.2, 0.38]], { tone: 'hi', seams: [[(t - z) * 0.33, 0.54], [(t - z) * 0.66, 0.46]] }); b.box('arm', x - 0.3, LINE - GA - 0.5, t + 0.35, x + 0.3, LINE + GA + 0.5, t + 0.85, { r: 0, tone: 'hi' });
    for (const e of [-1, 1]) { const y = LINE + e * GA; b.bar('beam', [x - 1.7, y, t + 0.2 - sl * 1.7], [x + 1.7, y, t + 0.2 + sl * 1.7], 0.16, 0.22, { tone: 'mid' }); for (const u of [-1.4, -0.85, -0.3, 0.3, 0.85, 1.4]) b.rod('sheave', [x + u, y - 0.1, t - 0.2 + sl * u], [x + u, y + 0.13, t - 0.2 + sl * u], 0.24, { tone: 'mid' }); b.railing('walk', [[x - 1.5, y + e * 0.45], [x + 1.5, y + e * 0.45]], t + 0.55, { h: 0.9, step: 1.5 }); } }, { n: 'tower', over: ln(b.seg([[x + 0.62, LINE + 0.3, z + 0.5], [x + 0.42, LINE + 0.25, t]], [[x + 0.62, LINE - 0.15, z + 0.5], [x + 0.42, LINE - 0.1, t]]) + range(18, (j) => { const u = j / 18, v = z + 0.7 + (t - z - 0.8) * u; return b.poly([[x + 0.62 - 0.2 * u, LINE + 0.3 - 0.05 * u, v], [x + 0.62 - 0.2 * u, LINE - 0.15 + 0.05 * u, v]]); }).join(''), 'mid') }); });
  for (let i = 0; i < CABINS; i++) cab(`cn${i}`, 550 + i * 0.1); draw(548, 'ropeN', `<path class="rs-cable" d="${line(LINE + GA)}"/><path data-k="ropeN" class="rs-lay" d="${line(LINE + GA)}"></path>`, { n: 'gondola' });
  // stations: a platform, a round housing on two columns, the wheel inside
  const station = (xa, xb, z, wx, n, e) => { const y0 = LINE - 4.7, y1 = LINE + 4.7, zt = z + 5.35;
    put(440, 'platform', () => { b.box('floor', xa - 1, y0 - 1, z - 0.3, xb + 1, y1 + 1.2, z + 0.4, { r: 1.2, tone: 'mid' }); }, { n, over: ln(b.poly(range(33, (i) => { const a = (i / 32) * Math.PI - Math.PI / 2; return [wx + e * Math.cos(a) * 1.1, LINE + Math.sin(a) * 1.1, z + 0.42]; })) + b.poly([[xa, LINE + 4.4, z + 0.42], [xb, LINE + 4.4, z + 0.42]]) + b.poly([[xa, LINE - 4.4, z + 0.42], [xb, LINE - 4.4, z + 0.42]]), 'lo') });
    put(501, 'column', () => { for (const x of [mix(xa, xb, 0.27), mix(xa, xb, 0.73)]) b.box('col', x - 0.8, LINE - 0.7, z + 0.4, x + 0.8, LINE + 0.7, zt - 0.1, { r: 0.2, tone: 'hi' }); b.cyl('wheel', wx, LINE, zt - 0.62, zt - 0.3, GA, { tone: 'hi' }); }, { n });
    put(570, 'housing', () => { b.box('hull', xa, y0, zt, xb, y1, zt + 1.7, { r: 2.6, steps: 10, bevel: 0.35, tone: 'hi' }); b.box('snowcap', xa + 0.7, y0 + 0.7, zt + 1.7, xb - 0.7, y1 - 0.7, zt + 2.15, { r: 2.1, steps: 10, bevel: 0.25, tone: 'mid' }); }, { n, over: `<path data-k="win0" class="rs-win" d="${range(5, (i) => { const x = mix(xa + 2.6, xb - 3.6, i / 4); return b.poly([[x, y1, zt + 0.5], [x + 1.1, y1, zt + 0.5], [x + 1.1, y1, zt + 1.15], [x, y1, zt + 1.15]], true); }).join('')}"></path>` + ln(b.poly([[xa + 2.4, y1, zt + 0.25], [xb - 2.4, y1, zt + 0.25]]), 'mid') }); };
  station(97.8, 111.4, VAL, WX[1], 'station', 1); station(2.6, 13.4, 40.4, WX[0], 'top', -1);
}

function guns(b, { draw, put, G, ln, ORD }) {
  const hyd = (x, y, ord) => { const z = H(x, y); put(ord, 'hydrant', () => { b.cyl('post', x, y, z - 0.2, z + 1, 0.22, { tone: 'mid' }); b.cyl('cap', x, y, z + 1, z + 1.25, 0.32, { tone: 'hi' }); }, { n: 'hydrant' }); };
  FANS.forEach(([x, y]) => { const z = H(x, y), o = ORD(2, x, y); hyd(x - 1.9, y - 0.2, o - 0.2); put(o, 'fan', () => { b.box('foot', x - 0.7, y - 0.7, z - 0.4, x + 0.7, y + 0.7, z + 0.25, { r: 0 }); b.cyl('mast', x, y, z + 0.25, z + 2.6, 0.24, { tone: 'hi' }); b.box('cradle', x - 0.95, y - 0.25, z + 2.5, x + 0.95, y + 0.25, z + 2.75, { r: 0 }); b.turned('drum', [x - 0.3, y - 0.85, z + 3.05], [0.25, 0.92, 0.3], [[0, 0.72], [0.35, 0.95], [1.7, 0.95], [2.1, 0.8]], { tone: 'hi', seams: [[0.6, 0.95], [1.5, 0.95]], extra: (F) => `<path class="rs-glass" d="${b.G.circleOf(F, 2.1 * b.s, 0.66 * b.s, b.P, 24)}"/><path class="iso-line" data-tone="faint" d="${range(6, (i) => { const a = (i * TAU) / 6, q = (r) => b.g.S(b.g.at(F, 2.1 * b.s, r * b.s, a)); return b.g.path([q(0.12), q(0.62)]); }).join('')}"/>` }); b.box('panel', x - 1.35, y - 0.3, z + 0.9, x - 0.75, y + 0.3, z + 1.9, { r: 0, tone: 'mid' }); }, { n: 'fan' }); });
  LANCES.forEach(([x, y]) => { const z = H(x, y), o = ORD(7, x, y) + 1; hyd(x + 1.3, y + 0.3, o + 0.3); put(o, 'lance', () => { b.cyl('foot', x, y, z - 0.3, z + 0.3, 0.45, {}); b.cyl('sleeve', x, y, z + 0.3, z + 2.2, 0.2, { tone: 'hi' }); b.rod('pole', [x, y, z + 2], [x + 0.2, y - 1.2, z + 9], 0.11, { tone: 'hi' }); b.rod('head', [x + 0.2, y - 1.2, z + 8.9], [x + 0.23, y - 1.4, z + 9.8], 0.24, { tone: 'hi', seams: [[0.3, 0.24], [0.6, 0.24]] }); b.bar('strut', [x + 0.9, y + 0.2, z], [x + 0.08, y - 0.45, z + 4.6], 0.1, 0.1, {}); }, { n: 'lance' }); });
}

// up at the ridge: avalanche tower, snow fences, cross, weather mast, hut, anchor of the winch
function high(b, { draw, put, G, ln, ORD }) {
  const [x, y] = TOWER2, z = H(x, y); put(250, 'exploder', () => { b.box('foot', x - 0.8, y - 0.8, z - 0.5, x + 0.8, y + 0.8, z + 0.4, { r: 0 }); b.rod('mast', [x, y, z + 0.3], [x, y + 2, z + 7.4], 0.3, { tone: 'hi', seams: [[2.4, 0.3], [4.8, 0.3]] }); b.box('magazine', x - 0.95, y + 1.2, z + 7.2, x + 0.95, y + 3.3, z + 8.8, { r: 0.2, bevel: 0.15, tone: 'hi' }); b.rod('line', [x, y + 2.6, z + 5.6], [x, y + 2.6, z + 7.2], 0.05, {}); b.cyl('charge', x, y + 2.6, z + 4.8, z + 5.7, 0.28, { tone: 'hi' }); b.box('panel', x + 0.95, y + 1.5, z + 7.6, x + 1.05, y + 3, z + 8.6, { r: 0 }); }, { n: 'tower2' });
  let f = '', f2 = ''; for (const [x0, x1, yy] of [[50, 58, 5.4], [52, 60, 8.4]]) for (let q = x0; q < x1; q += 2.1) { const p = (u, h) => { const X = q + u * 1.8; return G(X, yy + 0.3 * h, h); }; f += b.poly([p(0, 0), p(0, 1.9)]) + b.poly([p(1, 0), p(1, 1.9)]); for (const h of [0.4, 0.8, 1.2, 1.6, 1.9]) f2 += b.poly([p(0, h), p(1, h)]); } draw(251, 'fences', ln(f, 'hi') + ln(f2, 'mid'), { n: 'ridge' });
  let top = [0, 0, 0]; for (let i = 6; i < 20; i += 0.5) for (let j = 1; j < 8; j += 0.5) { const p = G(i, j); if (p[2] > top[2]) top = p; } const [tx, ty] = top; put(240, 'cross', () => { b.box('post', tx - 0.12, ty - 0.12, top[2] - 0.3, tx + 0.12, ty + 0.12, top[2] + 3.4, { r: 0, tone: 'hi' }); b.box('beam', tx - 1, ty - 0.1, top[2] + 2.2, tx + 1, ty + 0.1, top[2] + 2.45, { r: 0, tone: 'hi' }); }, { n: 'ridge' });
  gable(b, put, ln, ORD(2, 8, 26) + 5, 'hut', { x0: 4.5, x1: 10.5, y0: 26.5, y1: 31.5, z: H(8, 31), h: 2.5, roof: 1.7, axis: 'x', n: 'hut', wy: [[1, 0.9, 1, 1.1], [3.9, 0.9, 1, 1.1]], door: 2.6 });
  put(ORD(2, 12, 33) + 6, 'sledges', () => { for (const X of [11.6, 12.7]) b.box('sledge', X, 30, H(X, 31) + 0.1, X + 0.65, 32.1, H(X, 31) + 0.45, { r: 0.2, tone: 'hi' }); }, { n: 'hut' });
  const A = ANCHOR; put(640, 'anchor', () => { b.cyl('anchor', A[0], A[1], H(...A) - 0.3, H(...A) + 1.5, 0.3, { tone: 'hi' }); b.cyl('ring', A[0], A[1], H(...A) + 1, H(...A) + 1.2, 0.5, { tone: 'hi' }); }, { n: 'anchor' });
}

// a house with a gable roof under snow. axis = direction of the ridge; wy / wx = windows [along, up, width, height] on the two walls we see
function gable(b, put, ln, ord, name, o) {
  const { x0, x1, y0, y1, z, h, roof, axis, n } = o, ov = o.ov ?? 0.6, t = 0.28, sn = 0.4, X = axis === 'x', a0 = X ? y0 : x0, a1 = X ? y1 : x1, m = (a0 + a1) / 2, sl = roof / ((a1 - a0) / 2), pr = X ? b.plateX : b.plateY, l0 = X ? x0 : y0, l1 = X ? x1 : y1, lit = ['', ''];
  const pane = (pts, i) => { lit[rnd(i, ord) > 0.42 ? 1 : 0] += b.poly(pts, true); }; (o.wy || []).forEach(([u, v, w, q], i) => pane([[x0 + u, y1, z + v], [x0 + u + w, y1, z + v], [x0 + u + w, y1, z + v + q], [x0 + u, y1, z + v + q]], i)); (o.wx || []).forEach(([u, v, w, q], i) => pane([[x1, y1 - u, z + v], [x1, y1 - u - w, z + v], [x1, y1 - u - w, z + v + q], [x1, y1 - u, z + v + q]], i + 40));
  const wins = `<path data-k="win0" class="rs-win" d="${lit[0] || 'M0 0'}"></path><path data-k="win1" class="rs-win" d="${lit[1] || 'M0 0'}"></path>` + (o.door !== undefined ? ln(b.poly([[x0 + o.door, y1, z], [x0 + o.door, y1, z + 2], [x0 + o.door + 0.9, y1, z + 2], [x0 + o.door + 0.9, y1, z]]), 'hi') : '') + (o.extra || '');
  const pts = [[a0, z - 0.4], [a1, z - 0.4], [a1, z + h], [m, z + h + roof], [a0, z + h]];
  put(ord, name, () => pr('walls', pts, l0, l1, { tone: 'hi', extra: wins }), { n }); if (o.mid) o.mid(ord);
  put(ord + 0.2, `${name}roof`, () => { const e0 = a0 - ov, e1 = a1 + ov, zl = z + h - sl * ov, zr = z + h + roof; for (const [d0, d1, tone] of [[0, t, 'hi'], [t, t + sn, 'mid']]) { pr('r', [[e0, zl + d0], [m, zr + d0], [m, zr + d1], [e0, zl + d1]], l0 - ov, l1 + ov, { tone, b: 0 }); pr('r', [[m, zr + d0], [e1, zl + d0], [e1, zl + d1], [m, zr + d1]], l0 - ov, l1 + ov, { tone }); } if (o.chimney) { const [cx, cy] = o.chimney; b.box('chimney', cx - 0.45, cy - 0.45, zr - 1.4, cx + 0.45, cy + 0.45, zr + 1.2, { r: 0, tone: 'hi' }); } }, { n });
}

function valley(b, { draw, put, G, ln, ORD, sh }) {
  const V = VAL, slats = (x0, x1, y, z0, z1, n) => ln(range(n, (i) => { const z = mix(z0, z1, (i + 1) / (n + 1)); return b.poly([[x0, y, z], [x1, y, z]]); }).join(''), 'lo');
  // garage with four gates
  const g0 = 97.5, gates = range(4, (i) => { const x = g0 + 1 + i * 5.3; return `<path class="iso-shade" data-shade="0" d="${b.poly([[x, 18.5, V], [x + 4.4, 18.5, V], [x + 4.4, 18.5, V + 3.9], [x, 18.5, V + 3.9]], true)}"/>` + ln(b.poly([[x, 18.5, V], [x + 4.4, 18.5, V], [x + 4.4, 18.5, V + 3.9], [x, 18.5, V + 3.9]], true), 'hi') + slats(x, x + 4.4, 18.5, V, V + 3.9, 6); }).join('');
  gable(b, put, ln, 260, 'garage', { x0: g0, x1: g0 + 22, y0: 7, y1: 18.5, z: V, h: 4.8, roof: 1.6, axis: 'x', n: 'garage', extra: gates, wx: [[2, 2.6, 1.6, 1], [4.8, 2.6, 1.6, 1], [7.6, 2.6, 1.6, 1]] });
  put(258, 'tank', () => { b.rod('tank', [114, 4.6, V + 1.5], [118.6, 4.6, V + 1.5], 1.1, { seams: [[0.6, 1.1], [4, 1.1]] }); }, { n: 'garage' });
  // hotel: four floors, balconies towards the reader
  const hx = 104, hw = 14, hy = 72.6, fl = 2.7, wins = [], side = []; for (let f = 0; f < 3; f++) { for (let i = 0; i < 5; i++) wins.push([1 + i * 2.65, f * fl + 0.75, 1.35, f ? 1.55 : 1.4]); for (let i = 0; i < 4; i++) side.push([1.3 + i * 2.95, f * fl + 0.85, 1.3, 1.3]); } wins.push([5, 3 * fl + 0.6, 1.3, 1.3], [7.7, 3 * fl + 0.6, 1.3, 1.3]);
  gable(b, put, ln, 780, 'hotel', { x0: hx, x1: hx + hw, y0: 60, y1: hy, z: V, h: 3 * fl, roof: 4.1, ov: 1.3, axis: 'y', n: 'hotel', wy: wins, wx: side, chimney: [hx + 3.6, 64], extra: ln(range(2, (f) => b.poly([[hx + hw, hy, V + fl * (f + 1)], [hx + hw, 60, V + fl * (f + 1)]])).join(''), 'lo'),
    mid: (ord) => put(ord + 0.1, 'balconies', () => { for (let f = 1; f < 3; f++) { const z = V + f * fl; b.box('slab', hx + 0.3, hy, z, hx + hw - 0.3, hy + 1.2, z + 0.16, { r: 0, tone: 'mid', extra: ln(range(28, (i) => { const x = mix(hx + 0.4, hx + hw - 0.4, i / 27); return b.poly([[x, hy + 1.2, z + 0.16], [x, hy + 1.2, z + 1]]); }).join('') + b.poly([[hx + hw - 0.3, hy + 0.6, z + 0.16], [hx + hw - 0.3, hy + 0.6, z + 1]]), 'lo') + ln(b.poly([[hx + 0.3, hy + 1.2, z + 1], [hx + hw - 0.3, hy + 1.2, z + 1], [hx + hw - 0.3, hy, z + 1]]), 'hi') }); } b.box('porch', hx + 5.2, hy, V + 2.35, hx + 8.8, hy + 1.9, V + 2.55, { r: 0, tone: 'hi' }); }, { n: 'hotel' }) });
  // car park
  draw(645, 'lot', ln(range(7, (i) => { const x = 102.6 + i * 2.7; return b.poly([[x, 48.2, V + 0.05], [x, 52.8, V + 0.05]]) + b.poly([[x, 53.4, V + 0.05], [x, 58, V + 0.05]]); }).join(''), 'mid'), { n: 'cars' });
  for (let j = 0; j < CARS; j++) { const x = 103.95 + (j % 6) * 2.7, y = j < 6 ? 50.5 : 55.7, o = ORD(6, x, y) + 20, L = 2, W = 0.9, z = V + 0.35; const it = b.group('car', [o, 0, 0], () => { for (const q of [-1.25, 1.25]) for (const w of [-1, 1]) b.rod('wheel', [x + w * 0.9 - 0.1, y + q, z + 0.02], [x + w * 0.9 + 0.1, y + q, z + 0.02], 0.34, { tone: 'hi' }); b.box('lower', x - W, y - L, z, x + W, y + L, z + 0.62, { r: 0.25, tone: 'hi' }); b.plateX('upper', [[y - 1.6, z + 0.62], [y + 1.05, z + 0.62], [y + 0.5, z + 1.2], [y - 1.4, z + 1.2]], x - W + 0.12, x + W - 0.12, { tone: 'hi', extra: `<path class="rs-glass" d="${b.poly([[x + W - 0.12, y - 1.4, z + 0.7], [x + W - 0.12, y + 0.75, z + 0.7], [x + W - 0.12, y + 0.4, z + 1.12], [x + W - 0.12, y - 1.25, z + 1.12]], true)}${b.poly([[x - W + 0.25, y + 0.97, z + 0.7], [x + W - 0.25, y + 0.97, z + 0.7], [x + W - 0.3, y + 0.55, z + 1.15], [x - W + 0.3, y + 0.55, z + 1.15]], true)}"/>` }); }, { n: 'cars' }); it.shapes = []; it.svg = `<g data-k="car${j}">${''}</g>`.replace('></g>', ` data-fade="">${it.svg}</g>`); }
  draw(330, 'road', ln(b.poly([[115.2, 20.5, V + 0.02], [115.2, 58, V + 0.02]]) + range(12, (i) => b.poly([[117.6, 21 + i * 3.1, V + 0.02], [117.6, 22.6 + i * 3.1, V + 0.02]])).join(''), 'lo'), { n: 'cars' });
  put(ORD(3, 116, 40) + 30, 'bus', () => { const x = 115.6, y = 32.5; for (const q of [2, 8.6]) for (const w of [0, 2.3]) b.rod('wheel', [x + w, y + q, V + 0.5], [x + w + 0.2, y + q, V + 0.5], 0.5, { tone: 'hi' }); const pane = (p) => `<path class="rs-glass" d="${b.poly(p, true)}"/>`, X = x + 2.5; b.box('bus', x, y, V + 0.4, X, y + 11, V + 3.1, { r: 0.35, bevel: 0.15, tone: 'hi', extra: range(6, (i) => pane([[X, y + 0.7 + i * 1.65, V + 1.6], [X, y + 2.1 + i * 1.65, V + 1.6], [X, y + 2.1 + i * 1.65, V + 2.6], [X, y + 0.7 + i * 1.65, V + 2.6]])).join('') + pane([[x + 0.35, y + 11, V + 1.4], [X - 0.35, y + 11, V + 1.4], [X - 0.35, y + 11, V + 2.7], [x + 0.35, y + 11, V + 2.7]]) + ln(b.poly([[X, y + 0.4, V + 1.2], [X, y + 10.6, V + 1.2]]), 'mid') }); }, { n: 'cars' });
  // carpet for beginners
  const [cx0, cx1, cy] = CARPET, cl = range(20, (i) => mix(cx0, cx1, i / 19)); draw(700, 'carpet', `<path class="iso-shade" data-shade="2" d="${b.poly([...cl.map((x) => G(x, cy - 0.6, 0.2)), ...[...cl].reverse().map((x) => G(x, cy + 0.6, 0.2))], true)}"/><path class="iso-shade" data-shade="1" d="${b.poly([...cl.map((x) => G(x, cy + 0.6, 0.2)), ...[...cl].reverse().map((x) => G(x, cy + 0.6, 0))], true)}"/>` + `<path data-k="belt" class="rs-belt" d="${b.poly(cl.map((x) => G(x, cy, 0.2)))}"></path>` + ln(b.poly([...cl.map((x) => G(x, cy - 0.6, 0.2)), ...[...cl].reverse().map((x) => G(x, cy + 0.6, 0.2))], true), 'hi'), { n: 'carpet' });
  for (const [x, w] of [[cx0 - 1.3, 1.4], [cx1, 1.8]]) put(700.5, 'drive', () => { const z = H(x + w / 2, cy); b.box('drive', x, cy - 0.9, z - 0.2, x + w, cy + 0.9, z + 0.8, { r: 0.1, tone: 'hi' }); }, { n: 'carpet' });
  gable(b, put, ln, 706, 'school', { x0: 93, x1: 96.6, y0: 67, y1: 71, z: H(95, 69), h: 2.4, roof: 1.2, ov: 0.5, axis: 'y', n: 'carpet', wy: [[0.5, 0.9, 0.9, 1]], door: 1.9 });
  draw(702, 'pens', ln(range(10, (i) => { const x = 71 + i * 2.2, p = G(x, 73.6); return b.poly([p, [p[0], p[1], p[2] + 1]]); }).join('') + b.poly(range(10, (i) => G(71 + i * 2.2, 73.6, 0.9))), 'mid'), { n: 'carpet' });
  // people in the valley, and one on the plate for scale
  for (const [x, y] of [[101.6, 47.6], [113.4, 33.6], [102.5, 74.2]]) { const it = b.man(x, y, V); it.shapes = []; it.key = b.g.dot(b.w([y > 60 ? 850 : y > 40 ? 646 : 350, 0, 0]), b.g.V); it.n = ''; }
  const it = b.man(36.5, 79.6, 0); it.shapes = []; it.n = ''; it.key = b.g.dot(b.w([895, 0, 0]), b.g.V);
}

// the clock: a round plate beside the model, one turn is a day
function dial(b, { draw, put, ln }) {
  const [cx, cy, z] = DIAL, at = (r, h) => { const a = (h / 24) * TAU + TAU / 8 + Math.PI; return [cx + Math.cos(a) * r, cy + Math.sin(a) * r, z + 0.01]; }, arc = (r, a, c) => range(Math.max(3, Math.ceil(Math.abs(c - a) * 3)) + 1, (i, n = Math.max(3, Math.ceil(Math.abs(c - a) * 3))) => at(r, a + ((c - a) * i) / n)), band = (r0, r1, a, c) => b.poly([...arc(r1, a, c), ...arc(r0, c, a)], true);
  const [g0, g1] = [DAY.groom[0], DAY.winch[1]]; let s = '';
  s += `<path style="fill:#dfe4ed" d="${band(0, 5.6, 17.3, 31.2)}"/>` + ln(b.poly(arc(5.6, 0, 24), true), 'mid');
  s += ln(range(96, (i) => (i % 4 || !(i % 24) ? '' : b.poly([at(14.8, i / 4), at(i % 12 ? 14.2 : 13.6, i / 4)]))).join('') + b.poly(arc(14.8, 0, 24), true), 'mid') + ln([11.4, 9.3, 7.2].map((r) => b.poly(arc(r, 0, 24), true)).join(''), 'faint');
  const job = (n, r, a, c, cls, hatch) => `<g data-n="${n}"><path style="fill:${cls}" class="ln" d="${band(r - 0.85, r + 0.85, a, c)}"/>${hatch || ''}</g>`;
  s += job('gondola', 11.4, ...DAY.lifts, '#ffffff', ln(range(32, (i) => b.poly([at(10.8, 8.62 + i * 0.25), at(12, 8.62 + i * 0.25)])).join(''), 'lo')) + job('groomer', 9.3, g0, g1, '#c3ccda', ln([8.9, 9.3, 9.7].map((r) => b.poly(arc(r, g0 + 0.1, g1 - 0.1))).join(''), 'hi')) + job('lance', 7.2, DAY.guns[0], 24 + DAY.guns[1], '#eceff4', b.dots(range(150, (i) => at(6.5 + rnd(i, 301) * 1.4, 20.1 + rnd(i, 302) * 9.8)), 0.6, 'hi')) + job('slab', 9.3, ...DAY.blast, '#04204b') + job('patrol', 9.3, ...DAY.check, '#7f8aa0') + job('patrol', 9.3, ...DAY.sweep.map((v, i) => v - i * 0.12), '#7f8aa0');
  put(894, 'dialplate', () => { b.cyl('foot', cx, cy, -1.8, -1.2, DR - 2, { tone: 'lo' }); b.cyl('plate', cx, cy, -1.2, z, DR, { tone: 'mid' }); }, { n: 'dial', over: s + [0, 6, 12, 18].map((h) => { const p = at(13.6, h); return b.text(p[0] - (h > 9 ? 1.5 : 0.8), p[1] + 0.85, z, String(h), 9.6, { tone: 'hi' }); }).join('') });
  draw(896, 'hand', `<path data-k="hand" class="ln" style="fill:#04204b" d=""></path><path class="ln" style="fill:#fff" d="${b.poly(range(20, (i) => [cx + Math.cos((i * TAU) / 20) * 0.7, cy + Math.sin((i * TAU) / 20) * 0.7, z + 0.35]), true)}"/>`, { n: 'dial' });
}
