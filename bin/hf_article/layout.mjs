// Places the fifty bubbles of the figure class2026 beside the staircase (simulated annealing), for both views, and writes the positions into assets/hf-article/class2026.json.
//   node bin/hf_article/layout.mjs      (after class_export.py; some seconds). Units: the figure at 920 px width.
import fs from 'node:fs';
const P = new URL('../../assets/hf-article/class2026.json', import.meta.url), D = JSON.parse(fs.readFileSync(P));
const W = 920, H = 900, L = 34, R = 12, T = 14, B = 32, RM = { a: 50, b: 58 };
const by = Object.fromEntries(D.rel.map((r) => [r.id, r])), doy = (d) => (Date.parse(d) - Date.parse('2026-01-01')) / 864e5;
const fmt = (v) => (v >= 100 ? Math.round(v) + 'M' : v.toFixed(1) + 'M');
function run(v, seed, M) {
  let z = seed; const rnd = () => ((z = (z * 1664525 + 1013904223) >>> 0) / 4294967296);
  const val = (r) => (v === 'a' ? r.own : r.cop) / 1e6, list = D[v].map((i) => by[i]).sort((a, b) => (a.d < b.d ? -1 : a.d > b.d ? 1 : val(a) - val(b)));
  const X = (d) => L + (doy(d) / 365) * (W - L - R), Y = (n) => H - B - (n / 50) * (H - T - B), max = Math.max(...list.map(val));
  const N = list.map((r, i) => {
    const rad = Math.max(4.5, RM[v] * Math.sqrt(val(r) / max)), tw = r.s.length * 7.1, ins = rad > 27 && tw < rad * 1.68, w = Math.max(2 * rad, ins ? 0 : tw) / 2 + 3, up = rad + 3, dn = rad + (ins ? 3 : 31);
    return { r, rad, ins, w, up, dn, ax: X(r.d), ay: Y(i + 1), x: 0, y: 0 };
  });
  const S = new Float32Array(W + 2); { let i = 0; for (let x = 0; x < W + 2; x++) { while (i < 50 && N[i].ax <= x) i++; S[x] = Y(i); } } // height of the stair line at every pixel
  const cross = (a, b, c, d, e, f, g, h) => { const o = (x1, y1, x2, y2, x3, y3) => (x2 - x1) * (y3 - y1) - (y2 - y1) * (x3 - x1); return o(a, b, c, d, e, f) * o(a, b, c, d, g, h) < 0 && o(e, f, g, h, a, b) * o(e, f, g, h, c, d) < 0; };
  const hit = (n, m) => { // leader of n through the box of m
    const x1 = m.x - m.w, x2 = m.x + m.w, y1 = m.y - m.up, y2 = m.y + m.dn, dx = n.x - n.ax || 1e-6, dy = n.y - n.ay || 1e-6;
    const t1 = (x1 - n.ax) / dx, t2 = (x2 - n.ax) / dx, t3 = (y1 - n.ay) / dy, t4 = (y2 - n.ay) / dy;
    return Math.max(0, Math.min(t1, t2), Math.min(t3, t4)) < Math.min(1, Math.max(t1, t2), Math.max(t3, t4)) ? 1 : 0; };
  const cost = (n) => {
    let c = 0; const len = Math.hypot(n.x - n.ax, n.y - n.ay); c += len + (len * len) / 260;
    c += 60 * (Math.max(0, L + 2 - (n.x - n.w)) + Math.max(0, n.x + n.w - W + 2) + Math.max(0, T - (n.y - n.up)) + Math.max(0, n.y + n.dn - (H - B - 3)));
    const q = (x) => S[Math.max(0, Math.min(W, Math.round(x)))], lo = q(n.x - n.w - 3), hi = q(n.x + n.w + 3); // lo: line at the left edge, hi: at the right edge
    if (n.y - n.up < lo + 3 && n.y + n.dn > hi - 3) c += 300 + 12 * Math.min(lo + 3 - (n.y - n.up), n.y + n.dn - hi + 3);
    for (const m of N) { if (m === n) continue;
      const ox = n.w + m.w - Math.abs(n.x - m.x), oy = Math.min(n.y + n.dn, m.y + m.dn) - Math.max(n.y - n.up, m.y - m.up);
      if (ox > 0 && oy > 0) c += 250 + 22 * Math.min(ox, oy);
      if (Math.abs(n.ax - m.ax) + Math.abs(n.ay - m.ay) > 1 && cross(n.ax, n.ay, n.x, n.y, m.ax, m.ay, m.x, m.y)) c += 130;
      c += 170 * (hit(n, m) + hit(m, n)); }
    return c; };
  for (const n of N) { n.x = n.ax + (rnd() < 0.5 ? -1 : 1) * 90; n.y = n.ay + 60; }
  for (let k = 0; k < M; k++) {
    const t = 260 * (1 - k / M) ** 2 + 0.3, n = N[(rnd() * 50) | 0], o = [n.x, n.y];
    if (rnd() < 0.12) { const m = N[(rnd() * 50) | 0]; if (m === n) continue; const c0 = cost(n) + cost(m), q = [m.x, m.y]; [n.x, n.y, m.x, m.y] = [q[0], q[1], o[0], o[1]]; const c1 = cost(n) + cost(m); if (c1 > c0 && rnd() > Math.exp((c0 - c1) / t)) { [n.x, n.y] = o; [m.x, m.y] = q; } continue; }
    const c0 = cost(n); if (rnd() < 0.3) { const a = rnd() * 6.283, q = n.rad + 12 + rnd() * 260; n.x = n.ax + Math.cos(a) * q; n.y = n.ay + Math.sin(a) * q; } else { const s = 4 + 60 * (1 - k / M); n.x += (rnd() - 0.5) * s; n.y += (rnd() - 0.5) * s; }
    const c1 = cost(n); if (c1 > c0 && rnd() > Math.exp((c0 - c1) / t)) [n.x, n.y] = o;
  }
  return { c: N.reduce((t, n) => t + cost(n), 0), N };
}
D.lay = { W, H, L, R, T, B };
for (const v of ['a', 'b']) {
  let best; for (const seed of [11, 42, 77]) { const r = run(v, seed, 160000); if (!best || r.c < best.c) best = r; }
  D.lay[v] = best.N.map((n) => [n.r.id, +n.x.toFixed(1), +n.y.toFixed(1), +n.rad.toFixed(1), n.ins ? 1 : 0]);
  const bad = best.N.flatMap((n, i) => best.N.slice(i + 1).filter((m) => n.w + m.w - Math.abs(n.x - m.x) > 1 && Math.min(n.y + n.dn, m.y + m.dn) - Math.max(n.y - n.up, m.y - m.up) > 1).map((m) => n.r.s + ' x ' + m.r.s));
  console.log(v, 'cost', Math.round(best.c), 'overlaps', bad.join('; ') || 'none');
}
fs.writeFileSync(P, JSON.stringify(D));
