// Who gets through: calls = 45 per MHz and sector (RWTH Aachen: 41 to 48) x MHz x sectors x 3 networks x share of the air left for voice
export default function (el, K) {
  const { c, s, h, txt } = K, N0 = (v) => Math.round(v).toLocaleString('en-GB');
  const v = { p: 70000, mhz: 20, sec: 3, call: 100, vid: 0 }, sl = {};
  const mk = (key, o) => (sl[key] = K.slider({ ...o, value: v[key], on: (x) => { v[key] = x; preset.set('', true); draw(W); } }));
  const P = { all: ['Everybody calls', { mhz: 60, sec: 14, call: 100, vid: 0 }], norm: ['Quiet minute', { mhz: 60, sec: 14, call: 2.5, vid: 30 }], goal: ['Goal, all film', { mhz: 60, sec: 14, call: 15, vid: 95 }], mast: ['Only an ordinary mast', { mhz: 20, sec: 3, call: 100, vid: 0 }] };
  const preset = K.seg(Object.entries(P).map(([k, q]) => [k, q[0]]), (k) => { if (!P[k]) return; Object.assign(v, P[k][1]); for (const q in sl) sl[q].set(v[q], true); draw(W); }, { value: 'mast', label: 'Situation' });
  const stage = h('div', {}), read = K.readout(); let W = 0;
  const say = h('p', { style: { margin: '6px 2px', minHeight: '3em' }, 'aria-live': 'polite' });
  el.append(K.row(preset), stage, read, say, K.row(mk('p', { label: 'People', min: 10000, max: 100000, step: 1000, fmt: N0 }), mk('call', { label: 'Want to call now', min: 0.5, max: 100, step: 0.5, fmt: (x) => x + ' %' }), mk('sec', { label: 'Sectors per network', min: 1, max: 60, step: 1 }), mk('mhz', { label: 'Frequencies per network', min: 5, max: 120, step: 5, fmt: (x) => x + ' MHz' }), mk('vid', { label: 'Air taken by data', min: 0, max: 99, step: 1, fmt: (x) => x + ' %' })));
  function draw(w) { if (!w) return; W = w; const H = Math.min(330, Math.max(210, w * 0.42)), cx = w / 2, cy = H / 2, n = Math.round(v.p / 100), want = (v.p * v.call) / 100, room = 45 * v.mhz * v.sec * 3 * (1 - v.vid / 100), ok = Math.min(want, room), nw = Math.round(want / 100), nk = Math.round(ok / 100);
    const sv = s('svg', { viewBox: `0 0 ${w} ${H}`, width: '100%', role: 'img', 'aria-label': 'Stadium seen from above' }), rx = Math.min(w / 2 - 8, H * 0.95), ry = H / 2 - 8;
    sv.append(s('rect', { x: cx - rx * 0.36, y: cy - ry * 0.33, width: rx * 0.72, height: ry * 0.66, rx: 3, fill: K.mix(c.d, '#ffffff', 0.8), stroke: K.mix(c.d, '#ffffff', 0.4) }), s('line', { x1: cx, x2: cx, y1: cy - ry * 0.33, y2: cy + ry * 0.33, stroke: K.mix(c.d, '#ffffff', 0.4) }), s('circle', { cx, cy, r: ry * 0.13, fill: 'none', stroke: K.mix(c.d, '#ffffff', 0.4) }));
    const rows = 11, rad = (i) => 0.56 + (0.44 * i) / (rows - 1), sum = Array.from({ length: rows }, (_, i) => rad(i)).reduce((a, b) => a + b), pts = [];
    for (let i = 0; i < rows; i++) { const m = Math.round((n * rad(i)) / sum); for (let j = 0; j < m; j++) { const a = ((j + (i % 2) / 2) / m) * 2 * Math.PI, sq = 1 / (Math.abs(Math.cos(a)) ** 2.8 + Math.abs(Math.sin(a)) ** 2.8) ** (1 / 2.8); pts.push([cx + Math.cos(a) * sq * rx * rad(i), cy + Math.sin(a) * sq * ry * rad(i)]); } }
    // a fixed shuffled order, so that callers are spread over the stands
    const ord = pts.map((_, i) => [Math.imul(i + 7, 2654435761) >>> 0, i]).sort((a, b) => a[0] - b[0]).map((q) => q[1]), r = Math.max(1.5, Math.min(3.1, rx / 105));
    ord.forEach((i, q) => { const st = q < nk ? c.a : q < nw ? c.b : K.mix(c.mut, '#ffffff', 0.68); sv.append(s('circle', { cx: pts[i][0].toFixed(1), cy: pts[i][1].toFixed(1), r, fill: st })); });
    stage.replaceChildren(K.key([['call goes through', c.a], ['blocked', c.b], ['not calling', K.mix(c.mut, '#ffffff', 0.68)]]), sv);
    read.set([['Want to call', N0(want)], ['Room for', N0(room) + ' calls'], ['Get through', N0(ok)], ['Blocked', N0(want - ok)]]);
    say.textContent = `45 × ${v.mhz} MHz × ${v.sec} sectors × 3 networks${v.vid ? ` × ${100 - v.vid} % left for voice` : ''} = ${N0(room)} calls. ` + (want > room ? `Only ${Math.max(1, Math.round((100 * ok) / want))} in 100 callers get through.` : `Enough: ${(Math.round((10 * room) / Math.max(1, want)) / 10).toLocaleString('en-GB')} times what is needed.`); }
  K.fit(stage, draw);
}
