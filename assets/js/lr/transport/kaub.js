// Kaub: gauge -> fairway depth -> cargo of a 110 m motor vessel. depth = gauge + 113 cm (WSV: 190 cm at 77 cm)
const DAYS = [[-6, '1 Oct 2026'], [25, '22 Oct 2018'], [77, 'Reference low'], [159, '31 Dec 2026'], [208, 'Average'], [257, 'Full ship']];
export const ship = (g) => { const depth = g + 113, dr = Math.min(350, depth - 20), t = Math.max(0, Math.min(1, (dr - 100) / 250)) * 250 * 11.3; return { depth, dr, t: Math.round(t / 10) * 10 }; };
export default async function (el, K) {
  const { s, h, txt, c } = K, read = K.readout(), box = h('div'); let g = 159, tgt = 159;
  const sl = K.slider({ label: 'Gauge at Kaub', min: -10, max: 320, step: 1, value: g, fmt: (v) => v + ' cm', on: (v) => { tgt = g = v; days.set(null, true); draw(); } });
  const days = K.seg(DAYS, (v) => { tgt = +v; sl.set(tgt, true); if (matchMedia('(prefers-reduced-motion: reduce)').matches) { g = tgt; draw(); } }, { value: 159 });
  el.append(K.row(days), K.row(sl), read, box);
  const draw = () => {
    const w = el.clientWidth, n = w < 560, sc = n ? w / 17 : Math.min(38, w / 21), H = sc * 8.1 + (n ? 178 : 118), bed = sc * 7.3, cx = n ? w * 0.55 : w * 0.53, y = (m) => bed - m * sc, { depth, dr, t } = ship(g), d = depth / 100, keel = d - Math.max(100, dr) / 100, ok = dr >= 100, k = ok ? keel : d - 1, hw = 5.7 * sc, top = k + 4.6, fill = t / 2825;
    const water = K.mix(c.b, '#ffffff', 0.72), rock = K.mix(c.mut, '#ffffff', 0.45), gx = n ? 44 : w * 0.17;
    const hull = `M${cx - hw} ${y(top)}V${y(k + 0.5)}Q${cx - hw} ${y(k)} ${cx - hw + 0.6 * sc} ${y(k)}H${cx + hw - 0.6 * sc}Q${cx + hw} ${y(k)} ${cx + hw} ${y(k + 0.5)}V${y(top)}h${-0.5 * sc}V${y(k + 0.55)}H${cx - hw + 0.5 * sc}V${y(top)}Z`;
    const iw = hw - 0.5 * sc, ch = fill * 3.6, lor = Math.ceil(t / 24), cols = n ? 21 : 42, lw = (w - 8) / cols;
    const svg = s('svg', { viewBox: `0 0 ${w} ${H}`, width: '100%', role: 'img', 'aria-label': 'Cross-section of the fairway with a ship' },
      s('rect', { x: 0, y: y(d), width: w, height: d * sc + sc * 0.8, fill: water }),
      s('path', { d: `M0 ${y(1.5)}L${sc * 0.8} ${y(1.2)}L${sc * 1.6} ${y(0.25)}L${sc * 2.4} ${bed}H${w - sc * 1.5}L${w - sc * 0.8} ${y(0.5)}L${w} ${y(1.3)}V${bed + sc * 0.8}H0Z`, fill: rock }),
      ch > 0.02 ? s('path', { d: `M${cx - iw} ${y(k + 0.55)}V${y(k + 0.55 + ch)}Q${cx} ${y(k + 0.55 + ch + 0.5 * Math.min(1, ch))} ${cx + iw} ${y(k + 0.55 + ch)}V${y(k + 0.55)}Z`, fill: c.d }) : null,
      s('path', { d: hull, fill: ok ? c.ink : c.a }), s('line', { x1: 0, x2: w, y1: y(d), y2: y(d), stroke: c.b, 'stroke-width': 1.5 }),
      txt(cx, y(k + 0.55 + Math.max(ch, 0.3) / 2), ok ? K.fmt(t, 0) + ' t of cargo' : 'too shallow even for the empty ship', { a: 'middle', size: n ? 13 : 15, w: 700, halo: ch < 1 }),
      [0, 1, 2, 3].map((m) => [s('rect', { x: gx - 7, y: y(1.13 + m + 1), width: 14, height: sc, fill: m % 2 ? c.paper : K.mix(c.a, '#ffffff', 0.55), stroke: c.ink, 'stroke-width': 0.7 }), txt(gx - 12, y(1.13 + m), String(m * 100), { a: 'end', size: 12.5, halo: true })]),
      s('line', { x1: gx - 9, x2: gx + 9, y1: y(d), y2: y(d), stroke: c.a, 'stroke-width': 3 }),
      txt(gx - 34 < 0 ? 4 : gx - 34, y(5.5), 'gauge ' + Math.round(g) + ' cm', { size: 12.5, w: 700, c: c.a, halo: true }),
      txt(cx, bed + sc * 0.42, `rock · fairway depth ${Math.round(depth)} cm`, { a: 'middle', size: 13, w: 600 }),
      n ? null : [s('path', { d: `M${cx + hw + 16} ${y(0)}V${y(d)}M${cx + hw + 11} ${y(0)}h10M${cx + hw + 11} ${y(d)}h10`, stroke: c.ink, fill: 'none' }), txt(cx + hw + 26, y(d / 2), Math.round(depth) + ' cm', { size: 13, w: 600, halo: true })],
      txt(4, bed + sc * 0.8 + 18, `${lor} lorries of 24 t would carry the same`, { size: 13, w: 600 }),
      [...Array(118)].map((_, i) => { const X = 4 + (i % cols) * lw, Y = bed + sc * 0.8 + 32 + Math.floor(i / cols) * (n ? 20 : 22), u = lw / 16; return s('path', { d: `M${X} ${Y}h${9.5 * u}v${6 * u}h${-9.5 * u}ZM${X + 10.3 * u} ${Y + 1.4 * u}h${2.6 * u}l${1 * u} ${2 * u}v${2.6 * u}h${-3.6 * u}Z`, fill: i < lor ? c.a : c.line }); }));
    box.replaceChildren(svg);
    read.set([['Fairway depth', Math.round(depth) + ' cm'], ['Ship may sit', (ok ? Math.round(dr) : '–') + (ok ? ' cm deep' : '')], ['Cargo', K.fmt(t, 0) + ' t'], ['Of a full load', Math.round(fill * 100) + ' %'], ['Ships for 4,600 t', t ? String(Math.ceil(4600 / t)) : 'none can pass']]);
  };
  K.fit(el, draw); K.loop(box, (_, dt) => { if (Math.abs(tgt - g) < 0.4) { if (g !== tgt) { g = tgt; draw(); } return; } g += (tgt - g) * Math.min(1, dt * 3); draw(); });
}
