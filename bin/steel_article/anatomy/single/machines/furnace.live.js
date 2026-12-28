// Blast furnace: what moves and what is said. Used by the build (first picture) and by the page. Heights and radii in metres, faces in (radius, height).
export const FLOOR = 5, NOZ = 10, SURF = 35.4, D0 = -20, D1 = 110, DECK = 5.6, RING = 12.4, RZ = 14, THROAT = 5.5;
export const IN = [[5, 7.5], [10.9, 7.5], [15, 8.5], [17, 8.5], [35, 5.5], [38, 5.5]], OUT = [[1.6, 9.3], [11.2, 9.3], [15.2, 9.9], [17.2, 9.9], [35.2, 6.7], [38, 6.7]];
export const DOME = [[38, 6.7], [39.4, 6.3], [41.4, 3.2], [42.2, 2], [43.2, 2]];
const lin = (T, z) => { if (z <= T[0][0]) return T[0][1]; for (let i = 1; i < T.length; i++) if (z <= T[i][0]) { const a = T[i - 1], c = T[i]; return a[1] + ((c[1] - a[1]) * (z - a[0])) / (c[0] - a[0] || 1); } return T[T.length - 1][1]; };
export const rIn = (z) => lin(IN, z), rOut = (z) => lin(OUT, z);
// the softening zone: a hat, high in the middle, low at the wall
export const ctop = (r) => 16.6 + 8.6 * Math.pow(1 - Math.min(1, r / 8.5), 1.15), cbot = (r) => ctop(r) - 2.9 + (0.5 * r) / 8.5;
export const surf = (r) => SURF - 1.5 * Math.pow(1 - r / THROAT, 1.2);
// trough, iron runner, slag runner on the cast-house floor (x, y)
export const IRON = [[9.95, -3.62], [14.6, -5.3], [16.4, -3.4], [16.4, 2.4], [18.7, 4]], SLAG = [[13.1, -4.76], [14.6, -8.2], [18.7, -9.6]];
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), mix = (a, b, u) => a + (b - a) * u, f2 = (v) => Math.round(v * 100) / 100, fmt = (v) => Math.round(v).toLocaleString('en-US');
const BULK = { coke: 500, ore: 1800 }, MELT = { iron: 7200, slag: 2300 }, POOL = 1.3; // kg per m3: BULK for the drawing only, MELT from the notes, see NOTES.md; POOL: height of the iron
const pathOf = (pts, z = true) => pts.map(([r, h], i) => (i ? 'L' : 'M') + f2(r) + ' ' + f2(h)).join('') + (z ? 'Z' : '');
// volume above a height (r squared times dz): layers keep their volume, so they get thinner where the furnace is wide
const N = 240, ZT = Array.from({ length: N + 1 }, (_, i) => SURF - (i / N) * (SURF - 12)), VT = [0]; for (let i = 1; i <= N; i++) { const r = rIn((ZT[i] + ZT[i - 1]) / 2); VT.push(VT[i - 1] + r * r * (ZT[i - 1] - ZT[i])); }
const zAt = (v) => { if (v <= 0) return SURF; if (v >= VT[N]) return ZT[N]; let a = 0, b = N; while (b - a > 1) { const m = (a + b) >> 1; if (VT[m] <= v) a = m; else b = m; } return mix(ZT[a], ZT[b], (v - VT[a]) / (VT[b] - VT[a])); };
const PAIR = THROAT * THROAT * 2.9;
// heaps on the plate: [x, kg per tonne of iron, kg per m3, five tones], true to the scale of the furnace
export const TRAY = { x0: -28.6, x1: -15.2, y: 9.6 };
const COLD = { ore: ['#b9c1ce', '#c3cad6', '#ced4de', '#d9dee6', '#e6e9ef'], coke: ['#76819a', '#818c9f', '#8c96a8', '#97a1b2', '#a3adbd'], coal: ['#4b566c', '#566178', '#616c84', '#6c778e', '#77829a'], slag: ['#d3d9e3', '#dde2ea', '#e6eaf1', '#eef1f6', '#f7f9fb'] };
function heap(m, x, vol, col) { // cone at an angle of repose of 37 degrees
  if (vol < 1e-4) return ''; const g = m.g, r = Math.cbrt((3 * vol) / (Math.PI * 0.7536)), h = 0.7536 * r, z = 0.22, y = TRAY.y, V = g.V, a0 = Math.atan2(V[1], V[0]), H = Math.hypot(V[0], V[1]), q = Math.acos(Math.max(-1, (-r * V[2]) / (h * H))), n = 14, tip = [x, y, z + h], at = (t) => [x + Math.cos(t) * r, y + Math.sin(t) * r, z], P = Array.from({ length: n + 1 }, (_, i) => a0 - q + (2 * q * i) / n);
  const tones = ['', '', '', '', '']; for (let i = 0; i < n; i++) { const t = (P[i] + P[i + 1]) / 2; tones[g.tone([Math.cos(t) * h, Math.sin(t) * h, r])] += m.poly([tip, at(P[i]), at(P[i + 1])], true); }
  let lump = ''; for (let i = 0; i < 16; i++) { const t = a0 - q * 0.8 + 1.6 * q * ((i * 0.618) % 1), k = 0.25 + 0.68 * ((i * 0.377) % 1), p = m.S([x + Math.cos(t) * r * k, y + Math.sin(t) * r * k, z + h * (1 - k)]); lump += `M${f2(p[0] - 0.7)} ${f2(p[1])}l.8 -.7l.7 .8`; }
  return tones.map((d, i) => (d ? `<path d="${d}" fill="${col[i]}" stroke="${col[i]}" stroke-width=".4"/>` : '')).join('') + `<path class="iso-line" data-tone="mid" data-free="" d="${lump}${m.poly([tip, ...P.map(at)], true)}"/>`;
}

