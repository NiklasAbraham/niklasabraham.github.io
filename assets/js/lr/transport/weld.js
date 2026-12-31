import { stage as mk, rnd } from './track_lib.js';
const S = [
  ['Cut and leave a gap', 'The two rail ends are cut square, about 25 millimetres apart. They are set a little higher than the rest, because the weld shrinks as it cools and pulls them down. A steel ruler of one metre shows whether they are in line.'],
  ['Put a mould around it', 'Two halves of a sand mould, shaped like the rail, are clamped on from both sides. Sand paste seals the joints. Whatever leaks out here will be missing in the weld.'],
  ['Preheat', 'A gas and oxygen flame burns into the mould for <b>2 to 2½ minutes</b> and brings the rail ends to about <b>1,000 °C</b>. On cold steel the melt would freeze at once and would not stick.'],
  ['Light the mixture', 'The pot above holds iron oxide, aluminium powder and small pieces of steel. An igniter as hot as a sparkler starts it. In about <b>20 seconds</b> it burns through. No air is needed: the oxygen is in the rust.'],
  ['Steel sinks, slag floats', 'Now two liquids lie in the pot. The steel, about <b>2,400 °C</b>, is heavier and collects at the bottom. The slag of aluminium oxide floats on top. A few seconds of waiting separate them cleanly.'],
  ['The pour', 'A plug at the bottom melts and the steel runs into the mould by itself, steel first. It melts the rail ends and flows together with them. The slag comes last and runs over into a tray at the side.'],
  ['Wait and cut', 'After <b>4 to 5 minutes</b> the steel is solid and still glowing. The mould is broken off, and a hydraulic shear cuts away the lump on the rail head while it is soft.'],
  ['Cool, grind, test', 'About <b>half an hour</b> after the pour the first train may pass. The head is ground to a few tenths of a millimetre. Ultrasound searches for pores and cracks. Two rails have become one.'],
];
export default async function (el, K) {
  const { s, c, mix, txt } = K;
  K.stepper(el, { steps: S.map(([t, d]) => ({ t, d })), draw(st) {
    const box = K.h('div', {}); st.append(box); let i = 0, t0 = 0, R = null, now = 0;
    const show = (e, v) => { e.style.transition = 'opacity .5s'; e.style.opacity = v ? 1 : 0; };
    K.fit(box, (w) => {
      const n = w < 560, W = n ? 400 : 720, H = 400, { sv, f } = mk(K, W, H, w, 'Thermite weld'), cx = W / 2, g = s('g', {}), T = (x, y, t, o = {}) => txt(x, y, t, { ...o, size: f(n ? 12.5 : 13.5), halo: true });
      // rail in side view: head 330-352, web, foot; 1 mm = 0.62 px
      const top = 238, ht = 34, wb = 62, ft = 18, bot = top + ht + wb + ft, gap = 13, L0 = 0;
      const gid = 'wl' + Math.random().toString(36).slice(2, 7), defs = s('defs', {}), stops = [0, 1].map((k) => { const lg = s('linearGradient', { id: gid + k, x1: k ? 0 : 1, x2: k ? 1 : 0, y1: 0, y2: 0 }, [0, 0.12, 0.3, 0.6, 1].map((o) => s('stop', { offset: o }))); defs.append(lg); return lg; });
      const part = (y, h, sh, k) => s('rect', { x: k ? cx + gap : L0, y, width: k ? W - cx - gap : cx - gap, height: h, fill: `url(#${gid}${k})` }), shade = (y, h, o) => s('rect', { x: 0, y, width: W, height: h, fill: c.ink, opacity: o, 'pointer-events': 'none' });
      const rails = s('g', {}, [0, 1].map((k) => [part(top, bot - top, 0, k)]));
      // pieces
      const weld = s('g', {}), mould = s('g', {}), pot = s('g', {}), torch = s('g', {}), extra = s('g', {}), lab = s('g', {}), sleeper = [[cx - (n ? 150 : 250), 90], [cx + (n ? 150 : 250), 90]].map(([x, q]) => s('path', { d: `M${x - q / 2} ${bot + 5}h${q}l8 34h${-q - 16}z`, fill: '#d6d2cd', stroke: '#a9a39d' }));
      sv.append(defs, ...sleeper, rails, s('g', {}, [[top + ht, 0.16, wb]].map(([y, o, h]) => s('rect', { x: 0, y, width: cx - gap, height: h, fill: c.ink, opacity: o })), s('rect', { x: cx + gap, y: top + ht, width: W, height: wb, fill: c.ink, opacity: 0.16 })), weld, mould, pot, torch, extra, lab); box.replaceChildren(sv);
      const mc = '#d8c39a', ml = '#a58e60'; mould.append(...[-1, 1].map((d) => s('path', { d: `M${cx + d * gap} ${bot + 2}V${bot + 16}H${cx + d * 66}V${top - 34}H${cx + d * 30}V${top - 3}H${cx + d * 46}V${bot + 2}Z`, fill: mc, stroke: ml })), s('rect', { x: cx - 66, y: bot + 14, width: 132, height: 9, fill: mc, stroke: ml }), s('path', { d: `M${cx + 66} ${top - 26}h34v14h40v-20`, fill: 'none', stroke: '#6d737a', 'stroke-width': 3 }));
      const py = 84; const liquid = s('path', {}), slag = s('path', {}), grains = s('g', {}); { const r = rnd(5); for (let k = 0; k < 90; k++) { const y = py - 32 + r() * 78, m = y > py + 26 ? 34 : 48; grains.append(s('circle', { cx: cx - m + r() * m * 2, cy: y, r: 1.6 + r() * 1.5, fill: r() < 0.32 ? '#c7ccd1' : '#8c4a36' })); } }
      pot.append(s('path', { d: `M${cx - 62} ${py - 52}H${cx + 62}V${py + 26}L${cx + 14} ${py + 72}H${cx - 14}L${cx - 62} ${py + 26}Z`, fill: '#6d737a', stroke: '#454b52' }), s('path', { d: `M${cx - 52} ${py - 52}H${cx + 52}V${py + 22}L${cx + 6} ${py + 62}H${cx - 6}L${cx - 52} ${py + 22}Z`, fill: '#efe9e0' }), liquid, slag, grains);
      torch.append(s('path', { d: `M${cx} ${top - 42}V${top - 120}Q${cx} ${top - 150} ${cx + 40} ${top - 150}H${Math.min(W, cx + 190)}`, fill: 'none', stroke: '#6d737a', 'stroke-width': 9 }), s('path', { class: 'fl', fill: '#5aa7e0', opacity: 0.85 }), s('path', { class: 'f2', fill: '#fff3c4' }));
      R = { g: (T0, wd) => stops.forEach((lg) => [1, 0.72, 0.4, 0.12, 0].forEach((q, j) => lg.children[j].setAttribute('stop-color', T0 < 60 ? '#8a939d' : mix('#8a939d', c.heat(20 + (T0 - 20) * Math.pow(q, wd)), Math.min(1, q * 1.8))))), weld, mould, pot, torch, extra, lab, liquid, slag, grains, T, cx, top, bot, gap, py, W, n, ht, f };
      draw(true);
    });
    function pool(u) { // filled weld up to share u of the cavity
      const { cx, top, bot, gap } = R, y = bot + 14 - (bot + 14 - (top - 30)) * u; return `M${cx - gap - 3} ${bot + 14}H${cx + gap + 3}V${Math.max(y, top - 3)}${y < top - 3 ? `H${cx + 30}V${y}H${cx - 30}V${top - 3}` : ''}H${cx - gap - 3}Z`; }
    function draw(fresh) {
      if (!R) return; const { cx, top, bot, gap, py, T, n, W, ht } = R, q = now - t0, k = Math.min(1, q / 3.2);
      if (fresh) {
        show(R.mould, i >= 1 && i <= 5); show(R.pot, i >= 3 && i <= 5); show(R.torch, i === 2); R.weld.replaceChildren(); R.extra.replaceChildren(); const L = [], P = (x, y, tx, ty, t, a) => L.push(s('path', { d: `M${x} ${y}L${tx} ${ty}`, stroke: c.ink, 'stroke-width': 1 }), s('circle', { cx: x, cy: y, r: 2.6, fill: c.ink }), T(tx + (a === 'end' ? -5 : 5), ty, t, { a }));
        const X = n ? 78 : 130, l = cx - X, r = cx + X;
        if (i === 0) { P(cx, top + 60, r, top - 40, 'gap, 25 mm'); P(l - 20, top + 14, l - 20, top - 60, 'rail head', 'start'); L.push(s('rect', { x: cx - (n ? 130 : 200), y: top - 12, width: n ? 260 : 400, height: 9, fill: c.d, stroke: mix(c.d, c.ink, 0.4) })); P(cx - 90, top - 10, cx - 90, top - 96, 'straight edge, 1 m'); }
        if (i === 1) { P(cx + 56, top + 20, r, top - 60, 'sand mould'); P(cx, top + 70, l, top - 60, 'hollow', 'end'); }
        if (i === 2) { P(cx + 40, top - 150, r - 20, top - 190, 'gas + oxygen'); P(cx - gap - 6, top + 50, l, top - 40, '1,000 °C', 'end'); }
        if (i === 3) { P(cx + 30, py - 10, r, py - 40, 'iron oxide'); L.push(T(r + 5, py - 40 + R.f(17), '+ aluminium')); P(cx - 55, py + 10, l, py + 50, 'pot', 'end'); }
        if (i === 4) { P(cx + 34, py - 26, r, py - 50, 'slag, lighter'); P(cx + 14, py + 26, r, py + 40, 'steel, 2,400 °C'); P(cx, py + 66, l, py + 84, 'plug', 'end'); }
        if (i === 5) { P(cx + 108, top - 16, n ? cx + 82 : r + 20, top - 62, 'slag tray'); P(cx - 4, top + 60, l, top - 50, 'ends melt', 'end'); }
        if (i === 6) { P(cx + 24, top - 14, r, top - 70, 'lump, cut off'); P(cx, top + 60, l, top - 40, 'solid, glowing', 'end'); }
        if (i === 7) { P(cx, top + 50, r, top - 50, 'one piece'); P(cx - 60, top - 12, l, top - 90, 'ultrasound', 'end'); }
        R.lab.replaceChildren(...L);
      }
      const hot = i === 2 ? 20 + 980 * k : i === 3 || i === 4 ? 900 : i === 5 ? 900 + 600 * k : i === 6 ? 1450 - 550 * k : i === 7 ? 900 * (1 - k) ** 2 + 20 : 20; R.g(hot, i >= 5 ? 0.9 : 1.1);
      if (i === 2) { const a = 7 + Math.sin(now * 23) * 1.5, b = 200 - 86 + Math.sin(now * 17) * 6; R.torch.querySelector('.fl').setAttribute('d', `M${cx - 6} ${top - 42}Q${cx - a - 5} ${top + 30} ${cx} ${top - 42 + b + 50}Q${cx + a + 5} ${top + 30} ${cx + 6} ${top - 42}Z`); R.torch.querySelector('.f2').setAttribute('d', `M${cx - 3} ${top - 42}Q${cx - 5} ${top - 10} ${cx} ${top + 24}Q${cx + 5} ${top - 10} ${cx + 3} ${top - 42}Z`); }
      const vat = (y0, y1) => { const e = (y) => (y <= py + 22 ? 52 : 6 + (46 * (py + 62 - y)) / 40); return `M${cx - e(y0)} ${y0}H${cx + e(y0)}${y0 < py + 22 && y1 > py + 22 ? `V${py + 22}` : ''}L${cx + e(y1)} ${y1}H${cx - e(y1)}${y0 < py + 22 && y1 > py + 22 ? `L${cx - 52} ${py + 22}` : ''}Z`; };
      if (i === 3) { const y = py - 34 + 96 * k; R.grains.style.opacity = 1; [...R.grains.children].forEach((g) => { g.style.opacity = +g.getAttribute('cy') < y ? 0 : 1; }); R.liquid.setAttribute('d', k > 0.02 ? vat(py - 34, Math.min(py + 62, y)) : ''); R.liquid.setAttribute('fill', mix(c.heat(2000), c.heat(1500), 0.5 + 0.5 * Math.sin(now * 11))); R.slag.setAttribute('d', ''); R.extra.replaceChildren(...(k < 1 ? Array.from({ length: 12 }, (_, j) => { const u = (now * 1.3 + j * 0.31) % 1, a = -1.57 + (((j * 37) % 11) / 11 - 0.5) * 1.8; return s('circle', { cx: cx + Math.cos(a) * u * 80, cy: py - 48 + Math.sin(a) * u * 46 + u * u * 30, r: 2 * (1 - u) + 0.5, fill: c.heat(1500) }); }) : [])); }
      if (i === 4) { R.grains.style.opacity = 0; R.liquid.setAttribute('d', vat(py + 2, py + 62)); R.liquid.setAttribute('fill', c.heat(1750)); R.slag.setAttribute('d', vat(py - 34, py + 2)); R.slag.setAttribute('fill', '#b96a4a'); R.extra.replaceChildren(); }
      if (i === 5) { R.grains.style.opacity = 0; const y = py - 34 + 96 * k; R.liquid.setAttribute('d', k < 0.62 ? vat(Math.min(py + 60, py + 2 + 60 * (k / 0.62)), py + 62) : ''); R.liquid.setAttribute('fill', c.heat(1750)); R.slag.setAttribute('d', k < 0.98 ? vat(Math.min(py + 58, y), k < 0.62 ? Math.min(py + 61, py + 2 + 60 * (k / 0.62)) : py + 62) : ''); R.slag.setAttribute('fill', '#b96a4a'); const u = Math.min(1, k / 0.68), W2 = [s('path', { d: pool(u), fill: c.heat(1700) })]; if (k < 1) W2.push(s('rect', { x: cx - 4, y: py + 62, width: 8, height: Math.max(0, bot + 10 - (bot + 14 - (top - 30)) * u - py - 58), fill: k < 0.62 ? c.heat(1700) : '#b96a4a' })); if (k > 0.66) W2.push(s('path', { d: `M${cx + 66} ${top - 29}h34v12h40v3h-40v-6h-34z`, fill: '#b96a4a' }), s('rect', { x: cx - 29, y: top - 33, width: 96, height: 5, fill: '#b96a4a' })); R.weld.replaceChildren(...W2); R.extra.replaceChildren(); }
      if (i === 6) { const T1 = 1450 - 450 * k, off = Math.max(0, (k - 0.35) / 0.65), col = c.heat(T1); R.weld.replaceChildren(s('rect', { x: cx - gap - 3, y: top, width: 2 * gap + 6, height: bot - top + 12, fill: col, rx: 3 }), s('rect', { x: cx - 30 + off * 62, y: top - 24 + off * off * 4, width: 60, height: 24, fill: c.heat(T1 - 100), rx: 3, transform: `rotate(${off * 8} ${cx} ${top})` }), s('path', { d: `M${cx - 118 + off * 82} ${top - 5}h-26v-16h26z`, fill: '#5b636d' }), s('path', { d: `M${cx - 118 + off * 82} ${top - 21}v20h8z`, fill: '#2f363d' })); R.extra.replaceChildren(); }
      if (i === 7) { const T1 = 900 * (1 - k) ** 2 + 20; R.weld.replaceChildren(s('rect', { x: cx - gap - 1, y: top, width: 2 * gap + 2, height: bot - top + 10, rx: 3, fill: T1 < 60 ? '#939ca6' : mix('#939ca6', c.heat(T1), Math.min(1, T1 / 500)), stroke: '#6d757e', 'stroke-width': 0.8 })); const x = cx - 60 + 120 * (0.5 - 0.5 * Math.cos(now * 0.9)); R.extra.replaceChildren(...(k > 0.6 ? [s('rect', { x: x - 11, y: top - 12, width: 22, height: 11, rx: 2, fill: c.b }), ...[0, 1, 2, 3].map((j) => s('path', { d: `M${x - 7} ${top + 14 + ((j * 28 + now * 40) % 112)}q7 6 14 0`, fill: 'none', stroke: c.b, 'stroke-width': 1.6 }))] : [])); }
      if (i < 3 || i > 5) { R.liquid.setAttribute('d', ''); R.slag.setAttribute('d', ''); }
    }
    K.loop(box, (t) => { now = t; draw(false); });
    return (j) => { i = j; t0 = K.still() ? now - 9 : now; draw(true); };
  } });
}
