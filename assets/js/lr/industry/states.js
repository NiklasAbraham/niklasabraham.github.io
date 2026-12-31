// Matrix of the 16 states (rows send, columns receive) with a map of one state's ties. Data: assets/industry-article/trade.json (bin/industry_article/50_build.py)
export const ORDER = ['SH', 'HH', 'HB', 'NI', 'MV', 'BB', 'BE', 'ST', 'NW', 'HE', 'TH', 'SN', 'RP', 'SL', 'BW', 'BY'];
export const EN = { BW: 'Baden-Württemberg', BY: 'Bavaria', BE: 'Berlin', BB: 'Brandenburg', HB: 'Bremen', HH: 'Hamburg', HE: 'Hesse', MV: 'Mecklenburg-W. Pomerania', NI: 'Lower Saxony', NW: 'North Rhine-Westphalia', RP: 'Rhineland-Palatinate', SL: 'Saarland', SN: 'Saxony', ST: 'Saxony-Anhalt', SH: 'Schleswig-Holstein', TH: 'Thuringia' };
export const MID = { BW: [9.0, 48.55], BY: [11.6, 48.95], BE: [13.4, 52.52], BB: [13.6, 51.95], HB: [8.8, 53.1], HH: [10.0, 53.55], HE: [9.0, 50.6], MV: [12.5, 53.75], NI: [9.3, 52.65], NW: [7.5, 51.5], RP: [7.35, 49.95], SL: [6.95, 49.4], SN: [13.3, 51.05], ST: [11.7, 52.0], SH: [9.7, 54.25], TH: [11.0, 50.9] };
export const GOODS = [['c', 'Stone, earth, ores'], ['d', 'Food, drink, wood'], ['f', 'Chemicals, cement, glass'], ['j', 'Parcels, mixed loads, containers'], ['h', 'Machines, durable goods'], ['g', 'Metals, metal goods'], ['a', 'Farm products'], ['e', 'Fuels'], ['i', 'Waste, scrap'], ['b', 'Coal, raw oil, gas']];
export default async function (el, K) {
  const { c, s, h, txt, fmt, mix } = K, D = await K.json('trade.json'), ix = (a) => D.S.indexOf(a);
  let what = 'all', sel = ['BW', 'BY'];
  const get = (a, b) => {
    const i = ix(a), j = ix(b);
    if (what === 'people') return D.people[a] ? [D.people[a][j], 0] : [null, 2];
    if (what === 'rail') return [D.rail[i][j], 0];
    if (what === 'ship') return [D.ship[i][j], 0];
    if (what === 'sum') return [(D.lorry.all[i][j] || 0) + D.rail[i][j] + D.ship[i][j], D.lorry.all[i][j] === null ? 1 : D.weak.all[i][j]];
    const v = D.lorry[what][i][j]; return [v, v === null ? 2 : D.weak[what][i][j]];
  };
  const say = (v) => (v === null || v === undefined ? 'withheld' : what === 'people' ? fmt(v, 0) + ' people' : v >= 100 ? fmt(v / 1000, 1) + ' million t' : fmt(v * 1000, 0) + ' t');
  const pick = K.select([['all', 'All goods by lorry, 2025'], ['sum', 'Lorry, train and barge together'], ['rail', 'All goods by train, 2020'], ['ship', 'All goods by barge, 2025'], ['people', 'Commuters, June 2024'], ...GOODS.slice(0, 9).map(([k, l]) => [k, 'Lorry: ' + l.toLowerCase()])], (v) => { what = v; draw(W); }, { value: what, label: 'What to count' });
  const left = h('div', {}), right = h('div', {}), grid = h('div', { style: { display: 'grid', gap: '14px', alignItems: 'start' } }, left, right), out = K.readout();
  el.append(K.row(pick), grid, out);
  let W = 0, M = null, tok = 0;
  const lines = () => {
    if (!M) return; M.clear(); const [a, b] = sel, one = b === null, ot = ORDER.filter((x) => x !== a), P = (x) => M.project(MID[x]);
    const v = ot.map((x) => [x, get(a, x)[0], get(x, a)[0]]), mx = Math.max(1, ...v.map((q) => Math.max(q[1] || 0, q[2] || 0)));
    Object.entries(M.shapes).forEach(([id, p]) => { if (EN[id]) { p.setAttribute('stroke', c.line); p.setAttribute('fill', id === a ? mix(c.a, '#ffffff', 0.55) : id === b ? mix(c.b, '#ffffff', 0.55) : '#ffffff'); } });
    v.forEach(([x, o, i]) => {
      const [x1, y1] = P(a), [x2, y2] = P(x), l = Math.hypot(x2 - x1, y2 - y1), nx = -(y2 - y1) / l, ny = (x2 - x1) / l, dim = !one && x !== b ? 0.3 : 0.9;
      for (const [q, col, sg] of [[o, c.a, 1], [i, c.b, -1]]) { if (!q) continue; const w = Math.max(0.7, 13 * Math.sqrt(q / mx)), k = sg * (l * 0.1 + w / 2); M.g.append(s('path', { d: `M${x1} ${y1}Q${(x1 + x2) / 2 + nx * k} ${(y1 + y2) / 2 + ny * k} ${x2} ${y2}`, fill: 'none', stroke: col, 'stroke-width': w, 'stroke-opacity': dim, 'stroke-linecap': 'round' })); }
    });
    ORDER.forEach((x) => { const [px, py] = P(x); M.g.append(txt(px, py, x, { a: 'middle', size: 13, w: x === a || x === b ? 700 : 500, stroke: '#ffffff' })); });
  };
  const read = () => {
    const [a, b] = sel, o = get(a, b)[0], i = get(b, a)[0];
    if (a === b) return out.set([[`Within ${EN[a]}`, say(o)]]);
    const t = (f) => ORDER.reduce((q, x) => q + (x === a ? 0 : f(x)[0] || 0), 0), known = what !== 'people' || D.people[a];
    const no = what === 'people' ? 'not in the table' : 'withheld', S = (v) => (v === null ? no : say(v));
    out.set([[`${EN[a]} to ${EN[b]}`, S(o)], [`${EN[b]} to ${EN[a]}`, S(i)], [`${a} to all other states`, known ? say(t((x) => get(a, x))) : no]]);
  };
  const draw = async (w) => {
    W = w; const two = w >= 680, mw = two ? Math.min(560, w * 0.57) : w; grid.style.gridTemplateColumns = two ? `${mw}px minmax(0,1fr)` : 'minmax(0,1fr)';
    const L = 32, T = 26, q = (mw - L - 2) / 16, vals = ORDER.flatMap((a) => ORDER.filter((b) => b !== a).map((b) => get(a, b)[0] || 0)), mx = Math.max(...vals) || 1;
    const sv = s('svg', { viewBox: `0 0 ${mw} ${T + 16 * q + 2}`, width: '100%', role: 'img', 'aria-label': 'Matrix of flows between the states' });
    sv.append(s('defs', {}, s('pattern', { id: 'e-hatch', width: 5, height: 5, patternUnits: 'userSpaceOnUse', patternTransform: 'rotate(45)' }, s('rect', { width: 5, height: 5, fill: '#ffffff' }), s('line', { x1: 0, y1: 0, x2: 0, y2: 5, stroke: c.line, 'stroke-width': 2 }))));
    const mark = s('g', { 'pointer-events': 'none' });
    const ring = () => { const [a, b] = sel, r = (y, x, col) => s('rect', { x: L + ORDER.indexOf(x) * q, y: T + ORDER.indexOf(y) * q, width: q, height: q, fill: 'none', stroke: col, 'stroke-width': 2.5 }); mark.replaceChildren(r(a, b, c.ink), ...(a === b ? [] : [r(b, a, c.b)])); };
    ORDER.forEach((a, i) => {
      sv.append(txt(L - 7, T + (i + 0.5) * q, a, { a: 'end', size: 12.5, c: c.mut }), txt(L + (i + 0.5) * q, T - 11, a, { a: 'middle', size: q < 21 ? 12.2 : 12.5, c: c.mut }));
      ORDER.forEach((b, j) => {
        const [v, f] = get(a, b), own = a === b, col = own ? c.line : v === null ? 'url(#e-hatch)' : mix('#ffffff', c.a, v ? 0.06 + 0.94 * Math.sqrt(v / mx) : 0), g = s('g', { style: { cursor: 'pointer' }, onclick: () => { sel = [a, b]; ring(); read(); lines(); } }, s('rect', { x: L + j * q + 0.5, y: T + i * q + 0.5, width: q - 1, height: q - 1, fill: col, stroke: own ? c.mut : c.line, 'stroke-width': own ? 0.8 : 0.5 }));
        if (f === 1 && !own) g.append(s('circle', { cx: L + (j + 1) * q - 4, cy: T + i * q + 4, r: 1.5, fill: Math.sqrt((v || 0) / mx) > 0.5 ? '#ffffff' : c.mut }));
        K.tip(g, () => `${own ? 'Within ' + EN[a] : EN[a] + ' to ' + EN[b]}\n${v === null ? (what === 'people' ? 'not in the table' : 'withheld') : say(v)}${f === 1 ? (what === 'sum' ? ', lorry part withheld or less reliable' : ', less reliable') : ''}`); sv.append(g);
      });
    });
    sv.append(mark); left.replaceChildren(sv); ring(); read();
    if (M && M.w === w) return lines();
    const t = ++tok; right.replaceChildren(); M = null; const m = await K.map(right, { fit: 'de', zoom: false, h: two ? T + 16 * q : 400, click: (id) => { if (EN[id]) { sel = [id, sel[1] === id ? sel[0] : sel[1]]; ring(); read(); lines(); } }, tip: (id, n) => EN[id] || n });
    if (t !== tok) return; m.w = w; M = m; right.append(K.key([['out of the first state', c.a, 'ln'], ['into it', c.b, 'ln']])); lines();
  };
  K.fit(el, draw);
}