export const CONTROLS = [
  { type: 'range', key: 'grade', label: 'iron in the ore', min: 56, max: 67, step: 0.5, value: 62 },
  { type: 'range', key: 'blast', label: 'hot blast', min: 850, max: 1300, step: 10, value: 1200 },
  { type: 'range', key: 'coal', label: 'coal dust blown in', min: 0, max: 250, step: 5, value: 150 },
];
export const format = (key, v) => (key === 'grade' ? `${v.toFixed(1)} %` : key === 'blast' ? `${fmt(v)} °C` : `${fmt(v)} kg`);
export const PARTS = {
  skip: ['Skip', 'a wagon on a rope that carries ore and coke to the top in turns'],
  bridge: ['Skip bridge', 'two skips run on it, one up while the other comes down'],
  hopper: ['Hoppers', 'one is filled while the other empties, so that the gas stays in'],
  chute: ['Rotating chute', 'lays ore and coke in rings'],
  uptake: ['Gas pipes', 'the gas leaves at 100 to 150 °C and can still be burnt, so the works heats itself with it'],
  catcher: ['Dust catcher', 'the first step in cleaning the gas'],
  layers: ['Layers of ore (light) and coke (dark)', 'they sink for five to eight hours, the gas rises through them in seconds'],
  soft: ['Softening zone', 'the ore goes soft and melts, the coke stays solid and leaves slits for the gas'],
  drip: ['Glowing coke', 'iron and slag trickle down through it, and the iron takes up carbon'],
  cave: ['Cave in front of the nozzle', 'the blast burns coke and coal here at over 2,000 °C'],
  nozzle: ['Nozzle', 'hot air at 200 metres a second or more, coal dust through a thin lance, and a peephole at the back'],
  ring: ['Ring main', 'feeds all the nozzles. Drawn in the colour of the air inside it, the real pipe is grey'],
  main: ['Hot blast main', 'brings the air from the hot stoves, its cut end shows the brick lining inside'],
  wall: ['Brick lining', 'when it is worn, after 15 to 25 years, the furnace is emptied and rebuilt'],
  plate: ['Cooling plates', 'copper with water inside, they reach 40 to 50 centimetres into the wall'],
  shell: ['Steel shell', 'holds the bricks and keeps the gas in'],
  slag: ['Slag', 'molten rock with lime. It is lighter than iron and floats on it'],
  iron: ['Liquid iron', 'about 1,500 °C and full of carbon from the coke'],
  tap: ['Tap hole', 'drilled open for one to four hours, then plugged with clay again'],
  gun: ['Clay gun', 'swings in and rams a fresh plug into the hole'],
  runner: ['Iron runner', 'a lined channel to the wagon'],
  skimmer: ['Skimmer', 'a wall across the channel: the slag stays above, the iron passes underneath'],
  slagrun: ['Slag runner', 'the wider the stream, the more slag'],
  wagon: ['Torpedo wagon', 'a steel cigar lined with brick, up to 300 tonnes of iron'],
  pot: ['Slag pot', 'carries the slag away. Slag for cement is shattered by water jets instead, dried and ground'],
  deck: ['Cast-house floor', 'its roof is left out'],
  walk: ['Platforms', 'for work on the shell'],
  heaps: ['What one tonne of iron takes', 'ore, coke, coal dust, then what comes out: slag and the iron itself, all as big as they are beside this furnace'],
  person: ['A person', '1.75 m tall, for scale'],
};

