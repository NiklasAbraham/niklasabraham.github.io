// Small isometric drawing set for coal.js and gas.js on top of iso-kit. World: x to the right, y towards the viewer, z up.
import { iso, slabOf, cylinder, extrude, fitProjection } from '../iso-kit.mjs';

export function world(K, pts, w, h, o = {}) {
  const { s, c, mix } = K, P = fitProjection(pts, w, h, { pad: o.pad ?? 10, azimuth: o.az ?? 60, elevation: o.el ?? 28, headroom: o.headroom || 0 });
  const p3 = (q) => iso(q, P), D = (list, close) => 'M' + list.map((q) => p3(q).map((v) => v.toFixed(1)).join(' ')).join('L') + (close ? 'Z' : ''), k = Math.hypot(p3([1, 0, 0])[0] - p3([0, 0, 0])[0], p3([1, 0, 0])[1] - p3([0, 0, 0])[1]) / 0.9;
  const tones = (b) => [mix(b, c.ink, 0.24), mix(b, c.ink, 0.15), mix(b, c.ink, 0.07), b], edge = 'var(--o,' + mix(c.line, c.mut, 0.75) + ')';
  const solid = (q, b = '#e6e9e8', a = {}) => { const t = tones(b); return s('g', a, s('path', { d: q.fill, fill: b }), q.shades.map((d, i) => (d ? s('path', { d, fill: t[i], stroke: t[i], 'stroke-width': 0.4 }) : null)), s('path', { d: q.top, fill: mix(b, '#ffffff', 0.55) }), s('path', { d: q.outline + (a.crease === false ? '' : q.crease), fill: 'none', stroke: edge, 'stroke-width': 0.9, 'stroke-linejoin': 'round' })); };
  const box = (x, y, z, W, d, H, b, r = 0.4) => solid(slabOf({ x, y, w: W, d, r }, z, H, P, 2), b);
  const cyl = (x, y, r, z, H, b) => solid(cylinder(x, y, r, z, H, P, 36), b, { crease: false });
  const poly = (list, fill, a = {}) => s('path', { d: D(list, true), fill, stroke: edge, 'stroke-width': 0.9, 'stroke-linejoin': 'round', ...a });
  const line = (list, col = edge, W = 1, a = {}) => s('path', { d: D(list), fill: 'none', stroke: col, 'stroke-width': W, 'stroke-linejoin': 'round', 'stroke-linecap': 'round', ...a });
  /** open room seen from the front right: floor, back wall and left wall, front and right side cut away */
  const room = (x, y, z, W, d, H, b = '#eceeed', t = 1.4) => s('g', {}, poly([[x, y, z], [x + W, y, z], [x + W, y + d, z], [x, y + d, z]], mix(b, c.ink, 0.06)), poly([[x, y, z], [x + W, y, z], [x + W, y, z + H], [x, y, z + H]], b), poly([[x, y, z], [x, y + d, z], [x, y + d, z + H], [x, y, z + H]], mix(b, c.ink, 0.1)),
    poly([[x - t, y - t, z + H], [x + W, y - t, z + H], [x + W, y, z + H], [x, y, z + H], [x, y + d, z + H], [x - t, y + d, z + H]], c.ink, { 'fill-opacity': 0.55, stroke: 'none' }), poly([[x + W, y - t, z], [x + W, y, z], [x + W, y, z + H], [x + W, y - t, z + H]], c.ink, { 'fill-opacity': 0.55, stroke: 'none' }), poly([[x - t, y + d, z], [x, y + d, z], [x, y + d, z + H], [x - t, y + d, z + H]], c.ink, { 'fill-opacity': 0.55, stroke: 'none' }));
  const ringX = (x, cy, cz, r, a0 = 0, a1 = 360, n = 36) => Array.from({ length: n + 1 }, (_, i) => { const t = ((a0 + ((a1 - a0) * i) / n) * Math.PI) / 180; return [x, cy + r * Math.cos(t), cz + r * Math.sin(t)]; });
  /** wheel on the x axis with blades; hub r0, tip r1. node.turn(angle) moves the blades */
  const wheel = (x, cy, cz, r0, r1, b, n = 20) => {
    const bl = s('path', { fill: 'none', stroke: mix(b, c.ink, 0.5), 'stroke-width': 0.9 }), g = s('g', {}, s('path', { d: D(ringX(x - 0.9, cy, cz, r1), true), fill: mix(b, c.ink, 0.35), stroke: edge, 'stroke-width': 0.7 }), s('path', { d: D(ringX(x, cy, cz, r1), true), fill: b, stroke: edge, 'stroke-width': 0.8 }), bl, s('path', { d: D(ringX(x + 0.1, cy, cz, r0), true), fill: mix(b, '#ffffff', 0.6), stroke: edge, 'stroke-width': 0.7 }));
    g.turn = (t) => { let d = ''; for (let i = 0; i < n; i++) { const q = t + (i * 2 * Math.PI) / n, C = Math.cos(q), S = Math.sin(q); d += D([[x, cy + r0 * C, cz + r0 * S], [x, cy + r1 * 0.97 * C, cz + r1 * 0.97 * S]]); } bl.setAttribute('d', d); }; g.turn(0); return g;
  };
  /** round body along x: stations [[x, r], …]; from angle a0 to a1 (0 = towards viewer, 90 = up) */
  const barrel = (st, cy, cz, b, a0 = -118, a1 = 62, cap = true) => { const g = s('g', {}), n = 14, T = tones(b), up = [];
    for (let j = 0; j < n; j++) { const q0 = a0 + ((a1 - a0) * j) / n, q1 = a0 + ((a1 - a0) * (j + 1)) / n, f = (r, q) => [cy + r * Math.cos((q * Math.PI) / 180), cz + r * Math.sin((q * Math.PI) / 180)], m = Math.sin((((q0 + q1) / 2 + 20) * Math.PI) / 180), col = mix(mix(b, c.ink, 0.3), mix(b, '#ffffff', 0.55), (m + 1) / 2); g.append(s('path', { d: D([...st.map(([x, r]) => [x, ...f(r, q0)]), ...[...st].reverse().map(([x, r]) => [x, ...f(r, q1)])], true), fill: col, stroke: col, 'stroke-width': 0.6 })); }
    const f = (q) => st.map(([x, r]) => [x, cy + r * Math.cos((q * Math.PI) / 180), cz + r * Math.sin((q * Math.PI) / 180)]); g.append(line(f(a0), edge, 1), line(f(a1), edge, 1)); const e = st[st.length - 1], a = st[0]; g.append(line(ringX(a[0], cy, cz, a[1], a0, a1), edge, 0.9)); if (cap) g.append(poly(ringX(e[0], cy, cz, e[1]), mix(b, '#ffffff', 0.3))); else g.append(line(ringX(e[0], cy, cz, e[1], a0, a1), edge, 0.9)); return g; };
  /** moving dots along a path; node.go(t) shifts them */
  const flow = (list, col, W = 3, o2 = {}) => { const d = D(list), m = s('path', { d, fill: 'none', stroke: col, 'stroke-width': W, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'stroke-dasharray': `0.1 ${W * 2.6}` }), g = s('g', { class: 'fl' }, s('path', { d, fill: 'none', stroke: mix(col, '#ffffff', 0.72), 'stroke-width': W + 3.5, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }), s('path', { d, fill: 'none', stroke: mix(col, '#ffffff', 0.45), 'stroke-width': 0.8, 'stroke-linejoin': 'round' }), m); g.go = (t) => m.setAttribute('stroke-dashoffset', (-(t * (o2.v || 22)) % (W * 2.6 * 40)).toFixed(1)); return g; };
  const at = (q, ...kids) => { const [x, y] = p3(q); return s('g', { transform: `translate(${x.toFixed(1)} ${y.toFixed(1)})` }, kids); };
  return { P, p3, D, k, solid, box, cyl, poly, line, room, ringX, wheel, barrel, flow, at, edge, extrude: (ring, z, H, b) => solid(extrude(ring, z, H, P), b) };
}

