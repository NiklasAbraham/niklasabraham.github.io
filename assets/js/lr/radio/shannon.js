import { bps, hz } from './wave_util.js';
const QM = [[10, 2, 'QPSK'], [17, 4, '16-QAM'], [23, 6, '64-QAM'], [29, 8, '256-QAM'], [34, 10, '1024-QAM']], cap = (B, d) => B * Math.log2(1 + 10 ** (d / 10));
export default async function (el, K) {
  const { s, c, txt, mix } = K; let B = 2e7, d = 20, W = 0, was = null;
  const box = K.h('div'), ro = K.readout();
  const sb = K.slider({ label: 'Width of the channel', min: 5, max: Math.log10(4e8), value: Math.log10(2e7), fmt: (v) => hz(10 ** v), on: (v) => { B = 10 ** v; was = null; draw(); } }), sd = K.slider({ label: 'Signal above noise', min: -10, max: 40, value: 20, fmt: (v) => v.toFixed(0).replace('-', '−') + ' dB', on: (v) => { d = v; was = null; draw(); } });
  const step = (b, q, t) => { if (B * b > 4e8 || d + q > 40 || d + q < -10) return; was = [cap(B, d), t]; B *= b; d += q; sb.set(Math.log10(B), true); sd.set(d, true); draw(); };
  el.append(K.row(sb), K.row(sd), K.row(K.button('Double the power', () => step(1, 3.0103, 'Double the power')), K.button('Double the width', () => step(2, -3.0103, 'Double the width, same power')), K.button('Start: 20 MHz, 20 dB', () => { B = 2e7; d = 20; was = null; sb.set(Math.log10(B), true); sd.set(d, true); draw(); })), box, ro);
  function draw() {
    if (!W) return; const n = W < 560, H = 320, L = 62, R = W - 12, T = 28, Bo = H - 42, mx = B * 13.5, x = (v) => L + ((v + 10) / 50) * (R - L), y = (v) => Bo - (v / mx) * (Bo - T), tk = K.nice(0, mx, 5), sv = s('svg', { viewBox: `0 0 ${W} ${H}`, width: '100%', role: 'img', 'aria-label': 'Highest possible data rate against signal-to-noise ratio' });
    const un = B * 13.5 >= 1e9 ? [1e9, 'Gbit/s'] : mx >= 1e6 ? [1e6, 'Mbit/s'] : [1e3, 'kbit/s'];
    sv.append(txt(2, 9, un[1], { size: 12.5, c: c.mut })); tk.forEach((v) => sv.append(s('line', { x1: L, x2: R, y1: y(v), y2: y(v), stroke: c.line }), txt(L - 7, y(v), K.fmt(v / un[0]), { a: 'end', size: 12, c: c.mut })));
    for (let v = -10; v <= 40; v += 10) sv.append(txt(x(v), Bo + 15, String(v).replace('-', '−'), { a: 'middle', size: 12, c: c.mut })); sv.append(txt((L + R) / 2, H - 8, 'signal above noise, dB', { a: 'middle', size: 12.5, c: c.mut }));
    let p = ''; QM.forEach(([q, b], i) => { p += `${i ? 'L' : 'M'}${x(q)} ${y(i ? QM[i - 1][1] * B : 0)}L${x(q)} ${y(b * B)}`; }); sv.append(s('path', { d: p + `L${x(40)} ${y(10 * B)}L${x(40)} ${y(0)}Z`, fill: mix(c.ink, c.paper, 0.88) }));
    QM.forEach(([q, b, t], i) => sv.append(txt(x(i < 4 ? (q + QM[i + 1][0]) / 2 : 37), y(b * B) + 11, n ? t.replace('-QAM', '') : t, { a: 'middle', size: n ? 11.5 : 12.5, c: c.mut })));
    sv.append(s('path', { d: 'M' + Array.from({ length: 101 }, (_, i) => `${x(-10 + i / 2).toFixed(1)} ${y(cap(B, -10 + i / 2)).toFixed(1)}`).join('L'), fill: 'none', stroke: c.a, 'stroke-width': 3 }), txt(x(d > 27 ? 14 : 33) - 12, y(cap(B, d > 27 ? 14 : 33)) - 10, "Shannon's limit", { a: 'end', size: 13, w: 700, c: c.a, halo: true }));
    const C = cap(B, d), rt = x(d) > W * 0.62; sv.append(s('path', { d: `M${x(d)} ${Bo}V${y(C)}H${L}`, fill: 'none', stroke: c.d, 'stroke-width': 1.5, 'stroke-dasharray': '4 4' }), s('circle', { cx: x(d), cy: y(C), r: 7, fill: c.d, stroke: c.paper, 'stroke-width': 2 }), txt(x(d) + (rt ? -10 : 12), y(C) + (rt ? -14 : 16), bps(C), { a: rt ? 'end' : 'start', size: 15, w: 700, halo: true, c: c.d }));
    box.replaceChildren(sv); const time = (4e10 / C); ro.set([['Highest possible rate', bps(C)], ['Bits per second for each hertz', (C / B).toFixed(2)], ['A film of 5 GB takes at least', time < 90 ? K.fmt(time) + ' s' : time < 5400 ? K.fmt(time / 60, 1) + ' min' : time < 2e5 ? K.fmt(time / 3600) + ' h' : K.fmt(time / 86400) + ' days'], ...(was ? [[was[1], `${C > was[0] ? '+' : '−'}${Math.abs(Math.round((C / was[0] - 1) * 100))} %`]] : [])]);
  }
  K.fit(box, (w) => { W = w; draw(); });
}
