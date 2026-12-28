// Small geometry core shared by the build and the page: projection, four-tone facets, cut bodies of revolution, planes. No imports.
export function geo(P) {
  const a = (P.azimuth * Math.PI) / 180, e = (P.elevation * Math.PI) / 180, k = P.scale * Math.sqrt(1.6);
  const sA = Math.sin(a), cA = Math.cos(a), sE = Math.sin(e), cE = Math.cos(e), [ox, oy] = P.origin;
  const dot = (p, q) => p[0] * q[0] + p[1] * q[1] + p[2] * q[2], sub = (p, q) => [p[0] - q[0], p[1] - q[1], p[2] - q[2]], add = (p, q) => [p[0] + q[0], p[1] + q[1], p[2] + q[2]], mul = (p, m) => [p[0] * m, p[1] * m, p[2] * m];
  const cross = (p, q) => [p[1] * q[2] - p[2] * q[1], p[2] * q[0] - p[0] * q[2], p[0] * q[1] - p[1] * q[0]], unit = (p) => { const l = Math.hypot(...p) || 1; return [p[0] / l, p[1] / l, p[2] / l]; };
  const V = [cA * cE, sA * cE, sE], L = unit([-sA, cA, 1.2]);
  const S = ([x, y, z]) => [ox + (x * sA - y * cA) * k, oy + ((x * cA + y * sA) * sE - z * cE) * k];
  const r1 = (v) => String(Math.round(v * 10) / 10);
  const path = (pts, closed) => pts.map((p, i) => (i ? 'L' : 'M') + r1(p[0]) + ' ' + r1(p[1])).join('') + (closed ? 'Z' : '');
  const poly = (pts3, closed) => path(pts3.map(S), closed);
  const tone = (n) => { const s = dot(unit(n), L); return s < 0 ? 0 : s < 0.2 ? 1 : s < 0.42 ? 2 : s < 0.62 ? 3 : 4; };
  const tones = (list) => list.map((d, i) => (d ? (i === 4 ? `<path class="iso-top" d="${d}"/>` : `<path class="iso-shade" data-shade="${i}" d="${d}"/>`) : '')).join('');
  const line = (d, t = 'lo', x = '') => (d ? `<path class="iso-line" data-tone="${t}" d="${d}"${x}/>` : '');
  // an open or closed sheet of facets: grid[i][j]. Shows the outer side, and the inner side where the sheet is open
  function sheet(grid, { wrap = false, tone: edge = 'hi', cls = '', inside = '', flip = 1, crease = 0.4 } = {}) {
    const m = grid.length - 1, n = grid[0].length - 1, scr = grid.map((r) => r.map(S)), N = [], see = [];
    for (let i = 0; i < m; i++) { N.push([]); see.push([]); for (let j = 0; j < n; j++) { const v = mul(cross(sub(grid[i + 1][j + 1], grid[i][j]), sub(grid[i + 1][j], grid[i][j + 1])), flip); N[i].push(v); see[i].push(Math.hypot(...v) < 1e-9 ? 0 : dot(v, V) > 0 ? 1 : -1); } }
    const out = ['', '', '', '', ''], inn = ['', '', '', '', ''];
    for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) { if (!see[i][j]) continue; const q = [scr[i][j], scr[i][j + 1], scr[i + 1][j + 1], scr[i + 1][j]]; if (see[i][j] > 0) out[tone(N[i][j])] += path(q, true); else inn[tone(mul(N[i][j], -1))] += path(q, true); }
    let ed = '', cr = '';
    const mark = (p, q, u, w, nu, nw) => { if (u === undefined && w === undefined) return; const lone = u === undefined || w === undefined; if (lone) { if ((u ?? w) !== 0) ed += path([p, q]); } else if (u !== w && (u || w)) ed += path([p, q]); else if (u && nu && nw && dot(unit(nu), unit(nw)) < Math.cos(crease)) cr += path([p, q]); };
    for (let i = 0; i <= m; i++) for (let j = 0; j < n; j++) mark(scr[i][j], scr[i][j + 1], see[i - 1]?.[j], see[i]?.[j], N[i - 1]?.[j], N[i]?.[j]);
    for (let i = 0; i < m; i++) for (let j = 0; j <= n; j++) { if (wrap && j === n) continue; const jl = j ? j - 1 : wrap ? n - 1 : -1; mark(scr[i][j], scr[i + 1][j], see[i][jl], see[i][j], N[i][jl], N[i][j]); }
    const inner = tones(inn);
    return `<g class="iso-solid ${cls}" data-seamless="">${inside ? `<g class="${inside}">${inner}</g>` : inner}${tones(out)}${line(cr, 'faint')}${line(ed, edge, ' style="stroke-linecap:round"')}</g>`;
  }
  // body of revolution on the frame F = { o, a, u, v }, only the angles a0..a1 (radians)
  const at = (F, s, r, t) => { const c = Math.cos(t) * r, d = Math.sin(t) * r; return [0, 1, 2].map((i) => F.o[i] + F.a[i] * s + F.u[i] * c + F.v[i] * d); };
  const turn = (F, prof, a0, a1, n, opt) => sheet(prof.map(([s, r]) => Array.from({ length: n + 1 }, (_, j) => at(F, s, r, a0 + ((a1 - a0) * j) / n))), { flip: 1, wrap: Math.abs(a1 - a0 - Math.PI * 2) < 1e-6, ...opt });
  // matrix that lays flat (p, q) coordinates on a plane through o with the edges ep and eq (world vectors per unit)
  const lay = (o, ep, eq) => { const z = S(o), p = S(add(o, ep)), q = S(add(o, eq)), f = (v) => v.toFixed(4); return `matrix(${f(p[0] - z[0])} ${f(p[1] - z[1])} ${f(q[0] - z[0])} ${f(q[1] - z[1])} ${z[0].toFixed(2)} ${z[1].toFixed(2)})`; };
  return { P, k, V, L, S, path, poly, tone, tones, line, sheet, turn, at, lay, dot, sub, add, mul, cross, unit };
}
export const FULL = Math.PI * 2;
// what a machine's drive function sees, in the build and in the page alike: its own metres, and a sink that writes to the drawing
export function bound(g, at, s, id, args, sink, heat, heatTones) {
  const w = (p) => [at[0] + p[0] * s, at[1] + p[1] * s, at[2] + p[2] * s], S = (p) => g.S(w(p)), f = (v) => (Math.round(v * 1000) / 1000);
  const hot = (T) => { const h = heatTones(T); return `--anatomy-paper:${h.shade[2]};--anatomy-shade-0:${h.shade[0]};--anatomy-shade-1:${h.shade[1]};--anatomy-shade-2:${h.shade[2]};--anatomy-shade-3:${h.shade[3]};--anatomy-top:${h.top};--anatomy-hi:${h.edge};--anatomy-mid:${h.edge};--anatomy-faint:${h.edge}`; };
  const flat = (pts, closed = true) => pts.map(([x, z], i) => (i ? 'L' : 'M') + f(x) + ' ' + f(z)).join('') + (closed ? 'Z' : '');
  const disc = (x, z, r) => `M${f(x - r)} ${f(z)}a${f(r)} ${f(r)} 0 1 0 ${f(2 * r)} 0a${f(r)} ${f(r)} 0 1 0 ${f(-2 * r)} 0Z`;
  // a brick-lined vessel cut along its axis: the back half as a body, the cut face with lining, the melt level in the plane y = 0.
  // o = [x, z] of the frame's origin, th = tilt towards +x (radians), outer = [[along the axis, radius], …], area = melt in the cut face (m²)
  const clip = (pts, lvl) => { const out = []; pts.forEach((p, i) => { const q = pts[(i + 1) % pts.length], a = p[1] <= lvl, b = q[1] <= lvl; if (a) out.push(p); if (a !== b) { const u = (lvl - p[1]) / (q[1] - p[1]); out.push([p[0] + (q[0] - p[0]) * u, lvl]); } }); return out; };
  const areaOf = (pts) => Math.abs(pts.reduce((a, p, i) => { const q = pts[(i + 1) % pts.length]; return a + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2;
  function vessel({ o, th = 0, outer, wall = 0.35, floor = wall, area = 0, T = 1500, slag = 0, n = 18, extra = '', ring = null, over = '', glow = 0, hole = null }) {
    const sn = Math.sin(th), cs = Math.cos(th), W = w([o[0], 0, o[1]]), F = { o: W, a: [sn, 0, cs], u: [cs, 0, -sn], v: [0, 1, 0] }, at2 = ([q, r]) => [o[0] + sn * q + cs * r, o[1] + cs * q - sn * r];
    const s0 = outer[0][0] + floor, inner = [[s0, 0], ...outer.map(([q, r]) => [Math.max(q, s0), Math.max(0.05, r - wall)])], both = (l) => [...l.map(at2), ...[...l].reverse().map(([q, r]) => at2([q, -r]))];
    const cav = both(inner), body = both([[outer[0][0], 0], ...outer]); let svg = g.turn(F, [[outer[0][0] * s, 0], ...outer.map(([q, r]) => [q * s, r * s])], Math.PI, Math.PI * 2, n, { inside: glow ? 'sf-in' : '' }) + extra;
    if (ring) svg += g.turn(F, [[ring[1] * s, ring[2] * s], [ring[0] * s, ring[2] * s], [ring[0] * s, ring[3] * s], [ring[1] * s, ring[3] * s], [ring[1] * s, ring[2] * s]], Math.PI, Math.PI * 2, n);
    let lvl = null, bath = ''; if (area > 0.02) { let lo = Math.min(...cav.map((p) => p[1])), hi = Math.max(...cav.map((p) => p[1])); for (let i = 0; i < 18; i++) { const mid = (lo + hi) / 2; if (areaOf(clip(cav, mid)) < area) lo = mid; else hi = mid; } lvl = lo; const h = heat(T), c = clip(cav, lvl); bath = `<path d="${flat(c)}" style="fill:${h.fill};stroke:${h.edge}" class="hotline"/>`; if (slag && lvl - slag > Math.min(...cav.map((p) => p[1]))) { const top = clip(cav, lvl), low = clip(cav, lvl - slag), xs = low.filter((p) => Math.abs(p[1] - lvl + slag) < 1e-6).map((p) => p[0]); if (xs.length > 1) bath += `<path d="M${f(Math.min(...xs))} ${f(lvl - slag)}L${f(Math.max(...xs))} ${f(lvl - slag)}" class="hotline" style="stroke:${h.edge}"/>`; } }
    const course = []; for (let i = 1; i < outer.length; i++) { const [q0, r0] = outer[i - 1], [q1, r1] = outer[i], k = Math.max(1, Math.round(Math.hypot(q1 - q0, r1 - r0) / 0.55)); for (let j = 0; j <= k; j++) { const q = q0 + ((q1 - q0) * j) / k, r = r0 + ((r1 - r0) * j) / k; if (q < s0) continue; for (const e of [1, -1]) course.push(flat([at2([q, e * (r - wall)]), at2([q, e * (r - wall * 0.3)])], false)); } }
    const lay2 = [1, -1].map((e) => flat(outer.filter(([q]) => q >= s0).map(([q, r]) => at2([q, e * (r - wall * 0.3)])), false)).join('');
    svg += `<g transform="${g.lay(w([0, 0, 0]), [s, 0, 0], [0, 0, s])}"><path class="cutface" fill-rule="evenodd" d="${flat(body)}${flat(cav)}"/><path class="iso-line" data-tone="lo" data-free="" d="${course.join('')}${lay2}"/>${bath}<path class="cavline" d="${flat(cav, false)}"/>${ring ? [1, -1].map((e) => `<path class="cutface" d="${flat([[ring[0], e * ring[2]], [ring[0], e * ring[3]], [ring[1], e * ring[3]], [ring[1], e * ring[2]]].map(at2))}"/>`).join('') : ''}${hole ? `<path d="${flat([[hole[0] - hole[1], -hole[2]], [hole[0] + hole[1], -hole[2]], [hole[0] + hole[1], -hole[3]], [hole[0] - hole[1], -hole[3]]].map(at2))}" style="fill:${hole[4] || '#8d97a9'};stroke:#1c2b48" class="hotline"/>` : ''}${typeof over === 'function' ? over(at2, lvl) : over}</g>`;
    return { svg, at2, lvl };
  }
  return { g, s, at, args, w, S, heat, hot, flat, disc, f, vessel, poly: (pts, c) => g.path(pts.map(S), c), html: (n, h) => sink.html(`${id}.${n}`, h), move: (n, v) => sink.move(`${id}.${n}`, g.sub([...S(v), 0], [...S([0, 0, 0]), 0])), attr: (n, a, v) => sink.attr(`${id}.${n}`, a, v), xz: (y) => g.lay(w([0, y, 0]), [s, 0, 0], [0, 0, s]), yz: (x) => g.lay(w([x, 0, 0]), [0, s, 0], [0, 0, s]), xy: (z) => g.lay(w([0, 0, z]), [s, 0, 0], [0, s, 0]) };
}
