// Small drawn objects shared by the walks of the part "The phone network" (session N, 1 Jan 2027). Same look as call.js.
/** draw(K, kind, x, y, {tone, z}) → <g>; g.lit(on) colours it. kinds: phone, mast, rack, wide, globe, server, book, desk */
export function draw(K, kind, x, y, o = {}) {
  const { c, s } = K, z = o.z || 1, tone = o.tone || c.a, g = s('g', { transform: `translate(${x} ${y}) scale(${z})`, stroke: c.ink, 'stroke-width': 1.5 / z, 'stroke-linejoin': 'round', 'stroke-linecap': 'round', fill: c.paper });
  const R = (a, b, w, h, rx, cls) => s('rect', { x: a, y: b, width: w, height: h, rx: rx || 0, class: cls });
  if (kind === 'phone') g.append(R(-13, -25, 26, 50, 5), R(-9.5, -20, 19, 36, 1.5, 'sc'), s('path', { d: 'M-3 20.5H3' }));
  else if (kind === 'mast') g.append(s('path', { d: 'M-11 26L-3 -20H3L11 26M-9.5 17L7 2M9.5 17L-7 2M-6 -4L4.5 -12M6 -4L-4.5 -12', fill: 'none' }), R(-13, -30, 6, 18, 1.5, 'sc'), R(7, -30, 6, 18, 1.5, 'sc'), R(-3, -33, 6, 18, 1.5, 'sc'));
  else if (kind === 'globe') g.append(s('circle', { r: 25, class: 'sc' }), s('ellipse', { rx: 11, ry: 25, fill: 'none' }), s('path', { d: 'M-25 0H25M-21.5 -12H21.5M-21.5 12H21.5', fill: 'none' }));
  else if (kind === 'book') g.append(R(-19, -25, 38, 50, 2), R(-19, -25, 8, 50, 2, 'sc'), ...[-15, -7, 1, 9, 17].map((v) => s('path', { d: `M-6 ${v}H13`, 'stroke-width': 1.1 })));
  else if (kind === 'desk') g.append(R(-24, -18, 48, 36, 3), R(-19, -13, 17, 26, 1, 'sc'), R(2, -13, 17, 26, 1, 'sc'), s('path', { d: 'M-2 -4H2M-2 4H2' }));
  else { const w = kind === 'wide' ? 27 : 17; g.append(R(-w, -26, 2 * w, 52, 2.5)); for (let r = 0; r < 4; r++) g.append(R(-w + 4, -21 + r * 11, 2 * w - 8, 8, 1, 'sc'), s('circle', { cx: w - 8, cy: -17 + r * 11, r: 1, fill: c.ink })); }
  g.lit = (on, t) => { g.setAttribute('opacity', on ? 1 : 0.38); g.querySelectorAll('.sc').forEach((e) => e.setAttribute('fill', on ? K.mix(t || tone, '#ffffff', 0.55) : c.soft)); }; g.lit(true); return g;
}
/** Point at fraction f along a list of points. */
export function along(P, f) {
  const L = P.slice(1).map((b, i) => Math.hypot(b.x - P[i].x, b.y - P[i].y)), T = L.reduce((a, b) => a + b, 0); let z = f * T, i = 0;
  while (i < L.length - 1 && z > L[i]) z -= L[i++]; const a = P[i], b = P[i + 1] || P[i], u = L[i] ? Math.min(1, z / L[i]) : 0; return [a.x + (b.x - a.x) * u, a.y + (b.y - a.y) * u, T];
}
/** Breaks a text into lines of at most n characters. */
export const wrap = (t, n) => String(t).split(' ').reduce((a, w) => { if (!a.length || (a[a.length - 1] + ' ' + w).length > n) a.push(w); else a[a.length - 1] += ' ' + w; return a; }, []);
/** A little card in HTML: heading and text or list. */
export const card = (K, head, tone) => { const b = K.h('div', { style: { fontSize: '13.5px', lineHeight: '1.42' } }), e = K.h('div', { style: { borderTop: `2px solid ${tone}`, padding: '7px 2px 4px', minWidth: 0 } }, K.h('div', { style: { fontSize: '12.5px', fontWeight: 600, color: K.mix(tone, K.c.ink, 0.25), marginBottom: '2px' } }, head), b); e.body = b; return e; };
/** An envelope that travels and the words on it. */
export function envelope(K, col) { const { s, c } = K; return s('g', {}, s('rect', { x: -11, y: -7.5, width: 22, height: 15, rx: 2, fill: c.paper, stroke: col || c.b, 'stroke-width': 1.8 }), s('path', { d: 'M-11 -6.5L0 2L11 -6.5', fill: 'none', stroke: col || c.b, 'stroke-width': 1.6 })); }
