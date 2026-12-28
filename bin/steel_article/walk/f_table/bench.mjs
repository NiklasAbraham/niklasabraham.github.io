// The workbench: every machine is built in its own metres on a bench(at, scale); the bench turns them into kit solids, records their true shapes for the audit and names them.
import * as k from '/home/niklas/.claude/skills/anatomy/kit/iso-kit.mjs';
import * as G from '/home/niklas/.claude/skills/anatomy/kit/lathe.mjs';
import * as A from '/home/niklas/.claude/skills/anatomy/kit/audit.mjs';
import { tubePieces, tubeSvg } from '/home/niklas/.claude/skills/anatomy/kit/tube.mjs';
import { person } from '../../anatomy/house.mjs';
import { geo } from './geo.mjs';
export { k, G, A };
const E = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;');

export function bench(P, at, s, { R = A.recorder(P), st = 0, id = 'm' } = {}) {
  const g = geo(P), w = (p) => [at[0] + p[0] * s, at[1] + p[1] * s, at[2] + p[2] * s], S = (p) => g.S(w(p));
  const items = []; let grp = null, count = 0;
  const poly = (pts, closed) => g.path(pts.map(S), closed), seg = (...pairs) => pairs.map(([a, b]) => poly([a, b])).join('');
  const line = (d, tone = 'lo', extra) => k.lineSvg(d, { tone, ...extra }), dots = (pts, size = 0.7, tone = 'mid') => k.dotsSvg(pts.map(S), { size, tone });
  function emit(name, ref, svg, shapes, o = {}) {
    if (grp) { grp.parts.push({ d: g.dot(w(ref), g.V) + (o.bias || 0), svg }); grp.shapes.push(...shapes); return; }
    const it = R.put({ name: `${id}.${name}#${count++}`, at: w(ref), bias: o.bias || 0, piece: id, svg, shapes, st, n: o.n || '', live: o.live ? `${id}.${o.live}` : '', cls: o.cls || '', route: o.route, chunk: o.chunk });
    items.push(it); return it;
  }
  const rec = (shape, o = {}) => { const sh = Object.assign(shape, { name: shape.name || `${id}.part`, owner: o.owner || shape.owner }); const list = o.sweep ? o.sweep.map((v) => A.moved({ ...sh }, g.mul(v, s))) : [sh]; for (const x of list) R.solids.push(x); return list; };
  // several solids as one item; parts are painted by their own depth
  function group(name, ref, fn, o = {}) { const up = grp; grp = { parts: [], shapes: [] }; fn(); const mine = grp; grp = up; if (o.sort !== false) mine.parts.sort((a, b) => a.d - b.d); return emit(name, ref, (o.under || '') + mine.parts.map((p) => p.svg).join('') + (o.over || ''), mine.shapes, o); }
  const style = (o) => ({ tone: o.tone || 'mid', crease: o.crease || 'faint', inner: o.inner || '', className: o.c });
  function box(name, x0, y0, z0, x1, y1, z1, o = {}) {
    const p = w([x0, y0, z0]), q = w([x1, y1, z1]), plan = { x: p[0], y: p[1], w: q[0] - p[0], d: q[1] - p[1], r: (o.r ?? 0.06) * s };
    return emit(name, [(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2], k.solidSvg(k.slabOf(plan, p[2], q[2] - p[2], P, o.steps ?? 2, (o.bevel ?? 0) * s), style(o)) + (o.extra || ''), rec(A.slab(plan, p[2], q[2] - p[2], { name: `${id}.${name}` }, o.steps ?? 2), o), o);
  }
  const prismAt = (name, F, pts, s0, s1, o = {}) => { const mid = g.add(F.o, g.add(g.mul(F.a, (s0 + s1) / 2), g.add(g.mul(F.u, avg(pts, 0)), g.mul(F.v, avg(pts, 1))))); return emit(name, loc(mid), k.solidSvg(G.prismOf(F, pts, s0, s1, P), style(o)) + (o.extra || ''), rec(A.prism(F, pts, s0, s1, { name: `${id}.${name}` }), o), o); };
  const loc = (p) => [(p[0] - at[0]) / s, (p[1] - at[1]) / s, (p[2] - at[2]) / s], avg = (l, i) => l.reduce((a, p) => a + p[i], 0) / l.length;
  // convex outline in the x-z plane, pushed along y from y0 to y1; or in the y-z plane along x
  const plateY = (name, pts, y0, y1, o = {}) => prismAt(name, G.frameOf(w([0, 0, 0]), [0, 1, 0], [1, 0, 0], [0, 0, 1]), pts.map(([x, z]) => [x * s, z * s]), y0 * s, y1 * s, o);
  const plateX = (name, pts, x0, x1, o = {}) => prismAt(name, G.frameOf(w([0, 0, 0]), [1, 0, 0], [0, 1, 0], [0, 0, 1]), pts.map(([y, z]) => [y * s, z * s]), x0 * s, x1 * s, o);
  // straight bar with a rectangular section between two points; "up" is its height direction as far as possible
  function bar(name, a, b, wd, ht, o = {}) { const p = w(a), q = w(b), ax = g.unit(g.sub(q, p)), up = Math.abs(ax[2]) > 0.95 ? [0, 1, 0] : [0, 0, 1], u = g.unit(g.cross(up, ax)), v = g.cross(ax, u), F = G.frameOf(p, ax, u, v), hw = (wd * s) / 2, hh = (ht * s) / 2; return prismAt(name, F, [[-hw, -hh], [hw, -hh], [hw, hh], [-hw, hh]], 0, Math.hypot(...g.sub(q, p)), o); }
  // turned solid: profile [[along, radius], …] in metres round the axis "a" through o
  function turned(name, o3, a, prof, o = {}) { const F = o.F || G.frameAlong(w(o3), a), pr = prof.map(([q, r, m]) => (m ? [q * s, r * s, 1] : [q * s, r * s])); const mid = (prof[0][0] + prof[prof.length - 1][0]) / 2, u = g.unit(a); return emit(name, g.add(o3, g.mul(u, mid)), k.solidSvg(G.solidOf(pr, F, P, o.bevel ? { bevel: o.bevel * s } : {}), { ...style(o), inner: (o.seams || []).map(([q, r]) => k.lineSvg(G.arcOf(F, q * s, r * s, P), { tone: 'faint' })).join('') + (o.inner || '') }) + (o.extra ? (typeof o.extra === 'function' ? o.extra(F) : o.extra) : ''), rec(A.solid(F, pr, { name: `${id}.${name}` }), o), o); }
  const cyl = (name, x, y, z0, z1, r, o = {}) => turned(name, [x, y, z0], [0, 0, 1], [[0, r], [z1 - z0, r]], { F: G.frameOf(w([x, y, z0]), [0, 0, 1], [1, 0, 0], [0, 1, 0]), ...o });
  const rod = (name, a, b, r, o = {}) => turned(name, a, g.sub(b, a), [[0, r], [Math.hypot(...g.sub(b, a)), r]], o);
  // pipe through points, bent, in depth-sorted pieces
  function pipe(name, pts, r, o = {}) { const route = G.fillet(pts.map(w), (o.bend ?? r * 2.6) * s, 9, { P, tube: r * s }); R.route(`${id}.${name}`, route, r * s, { piece: id, limp: o.limp, free: o.free || [false, false] }); if (grp) { tubePieces(route, r * s, P, { maxLength: 400 }).forEach((t) => emit(name, loc(t.mid), tubeSvg(t, { tone: o.tone || 'mid' }), [A.tube(t.points, t.radii)], o)); return route; } tubePieces(route, r * s, P, { maxLength: o.max || 26, ...(o.rings ? { rings: o.rings } : {}) }).forEach((t, i) => emit(name, loc(t.mid), tubeSvg(t, { tone: o.tone || 'mid' }), [A.tube(t.points, t.radii)], { ...o, route: `${id}.${name}`, chunk: i })); return route; }
  // part of a ring with a rectangular section (platforms, ring mains), angles in degrees
  function sector(name, x, y, z0, z1, r0, r1, d0, d1, o = {}) { const F = { o: w([x, y, 0]), a: [0, 0, 1], u: [1, 0, 0], v: [0, 1, 0] }, q = (z, r) => [z * s, r * s], a0 = (d0 * Math.PI) / 180, a1 = (d1 * Math.PI) / 180, prof = [q(z1, r0), q(z0, r0), q(z0, r1), q(z1, r1), q(z1, r0)]; const cap = [a0, a1].map((t, i) => { const n = [Math.sin(t) * (i ? -1 : 1), -Math.cos(t) * (i ? -1 : 1), 0]; return g.dot(n, g.V) > 0 ? `<path class="iso-shade" data-shade="${g.tone(n)}" d="${g.poly([[z0, r0], [z0, r1], [z1, r1], [z1, r0]].map(([z, r]) => g.at(F, z * s, r * s, t)), true)}"/>` + line(g.poly([[z0, r0], [z0, r1], [z1, r1], [z1, r0]].map(([z, r]) => g.at(F, z * s, r * s, t)), true), o.tone || 'mid') : ''; }).join(''); const mid = (a0 + a1) / 2;
    const n = Math.max(6, Math.ceil(((a1 - a0) * r1 * s * g.k) / 7)), shape = A.extruded([...Array.from({ length: n + 1 }, (_, i) => { const t = a0 + ((a1 - a0) * i) / n; return [F.o[0] + Math.cos(t) * r1 * s, F.o[1] + Math.sin(t) * r1 * s]; }), ...Array.from({ length: n + 1 }, (_, i) => { const t = a1 - ((a1 - a0) * i) / n; return [F.o[0] + Math.cos(t) * r0 * s, F.o[1] + Math.sin(t) * r0 * s]; })], w([0, 0, z0])[2], (z1 - z0) * s, { name: `${id}.${name}` });
    return emit(name, [x + Math.cos(mid) * r0, y + Math.sin(mid) * r0, z1], g.turn(F, prof, a0, a1, n, { tone: o.tone || 'mid', flip: 1 }) + cap + (o.extra || ''), rec(shape, o), o); }
  // convex body from faces (lists of points); painted by facing, outline = hull
  function mesh(name, faces, o = {}) { const all = faces.flat(), c = [avg(all, 0), avg(all, 1), avg(all, 2)], W = faces.map((f) => f.map(w)), cw = w(c), buckets = ['', '', '', '', ''], vis = []; for (const f of W) { let n = g.cross(g.sub(f[1], f[0]), g.sub(f[2], f[1])); if (g.dot(n, g.sub(f[0], cw)) < 0) n = g.mul(n, -1); const v = g.dot(n, g.V) > 1e-9; vis.push(v); if (v) buckets[g.tone(n)] += g.poly(f, true); }
    const hull = g.path(G.hullOf(all.map(S)), true); return emit(name, c, `<g class="iso-solid ${o.c || ''}" data-seamless=""><path class="iso-fill" d="${hull}"/>${g.tones(buckets)}${o.inner || ''}<path class="iso-line iso-edge" data-tone="${o.tone || 'mid'}" d="${hull}"/></g>${o.extra || ''}`, o.shapes || rec(A.box(w([Math.min(...all.map((p) => p[0])), Math.min(...all.map((p) => p[1])), Math.min(...all.map((p) => p[2]))]), w([Math.max(...all.map((p) => p[0])), Math.max(...all.map((p) => p[1])), Math.max(...all.map((p) => p[2]))]), { name: `${id}.${name}` }), o), o); }
  const man = (x, y, z) => { const p = w([x, y, z]); return emit('person', [x, y, z + 0.9], person(k, P, p[0], p[1], p[2], s), rec(A.cylinder(p[0], p[1], 0.26 * s, p[2], 1.75 * s, { name: `${id}.person` })), { n: 'a person, 1.75 m tall at this machine’s scale', bias: 0.2 }); };
  // handrail: posts and two rails along a floor edge
  function railing(name, pts, z, o = {}) { const h = o.h || 1.1, feet = []; let d = ''; for (let i = 1; i < pts.length; i++) { const [a, b] = [pts[i - 1], pts[i]], len = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(len / (o.step || 2))); for (let j = i > 1 ? 1 : 0; j <= n; j++) { const x = a[0] + ((b[0] - a[0]) * j) / n, y = a[1] + ((b[1] - a[1]) * j) / n; d += poly([[x, y, z], [x, y, z + h]]); feet.push([x, y, z]); } } for (const q of [h, h * 0.55]) d += poly(pts.map(([x, y]) => [x, y, z + q])); const mid = pts[Math.floor(pts.length / 2)], shapes = []; for (let i = 1; i < pts.length; i++) shapes.push(A.tube([w([...pts[i - 1], z + h / 2]), w([...pts[i], z + h / 2])], (h / 2) * s * 0.9)); return emit(name, [mid[0], mid[1], z + h / 2], line(d, o.tone || 'lo') + grains(feet, 1.7), shapes, { bias: 0.3, ...o }); }
  // a live part: the drive function fills or moves it; shapes = everywhere it can be
  const live = (name, ref, shapes, o = {}) => { for (const x of shapes) R.solids.push(Object.assign(x, { name: x.name || `${id}.${name}`, owner: o.owner || `${id}.${name}` })); return emit(name, ref, '', shapes, { ...o, live: name }); };
  // many small blocks that do not hide each other (sleepers, legs), drawn as four paths; each block = [plan points in metres, z0, z1]
  function many(name, ref, blocks, o = {}) { const buckets = ['', '', '', '', '']; let top = '', ln = ''; const shapes = []; for (const [pts, z0, z1] of blocks) { const up = pts.map(([x, y]) => [x, y, z1]), n = pts.length, area = pts.reduce((a, p, i) => a + p[0] * pts[(i + 1) % n][1] - pts[(i + 1) % n][0] * p[1], 0) > 0 ? 1 : -1; top += poly(up, true); ln += poly(up, true); pts.forEach((p, i) => { const q = pts[(i + 1) % n], nr = g.unit([(q[1] - p[1]) * area, (p[0] - q[0]) * area, 0]); if (g.dot(nr, g.V) < 1e-6) return; buckets[g.tone(nr)] += poly([[...p, z0], [...q, z0], [...q, z1], [...p, z1]], true); ln += poly([[...p, z1], [...p, z0], [...q, z0], [...q, z1]]); }); shapes.push(A.extruded(pts.map((p) => w([...p, 0]).slice(0, 2)), w([0, 0, z0])[2], (z1 - z0) * s, { name: `${id}.${name}`, owner: `${id}.${name}` })); }
    for (const x of shapes) R.solids.push(x); return emit(name, ref, `<g class="iso-solid">${g.tones(buckets)}<path class="iso-top" d="${top}"/><path class="iso-line" data-tone="${o.tone || 'lo'}" d="${ln}"/></g>`, shapes, o); }
  const rect = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
  // grains: many dots as one path of round points
  const grains = (pts, size, tone = 'mid') => `<path class="sf-grain" data-tone="${tone}" style="stroke-width:${size}" d="${pts.map((p) => { const q = S(p); return `M${q[0].toFixed(1)} ${q[1].toFixed(1)}h.01`; }).join('')}"/>`;
  // recorded shape of a round thing whose front half is cut away (y at most 0)
  const half = (x, y, z0, z1, r, name) => A.extruded(Array.from({ length: 19 }, (_, i) => { const t = Math.PI + (Math.PI * i) / 18, p = w([x + Math.cos(t) * r, y + Math.sin(t) * r, 0]); return [p[0], p[1]]; }), w([0, 0, z0])[2], (z1 - z0) * s, { name: `${id}.${name}` });
  const planXZ = (y) => g.lay(w([0, y, 0]), [s, 0, 0], [0, 0, s]), planYZ = (x) => g.lay(w([x, 0, 0]), [0, s, 0], [0, 0, s]);
  const text = (x, y, z, t, size, o = {}) => k.faceTextSvg(k.topMatrix(w([x, y, z]).slice(0, 2), w([x, y, z])[2], P, o.along || 'x'), t, { size, tone: o.tone || 'mid', anchor: o.anchor || 'start' });
  return { P, R, g, k, G, A, at, s, st, id, items, w, S, poly, seg, line, dots, group, box, plateY, plateX, prismAt, bar, turned, cyl, rod, pipe, sector, mesh, man, railing, live, half, many, rect, grains, emit, rec, planXZ, planYZ, text, E };
}