export function init(args, phys) { const v = Object.fromEntries(CONTROLS.map((c) => [c.key, c.value])); return { set: { ...v }, now: { ...v }, phys, run: 3, sunk: 40, choke: 0, slag: 0, coke: 0 }; }
export function step(s, dt, jump) {
  const e = jump ? 1 : 1 - Math.exp(-dt / 0.22); for (const c in s.set) { s.now[c] += (s.set[c] - s.now[c]) * e; if (Math.abs(s.now[c] - s.set[c]) < 1e-3) s.now[c] = s.set[c]; }
  s.r = s.phys.furnace(s.now); s.end = s.phys.furnace(s.set); s.choke += ((s.end.ok ? 0 : 1) - s.choke) * (jump ? 1 : 1 - Math.exp(-dt / 0.5));
  s.run += dt; s.sunk += dt * 24 * (1 - 0.88 * s.choke);
}
export function read(s) {
  const r = s.end, day = 10000, t = (v) => ((v * day) / 1e6).toFixed(1);
  return { of: 'For one tonne of hot metal', cells: [['ore', `${fmt(r.ore)} kg`], ['coke', `${fmt(r.coke)} kg`], ['coal dust', `${fmt(r.coal)} kg`], ['slag', `${fmt(r.slag)} kg`], ['CO₂, once the gas is burnt', `${fmt(r.co2)} kg`]],
    status: r.ok ? 'iron runs out at about 1,500 °C' : 'too little coke, the pile closes up',
    say: r.ok ? `A furnace that makes 10,000 tonnes a day would need <b>${t(r.ore)} thousand tonnes of ore and ${t(r.fuel)} thousand tonnes of coke and coal every day</b>, and it would leave behind ${t(r.slag)} thousand tonnes of slag.` : `<b>Too little coke.</b> With ${fmt(r.coke)} kg per tonne the pile inside would lose the grid of solid lumps through which gas rises and iron drips. The best furnaces need 270 to 300 kg.` };
}