/** Frame shared by both plants: one drawing, one active part, camera that follows on narrow screens. scene(W, add) fills parts. */
export function plant(K, stage, o) {
  const { s, c, txt, mix } = K; let cur = 0, paint = () => {};
  const movers = []; K.loop(stage, (t) => movers.forEach((f) => f(t)));
  K.fit(stage, (w) => {
    movers.length = 0; const narrow = w < 640, z = narrow ? (o.zoom || 2.3) : 1, probe = world(K, o.pts, w * z, 4000, { pad: 14, az: o.az, el: o.el }), ys = o.pts.map((q) => probe.p3(q)[1]), S = Math.max(...ys) - Math.min(...ys) + 28 + (o.headroom || 0), H = narrow ? 390 : Math.round(S), W = world(K, o.pts, w * z, S, { pad: 14, az: o.az, el: o.el, headroom: o.headroom });
    const cam = s('g', { style: 'transition:transform .7s cubic-bezier(.32,.72,0,1)' }), top = s('g', {}), svg = s('svg', { viewBox: `0 0 ${w} ${H}`, width: '100%', height: H, role: 'img', 'aria-label': o.label, style: 'display:block;overflow:hidden' }, cam), parts = [];
    /** add(steps, node(s), kind): kind 'body' = always seen, outline dark when active; 'glow' = colour that is faint unless active; 'only' = seen only when active */
    const add = (steps, nodes, kind = 'body') => { const g = s('g', { style: 'transition:opacity .45s' }, nodes); parts.push({ g, steps, kind }); cam.append(g); [].concat(nodes).flat(3).forEach((n) => { if (n?.go) movers.push((t) => n.go(t)); if (n?.turn) movers.push((t) => n.turn(t * (n.speed ?? 1.6))); }); return g; };
    const each = (f) => movers.push(f);
    o.scene(W, add, each, narrow); cam.append(top);
    paint = () => {
      parts.forEach((q) => { const on = q.steps.includes(cur); if (q.kind === 'body') q.g.style.setProperty('--o', on ? c.ink : mix(c.line, c.mut, 0.7)); else q.g.style.opacity = on ? 1 : q.kind === 'only' ? 0 : 0.3; });
      const L = o.steps[cur].at, f = W.p3(o.steps[cur].focus || L[0]); let dx = 0, dy = 0;
      if (narrow) { dx = Math.min(0, Math.max(w - w * z, w / 2 - f[0])); dy = Math.min(24, Math.max(H - S - 10, H / 2 - f[1])); } cam.style.transform = `translate(${dx}px,${dy}px)`;
      top.replaceChildren(); if (!L) return; const [p, off, lab, val] = L, q = W.p3(p), n = Math.max(lab.length * 7.4, (val || '').length * 7.2) + 20; let bx = q[0] + (off[0] * (narrow ? 0.7 : 1)) - n / 2, by = q[1] + off[1] * (narrow ? 0.8 : 1); bx = Math.max(6 - dx, Math.min(w - n - 6 - dx, bx)); by = Math.max(6 - dy, Math.min(H - 48 - dy, by));
      const bh = val ? 42 : 25; top.append(s('path', { d: `M${q[0]} ${q[1]}L${Math.max(bx + 10, Math.min(bx + n - 10, q[0]))} ${by > q[1] ? by : by + bh}`, stroke: c.ink, 'stroke-width': 1.2, fill: 'none' }), s('circle', { cx: q[0], cy: q[1], r: 3.4, fill: c.ink }), s('rect', { x: bx, y: by, width: n, height: bh, rx: 6, fill: '#fff', stroke: c.ink, 'stroke-width': 1 }), txt(bx + 10, by + 13, lab, { size: 13, w: 650 }), val ? txt(bx + 10, by + 30, val, { size: 12.5, c: c.a, w: 600 }) : '');
    };
    stage.replaceChildren(svg); movers.forEach((f) => f(0)); paint();
  });
  return (i) => { cur = i; paint(); };
}
