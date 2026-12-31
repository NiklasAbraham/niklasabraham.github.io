// Transmit power against what arrives, both on a log scale.
const P = [['Bluetooth earpiece', 0.0025], ['Wi-Fi at 2.4 GHz', 0.1], ['Cordless phone (DECT)', 0.25], ['Wi-Fi, 5 GHz, upper part', 1], ['Ship on channel 16', 25], ['TV mast, one multiplex', 5e4], ['FM mast, one station', 1e5], ['Navy station, 23.4 kHz', 8e5]];
const f = (w, r) => w / (4 * Math.PI * r * r);
const A = [['Bluetooth earpiece, 5 cm', f(0.0025, 0.05) / 9.87], ['Cordless phone base, 1 m', f(0.25, 1) / 9.48], ['Wi-Fi router, 1 m', f(0.1, 1) / 9.87], ['Wi-Fi router, 5 m', f(0.1, 5) / 9.87], ['FM mast 100 kW, 5 km', f(164000, 5000) / 2.08], ['TV mast 50 kW, 5 km', f(82000, 5000) / 3.01]];
export default async function (el, K) {
  const { c, s, h, txt, mix } = K; let v = 'p', redraw = () => {}; const box = h('div', {});
  el.append(K.row(K.seg([['p', 'How strongly it sends'], ['a', 'What arrives, against the limit']], (k) => { v = k; redraw(); }, { label: 'View' })), box);
  K.fit(box, (w) => { redraw = () => {
    const p = v === 'p', D = p ? P : A.slice().sort((a, b) => b[1] - a[1]), n = w < 560, L = n ? 4 : 214, R = w - (n ? 78 : 92), lo = p ? -3 : -5, hi = p ? 6 : 0, g = n ? 44 : 36, T = 30, H = T + D.length * g + 36, X = (q) => L + ((Math.log10(q) - lo) / (hi - lo)) * (R - L), svg = s('svg', { viewBox: `0 0 ${w} ${H}`, width: '100%', role: 'img', 'aria-label': 'Power on a logarithmic scale' });
    const lab = p ? { '-3': '1 mW', 0: '1 W', 3: '1 kW', 6: '1 MW' } : { '-4': '0.01 %', '-3': '0.1 %', '-2': '1 %', 0: 'limit' }; if (!p && !n) lab['-1'] = '10 %';
    for (let k = lo; k <= hi; k++) { svg.append(s('line', { x1: X(10 ** k), x2: X(10 ** k), y1: T - 6, y2: H - 28, stroke: !p && k === 0 ? c.b : c.line, 'stroke-width': !p && k === 0 ? 2.5 : 1 })); if (lab[k]) svg.append(txt(X(10 ** k), H - 14, lab[k], { a: k === lo ? 'start' : 'middle', size: 12, c: !p && k === 0 ? c.b : c.mut, w: !p && k === 0 ? 700 : 400 })); }
    svg.append(txt(0, 9, p ? 'Radiated power, each line ten times the one before' : 'Share of the German limit, each line ten times the one before', { size: 12.5, c: c.mut }));
    const fp = (q) => (p ? (q >= 1000 ? `${K.fmt(q / 1000)} kW` : q >= 1 ? `${q} W` : `${K.fmt(q * 1000)} mW`) : `${q * 100 >= 0.1 ? (q * 100).toFixed(2) : (q * 100).toFixed(3)} %`);
    D.forEach(([t, q], i) => { const y = T + i * g + (n ? 17 : 6); svg.append(txt(n ? 4 : L - 10, n ? y - 9 : y + 9, t, { a: n ? 'start' : 'end', size: 13, w: 500, halo: n }), s('rect', { x: L, y, width: Math.max(2, X(q) - L), height: 18, rx: 2, fill: c.a }), txt(X(q) + 7, y + 9.5, fp(q), { size: 13, w: 700, halo: true })); });
    box.replaceChildren(svg);
  }; redraw(); });
}