// one ore layer between two volumes, cut off where it has melted (below cbot)
function band(va, vb, k, s) {
  const M = 12, curve = (v, q) => { const zw = zAt(v), R = rIn(zw), dip = 0.8 + 0.7 * clamp((zw - 16) / 19), out = []; for (let j = 0; j <= M; j++) { const u = j / M, r = u * R, sag = s.choke * 0.34 * Math.sin(r * 2.3 + k * 2.1 + q) * clamp((33 - zw) / 6); out.push([r, Math.min(surf(Math.min(r, THROAT)), zw - dip * Math.pow(1 - u, 1.2) + sag)]); } return out; };
  const trim = (c) => { const o = []; for (let j = 0; j < c.length; j++) { const d = c[j][1] - cbot(c[j][0]); if (d > 0) { if (!o.length && j) { const p = c[j - 1], e = p[1] - cbot(p[0]), u = e / (e - d); o.push([mix(p[0], c[j][0], u), mix(p[1], c[j][1], u)]); } o.push(c[j]); } } return o; };
  const a = trim(curve(va, 0)), b = trim(curve(vb, 1.4)); if (a.length < 2) return ''; if (b.length < 2) { const R = a[a.length - 1][0]; b.length = 0; b.push([R, Math.max(cbot(R), a[a.length - 1][1] - 0.1)]); }
  const wall = []; const za = a[a.length - 1][1], zb = b[b.length - 1][1]; for (const z of [35, 17, 15]) if (z < za && z > zb) wall.push([rIn(z), z]);
  return pathOf([...a, ...wall, ...b.reverse()]);
}
const lane = (pts) => { const seg = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1])), tot = seg.reduce((a, b) => a + b, 0); return { tot, at: (l) => { let i = 0, d = clamp(l, 0, tot); while (i < seg.length - 1 && d > seg[i]) d -= seg[i++]; const u = d / seg[i]; return [mix(pts[i][0], pts[i + 1][0], u), mix(pts[i][1], pts[i + 1][1], u)]; } }; };
export function ribbon(m, pts, hw, z) { const L = [], R = []; pts.forEach((p, i) => { const a = pts[Math.max(0, i - 1)], c = pts[Math.min(pts.length - 1, i + 1)], l = Math.hypot(c[0] - a[0], c[1] - a[1]) || 1, nx = -(c[1] - a[1]) / l, ny = (c[0] - a[0]) / l; L.push([p[0] + nx * hw, p[1] + ny * hw, z]); R.unshift([p[0] - nx * hw, p[1] - ny * hw, z]); }); return m.poly([...L, ...R], true); }
const LI = lane(IRON), LS = lane(SLAG);

