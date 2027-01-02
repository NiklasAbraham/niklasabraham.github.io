/* The class of 2026: the staircase of releases, the first ninety days and the monthly downloads. Uses window.HFX of hf-figs.js.
   Data: class2026.json, written by 100_code/300_hf_downloads/class_export.py of the private ConceptsPlots repository. */
(() => {
  const { h, s, plot, rows, bar, seg, legend, table, hov, hide, mil, par, fig, redraw } = window.HFX;
  const script = document.currentScript, url = new URL('class2026.json', new URL(script.dataset.base || '/assets/hf-article/', document.baseURI));
  url.search = new URL(script.src).search;
  const MON = 'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ');
  const day = (d) => +d.slice(8) + ' ' + MON[+d.slice(5, 7) - 1], doy = (d) => (Date.parse(d) - Date.parse('2026-01-01')) / 864e5;
  const col = (r) => (r.lab === 'Alibaba' ? 'var(--s1)' : r.lab === 'Google' ? 'var(--s2)' : r.o === 'cn' ? 'var(--s5)' : r.o === 'us' ? 'var(--s6)' : 'var(--g1)');
  const KEY = [['Alibaba (Qwen)', 'var(--s1)'], ['other labs in China', 'var(--s5)'], ['Google (Gemma)', 'var(--s2)'], ['other labs in the US', 'var(--s6)'], ['other or not placed', 'var(--g1)']];
  const VIEWS = [['a', "maker's own copy"], ['b', 'with all copies']];
  const val = (r, v) => (v === 'a' ? r.own : r.cop) / 1e6;
  const facts = (r) => [[mil(r.own / 1e6), 'from the maker’s main repository', 'var(--s4)'], [mil(r.cop / 1e6), 'with all copies, ' + r.k.toLocaleString('en-GB') + ' repositories'],
    [mil(r.cop30 / 1e6), 'of these in the 30 days to 1 January'], [r.p ? par(r.p) : 'not known', 'parameters']];
  const F1 = '600 12.5px Inter, system-ui, sans-serif', F2 = '12.5px Inter, system-ui, sans-serif';
  let D, by, pending, failed;
  const list = (v) => D[v].map((i) => by[i]).sort((a, b) => (a.d < b.d ? -1 : a.d > b.d ? 1 : val(a, v) - val(b, v)));

  function stairs(el, W) {
    const v = el.dataset.view || 'a', L50 = list(v), sum = L50.reduce((t, r) => t + val(r, v), 0), e8 = D.eight.map((i) => by[i]), s8 = e8.reduce((t, r) => t + val(r, v), 0);
    const head = h('div', { class: 'ctl' }, seg(VIEWS, v, (k) => { el.dataset.view = k; hide(); stairs(el, W); el.querySelector('.seg [aria-pressed=true]').focus({ preventScroll: true }); }));
    const say = h('p', { class: 'hint', 'aria-live': 'polite', text: `The fifty together: ${mil(sum)} downloads. The four Qwen models of 2 March and the four Gemma models of 2 April: ${mil(s8)}, ${Math.round((100 * s8) / sum)}%.` });
    const tab = table(['Released', 'Model', 'Maker', 'Own, M', 'With copies, M', 'Repositories'], () => [...L50].sort((a, b) => val(b, v) - val(a, v)).map((r) => [day(r.d), r.n, r.lab, (r.own / 1e6).toFixed(1), (r.cop / 1e6).toFixed(1), String(r.k)]));
    if (W < 840) { /* phone: time runs downwards, one bar per release */
      const max = Math.max(...L50.map((r) => val(r, v))), out = []; let mon;
      for (const r of L50) {
        const m = r.d.slice(0, 7); if (m !== mon) { mon = m; out.push(h('p', { class: 'cl-mon', text: MON[+m.slice(5) - 1] })); }
        out.push(h('div', { class: 'cl-row', ...hov(r.n + ', ' + day(r.d), facts(r)) }, h('span', { text: r.n }), h('b', {}, h('i', { style: `width:${Math.max(0.6, (100 * val(r, v)) / max)}%;background:${col(r)}` })), h('em', { text: mil(val(r, v)) })));
      }
      return el.replaceChildren(head, say, legend(KEY), h('div', { class: 'cl' }, out), tab);
    }
    const Q = D.lay, { L, R, T, B } = Q, WW = Q.W, HT = Q.H, X = (d) => L + (doy(d) / 365) * (WW - L - R), Y = (n) => HT - B - (n / 50) * (HT - T - B), z = Math.min(W, 1120);
    const N = Q[v].map(([id, x, y, rad, inside], i) => ({ r: by[id], x, y, rad, inside, ax: X(by[id].d), ay: Y(i + 1), t1: by[id].s, t2: mil(val(by[id], v)) })); /* places come from bin/hf_article/layout.mjs */
    const g = s('svg', { viewBox: `0 0 ${WW} ${HT}`, width: z, height: Math.round((z * HT) / WW), class: 'pl', style: 'display:block;margin:0 auto' });
    for (let n = 0; n <= 50; n += 10) g.append(s('line', { x1: L, x2: WW - R, y1: Y(n), y2: Y(n), class: 'grd' }), s('text', { x: L - 8, y: Y(n) + 4, 'text-anchor': 'end', class: 'tk', text: n }));
    MON.forEach((m, i) => g.append(s('text', { x: (X(`2026-${String(i + 1).padStart(2, '0')}-01`) + X(i < 11 ? `2026-${String(i + 2).padStart(2, '0')}-01` : '2027-01-01')) / 2, y: HT - 10, 'text-anchor': 'middle', class: 'tk', text: m })));
    let p = `M${L} ${Y(0)}`; N.forEach((n) => { p += `H${n.ax.toFixed(1)}V${n.ay.toFixed(1)}`; }); p += `H${WW - R}`;
    g.append(s('path', { d: p + `V${Y(0)}H${L}Z`, fill: 'var(--q0)', 'fill-opacity': 0.6 }));
    for (const n of N) { /* leaders under everything */
      const dx = n.ax - n.x, cy = n.y, dy = n.ay - cy, q = Math.hypot(dx, dy) || 1;
      if (q > n.rad) g.append(s('path', { d: `M${n.ax} ${n.ay}L${n.x + (dx / q) * n.rad} ${cy + (dy / q) * n.rad}`, stroke: 'var(--g1)', 'stroke-width': 0.8, 'stroke-opacity': 0.75, fill: 'none' }));
    }
    g.append(s('path', { d: p, fill: 'none', stroke: 'var(--s4)', 'stroke-width': 1.8, 'stroke-linejoin': 'round' }));
    for (const n of N) if (D.eight.includes(n.r.id)) g.append(s('circle', { cx: n.ax, cy: n.ay, r: 4.5, fill: col(n.r), stroke: '#fff', 'stroke-width': 1 }));
      else g.append(s('circle', { cx: n.ax, cy: n.ay, r: 2.3, fill: 'var(--s4)' }));
    for (const n of N) {
      const cy = n.y, dark = ['Alibaba', 'Google'].includes(n.r.lab), c = n.inside ? (dark ? '#fff' : 'var(--s4)') : 'var(--text-strong)', ty = n.inside ? cy - 2 : cy + n.rad + 13;
      const halo = n.inside ? {} : { stroke: '#fff', 'stroke-width': 3, 'paint-order': 'stroke', 'stroke-linejoin': 'round' };
      g.append(s('g', { ...hov(n.r.n + ', ' + n.r.lab + ', ' + day(n.r.d), facts(n.r)), role: 'img', 'aria-label': `${n.r.n}, ${day(n.r.d)}, ${n.t2}`, style: 'cursor:default' },
        s('circle', { cx: n.x, cy, r: n.rad, fill: col(n.r), stroke: '#fff', 'stroke-width': 1.5 }),
        s('text', { x: n.x, y: ty, 'text-anchor': 'middle', style: `font:${F1};fill:${c}`, ...halo, text: n.t1 }), s('text', { x: n.x, y: ty + 15, 'text-anchor': 'middle', style: `font:${F2};fill:${n.inside ? c : 'var(--text-light)'}`, ...halo, text: n.t2 })));
    }
    el.replaceChildren(head, say, legend(KEY), h('p', { class: 'yl', text: 'Number of releases so far' }), g, tab);
  }
  function race(el, W) {
    const v = el.dataset.view || 'a', k = v === 'a' ? 'o90' : 'c90', L = D.rel.filter((r) => r[k]).sort((a, b) => b[k] - a[k]).slice(0, 15).map((r) => ({ ...r, label: r.n })), max = Math.max(...L.map((r) => val(r, v)));
    const st = max > 200 ? 100 : 20, x = (q) => (100 * q) / (max * 1.02), ticks = []; for (let q = 0; q <= max; q += st) ticks.push([q, q ? q + 'M' : '0']);
    el.replaceChildren(h('div', { class: 'ctl' }, seg(VIEWS, v, (q) => { el.dataset.view = q; hide(); race(el, W); el.querySelector('.seg [aria-pressed=true]').focus({ preventScroll: true }); })),
      h('div', { class: 'leg' }, h('span', {}, h('i', { style: '--c:var(--s4)' }), 'first 90 days'), h('span', {}, h('i', { style: '--c:var(--g2)' }), 'since then, to 1 January')),
      rows(L, { ticks, x, marks: (r) => [bar(0, x(val(r, v)), 'var(--g2)'), bar(0, x(r[k] / 1e6), col(r))], val: (r) => mil(r[k] / 1e6), tipr: (r) => hov(r.n + ', released ' + day(r.d), [[mil(r[k] / 1e6), 'in the first 90 days', col(r)], [mil(val(r, v)), 'by 1 January 2027', 'var(--g2)']]) }));
  }
  function fade(el, W) {
    const S = D.series, x = S.map((r) => Date.parse(r[0]) / 864e5), narrow = W < 560, xt = [4, 5, 6, 7, 8, 9, 10, 11, 12].map((m) => [Date.parse(`2026-${String(m).padStart(2, '0')}-01`) / 864e5, MON[m - 1]]).concat([[Date.parse('2027-01-01') / 864e5, 'Jan']]);
    const N = [['The eight, from the maker', 'var(--s4)', 1], ['The other 42, from the maker', 'var(--s1)', 2], ['Copies by others, and side versions', 'var(--s6)', 3]];
    el.replaceChildren(legend(N.map((n) => [n[0], n[1]])), plot(W, { x, xt, stack: true, ht: 330, right: 20, ylab: 'Downloads in the 30 days before', series: N.map(([n, c, i]) => ({ n, c, v: S.map((r) => r[i] / 1e6) })), tiphead: (i) => '30 days to ' + day(S[i][0]) + ' ' + S[i][0].slice(0, 4) }),
      table(['Day', ...N.map((n) => n[0] + ', M')], () => S.map((r) => [day(r[0]), ...r.slice(1).map((q) => (q / 1e6).toFixed(1))])));
  }
  document.head.append(h('style', { text: `.viz .cl-mon{margin:12px 0 2px;font-weight:600;color:var(--text-strong);font-size:13px}.viz .cl-row{display:grid;grid-template-columns:minmax(0,46%) 1fr 48px;gap:8px;align-items:center;font-size:13px;min-height:27px}
    .viz .cl-row b{display:block;height:13px}.viz .cl-row b i{display:block;height:100%;border-radius:0 3px 3px 0}.viz .cl-row em{font-style:normal;text-align:right;font-variant-numeric:tabular-nums}` }));
  const R = { class2026: stairs, race90: race, fade30: fade };
  const load = () => { failed = false; pending = fetch(url).then((r) => { if (!r.ok) throw Error(r.statusText); return r.json(); }).then(async (d) => { await document.fonts.ready; D = d; by = Object.fromEntries(d.rel.map((r) => [r.id, r])); })
    .catch((e) => { console.error('Class of 2026 figures', e); failed = true; }).then(() => { pending = null; Object.keys(R).forEach((k) => redraw(k)); }); };
  for (const [k, draw] of Object.entries(R)) fig[k] = (el, W) => {
    if (D) { if (el.firstElementChild) requestAnimationFrame(() => draw(el, W)); else draw(el, W); }
    else if (failed) el.replaceChildren(h('button', { type: 'button', text: 'Retry loading figures', onclick: load }));
    else if (!pending) load();
  };
  Object.keys(R).forEach((k) => redraw(k));
})();
