import { path } from './wave_util.js';
const F = [['0.8', '0.8 GHz'], ['3.5', '3.5 GHz'], ['28', '28 GHz']];
const WALL = { none: ['No wall', () => 0], glass: ['Plain glass', (f) => 2 + 0.2 * f], irr: ['Coated glass', (f) => 23 + 0.3 * f], con: ['Concrete', (f) => 5 + 4 * f] };
export default async function (el, K) {
  const { s, c, txt, mix } = K; let W = 0, d = 2, f = 0.8, wall = 'none';
  const box = K.h('div'), ro = K.readout(), dist = (km) => (km < 1 ? Math.round(+(km * 1000).toPrecision(2)) + ' m' : (km < 10 ? +km.toFixed(1) : Math.round(km)) + ' km');
  const sl = K.slider({ label: 'Distance', min: -2, max: 1.7, step: 0.01, value: Math.log10(2), fmt: (v) => dist(10 ** v), on: (v) => { d = 10 ** v; draw(); } });
  el.append(K.row(sl), K.row(K.seg(F, (v) => { f = +v; draw(); }, { value: '0.8', label: 'Frequency' }), K.seg(Object.entries(WALL).map(([k, v]) => [k, v[0]]), (v) => { wall = v; draw(); }, { label: 'Wall' })), box, ro);
  const watts = (dbm) => { let w = 10 ** ((dbm - 30) / 10); const U = [[1, 'W'], [1e-3, 'thousandths of a watt'], [1e-6, 'millionths of a watt'], [1e-9, 'billionths of a watt'], [1e-12, 'millionths of a millionth of a watt']]; for (const [k, n] of U) if (w >= k) return +(w / k).toPrecision(2) + ' ' + n; return w > 9e-16 ? +(w / 1e-12).toPrecision(1) + ' millionths of a millionth of a watt' : 'less than a thousandth of a millionth of a millionth of a watt'; };
  function draw() {
    const H = 370, n = W < 560, T = 16, B = H - 46, top = 45, bot = -165, y = (v) => T + ((top - Math.max(bot, v)) / (top - bot)) * (B - T), L = 46, R = W - (n ? 4 : 150), fs = 32.4 + 20 * Math.log10(f * 1000) + 20 * Math.log10(d), wl = WALL[wall][1](f), st = (R - L) / 4, bw = st * 0.62, X = (i) => L + st * (i + 0.5) - bw / 2, rx = 33 - fs - wl, noise = -116, sn = rx - noise;
    
    const sv = s('svg', { viewBox: `0 0 ${W} ${H}`, width: '100%', role: 'img', 'aria-label': 'Ladder of power from sender to receiver' });
    for (let v = 40; v >= -160; v -= 40) sv.append(s('line', { x1: L, x2: R, y1: y(v), y2: y(v), stroke: c.line }), txt(L - 7, y(v), String(v).replace('-', '−'), { a: 'end', size: 12, c: c.mut }));
    sv.append(txt(4, 6, 'dBm', { size: 12, c: c.mut }));
    sv.append(s('rect', { x: L, y: y(noise), width: R - L, height: B - y(noise), fill: mix(c.b, c.paper, 0.86) }), s('line', { x1: L, x2: R, y1: y(noise), y2: y(noise), stroke: c.b, 'stroke-width': 1.6 }), txt(n ? X(1) - 4 : R + 8, n ? y(noise) + 14 : y(noise), 'noise, −116 dBm', { size: 12.5, w: 600, c: c.b }));
    const bar = (i, a, b, col, name, val) => { const y1 = y(a), y2 = y(b); sv.append(s('rect', { x: X(i), y: Math.min(y1, y2), width: bw, height: Math.max(2, Math.abs(y2 - y1)), fill: col, rx: 2 }), txt(X(i) + bw / 2, B + 15, name[0], { a: 'middle', size: n ? 11.5 : 13, w: 600 }), txt(X(i) + bw / 2, B + 32, name[1], { a: 'middle', size: n ? 11.5 : 12.5, c: c.mut }), txt(X(i) + bw / 2, val[1], val[0], { a: 'middle', size: n ? 12 : 13.5, w: 700, c: val[2] || c.ink, halo: true })); };
    const M = '−', mid = (a, b) => (y(a) + y(b)) / 2;
    bar(0, 33, bot, mix(c.a, c.paper, 0.1), ['Sent', '2 watts'], ['33', y(33) - 9]);
    bar(1, 33, 33 - fs, mix(c.a, c.paper, 0.72), ['Distance', dist(d)], [M + Math.round(fs) + ' dB', mid(33, 33 - fs)]);
    if (wl) bar(2, 33 - fs, 33 - fs - wl, mix(c.a, c.paper, 0.55), ['Wall', n ? '' : WALL[wall][0].toLowerCase()], [M + Math.round(wl) + ' dB', wl > 22 && rx > bot ? mid(33 - fs, rx) : y(33 - fs) - 9]); else bar(2, 33 - fs, 33 - fs, c.a, ['Wall', 'none'], ['0', y(33 - fs) - 10]);
    if (rx > bot) bar(3, rx, bot, sn > 9 ? c.d : c.b, ['Arrives', n ? '' : 'at the mast'], [Math.round(rx).toString().replace('-', M), y(rx) - 9]); else bar(3, bot, bot, c.b, ['Arrives', ''], ['below the scale', y(bot) - 12]);
    [[0, 33], [1, 33 - fs], [2, rx]].forEach(([i, v]) => v > bot && sv.append(s('line', { x1: X(i) + bw, x2: X(i + 1), y1: y(v), y2: y(v), stroke: c.mut, 'stroke-dasharray': '3 3' })));
    box.replaceChildren(sv);
    ro.set([['Arriving power', watts(rx)], ['Above the noise', sn > 0 ? `${Math.round(sn)} dB, ${sn > 60 ? 'more than a million' : (+(10 ** (sn / 10)).toPrecision(2)).toLocaleString('en-GB')} times` : 'not at all: ' + Math.round(-sn) + ' dB below'], ['Enough for a call? (needs about 9 dB)', sn > 25 ? 'yes, easily' : sn > 9 ? 'yes, with little to spare' : 'no']]);
  }
  K.fit(box, (w) => { W = w; draw(); });
}
