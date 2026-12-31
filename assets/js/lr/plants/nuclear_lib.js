// Shared by the small nuclear figures: a scene of fixed drawing units whose text keeps its size on every screen.
export function scene(stage, K, VW, VH, maxW, build) {
  const { s, txt } = K, svg = s('svg', { viewBox: `0 0 ${VW} ${VH}`, role: 'img', style: { display: 'block', margin: '0 auto' } }); stage.append(svg);
  let api = null, cur = 0;
  K.fit(stage, (w) => { const R = Math.min(w, maxW), f = VW / R; svg.setAttribute('width', R); svg.setAttribute('height', (VH * R) / VW); svg.replaceChildren(); api = build(svg, (x, y, t, o = {}) => txt(x, y, t, { ...o, size: (o.size || 13) * f }), f) || {}; if (api.at) api.at(cur); });
  return { at(i) { cur = i; if (api && api.at) api.at(i); }, tick(t, dt) { if (api && api.tick) api.tick(t, dt); }, svg };
}
export const ball = (K, x, y, r, col) => K.s('g', { transform: `translate(${x} ${y})` }, K.s('circle', { r, fill: col, stroke: K.mix(col, K.c.ink, 0.35), 'stroke-width': r * 0.12 }), K.s('circle', { cx: -r * 0.3, cy: -r * 0.35, r: r * 0.32, fill: '#fff', opacity: 0.45 }));
