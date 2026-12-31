// n name, L length m, cars, t tonnes empty, s seats, v km/h, a age (end 2026), p price in million euros, k kind, x note
const T = [
  { n: 'ICE 1 (nine coaches)', L: 279, cars: 11, t: 627, s: 503, v: 280, a: 35, k: 'ice', x: 'Two power cars with coaches between. 58 left.' },
  { n: 'ICE 2', L: 205, cars: 8, t: 412, s: 381, v: 280, a: 30, k: 'ice', x: 'One power car, made to run in pairs. 26 left.' },
  { n: 'ICE 3 (403)', L: 201, cars: 8, t: 409, s: 450, v: 330, a: 24, k: 'ice', x: 'First with motors under the floor. 330 km/h by design, 300 in German service.' },
  { n: 'ICE T', L: 184, cars: 7, t: 368, s: 376, v: 230, a: 25, k: 'ice', x: 'Built to lean into curves.' },
  { n: 'ICE 4 (13 cars)', L: 374, cars: 13, t: null, s: 918, v: 265, a: 7.5, k: 'ice', x: 'The backbone: 137 ICE 4 trains with 7, 12 or 13 cars.' },
  { n: 'ICE 3neo', L: 201, cars: 8, t: 460, s: 439, v: 320, a: 2.5, p: 35, k: 'ice', x: '90 ordered, 44 in service in May 2026. 17 trains for 600 million euros in 2023.' },
  { n: 'ICE L', L: 256, cars: 18, t: 406, s: null, v: 230, a: 1, p: 24, k: 'ice', x: 'Low floor, pulled by a locomotive. First 23 trains for 550 million euros in 2019.' },
  { n: 'Intercity 2', L: 154, cars: 6, t: null, s: 468, v: 160, a: null, p: 17, k: 'ic', x: 'Double-deck, locomotive and five coaches. Length is my estimate.' },
  { n: 'Regional: Coradia (4 cars)', L: 71, cars: 4, t: 140, s: 240, v: 160, a: null, k: 'reg', x: 'Class 440, about 70 m, seats include folding ones.' },
  { n: 'S-Bahn class 423', L: 67, cars: 4, t: 105, s: 192, v: 140, a: 24, k: 'reg', x: 'And 352 standing places. Runs in twos and threes.' },
  { n: 'Vectron locomotive', L: 19, cars: 1, t: 90, s: 0, v: 200, a: null, p: 4, k: 'loc', x: 'Up to 6.4 megawatts. Price reported as 3 to 5 million euros.' },
  { n: 'Longest freight train', L: 740, cars: 40, t: 3000, s: 0, v: 100, a: null, k: 'fr', x: 'Locomotive and about 40 wagons. Weight: a heavy full train; the average load of goods in 2025 was 553 t.' },
];
const M = { L: ['Length', 'm', 740], t: ['Weight', 't', 3000], s: ['Seats', '', 918], v: ['Top speed', 'km/h', 330], a: ['Age', 'years', 40], p: ['Price', 'million €', 40] };
export default function (el, K) {
  const c = K.c, col = { ice: c.a, ic: K.mix(c.a, '#ffffff', 0.4), reg: c.b, loc: c.ink, fr: c.d }; let m = 't', sel = 5, W = 0; const box = K.h('div', { class: 'lr-chart' }), out = K.readout();
  const val = (q, k) => (q[k] === null || q[k] === undefined ? 'no figure' : k === 's' && !q[k] ? 'none' : `${K.fmt(q[k])} ${M[k][1]}`);
  const train = (q, x, y, z, g) => { const u = (q.L * z) / q.cars, G = Math.min(1.4, u * 0.12), f = q.k === 'fr'; for (let i = 0; i < q.cars; i++) { const a = x + i * u, w = Math.max(0.8, u - G), first = i === 0, last = i === q.cars - 1, loc = (f && first) || (q.n === 'ICE L' && first) || (q.k === 'ic' && first), hh = f && !first ? 6.5 : 9, n = Math.min(w * 0.45, 9);
    const nose = q.k === 'ice' && q.n !== 'ICE L', d = `M${a} ${y}V${y - hh + (nose && first ? 5 : 0)}${nose && first ? `L${a + n} ${y - hh}` : ''}H${a + w - (nose && last ? n : 0)}${nose && last ? `L${a + w} ${y - hh + 5}` : ''}V${y}Z`;
    g.append(K.s('path', { d, fill: loc ? c.ink : col[q.k] })); if (!f && w > 7 && !loc) g.append(K.s('rect', { x: a + (nose && first ? n : 1.5), y: y - hh + 2.2, width: Math.max(1, w - 3 - (nose && (first || last) ? n : 0)), height: 2, fill: '#ffffff', opacity: 0.8 })); } };
  const draw = () => {
    if (!W) return; const n = W < 560, h = 52, H = T.length * h + 26, z = (W - 4) / 740, sv = K.s('svg', { viewBox: `0 0 ${W} ${H}`, width: '100%', role: 'img', 'aria-label': 'Trains to scale' }), mm = M[m];
    T.forEach((q, i) => { const y = i * h, g = K.s('g', { style: 'cursor:pointer', tabindex: 0, role: 'button', 'aria-label': q.n, onclick: () => pick(i), onkeydown: (e) => { if (e.key === 'Enter') pick(i); } }), v = q[m];
      g.append(K.s('rect', { x: 0, y: y + 1, width: W, height: h - 3, rx: 5, fill: i === sel ? K.mix(c.soft, c.line, 0.6) : c.paper }));
      if (v) g.append(K.s('rect', { x: 2, y: y + 1, width: Math.max(2, (Math.min(v, mm[2]) / mm[2]) * (W - 4)), height: h - 3, rx: 5, fill: K.mix(col[q.k], '#ffffff', 0.84) }));
      g.append(K.txt(8, y + 14, q.n, { size: 13, w: 600 }), K.txt(W - 8, y + 14, val(q, m), { size: 13, w: 700, a: 'end', c: v || v === 0 ? c.ink : c.mut })); train(q, 2, y + 40, z, g); sv.append(g); });
    const s100 = 100 * z; sv.append(K.s('path', { d: `M2 ${H - 16}v6h${s100}v-6`, fill: 'none', stroke: c.mut }), K.txt(s100 + 10, H - 11, '100 m', { size: 12, c: c.mut })); box.replaceChildren(sv);
  };
  const pick = (i) => { sel = i; const q = T[i]; out.set([[q.n, q.x], ...Object.keys(M).map((k) => [M[k][0], val(q, k)])]); draw(); };
  el.append(K.row(K.seg(Object.entries(M).map(([k, v]) => [k, v[0]]), (v) => { m = v; draw(); }, { label: 'Measure', value: 't' })), box, out); pick(5); K.fit(box, (w) => { W = w; draw(); });
}
