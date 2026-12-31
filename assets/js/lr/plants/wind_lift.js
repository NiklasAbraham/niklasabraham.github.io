// Velocity triangle of a blade section; IEA 15 MW: R 120 m, tip-speed ratio 9, 5 to 7.55 rpm.
export default async function (el, K) {
  const { c, s, h, txt, mix, fmt } = K, R = 120, rad = Math.PI / 180; let r = 0.7, v = 8, W0;
  const stage = h('div', {}), ro = K.readout(), up = () => W0 && draw(W0);
  el.append(stage, K.row(K.slider({ label: 'Along the blade', min: 0.1, max: 1, step: 0.01, value: r, fmt: (x) => `${fmt(x * R, 0)} m of 120`, on: (x) => { r = x; up(); } }), K.slider({ label: 'Wind', min: 4, max: 10.5, step: 0.1, value: v, fmt: (x) => `${fmt(+x, 1)} m/s`, on: (x) => { v = x; up(); } })), ro);
  const arrow = (x0, y0, x1, y1, col, w = 2.6) => { const l = Math.hypot(x1 - x0, y1 - y0) || 1, a = (x1 - x0) / l, b = (y1 - y0) / l, k = Math.min(9, l * 0.6); return s('g', {}, s('line', { x1: x0, y1: y0, x2: x1 - a * k * 0.8, y2: y1 - b * k * 0.8, stroke: col, 'stroke-width': w }), s('path', { d: `M${x1} ${y1}L${x1 - a * k - b * k * 0.5} ${y1 - b * k + a * k * 0.5}L${x1 - a * k + b * k * 0.5} ${y1 - b * k - a * k * 0.5}Z`, fill: col })); };
  function draw(W) {
    const n = W < 560, H = n ? 400 : 350, om = Math.max(5, Math.min(7.55, ((9 * v) / R) * 60 / (2 * Math.PI))) * 2 * Math.PI / 60, ut = om * r * R, ua = (2 / 3) * v, phi = Math.atan2(ua, ut), be = phi - 6 * rad, app = Math.hypot(ut, ua);
    const cx = n ? W * 0.56 : W * 0.6, cy = n ? 150 : 135, S = n ? 120 : 190, C = n ? 130 : 200, sv = s('svg', { viewBox: `0 0 ${W} ${H}`, width: '100%', role: 'img', 'aria-label': 'Forces on a blade section' });
    sv.append(s('line', { x1: 8, x2: W - 8, y1: cy, y2: cy, stroke: c.line, 'stroke-dasharray': '5 5' }), txt(W - 8, cy - 11, 'plane of the rotor', { a: 'end', size: 12, c: c.mut }));
    // blade section: leading edge left, curved side down (downwind)
    const up_ = [], lo = []; for (let i = 0; i <= 24; i++) { const x = (1 - Math.cos((i / 24) * Math.PI)) / 2, th = 0.9 * (0.2969 * Math.sqrt(x) - 0.126 * x - 0.3516 * x * x + 0.2843 * x ** 3 - 0.1036 * x ** 4), cam = 0.16 * x * (1 - x); up_.push([x, cam - th]); lo.push([x, cam + th]); }
    const rot = ([x, y]) => { const X = (x - 0.3) * C, Y = y * C; return [cx + X * Math.cos(be) - Y * Math.sin(be), cy + X * Math.sin(be) + Y * Math.cos(be)]; }, pts = [...up_, ...lo.reverse()].map(rot);
    sv.append(s('path', { d: 'M' + pts.map((q) => q.map((z) => z.toFixed(1)).join(' ')).join('L') + 'Z', fill: mix(c.ink, c.paper, 0.78), stroke: c.ink, 'stroke-width': 1.3 }));
    // velocity triangle, ends at the leading edge
    const le = rot([0, 0]), ex = le[0] - 10, ey = le[1], ax = ex - S * Math.cos(phi), ay = ey - S * Math.sin(phi);
    sv.append(arrow(ax, ay, ax, ey, c.mut), arrow(ax, ey, ex, ey, mix(c.b, c.paper, 0.45)), arrow(ax, ay, ex, ey, c.b, 3.4));
    const Y2 = ay - 14; sv.append(txt(Math.max(4, ax - 20), Y2, `wind ${fmt(ua, 1)} m/s`, { size: 12.5, c: c.mut, w: 600, halo: true }), txt(Math.max(4, ax), ey + 17, `own motion ${fmt(ut, 0)} m/s`, { size: 12.5, c: mix(c.b, c.ink, 0.3), halo: true }), txt((ax + ex) / 2 + 14, (ay + ey) / 2 - 13, `apparent wind ${fmt(app, 0)} m/s`, { size: 12.5, w: 700, c: c.b, halo: true, a: 'start' }));
    // lift and its parts
    const L = n ? 150 : 165, lx = cx - L * Math.sin(phi), ly = cy + L * Math.cos(phi); sv.append(s('path', { d: `M${lx} ${ly}H${cx}M${lx} ${ly}V${cy}`, stroke: c.line, 'stroke-dasharray': '4 4' }), arrow(cx, cy, cx, ly, mix(c.a, c.paper, 0.5)), arrow(cx, cy, lx, cy, c.d, 5), arrow(cx, cy, lx, ly, c.a, 3.6));
    sv.append(txt(lx - 8, ly + 6, 'lift', { a: 'end', size: 14, w: 700, c: c.a }), txt(cx + 9, ly - 8, n ? 'push on the tower' : 'push on the tower: most of it', { size: 12.5, c: mix(c.a, c.ink, 0.2), halo: true }));
    sv.append(s('line', { x1: 10, x2: 30, y1: H - 12, y2: H - 12, stroke: c.d, 'stroke-width': 5 }), txt(37, H - 12, `drives the blade forwards: ${fmt(100 * Math.sin(phi), 0)} % of the lift`, { size: 12.5, w: 600 }));
    stage.replaceChildren(sv); ro.set([['Speed of this slice', `${fmt(ut * 3.6, 0)} km/h`], ['Rotor', `${fmt((om * 60) / 2 / Math.PI, 1)} turns/min`], ['Air comes in at', `${fmt(phi / rad, 0)}°`], ['Blade must be twisted by', `${fmt(be / rad, 0)}°`]]);
  }
  K.fit(stage, (W) => { W0 = W; draw(W); });
}
