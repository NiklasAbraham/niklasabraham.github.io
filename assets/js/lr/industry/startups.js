// Part "Twenty years of start-ups". Data: startups.json, d-*.json (bin/industry_article/42_export.py)
const col = (K) => { const { c, mix } = K, w = '#ffffff'; return [c.a, c.b, c.d, c.ink, mix(c.a, w, 0.45), mix(c.b, w, 0.45), mix(c.d, w, 0.45), c.mut, mix(c.ink, w, 0.55), mix(c.a, c.b, 0.5), mix(c.mut, w, 0.5)]; };
const ORDER = ['DE', 'BE', 'BY', 'NW', 'BW', 'HE', 'HH', 'NI', 'SN', 'BB', 'RP', 'SH', 'ST', 'TH', 'SL', 'HB', 'MV'];

/** New start-ups per year, by state, number or per head. */
export async function years(el, K) {
  const D = await K.json('d-states.json'), P = Object.values(D.pop).reduce((a, b) => a + b, 0); let st = 'DE', per = 'n';
  const rows = () => { const src = st === 'DE' ? { 2014: 1594, ...D.total } : Object.fromEntries(Object.entries(D.years).map(([y, v]) => [y, v[st]])); return Object.entries(src).map(([y, v]) => ({ name: y, value: per === 'n' ? v : (v / (st === 'DE' ? P : D.pop[st])) * 1e5, c: y === '2026' ? K.mix(K.c.a, '#ffffff', 0.35) : K.c.a })); };
  const unit = () => (per === 'n' ? 'New start-ups per year' : 'New start-ups per year and 100,000 people') + (st === 'DE' ? ', Germany (2026 to 30 November)' : ', ' + D.names[st]);
  const pick = K.select(ORDER.map((k) => [k, k === 'DE' ? 'Germany' : D.names[k]]), (v) => { st = v; up(); }, { label: 'State', value: st });
  el.append(K.row(pick, K.seg([['n', 'Number'], ['h', 'Per 100,000 people']], (v) => { per = v; up(); }, { label: 'Measure' })));
  const ch = K.chart.columns(el, { unit: unit(), rows: rows(), h: 290 }), head = K.h('div', { class: 'lr-unit', style: { marginTop: '18px' } }, 'All sixteen states in 2025, new start-ups per 100,000 people'); el.append(head);
  const rank = () => Object.entries(D.years[2025]).map(([k, v]) => ({ name: D.names[k], value: (v / D.pop[k]) * 1e5, c: k === st ? K.c.b : K.c.a, note: `(${v})` })).sort((a, b) => b.value - a.value);
  const bars = K.chart.bars(el, { rows: rank(), fmt: (v) => K.fmt(v, 1) });
  const up = () => { ch.update({ unit: unit(), rows: rows() }); bars.update({ rows: rank() }); };
}