export function draw(m, s) {
  const r = s.r, T = s.now.blast, h = m.heat(1500), hot = m.heat(1650), on = 1 - s.choke;
  // blast pipes take the colour of the air inside
  const b = m.heatTones(T), bh = m.heat(T); m.attr('root', 'style', `--b0:${b.shade[0]};--b1:${b.shade[1]};--b2:${b.shade[2]};--b3:${b.shade[3]};--bt:${b.top};--be:${b.edge};--bf:${bh.fill}`);
  // layers: share of coke by volume
  const vc = r.coke / BULK.coke, vo = r.ore / BULK.ore, share = vo / (vo + vc), ph = s.sunk % PAIR, n0 = Math.floor(s.sunk / PAIR); let d = '';
  for (let k = -1; k < 26; k++) { const va = ph + k * PAIR, vb = va + PAIR * share; if (vb <= 0) continue; if (zAt(va) < 15.3) break; d += band(Math.max(0, va), vb, n0 - k, s); }
  m.attr('oreclip', 'd', d); m.attr('oreline', 'd', d); m.attr('oreline2', 'd', d);
  // hearth: slag floats on iron, heights in the ratio of their volumes
  const zi = FLOOR + POOL, hs = (POOL * (r.slag / MELT.slag)) / (1000 / MELT.iron), zs = zi + hs, wob = 0.05 * Math.sin(s.run * 1.3), top = (z, a) => [[0, z + a], [2.5, z - a], [5, z + a], [7.5, z - a * 0.5]];
  m.attr('ironfill', 'd', pathOf([[0, FLOOR], [7.5, FLOOR], ...top(zi, wob * 0.5).reverse()])); m.attr('slagfill', 'd', pathOf([...top(zi, wob * 0.5), ...top(zs, wob).reverse()]));
  let bub = ''; for (let i = 0; i < 9; i++) { const v = (s.run * 0.22 + i * 0.31) % 1, x = 0.5 + ((i * 0.618) % 1) * 6.6; bub += m.disc(f2(x), f2(mix(zi + 0.12, zs - 0.12, v)), 0.09 + 0.05 * (i % 3)); } m.attr('bubbles', 'd', bub);
  // drops of iron and slag through the glowing coke
  let dr = ''; const cnt = Math.round(15 * (0.15 + 0.85 * on)); for (let i = 0; i < cnt; i++) { const v = (s.run * (0.3 + 0.05 * (i % 3)) + i * 0.377) % 1, x = 0.4 + ((i * 0.618) % 1) * 6.8, z0 = cbot(x) - 0.2, z = mix(z0, zs + 0.45, v * v * 0.4 + v * 0.6), l = 0.35 + 0.35 * v; if (x > 5 && z < NOZ + 1.2 && z > NOZ - 1.2) continue; dr += `M${f2(x)} ${f2(z)}v${f2(-l)}`; } m.attr('drops', 'd', dr);
  // cave: breathes with the blast, lumps whirl in it
  const br = (1 + 0.05 * Math.sin(s.run * 11) + 0.03 * Math.sin(s.run * 17.3)) * (1 - 0.3 * s.choke), cr = [7.15 - 1.05 * br, NOZ + 0.12], el = (k) => pathOf(Array.from({ length: 20 }, (_, i) => { const t = (i / 20) * Math.PI * 2; return [Math.min(7.35, cr[0] + Math.cos(t) * 1.12 * k * br), cr[1] + Math.sin(t) * (0.86 + 0.12 * Math.cos(t)) * k * br]; }));
  m.attr('glow', 'd', el(1.42)); m.attr('cave', 'd', el(1)); let wl = ''; for (let i = 0; i < 9; i++) { const t = -s.run * 3.3 - i * 0.7 - 0.25 * Math.sin(s.run + i), q = 0.52 + 0.3 * ((i * 0.618) % 1), x = cr[0] + Math.cos(t) * 1.05 * q * br, z = cr[1] + Math.sin(t) * 0.8 * q * br, a = 0.1 + 0.04 * (i % 3); wl += pathOf([[x - a, z], [x, z + a], [x + a, z + 0.02], [x + 0.02, z - a]]); } m.attr('whirl', 'd', wl);
  // gas: moving dashes, they thin out when the pile closes
  m.attr('gas', 'stroke-dashoffset', f2(-s.run * 16)); m.attr('gas', 'opacity', f2(0.12 + 0.5 * on));
  // coal dust: one grain in the picture for every 12 kg
  const g = s.now.coal / 12; let co = ''; for (let i = 0; i < 21; i++) { const a = clamp(g - i); if (a < 0.05) continue; const v = (s.run * 1.5 + i * 0.381) % 1, j = ((i * 0.733) % 1) - 0.5, p = v < 0.3 ? [mix(10.5, 9.35, v / 0.3), mix(11.35, NOZ + 0.16, v / 0.3) + j * 0.05] : [mix(9.35, 5.9, (v - 0.3) / 0.7), NOZ + 0.1 + j * mix(0.1, 0.62, (v - 0.3) / 0.7)]; co += m.disc(f2(p[0]), f2(p[1]), f2(0.085 * a)); } m.attr('coal', 'd', co); m.attr('coal2', 'd', co);
  // air in the cut pipes: short bright dashes
  m.attr('air', 'stroke-dashoffset', f2(-s.run * 30)); m.attr('air2', 'stroke-dashoffset', f2(-s.run * 30));
  // skips: one up while the other comes down, ore in one, coke in the other
  const { foot, u: ax, up, len } = m.args, v = (s.run * 0.085) % 2, w = v < 1 ? v : 2 - v, e = w * w * (3 - 2 * w), G = m.g;
  [e, 1 - e].forEach((q, k) => { const o = 1.6 + q * (len - 6.6), y = k ? 0.82 : -0.82, at = (dd, dy, hh) => G.add(G.add(foot, G.mul(ax, o + dd)), G.add([0, y + dy, 0], G.mul(up, hh))), c = [[0, 1.2], [3, 1.2], [3, 2.25], [0, 2.6]], f = c.map(([dd, hh]) => at(dd, 0.62, hh)), bk = c.map(([dd, hh]) => at(dd, -0.62, hh)); m.html(`skip${k}`, `<path class="iso-shade" data-shade="0" d="${m.poly([f[1], bk[1], bk[2], f[2]], true)}"/><path class="iso-shade" data-shade="3" d="${m.poly(f, true)}"/><path style="fill:${k ? '#8f99ab' : '#dfe3ea'}" d="${m.poly([f[3], f[2], bk[2], bk[3]], true)}"/><path class="iso-line" data-tone="hi" d="${m.poly(f, true)}${m.poly([f[1], bk[1], bk[2], bk[3], f[3]])}${m.poly([f[2], bk[2]])}"/>`); });
  // chute at the top
  const th = s.run * 1.1, dir = [Math.cos(th), Math.sin(th)], sd = [-dir[1], dir[0]], cp = (l, y, z) => [dir[0] * l + sd[0] * y, dir[1] * l + sd[1] * y, z], tip = 2.5, ch = [cp(0.1, -0.42, 42), cp(tip, -0.42, 38.5), cp(tip, 0.42, 38.5), cp(0.1, 0.42, 42)]; let gr = ''; for (let i = 0; i < 9; i++) { const q = (s.run * 1.6 + i / 9) % 1, l = tip + 1.5 * q, p = m.S(cp(l, (((i * 0.618) % 1) - 0.5) * 0.7, mix(38.5, surf(Math.min(l, 5)) + 0.2, q * q))); gr += `M${f2(p[0] - 0.8)} ${f2(p[1])}h1.6`; }
  m.html('chute', `<path class="iso-fill" d="${m.poly(ch, true)}"/><path class="iso-shade" data-shade="1" d="${m.poly(ch, true)}"/><path class="iso-line" data-tone="hi" d="${m.poly(ch, true)}"/><path d="${gr}" style="fill:none;stroke:#33415e;stroke-width:1.5px;stroke-linecap:round"/>`);
  // one tonne's worth of everything, true to scale
  m.html('heaps', heap(m, -26.9, r.ore / BULK.ore, COLD.ore) + heap(m, -24.1, r.coke / BULK.coke, COLD.coke) + heap(m, -21.5, r.coal / 600, COLD.coal) + heap(m, -19, r.slag / MELT.slag, COLD.slag));
  // cast house: jet, iron and slag in their runners, marks that travel with them
  const fl = 1 - 0.55 * s.choke, sw = 0.16 + 0.5 * clamp(r.slag / 650), marks = (L, sp, n) => { let q = ''; for (let i = 0; i < n; i++) { const l = ((i / n + (s.run * sp) / L.tot) % 1) * (L.tot - 0.7), a = L.at(l), c = L.at(l + 0.55); q += m.poly([[...a, DECK + 0.06], [...c, DECK + 0.06]]); } return q; };
  m.html('ironrun', `<path d="${ribbon(m, IRON, 0.5 * fl, DECK + 0.05)}" style="fill:${h.fill};stroke:${h.edge}" class="hl"/><path d="${marks(LI, 3.2, 12)}" class="hl" style="fill:none;stroke:${hot.core};stroke-width:1.3px"/>`);
  m.html('slagflow', `<path d="${ribbon(m, SLAG, sw, DECK + 0.05)}" style="fill:${h.core};stroke:${h.edge}" class="hl"/><path d="${marks(LS, 1.8, 5)}" class="hl" style="fill:none;stroke:#fff;stroke-width:1.1px"/>`);
  const c = Math.cos((D0 * Math.PI) / 180), q = Math.sin((D0 * Math.PI) / 180), P = (rr, z, o = 0) => [c * rr - q * o, q * rr + c * o, z], jt = 0.05 * Math.sin(s.run * 19), jw = 0.17 * fl; m.attr('jet', 'd', m.poly([P(9.25, 6.5 + jw), P(10.1, 6.42 + jw + jt), P(10.9, 5.95 + jt), P(11.2, 5.66), P(10.5, 5.66), P(10, 6.1 - jw), P(9.25, 6.42 - jw)], true)); m.attr('jet', 'style', `fill:${hot.core};stroke:${h.edge}`);
  const pour = (n, [x, y], z1, ww, col) => { const k = 0.05 * Math.sin(s.run * 15 + x); m.attr(n, 'd', m.poly([[x, y - ww, DECK], [x, y + ww, DECK], [x + 0.95 + k, y + ww * 0.8, DECK - 0.5], [x + 1.5, y + ww * 0.6, z1], [x + 1.5, y - ww * 0.6, z1], [x + 0.95 + k, y - ww * 0.8, DECK - 0.5]], true)); m.attr(n, 'style', `fill:${col};stroke:${h.edge}`); };
  pour('ironfall', IRON[IRON.length - 1], 3.72, 0.42 * fl, h.fill); pour('slagfall', SLAG[SLAG.length - 1], 3.1, sw * 0.85, h.core);
}
