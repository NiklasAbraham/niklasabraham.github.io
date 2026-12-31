// Snow becomes ice at three places: how deep and how old it is at a given density, and what the grains look like then. 1 unit = 1 m in the columns.
export const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), mix = (a, b, u) => a + (b - a) * u, sm = (v, a, b) => { const u = clamp((v - a) / (b - a)); return u * u * (3 - 2 * u); };
export const rnd = (i, j = 0) => { const v = Math.sin(i * 127.1 + j * 311.7 + 7.7) * 43758.5453; return v - Math.floor(v); };
const RI = 0.917, lg = (r) => Math.log(r / (RI - r));
// Herron and Langway 1980: depth and age at a density, from temperature (K) and yearly snow (m of water); both times K so that the measured close-off depths are met
const HL = (T, A, r0, K) => { const k0 = 11 * Math.exp(-10160 / (8.314 * T)), k1 = 575 * Math.exp(-21400 / (8.314 * T)), h = (lg(0.55) - lg(r0)) / (RI * k0), t = Math.log((RI - r0) / (RI - 0.55)) / (k0 * A); return (r) => (r <= r0 ? [0, 0] : r < 0.55 ? [(K * (lg(r) - lg(r0))) / (RI * k0), (K * Math.log((RI - r0) / (RI - r))) / (k0 * A)] : [K * (h + ((lg(r) - lg(0.55)) * Math.sqrt(A)) / (RI * k1)), K * (t + Math.log((RI - 0.55) / (RI - r)) / (k1 * Math.sqrt(A)))]); };
// wet glacier in the Alps: density = 917 - 467 exp(-z / 9.5), through the pit on the Kesselwandferner (800 at 13 m after 8 years, 820 at 16 m after 10); age from the weight above and 1.05 m of water a year
const WET = (r) => { if (r <= 0.45) return [0, 0]; const z = 9.5 * Math.log(0.467 / (RI - r)); return [z, (RI * z - 0.467 * 9.5 * (1 - Math.exp(-z / 9.5))) / 1.05]; };
export const COL = [
  { key: 'alps', n: 'Alps', x: 26, at: WET, sy: 0.45, step: 1, max: 45 },
  { key: 'green', n: 'Greenland', x: 62, at: HL(241, 0.22, 0.35, 0.885), sy: 0.35, step: 10, max: 120 },
  { key: 'ant', n: 'Antarctica', x: 98, at: HL(219, 0.04, 0.35, 0.885), sy: 0.35, step: 100, max: 120 },
];
export const TOP = 120, CW = 16, CY = [7, 23], CUBE = { x: 7, y: 49, s: 28 };
export const depthAt = (c, rho) => c.at(rho)[0], ageAt = (c, rho) => c.at(rho)[1];
export const rhoAt = (c, z) => { let lo = c.sy, hi = 0.9169; for (let i = 0; i < 30; i++) { const m = (lo + hi) / 2; if (c.at(m)[0] < z) lo = m; else hi = m; } return lo; };
export const CONTROLS = [{ type: 'range', key: 'rho', label: 'density', aria: 'density of the snow, firn or ice', min: 360, max: 880, step: 2, value: 700 }, { type: 'button', key: 'press', label: 'Press snow into ice' }];
export const format = (key, v) => `${v} kg/m³`;
export const PARTS = {
  alps: ['Alps', 'a glacier where the snow gets wet in summer. Meltwater helps the grains to pack, and much snow falls. One line in the column is one year'],
  green: ['Greenland, summit', 'it hardly ever melts, minus 32 degrees on average. One line is ten years'],
  ant: ['Antarctica, Dome C', 'minus 54 degrees and very little snow. One line is a hundred years'],
  ring: ['Ring', 'marks the depth at which this column has the density that you have chosen. Where it is missing, that depth lies below the column'],
  cube: ['A piece of it, much enlarged', 'light: grains of ice. Dark: air'],
  tent: ['Drill tent and people', 'to the scale of the columns'],
  board: ['Age', 'years since this layer fell as snow'],
};
export function init() { return { set: { rho: 700 }, r: 700, t: 0 }; }
export function act(s, key, still) { if (still) { s.set.rho = s.r = s.r > 870 ? 360 : s.r < 550 ? 550 : s.r < 700 ? 700 : s.r < 830 ? 830 : 880; s.push = true; return; } if (s.run) s.run = false; else { if (s.r > 875) s.r = 360; s.run = true; s.told = s.set.rho = Math.round(s.r); s.push = true; } }
export function step(s, dt, jump) { s.t += dt; if (s.run) { if (s.set.rho !== s.told) s.run = false; else { s.r = Math.min(880, s.r + dt * 46); s.set.rho = s.told = Math.round(s.r); s.push = true; if (s.r >= 880) s.run = false; } } else s.r = jump ? s.set.rho : Math.abs(s.set.rho - s.r) < 0.6 ? s.set.rho : s.r + (s.set.rho - s.r) * (1 - Math.exp(-dt * 8)); }
const nice = (v, d) => { if (v < 1) return '0'; const n = v < 20 ? 1 : v < 300 ? 10 : 50; return String(Math.round(v / n) * n).replace(/(\d)(\d{3})$/, '$1,$2'); };
const place = (c, s) => { const r = s.r / 1000; if (r <= c.sy) return 'at the surface'; const [z, a] = c.at(r); return `${Math.round(z)} m, ${a < 1 ? 'under a year' : a < 1.5 ? '1 year' : nice(a) + ' years'}`; };
export function read(s) {
  const r = s.r, air = Math.round((1 - r / 917) * 100);
  const say = r < 540 ? '<b>Snow and young firn.</b> The grains slide past each other and pack closer, as sand does when the bucket is shaken.' : r < 780 ? '<b>Firn.</b> The grains cannot be packed closer. They grow together at their contacts, and the air still has open ways to the surface.' : r < 845 ? '<b>The ways close.</b> Around 830 the last channels are pinched off. From here on the air is locked in.' : '<b>Glacier ice.</b> What air is left sits in separate bubbles under pressure.';
  return { of: 'How deep and how old', cells: [['Alps, wet', place(COL[0], s)], ['Greenland', place(COL[1], s)], ['Antarctica', place(COL[2], s)], ['air', `${Math.max(1, air)} %`]], status: `${Math.round(r)} kg/m³`, say, buttons: { press: { label: s.run ? 'Stop' : 'Press snow into ice' } } };
}
// ---- grains: a jittered honeycomb on each face of the cube, its cells shrunk until the share of ice fits the density
const N = 6, seeds = (f) => { const p = []; for (let j = -1; j <= N + 1; j++) for (let i = -1; i <= N + 1; i++) p.push([(i + 0.5 * (j & 1) + 0.28 + 0.56 * (rnd(i + 20 * f, j) - 0.5)) / N, (j + 0.4 + 0.56 * (rnd(j + 9, i + 30 * f) - 0.5)) / N]); return p; };
function cells(p) { return p.map((c, k) => { let poly = [[-0.4, -0.4], [1.4, -0.4], [1.4, 1.4], [-0.4, 1.4]]; p.forEach((q, j) => { if (j === k) return; const nx = q[0] - c[0], ny = q[1] - c[1]; if (Math.hypot(nx, ny) > 0.62) return; const m = [(q[0] + c[0]) / 2, (q[1] + c[1]) / 2], side = (v) => (v[0] - m[0]) * nx + (v[1] - m[1]) * ny, out = []; poly.forEach((a, i) => { const b = poly[(i + 1) % poly.length], sa = side(a), sb = side(b); if (sa <= 0) out.push(a); if (sa * sb < 0) { const u = sa / (sa - sb); out.push([a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u]); } }); poly = out; }); return { c, poly }; }).filter((q) => q.poly.length > 2); }
const FACE = [0, 1, 2].map((f) => cells(seeds(f))), clipSq = (poly) => { let l = poly; for (const [ax, lim, sg] of [[0, 0, 1], [0, 1, -1], [1, 0, 1], [1, 1, -1]]) { const out = []; l.forEach((a, i) => { const b = l[(i + 1) % l.length], sa = (a[ax] - lim) * sg, sb = (b[ax] - lim) * sg; if (sa >= 0) out.push(a); if (sa * sb < 0) { const u = sa / (sa - sb); out.push([a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u]); } }); l = out; if (!l.length) return l; } return l; };
const hit = (poly, c, a) => { const dx = Math.cos(a), dy = Math.sin(a); let best = 9; poly.forEach((p, i) => { const q = poly[(i + 1) % poly.length], ex = q[0] - p[0], ey = q[1] - p[1], den = dx * ey - dy * ex; if (Math.abs(den) < 1e-9) return; const t = ((p[0] - c[0]) * ey - (p[1] - c[1]) * ex) / den, u = ((p[0] - c[0]) * dy - (p[1] - c[1]) * dx) / den; if (t > 0 && u >= 0 && u <= 1) best = Math.min(best, t); }); return best; };
const RAY = 22; for (const F of FACE) for (const q of F) { let x = 0, y = 0, A = 0; q.poly.forEach((a, i) => { const b = q.poly[(i + 1) % q.poly.length], w = a[0] * b[1] - b[0] * a[1]; A += w; x += (a[0] + b[0]) * w; y += (a[1] + b[1]) * w; }); q.m = [x / (3 * A), y / (3 * A)]; q.A = Math.abs(A) / 2; q.ray = Array.from({ length: RAY }, (_, i) => hit(q.poly, q.m, (i / RAY) * 2 * Math.PI)); }
export function draw(m, s) {
  const k = Math.round(s.r / 2); if (s.key !== k) { s.key = k; paint(m, s); }
  // snow falls on the three places, in the ratio of what they get (1.05, 0.22 and 0.04 m of water a year)
  if (s.t !== s.fall) { s.fall = s.t; COL.forEach((c, i) => { let d = ''; const n = [34, 9, 3][i]; for (let j = 0; j < n; j++) { const u = (s.t * 0.13 + rnd(j, 90 + i)) % 1, p = m.S([c.x + rnd(j, 91) * CW, CY[0] + rnd(j, 92) * CW, TOP + 17 * (1 - u) + 0.3]); d += `M${p[0].toFixed(1)} ${p[1].toFixed(1)}h.01`; } m.attr(`fall${i}`, 'd', d); }); }
  if (s.push && typeof document !== 'undefined') { s.push = false; const r = s.root ??= [...document.querySelectorAll('.stl-one[data-machine=firn]')].find((q) => q.figure?.state === s), i = r?.querySelector('input[data-c=rho]'); if (i) { i.value = Math.round(s.r); i.nextElementSibling.textContent = format('rho', Math.round(s.r)); } }
}
function paint(m, s) {
  const r = s.r / 1000, sh = r / RI, closed = sm(r, 0.8, 0.85), { x, y, s: S } = CUBE, on = [(u, v) => [x + u * S, y + S, v * S], (u, v) => [x + S, y + S - u * S, v * S], (u, v) => [x + u * S, y + v * S, S]];
  // open pores: cells shrink; closed: cells fill up and bubbles sit at their corners
  const f = mix(Math.sqrt(sh), 0.992, closed), round = 1 - sm(r, 0.45, 0.83);
  FACE.forEach((F, q) => { let d = '', nk = '', bu = ''; F.forEach((g, i) => { const rc = Math.sqrt(g.A / Math.PI), wob = 0.32 * sm(-r, -0.55, -0.36), pts = g.ray.map((t, j) => { const a = (j / RAY) * 2 * Math.PI, w = 1 + wob * Math.sin(3 * a + i) * (0.6 + 0.8 * rnd(i, 4)) + wob * 0.6 * Math.sin(5 * a + 2 * i); const R = Math.min(mix(t, Math.min(rc, t * 1.12), round) * f * w, t * 0.995); return [g.m[0] + Math.cos(a) * R, g.m[1] + Math.sin(a) * R]; }), c = clipSq(pts); if (c.length > 2) d += m.poly(c.map((p) => on[q](...p)), true);
      // necks to three neighbours: they appear when packing ends
      const w = 0.03 * sm(r, 0.5, 0.75) * (1 - closed); if (w > 0.002) F.forEach((h, j) => { if (j <= i) return; const dx = h.m[0] - g.m[0], dy = h.m[1] - g.m[1], L = Math.hypot(dx, dy); if (L > 0.19 || rnd(i, j) < 0.25) return; const nx = (-dy / L) * w, ny = (dx / L) * w, l = clipSq([[g.m[0] + nx, g.m[1] + ny], [h.m[0] + nx, h.m[1] + ny], [h.m[0] - nx, h.m[1] - ny], [g.m[0] - nx, g.m[1] - ny]]); if (l.length > 2) nk += m.poly(l.map((p) => on[q](...p)), true); });
      if (closed > 0.02 && i % 2) { const v = g.poly[i % g.poly.length], R = Math.sqrt(((1 - sh) * 2 * g.A) / Math.PI) * closed * (0.7 + 0.6 * rnd(i, 8)); if (v[0] > R && v[0] < 1 - R && v[1] > R && v[1] < 1 - R) bu += m.poly(Array.from({ length: 14 }, (_, j) => on[q](v[0] + R * Math.cos((j / 14) * 2 * Math.PI), v[1] + R * Math.sin((j / 14) * 2 * Math.PI))), true); } });
    m.attr(`grain${q}`, 'd', d || 'M0 0'); m.attr(`neck${q}`, 'd', nk || 'M0 0'); m.attr(`bub${q}`, 'd', bu || 'M0 0'); });
  m.attr('cube', 'style', `--pore:${closed > 0.5 ? '#6f86ad' : '#33466e'}`);
  COL.forEach((c, i) => { const [z0, a] = c.at(r), z = TOP - Math.min(z0, 119), h = 0.9, o = 1.3, hid = z0 > 119.5; for (const q of 'FRT') m.attr(`ring${q}${i}`, 'opacity', hid ? 0 : 1); const a0 = [c.x - o, CY[1] + o], a1 = [c.x + CW + o, CY[1] + o], a2 = [c.x + CW + o, CY[0] - o];
    m.attr(`ringF${i}`, 'd', m.poly([[...a0, z - h], [...a1, z - h], [...a1, z + h], [...a0, z + h]], true)); m.attr(`ringR${i}`, 'd', m.poly([[...a1, z - h], [...a2, z - h], [...a2, z + h], [...a1, z + h]], true)); m.attr(`ringT${i}`, 'd', m.poly([[...a0, z + h], [...a1, z + h], [...a2, z + h], [c.x + CW, CY[0] - o, z + h], [c.x + CW, CY[1], z + h], [c.x - o, CY[1], z + h]], true));
    m.html(`age${i}`, `<g transform="${m.xz(36)}"><text transform="scale(1,-1)" x="${c.x + CW / 2}" y="-2.3" text-anchor="middle" class="fr-num"${a >= 1000 ? ' style="font-size:4.7px"' : ''}>${r <= c.sy ? '0' : a < 1 ? '&lt; 1' : nice(a)} y</text></g>`); });
}