/** Map of the open table with year, theme and search. */
export async function explorer(el, K) {
  const D = await K.json('startups.json'), C = col(K), { c, s, h } = K; let y = 2026, mode = 'all', th = -1, sel = -1, q = '';
  const PURP = [c.b, c.a, c.d, c.ink];
  const year = K.slider({ label: 'Year', min: 2006, max: 2026, step: 1, value: y, fmt: (v) => String(v), on: (v) => { y = v; up(); } });
  const theme = K.select([['-1', 'All themes'], ...D.themes.map((t, i) => [String(i), t[1]])], (v) => { th = +v; up(); }, { label: 'Theme', value: '-1' });
  const find = h('input', { type: 'search', placeholder: 'Find a start-up or a town', 'aria-label': 'Find a start-up or a town', class: 'lr-select', style: { minWidth: '0', width: '230px', maxWidth: '100%' }, oninput: () => { q = find.value.trim().toLowerCase(); if (q) sel = -1; up(); } });
  el.append(K.row(K.seg([['all', 'All up to this year'], ['one', 'Founded in this year']], (v) => { mode = v; up(); }, { label: 'Period' }), theme, find), K.row(year));
  const read = K.readout(); el.append(read); const box = h('div', {}); el.append(box);
  const M = await K.map(box, { fit: 'de', h: 560 }), g = s('g', {}); M.g.append(g);
  const list = h('div', { style: { borderTop: `1px solid ${c.line}`, marginTop: '10px', paddingTop: '10px', fontSize: '14px', lineHeight: '1.5' }, 'aria-live': 'polite' }); el.append(list);
  const pos = D.places.map((p) => M.project([p[2], p[3]])), nodes = D.places.map((p, i) => { const e = s('circle', { cx: pos[i][0], cy: pos[i][1], fill: c.a, 'fill-opacity': 0.55, stroke: c.paper, 'stroke-width': 0.8, 'vector-effect': 'non-scaling-stroke', style: 'cursor:pointer' }); e.addEventListener('click', () => { sel = sel === i ? -1 : i; q = find.value = ''; up(); }); K.tip(e, () => `${p[0]}\n${cnt[i]} start-ups in this selection`); return e; });
  let cnt = [], big = []; const labels = s('g', {}); M.g.append(labels);
  const size = () => { const k = M.k(), f = Math.max(1, M.W / 560); nodes.forEach((e, i) => e.setAttribute('r', cnt[i] ? ((1.6 + 1.55 * Math.sqrt(cnt[i])) * f) / Math.sqrt(k) / (k > 1 ? Math.sqrt(k) ** 0.5 : 1) : 0)); labels.replaceChildren(...big.map((i) => { const t = K.txt(pos[i][0], pos[i][1] - ((1.6 + 1.55 * Math.sqrt(cnt[i])) * f + 9) / Math.sqrt(k), `${D.places[i][0].replace(/ am Main| im Breisgau/, '')} ${cnt[i]}`, { size: 13 / k, w: 600, a: 'middle', halo: true }); t.setAttribute('stroke-width', 3.5 / k); return t; })); };
  const STAT = ['', 'ended', 'sold', 'insolvent or closed after a sale'];
  function up() {
    const inTime = (r) => (mode === 'all' ? r[1] <= y : r[1] === y) && (th < 0 || r[3] === th), hit = (r) => !q || r[0].toLowerCase().includes(q) || (r[2] >= 0 && D.places[r[2]][0].toLowerCase().includes(q));
    const R = D.rows.filter((r) => inTime(r) && hit(r)); cnt = D.places.map(() => 0); let un = 0; for (const r of R) r[2] >= 0 ? cnt[r[2]]++ : un++;
    if (sel >= 0 && !cnt[sel]) sel = -1;
    const o = cnt.map((n, i) => [n, i]).filter((v) => v[0]).sort((a, b) => b[0] - a[0]); big = []; for (const [, i] of o.slice(0, 14)) { if (big.length < (M.W < 520 ? 4 : 7) && big.every((j) => Math.hypot(pos[i][0] - pos[j][0], (pos[i][1] - pos[j][1]) * 2) > 75)) big.push(i); }
    [...o].forEach(([, i]) => g.append(nodes[i])); nodes.forEach((e, i) => { e.setAttribute('fill', i === sel ? c.b : c.a); e.setAttribute('fill-opacity', i === sel ? 0.9 : 0.55); }); size();
    const tn = D.themes.map((t, i) => [R.filter((r) => r[3] === i).length, t[1]]).sort((a, b) => b[0] - a[0])[0];
    read.set([['Start-ups shown', K.fmt(R.length)], [mode === 'all' ? 'Founded' : 'Founded in', mode === 'all' ? `2006 to ${y}` : String(y)], th < 0 && R.length ? ['Largest theme', tn[1]] : ['Share of all themes', R.length ? Math.round((100 * R.length) / D.rows.filter((r) => (mode === 'all' ? r[1] <= y : r[1] === y) && hit(r)).length) + ' %' : '0 %'], ['Without a known town', String(un)]]);
    const L = (sel >= 0 ? R.filter((r) => r[2] === sel) : R).slice().sort((a, b) => b[7] - a[7] || b[1] - a[1]), n = M.W < 520 ? 12 : 24;
    list.replaceChildren(h('b', {}, sel >= 0 ? `${D.places[sel][0]}: ${L.length} start-ups` : q ? `“${find.value}”: ${L.length} found` : 'Best-known names in this selection'), h('div', { style: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(230px,1fr))', gap: '4px 18px', marginTop: '6px' } }, L.slice(0, n).map((r) => h('div', {}, h('span', { style: { fontWeight: 600 } }, r[0]), h('span', { style: { color: c.mut } }, ` ${r[8] ? 'HTGF since ' : ''}${r[1]}, ${D.themes[r[3]][1].toLowerCase()}${sel < 0 && r[2] >= 0 ? ', ' + D.places[r[2]][0] : ''}${r[4] ? ` (${STAT[r[4]]}${r[5] ? ' ' + r[5] : ''})` : ''}`)))), L.length > n ? h('div', { style: { color: c.mut, marginTop: '6px' } }, `and ${L.length - n} more. Pick a town or a theme to narrow it down.`) : '');
  }
  M.onzoom(size); up();
}

/** Themes as shares per founding year: register (nine groups) or the open table (eleven). */
export async function themes(el, K) {
  const D = await K.json('d-themes.json'), { c, s, h, mix } = K, C = col(K); let view = 'reg', on = -1;
  el.append(K.row(K.seg([['reg', 'Register, 2014 to 2025'], ['own', 'Open table, 2006 to 2026']], (v) => { view = v; on = -1; legend(); draw(box.clientWidth); }, { label: 'Data' })));
  const keys = h('div', { class: 'lr-chips' }), box = h('div', { class: 'lr-chart' }), read = K.readout(); el.append(keys, box, read);
  const G = () => (view === 'reg' ? D.groups : D.own_groups), Y = () => (view === 'reg' ? D.reg : D.own);
  const legend = () => keys.replaceChildren(...G().map((t, i) => h('button', { type: 'button', class: on < 0 || on === i ? 'on' : '', 'aria-pressed': on === i, onclick: () => { on = on === i ? -1 : i; legend(); draw(box.clientWidth); } }, h('i', { style: { background: C[i] } }), t)));
  const draw = (w) => {
    const ys = Object.keys(Y()), H = 330, L = 44, B = H - 26, T = 10, st = (w - L - 2) / ys.length, v = ys.map((y) => { const a = Y()[y], t = a.reduce((x, z) => x + z, 0); return a.map((x) => x / t); }), top = on < 0 ? 1 : Math.max(0.1, Math.ceil(Math.max(...v.map((a) => a[on])) * 10) / 10), sy = (p) => B - (p / top) * (B - T);
    const sv = s('svg', { viewBox: `0 0 ${w} ${H}`, width: '100%', role: 'img', 'aria-label': 'Share of themes per founding year' }, [0, 0.25, 0.5, 0.75, 1].map((p) => [s('line', { x1: L, x2: w, y1: sy(p * top), y2: sy(p * top), stroke: c.line }), K.txt(L - 7, sy(p * top), K.fmt(p * top * 100, on < 0 || (top * 100) % 4 === 0 ? 0 : 1) + ' %', { a: 'end', size: 12, c: c.mut })]));
    ys.forEach((y, j) => { let z = 0; v[j].forEach((p, i) => { if (on >= 0 && i !== on) return; if (p) sv.append(K.tip(s('rect', { x: L + j * st + st * 0.08, width: st * 0.84, y: sy(z + p), height: Math.max(0.5, sy(z) - sy(z + p)), fill: C[i], stroke: c.paper, 'stroke-width': on < 0 ? 0.7 : 0 }), `${y}: ${G()[i]}\n${Y()[y][i]} start-ups, ${Math.round(p * 100)} %`)); if (on >= 0 && st > 34) sv.append(K.txt(L + (j + 0.5) * st, sy(p) - 9, Math.round(p * 100) + ' %', { a: 'middle', size: 12, w: 600 })); z += p; }); const ev = Math.ceil(38 / st); if (j % ev === 0) sv.append(K.txt(L + (j + 0.5) * st, B + 14, y, { a: 'middle', size: 12, c: c.mut })); });
    box.replaceChildren(h('div', { class: 'lr-unit' }, on < 0 ? 'Share of the start-ups founded in each year' : `${G()[on]}: share of the start-ups founded in each year`), sv);
    if (on < 0) read.set(view === 'reg' ? 'Tap a theme above to see it alone.' : 'About 60 to 170 names a year: single years jump by chance. Tap a theme to see it alone.'); else { const a = v[0][on], b = v[v.length - 1][on]; read.set([[ys[0], Math.round(a * 100) + ' %'], [ys[ys.length - 1], Math.round(b * 100) + ' %'], ['Start-ups in ' + ys[ys.length - 1], String(Y()[ys[ys.length - 1]][on])]]); }
  };
  legend(); K.fit(box, draw);
}

/** With and without artificial intelligence. */
export async function ai(el, K) {
  const D = await K.json('d-themes.json'), Y = Object.keys(D.ai); let share = 'n';
  el.append(K.row(K.seg([['n', 'Number'], ['s', 'Share with AI']], (v) => { share = v; ch.update(o()); }, { label: 'Measure' })));
  const o = () => (share === 'n' ? { unit: 'New start-ups per year (2026 to 30 November)', max: null, fmt: null, parts: [{ key: 'a', name: 'AI is part of the product', c: K.c.b }, { key: 'o', name: 'other start-ups', c: K.mix(K.c.a, '#ffffff', 0.35) }], rows: Y.map((y) => ({ name: y, values: { a: D.ai[y], o: D.tot[y] - D.ai[y] } })) } : { unit: 'Share of new start-ups with AI in the product', fmt: (v) => K.fmt(v, 0) + ' %', parts: [{ key: 'a', name: 'share', c: K.c.b }], rows: Y.map((y) => ({ name: y, values: { a: (100 * D.ai[y]) / D.tot[y] } })) });
  const ch = K.chart.columns(el, { ...o(), h: 300 });
}

/** 100 dots, one per firm; bars by state. */
export async function survival(el, K) {
  const D = await K.json('d-survival.json'), { c, s, h, mix } = K; let i = 0, a = 5;
  const sec = K.select(D.nat.map((n, k) => [String(k), n.n]), (v) => { i = +v; up(); }, { label: 'Sector', value: '0' });
  el.append(K.row(sec), K.row(K.slider({ label: 'Years after the start', min: 0, max: 5, step: 1, value: a, fmt: (v) => String(v), on: (v) => { a = v; up(); } })));
  const read = K.readout(), box = h('div', {}), line = h('div', {}); el.append(read, box);
  let dots = [], n0 = 20; const draw = (w) => { n0 = w < 520 ? 10 : 20; const p = Math.min(38, (w - 8) / n0), rows = 100 / n0, H = rows * p + 6; dots = []; const sv = s('svg', { viewBox: `0 0 ${w} ${H}`, width: '100%', role: 'img', 'aria-label': '100 firms' }); const x0 = (w - n0 * p) / 2; for (let k = 0; k < 100; k++) { const d = s('circle', { cx: x0 + ((k % n0) + 0.5) * p, cy: 3 + (Math.floor(k / n0) + 0.5) * p, r: p * 0.34, style: 'transition:fill .35s,fill-opacity .35s' }); dots.push(d); sv.append(d); } box.replaceChildren(sv); up(); };
  el.append(h('div', { class: 'lr-unit', style: { marginTop: '16px' } }, 'The same sector over the years: firms left of 100'), line);
  const pts = (k) => [[0, 100], ...D.nat[k].old.map((v, j) => [j + 1, v])];
  const ser = () => [{ name: i ? D.nat[i].n.replace(/ \(.*/, '') : 'All sectors', points: pts(i), c: c.a }, ...(i ? [{ name: 'All sectors', points: pts(0), c: c.mut, dash: '5 4' }] : [])];
  const ch = K.chart.line(line, { series: ser(), y: [0, 100], x: [0, 5], xticks: [0, 1, 2, 3, 4, 5], xfmt: (v) => 'year ' + v, h: 250 });
  let prev = -1;
  function up() { const v = a ? D.nat[i].old[a - 1] : 100, n = Math.round(v), b = a > 1 ? D.nat[i].old[a - 2] : 100; dots.forEach((d, k) => { d.setAttribute('fill', k < n ? c.a : c.mut); d.setAttribute('fill-opacity', k < n ? 1 : 0.2); }); read.set([['Still active', `${n} of 100`], ['Lost in this year', a ? `${Math.round(b - v)}` : '0'], ['Sector', D.nat[i].n]]); if (prev !== i) { prev = i; ch.update({ series: ser() }); } }
  K.fit(box, draw);
  el.append(h('div', { class: 'lr-unit', style: { marginTop: '16px' } }, 'Alive after three years by state, per cent (firms born in 2021)'));
  const N = (await K.json('d-states.json')).names; K.chart.bars(el, { max: 100, fmt: (v) => K.fmt(v, 0) + ' %', rows: Object.entries(D.states).map(([k, v]) => ({ name: N[k], value: v.all, c: ['BE', 'HH'].includes(k) ? c.b : c.a })).sort((p, q) => q.value - p.value) });
}

/** Fate of the founding years 2015 to 2023. */
export async function cohorts(el, K) {
  const D = await K.json('d-survival.json');
  K.chart.stack(el, { unit: 'Per cent of the start-ups founded in the year, state of 30 November 2026', share: true, fmt: (v) => K.fmt(v, 0), parts: [{ key: 'a', name: 'still active', c: K.c.a }, { key: 'm', name: 'merged into another firm', c: K.c.b }, { key: 'l', name: 'closed', c: K.mix(K.c.mut, '#ffffff', 0.45) }], rows: D.cohorts.map(([y, n, a, l]) => ({ name: `${y} (${K.fmt(n)})`, values: { a, m: Math.max(0, 100 - a - l), l } })) });
}

/** Venture capital per year and state, EY. */
export async function money(el, K) {
  const D = await K.json('d-money.json'), N = { BE: 'Berlin', BY: 'Bavaria', BW: 'Baden-Württemberg', NW: 'North Rhine-Westphalia', HH: 'Hamburg' }; let v = 'all';
  const C = [K.c.b, K.c.a, K.c.d, K.c.ink, K.mix(K.c.d, '#ffffff', 0.45)], ys = Object.keys(D.total).filter((y) => y >= 2017), nm = (y) => (y === '2026' ? '2026 H1' : y);
  el.append(K.row(K.seg([['all', 'All of Germany'], ['two', 'Berlin and Bavaria'], ['next', 'The next three states']], (k) => { v = k; go(); }, { label: 'View' })));
  const box = K.h('div', {}); el.append(box);
  const go = () => { box.replaceChildren(); if (v === 'all') { const P = [...Object.keys(N).map((k, i) => ({ key: k, name: N[k], c: C[i] })), { key: 'o', name: 'other or not listed', c: K.mix(K.c.mut, '#ffffff', 0.55) }]; K.chart.columns(box, { unit: 'Million euros per year (2026: first half)', h: 330, parts: P, rows: ys.map((y) => { const q = {}; let r = D.total[y]; for (const k in N) { q[k] = D.states[k][y] || 0; r -= q[k]; } q.o = Math.max(0, r); return { name: nm(y), values: q }; }) }); } else { const S = v === 'two' ? ['BE', 'BY'] : ['BW', 'NW', 'HH']; K.chart.line(box, { unit: 'Million euros per year, whole years', h: 330, x: [2017, 2025], xticks: ys.filter((y) => y < 2026).map(Number).filter((y, i) => el.clientWidth > 560 || i % 2 === 0), xfmt: String, series: S.map((k) => ({ name: N[k], c: C[Object.keys(N).indexOf(k)], points: ys.filter((y) => y < 2026 && D.states[k][y]).map((y) => [+y, D.states[k][y]]) })) }); } };
  go();
}
export default explorer;
