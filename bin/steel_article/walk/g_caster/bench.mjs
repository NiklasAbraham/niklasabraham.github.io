// The bench every machine stands on: camera, solids that record their true shape for the audit, base plate, ruler, feet, label plate.
// Nothing here knows about casting. Copy it unchanged for the next machine.
//
// Machine coordinates, in metres: u along the machine (screen: right and up), w behind the cut (screen: left and up; w < 0 is in front),
// z up. The clean cut that opens the machine is the plane w = 0, and it faces the viewer.
import { homedir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
const KIT = join(homedir(), '.claude/skills/anatomy/kit');
const load = (f) => import(pathToFileURL(join(KIT, f)).href);
export const k = await load('iso-kit.mjs');
export const G = await load('lathe.mjs');
export const A = await load('audit.mjs');
export const { tubePieces, tubeSvg } = await load('tube.mjs');

export const S = 10;                                              // kit units per metre
export const W3 = (u, w, z) => [-w * S, -u * S, z * S];

// The soft shadow under the plate, without a blur filter: Safari does not draw one here, Chromium computes it again with every picture.
// The outline of the plate grown in ten steps after the bell curve of a 9 px blur; three tints in turn, so that whole steps of brightness come out (after an idea in machines/mill.mjs)
function softShadow(d) {
  const hull = d.match(/-?[\d.]+ -?[\d.]+/g).map((q) => q.split(' ').map(Number)).filter((q, i, l) => !i || Math.hypot(q[0] - l[i - 1][0], q[1] - l[i - 1][1]) > 0.05), mid = [0, 1].map((k) => hull.reduce((a, q) => a + q[k], 0) / hull.length);
  const grow = (v) => 'M' + hull.map((q, i) => { const a = hull[(i - 1 + hull.length) % hull.length], c = hull[(i + 1) % hull.length], l = Math.hypot(c[0] - a[0], c[1] - a[1]) || 1; let n = [(c[1] - a[1]) / l, (a[0] - c[0]) / l]; if (n[0] * (q[0] - mid[0]) + n[1] * (q[1] - mid[1]) < 0) n = [-n[0], -n[1]]; return (q[0] + n[0] * v).toFixed(1) + ' ' + (q[1] + n[1] * v).toFixed(1); }).join('L') + 'Z';
  return `<g transform="translate(0 3)" fill-opacity=".025">${[16.5, 11.9, 8.9, 6.5, 4.4, 2.4, 0.5, -1.4, -3.4, -5.6].map((v, i) => `<path d="${grow(v)}" fill="${['#8787af', '#878787', '#87afaf'][i % 3]}"/>`).join('')}</g>`;
}

export function bench({ width, height, extremes, camera, pad = 16 }) {
  const P = k.fitProjection(extremes.map((p) => W3(...p)), width, height, { pad, ...camera });
  const V = G.viewOf(P), KS = G.scaleOf(P);
  const at = (u, w, z) => k.iso(W3(u, w, z), P);
  const line = (pts, closed = false) => k.pathOf(pts.map((p) => at(...p)), closed);
  const Ln = (d, style) => k.lineSvg(d, style), Sd = (p, style) => k.solidSvg(p, style), Dots = (pts, style) => k.dotsSvg(pts.map((p) => at(...p)), style);
  const R = A.recorder(P);
  const layers = {};                                              // parts with { layer: 'x' } are kept apart, for things the page moves in front
  const put = (part, ref, svg, shapes, { bias = 0, side, name, layer, ...rest } = {}) => {
    if (layer) { (layers[layer] ??= []).push({ key: G.dot3(W3(...ref), V) + bias, svg, part, side }); return null; }
    return R.put({ at: W3(...ref), bias, svg, shapes, piece: 'm', name: name ?? R.nameFor(part), part, side, ...rest });
  };

  // a prism lying across the machine: polygon in the (u, z) plane, from w0 (front) to w1 (back)
  const XF = G.frameOf([0, 0, 0], [1, 0, 0], [0, -1, 0], [0, 0, 1]);
  const signed = (q) => q.reduce((a, [x, y], i) => { const [x2, y2] = q[(i + 1) % q.length]; return a + x * y2 - x2 * y; }, 0);
  const facing = (q) => (signed(q) < 0 ? [...q].reverse() : q);
  const runs = (flags, want) => {
    const n = flags.length, out = []; const start = flags.findIndex((f, i) => f !== flags[(i + n - 1) % n]);
    if (start < 0) return flags[0] === want ? [Array.from({ length: n + 1 }, (_, i) => i % n)] : [];
    let run = null;
    for (let s = 0; s < n; s++) { const i = (start + s) % n; if (flags[i] === want) { run ??= [i]; run.push((i + 1) % n); } else if (run) { out.push(run); run = null; } }
    if (run) out.push(run);
    return out;
  };
  // like the kit's prismOf, but right for concave outlines too (a curved beam, a trough). F.a points along the prism
  const prismPaths = (F, poly, s0, s1) => {
    const ring = signed(poly) > 0 ? poly : [...poly].reverse(), n = ring.length;
    const w3 = (s, [x, y]) => [0, 1, 2].map((i) => F.o[i] + F.a[i] * s + F.u[i] * x + F.v[i] * y);
    const capNear = G.dot3(F.a, V) > 0, [ns, fs] = capNear ? [s1, s0] : [s0, s1];
    const near = ring.map((p) => k.iso(w3(ns, p), P)), far = ring.map((p) => k.iso(w3(fs, p), P));
    const normals = ring.map(([x0, y0], i) => { const [x1, y1] = ring[(i + 1) % n]; return G.unit3(G.add3(G.mul3(F.u, y1 - y0), G.mul3(F.v, -(x1 - x0)))); });
    const seen = normals.map((m) => G.dot3(m, V) > 1e-9);
    const outline = [], crease = [];
    for (const r of runs(seen, false)) outline.push(k.pathOf(r.map((i) => near[i])));
    for (const r of runs(seen, true)) { crease.push(k.pathOf(r.map((i) => near[i]))); outline.push(k.pathOf(r.map((i) => far[i]))); }
    for (let i = 0; i < n; i++) {
      const j = (i + n - 1) % n;
      if (seen[j] !== seen[i]) outline.push(k.pathOf([near[i], far[i]]));
      else if (seen[i] && G.dot3(normals[i], normals[j]) < 0.9) crease.push(k.pathOf([near[i], far[i]]));
    }
    const parts = [k.pathOf(facing(near), true), k.pathOf(facing(far), true)], b = [[], [], [], [], []];
    for (let i = 0; i < n; i++) if (seen[i]) { const q = k.pathOf(facing([near[i], near[(i + 1) % n], far[(i + 1) % n], far[i]]), true); parts.push(q); b[G.toneOf(normals[i], P)].push(q); }
    b[G.toneOf(capNear ? F.a : G.mul3(F.a, -1), P)].push(k.pathOf(facing(near), true));
    return { fill: parts.join(''), outline: outline.join(''), crease: crease.join(''), top: b[4].join(''), shades: b.slice(0, 4).map((x) => x.join('')) };
  };
  const mid = (poly) => [0, 1].map((i) => poly.reduce((a, p) => a + p[i], 0) / poly.length);
  const extra = (o) => (o.extra ? o.extra : '');

  const cross = (part, poly, w0, w1, style = {}, o = {}) => {     // across the machine
    const q = poly.map(([u, z]) => [u * S, z * S]), shape = R.solid(A.prism(XF, q, -w1 * S, -w0 * S, { name: R.nameFor(part) }));
    const [u, z] = mid(poly);
    return put(part, o.ref ?? [u, (w0 + w1) / 2, z], Sd(prismPaths(XF, q, -w1 * S, -w0 * S), { tone: 'mid', ...style, inner: o.inner ?? '' }) + extra(o), [shape], { ...o, name: shape.name });
  };
  const box = (part, [u0, w0, z0], [u1, w1, z1], style = {}, o = {}) => {
    const plan = { x: -w1 * S, y: -u1 * S, w: (w1 - w0) * S, d: (u1 - u0) * S, r: (o.r ?? 0.03) * S };
    const shape = R.solid(A.slab(plan, z0 * S, (z1 - z0) * S, { name: R.nameFor(part) }, 3));
    return put(part, [(u0 + u1) / 2, (w0 + w1) / 2, (z0 + z1) / 2], Sd(k.slabOf(plan, z0 * S, (z1 - z0) * S, P, 3, o.bevel ?? 0), { tone: 'mid', ...style, inner: o.inner ?? '' }) + extra(o), [shape], { ...o, name: shape.name });
  };
  // along the machine: polygon in the (w, z) plane, from u0 to u1
  const LF = G.frameOf([0, 0, 0], [0, 1, 0], [-1, 0, 0], [0, 0, 1]);
  const long = (part, poly, u0, u1, style = {}, o = {}) => {
    const q = poly.map(([w, z]) => [w * S, z * S]), shape = R.solid(A.prism(LF, q, -u1 * S, -u0 * S, { name: R.nameFor(part) }));
    const [w, z] = mid(poly);
    return put(part, o.ref ?? [(u0 + u1) / 2, w, z], Sd(prismPaths(LF, q, -u1 * S, -u0 * S), { tone: 'mid', ...style, inner: o.inner ?? '' }) + extra(o), [shape], { ...o, name: shape.name });
  };
  // the back half of an upright round part, cut by the plane w = 0
  const half = (part, u, r, z0, z1, style = {}, o = {}) => {
    const n = o.steps ?? 24, ring = Array.from({ length: n + 1 }, (_, i) => { const a = (Math.PI * i) / n; return [-r * Math.sin(a) * S, (-u - r * Math.cos(a)) * S]; });
    const shape = R.solid(A.extruded(ring, z0 * S, (z1 - z0) * S, { name: R.nameFor(part) }));
    return put(part, [u, r * 0.4, (z0 + z1) / 2], Sd(k.extrude(ring, z0 * S, (z1 - z0) * S, P), { tone: 'mid', ...style, inner: o.inner ?? '' }) + extra(o), [shape], { ...o, name: shape.name });
  };
  const dirs = { u: [0, -1, 0], w: [-1, 0, 0], z: [0, 0, 1], front: [1, 0, 0] };
  const turned = (part, o3, axis, profile, style = {}, o = {}) => { // turned part: profile [[s, r], ...] in metres along `axis` from o3
    const F = G.frameAlong(W3(...o3), Array.isArray(axis) ? axis : dirs[axis]), prof = profile.map(([s, r, f]) => (f ? [s * S, r * S, f] : [s * S, r * S]));
    const shape = R.solid(A.solid(F, prof, { name: R.nameFor(part) }));
    const m = (prof[0][0] + prof.at(-1)[0]) / 2, c = G.add3(F.o, G.mul3(F.a, m));
    const svg = Sd(G.solidOf(prof, F, P, { bevel: o.bevel ?? 0 }), { tone: 'mid', ...style, inner: o.seams ? o.seams.map((s) => Ln(G.arcOf(F, s[0] * S, s[1] * S, P), { tone: 'faint' })).join('') : '' });
    return put(part, [-c[1] / S, -c[0] / S, c[2] / S], svg + (o.face ? o.face(F) : '') + extra(o), [shape], { ...o, name: shape.name });
  };
  const disc = (part, o3, axis, len, r, style, o) => turned(part, o3, axis, [[0, r], [len, r]], style, o);
  const pipe = (part, pts, r, o = {}) => {                        // pts in machine metres; ends land on real parts
    const route = G.fillet(pts.map((p) => W3(...p)), (o.bend ?? r * 2.6) * S, 7, { P, tube: r * S }), name = R.nameFor(part);
    const runsRec = R.route(name, route, r * S, { limp: o.limp ?? false, piece: 'm', touch: o.touch, bundle: o.bundle });
    tubePieces(route, r * S, P, { maxLength: (o.chunk ?? 1.2) * S, ...(o.tube ?? {}) }).forEach((p, i) => {
      R.put({ at: null, key: G.dot3(p.mid, V), svg: tubeSvg(p, { tone: o.tone ?? 'mid' }), shapes: [A.tube(p.points, p.radii, { name: `${name}:${i}`, owner: name })], piece: 'm', name: `${name}:${i}`, part, side: o.side, route: name, chunk: i });
    });
    return runsRec;
  };

  // base plate on feet, groove, corner screws, ruler in metres on the front edge, one engraved label plate
  const base = ({ u0, u1, w0, w1, z = 0, h = 0.7, foot = 0.35, label, zero = 0, to }) => {
    const plan = { x: -w1 * S, y: -u1 * S, w: (w1 - w0) * S, d: (u1 - u0) * S, r: 0.5 * S }, out = [];
    out.push(softShadow(k.haloOf(plan, (z - h - foot) * S, 6, P)));
    const feet = []; for (let i = 0; i <= 4; i++) for (const w of [w0 + 0.9, w1 - 0.9]) feet.push([u0 + 1.1 + (i * (u1 - u0 - 2.2)) / 4, w]);
    feet.sort((a, b) => k.depthOf(W3(...a, 0), P) - k.depthOf(W3(...b, 0), P));
    for (const [u, w] of feet) { const [x, y] = W3(u, w, 0); out.push(Sd(k.cylinder(x, y, 0.55 * S, (z - h - foot) * S, 0.1 * S, P, 24), { tone: 'lo' }), Sd(k.cylinder(x, y, 0.42 * S, (z - h - foot + 0.1) * S, (foot - 0.1) * S, P, 24), { tone: 'mid' })); }
    out.push(Sd(k.slabOf(plan, (z - h) * S, h * S, P, 8, 0.8), { tone: 'mid', inner: Ln(k.sideSeam(plan, (z - h * 0.72) * S, P, 8), { tone: 'faint' }) }));
    out.push(Ln(k.planOutline(k.insetPlan(plan, 0.28 * S), z * S, P), { tone: 'lo' }));
    const cs = k.corners(plan, 0.75 * S);
    for (const [x, y] of cs) out.push(Ln(k.ring(x, y, 1.9, z * S, P, 18), { tone: 'lo' }));
    out.push(k.dotsSvg(cs.map(([x, y]) => k.iso([x, y, z * S], P)), { size: 0.6 }));
    // ruler: a strip along the front edge, a tick every metre, a long one every five
    const a = zero - 1, b = to + 1, rw = w0 + 0.42, plate = { x: -(rw + 0.62) * S, y: -b * S, w: 0.62 * S, d: (b - a) * S, r: 0.08 * S }, rt = z + 0.07;
    out.push(Sd(k.slabOf(plate, z * S, 0.07 * S, P, 3), { tone: 'lo', crease: 'none' }));
    const minor = [], major = [];
    for (let m = zero; m <= to; m++) (m % 5 ? minor : major).push(line([[m, rw, rt], [m, rw + (m % 5 ? 0.24 : 0.42), rt]]));
    out.push(Ln(minor.join(''), { tone: 'lo' }), Ln(major.join(''), { tone: 'mid' }));
    if (label) {
      const { u, w, text } = label, L = { x: -(w + 0.62) * S, y: -(u + 3.4) * S, w: 1.24 * S, d: 3.4 * S, r: 0.12 * S };
      out.push(Sd(k.slabOf(L, z * S, 0.08 * S, P, 4), { tone: 'mid' }), Ln(k.planOutline(k.insetPlan(L, 0.13 * S), (z + 0.08) * S, P), { tone: 'faint' }));
      const [ax, ay] = at(u + 0.4, w, z + 0.08), [bx, by] = at(u + 1.4, w, z + 0.08), [cx, cy] = at(u + 0.4, w + 1, z + 0.08), f = (v) => v.toFixed(4);
      out.push(`<text class="iso-face-text" data-tone="mid" transform="matrix(${f((bx - ax) / KS)} ${f((by - ay) / KS)} ${f(-(cx - ax) / KS)} ${f(-(cy - ay) / KS)} ${f(ax)} ${f(ay)})" font-size="${f(0.052 * KS)}" dy=".34em">${text}</text>`);
      out.push(k.dotsSvg([[u + 0.2, w], [u + 3.2, w]].map(([x, y]) => at(x, y, z + 0.08)), { size: 0.5 }));
    }
    R.solid(A.slab(plan, (z - h) * S, h * S, { name: 'stand.plate', ground: true }));
    return out.join('');
  };

  // sort and write the parts. Neighbouring items of one part and side share a group, so the page stays small
  const sorted = () => { A.settle(R, P); R.items.sort((a, b) => a.key - b.key); return write(R.items); };
  const layer = (name) => write((layers[name] ?? []).sort((a, b) => a.key - b.key));
  const write = (items) => {
    let out = '', open = null;
    for (const i of items) {
      const tag = `${i.part}|${i.side ?? ''}`;
      if (tag !== open) { if (open) out += '</g>'; out += `<g data-p="${i.part}"${i.side ? ` data-side="${i.side}"` : ''}>`; open = tag; }
      out += i.svg;
    }
    return out + (open ? '</g>' : '');
  };
  return { P, V, KS, R, S, at, line, Ln, Sd, Dots, put, cross, long, half, box, turned, disc, pipe, base, sorted, layer, k, G, A, dirs, prismPaths, XF };
}
