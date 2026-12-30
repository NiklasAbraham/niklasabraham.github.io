/* Additional charts for the Hugging Face long read. HFX owns sizing, visibility,
   the shared tooltip and the core data (including formats). */
(() => {
  const { h, s, rows, plot, bar, dot, link, seg, legend, table, hov, show, hide, mil, sh, nice, fig, data, redraw } = window.HFX;
  const script = document.currentScript;
  const core = document.querySelector('script[src$="/hf-figs.js"],script[src*="/hf-figs.js?"]');
  const base = script.dataset.base || core?.dataset.base || '/assets/hf-article/';
  const url = new URL('more.json', new URL(base, document.baseURI));
  url.search = new URL(script.src).search;
  const blue = 'var(--s1)', warm = 'var(--s2)', teal = 'var(--s3)', navy = 'var(--s4)';
  const num = n => n.toLocaleString('en-GB');
  const pct = v => v > 0 && v < .1 ? '<0.1%' : +v.toFixed(1) + '%';
  const sum = (list, col) => list.reduce((total, row) => total + row[col], 0);
  const note = text => h('p', { class: 'hint', text });
  const span = (cls, text) => h('span', { class: cls, text });
  const kinds = [['models', 'Models'], ['datasets', 'Data sets']];

  // Keep the selected view when the engine redraws a card at a new width.
  function choose(el, options, initial, render) {
    const view = el.dataset.view || initial;
    const buttons = seg(options, view, key => {
      el.dataset.view = key;
      choose(el, options, initial, render);
      el.querySelector('.seg [aria-pressed=true]').focus({ preventScroll: true });
    });
    el.replaceChildren(h('div', { class: 'ctl' }, buttons), ...render(view));
  }

  document.head.append(h('style', { text: `
    .viz .hf-row {display:grid;align-items:center;gap:8px;font-size:13.5px;border-radius:4px}
    .viz .hf-row:hover,.viz .hf-row:focus-visible {background:var(--panel)}
    .viz .hf-tail {grid-template-columns:52px 1fr 132px 1fr 52px;text-align:center;min-height:32px}
    .viz .hf-tail .trk {margin:0;border-inline-end:1px solid var(--rule)}
    .viz .hf-tail .trk:nth-child(4) {border-inline-end:0;border-inline-start:1px solid var(--rule)}
    .viz .hf-tail .vl:first-child {text-align:left}
    .viz .hf-tail.tight {grid-template-columns:44px 1fr 108px 1fr 44px;gap:4px;font-size:12px}
    .viz .hf-key {display:grid;grid-template-columns:1fr minmax(0,auto) 1fr;gap:4px;align-items:center}
    .viz .hf-key .hint {text-align:center}
    .viz .hf-key span:last-child {text-align:right}
    .viz .hf-pair {grid-template-columns:minmax(0,25%) 1fr 58px;min-height:44px}
    .viz .hf-pair .trk {height:38px;margin:0 6px}
    .viz .hf-pair .vl {line-height:19px}
    .viz .hf-pair.tight {grid-template-columns:minmax(0,30%) 1fr 50px;gap:5px;font-size:13px}
    .viz .hf-life {grid-template-columns:36% 1fr 56px 48px;min-height:42px}
    .viz .hf-life .trk {margin:0 4px}
    .viz .hf-life .lb {line-height:1.25}
    .viz .hf-rank {justify-self:center;display:grid;place-items:center;min-width:32px;height:32px;padding:0 3px;border:1.5px solid;border-radius:24px;font-size:12px;font-variant-numeric:tabular-nums}
    .viz .hf-life.tight {grid-template-columns:1fr 54px 43px;gap:0 5px;padding:4px 0;font-size:13px}
    .viz .hf-life.tight .lb {grid-column:1/3;text-align:left}
    .viz .hf-life.tight .trk {grid-column:1;grid-row:2;margin:0}
    .viz .hf-life.tight .hf-rank {grid-column:3;grid-row:1/3}
    .viz .hf-datasets .rw:not(.ax) {min-height:49px;padding:5px 0}
    .viz .hf-datasets .lb {font-weight:550;line-height:1.3}
    .viz .hf-datasets .lb small {display:block;font-weight:400;font-size:12.5px;color:var(--text-light);margin-top:2px}
    .viz .hf-speakers .rw {grid-template-columns:minmax(0,25%) 1fr 50px}
    .viz .hf-speakers.tight .rw {grid-template-columns:112px 1fr 44px;gap:4px;margin:0;font-size:13px}
    .viz .hf-speakers.tight .rw .lb {text-align:right}
    .viz .hf-speakers.tight .rw .trk {grid-column:2;grid-row:1;margin:0 12px}
    .viz .hf-speakers.tight .rw .vl {grid-column:3}
    .viz[data-fig="births"] .pl path {stroke-width:.4px;stroke-linejoin:round}
    .viz .hf-client {display:flex;flex-wrap:wrap;gap:14px 18px;margin:12px 0}
    .viz .hf-client .hf-week {fill:transparent}
    .viz .hf-client .hf-week:hover,.viz .hf-client .hf-week:focus-visible {fill:var(--s4);fill-opacity:.07}
    .viz .hf-head {display:flex;flex-wrap:wrap;gap:2px 6px;justify-content:space-between;font-size:13px;font-weight:600}
    .viz .hf-head span {font-weight:400;color:var(--s2)}
    .viz .hf-loss .rw,.viz .hf-match .rw {min-height:36px}
    .viz .hf-loss .vl,.viz .hf-match .vl {display:flex;justify-content:space-between;align-items:center;gap:6px}
    .viz .hf-loss .vl {justify-content:end}
    .viz .hf-loss .rw:last-of-type {border-top:1px solid var(--rule);font-weight:600;margin-top:5px;padding-top:5px}
    .viz .hf-loss .rw .trk {margin:0 6px}
    .viz .hf-loss .rw {grid-template-columns:175px minmax(0,1fr) 126px}
    .viz .hf-match .rw {grid-template-columns:185px minmax(0,1fr) 70px}
    .viz .hf-slider {display:flex;align-items:center;gap:6px;flex-wrap:wrap;font-size:13px;margin:2px 0 12px}
    .viz .hf-slider input {flex:1;min-width:120px}
    .viz .hf-slider output {width:39px;text-align:right;font-variant-numeric:tabular-nums;font-weight:600}
    .viz .hf-scale {display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:3px 8px}
    .viz .hf-scale .ramp i {background:linear-gradient(90deg,var(--s1),white,var(--s2))}
    .viz .hf-scale.tight .ramp i {width:50px}
    .viz .hf-calendar {display:grid;grid-template-columns:58px repeat(5,1fr) 6px repeat(2,1fr) 12px;
      gap:2px;text-align:center;align-items:center;font-size:13px;font-variant-numeric:tabular-nums}
    .viz .hf-calendar .lb {grid-column:1;padding-right:6px}
    .viz .hf-calendar .hf-cell {line-height:36px;border-radius:3px;outline:1px solid #04204b0a;outline-offset:-1px;cursor:default}
    .viz .hf-cell:hover,.viz .hf-cell:focus-visible {outline:1.5px solid var(--s4);outline-offset:-1px}
    .viz .hf-gap {grid-column:2/10;display:flex;align-items:center;gap:8px;color:var(--text-light);font-size:12px}
    .viz .hf-gap::before,.viz .hf-gap::after {content:"";flex:1;border-top:1px solid var(--rule)}
    .viz .hf-calendar.tight {grid-template-columns:45px repeat(5,1fr) 3px repeat(2,1fr) 9px;font-size:12px}
    .viz .hf-calendar.tight .lb {padding-right:2px}
    .viz .hf-calendar.tight .hf-cell {line-height:32px;letter-spacing:-.25px}
    .viz .hf-weekend .rw {grid-template-columns:200px 1fr 44px;min-height:32px;gap:8px;margin:0}
    .viz .hf-weekend .rw .lb {line-height:1.25}
    .viz .hf-weekend .rw .trk {margin:0 6px;grid-column:2;grid-row:1;height:auto;align-self:stretch}
    .viz .hf-weekend .trk u {top:0;bottom:0}
    .viz .hf-weekend .trk u:nth-child(3) {background:var(--s7)}
    .viz .hf-weekend .trk b {top:calc(50% - 4px);height:8px;opacity:.42}
    .viz .hf-weekend .trk s {top:calc(50% - 6px)}
    .viz .hf-weekend .rw:nth-child(2) {border-bottom:1px solid var(--g2);border-radius:0}
    .viz .hf-weekend .rw:nth-child(-n+2) .lb {font-weight:550;padding-block:4px}
    .viz .hf-weekend.tight .rw {grid-template-columns:min(38%,150px) 1fr 35px;gap:3px;font-size:12px;min-height:36px}
    .viz .hf-weekend.tight .rw .lb {text-align:right;font-size:12px}
    .viz .hf-weekend.tight .trk s {width:8px;height:8px;top:calc(50% - 4px);margin-left:-4px;outline-width:0}
    .viz .hf-weekend.tight .trk b {border-radius:1px}
    .viz .hf-weekend .rw.ax .lb,.viz .hf-weekend .rw.ax .vl {display:block}
    .viz .hf-weekend .rw .vl {grid-column:3;grid-row:1}
    .viz .hf-weekend .rw.ax .trk em {top:5px}
    .viz .hf-weekend.tight .rw.ax em:nth-child(6) {transform:translateX(-75%)}
    .viz .hf-weekend.tiny .rw.ax em:nth-child(even) {display:none}
    .viz .leg i.hf-range {width:23px;height:8px;opacity:.45;vertical-align:1px}
    .viz .hf-home .pt:is(:focus-visible,:hover) circle {stroke:var(--text-strong);stroke-width:2}
    @media(max-width:600px){
      .viz .hf-match .rw {grid-template-columns:1fr 70px}
      .viz .hf-loss .rw {grid-template-columns:1fr 124px}
      .viz .hf-loss .rw .vl {font-size:13px}
    }
    @media(min-width:601px){.viz .hf-datasets .rw {grid-template-columns:36% minmax(0,1fr) 56px}}
  ` }));

  function tail(el, W, dates) {
    const options = Object.keys(dates).map((d, i) => [d, i ? 'December' : 'July']);
    const scale = Math.max(...Object.values(dates).map(list => 100 * list[0][2] / sum(list, 2)));
    choose(el, options, options[1][0], date => {
      const list = dates[date], models = sum(list, 2), downloads = sum(list, 3);
      const top = list.filter(([lo]) => lo > 1e6);
      const range = ([lo, hi], short) => {
        if (!lo) return '0';
        if (lo > 1e8) return 'Over 100M';
        const upper = hi >= 1e6 ? hi / 1e6 + 'M' : hi >= 1e4 ? hi / 1e3 + 'k' : num(hi);
        return num(lo) + '–' + (short ? upper : num(hi));
      };
      const track = (v, left) => h('span', { class: 'trk' }, h('b', {
        style: `${left ? 'right' : 'left'}:0;width:${100 * v / scale}%;background:${left ? blue : warm}` }));
      const shares = list.map(r => [r, 100 * r[2] / models, 100 * r[3] / downloads]);
      const key = legend([['Models', blue], ['Downloads', warm]]);
      key.classList.add('hf-key');
      key.firstChild.after(span('hint', W < 325 ? 'Per model' : 'Per model in 30 days'));
      return [key, ...shares.map(([r, a, b]) =>
        h('div', { class: 'hf-row hf-tail' + (W < 540 ? ' tight' : ''),
          ...hov(range(r) + ' downloads in 30 days', [[num(r[2]), 'models · ' + pct(a), blue],
            [num(r[3]), 'downloads · ' + pct(b), warm]]) },
        span('vl', pct(a)), track(a, true), span('', range(r, true)), track(b, false), span('vl', pct(b)))),
      note(`${num(sum(top, 2))} models had over a million downloads each and accounted for ${Math.round(100 * sum(top, 3) / downloads)}% of all downloads. ${Math.round(shares[0][1])}% of models had none.`),
      table(['Downloads in 30 days', 'Models', 'Share of models', 'Downloads', 'Share of downloads'],
        () => shares.map(([r, a, b]) => [range(r), num(r[2]), pct(a), num(r[3]), pct(b)]))];
    });
  }

  function births(el, W, list) {
    const modelSeries = [['No base stated', 'var(--q2)'], ['Adapter or LoRA', blue], ['GGUF', warm],
      ['Other derivative', navy], ['Merge', teal]];
    const x = list.map((_, i) => i);
    const month = i => new Date(list[i][0] + '-01T00:00Z').toLocaleDateString('en-GB',
      { month: 'short', year: 'numeric', timeZone: 'UTC' });
    choose(el, [...kinds, ['spaces', 'Spaces']], 'models', key => {
      const models = key === 'models', narrow = W < 550;
      const defs = models ? modelSeries : key === 'datasets' ? [['Data sets', navy]] : [['Spaces', teal]];
      const first = models ? 1 : key === 'datasets' ? 6 : 7;
      const series = defs.map(([n, c], j) => ({ n, c, v: list.map(r => r[first + j]) }));
      const total = i => series.reduce((a, q) => a + q.v[i], 0);
      const xt = x.filter(i => !i || list[i][0].endsWith('-01') || i === x.length - 1)
        .map(i => [i, !narrow ? month(i) : i && i < x.length - 1 ? list[i][0].slice(0, 4) :
          month(i).replace(' 20', ' ’')]);
      return [note('Only repositories still on the Hub in December 2026. Each week counts towards the month of its Monday.'),
        ...(narrow && models ? [legend(defs)] : []),
        plot(W, { x, xt, series, stack: true, ht: 330, right: !narrow && models ? 130 : 30,
          yfmt: v => v ? v / 1000 + 'k' : '0', tipfmt: num,
          ylab: 'New repositories per month', tiphead: i => month(i) + ' · ' + num(total(i)) + ' in total' }),
        table(['Created', ...defs.map(q => q[0]), ...(models ? ['Total'] : [])],
          () => x.map(i => [month(i), ...series.map(q => num(q.v[i])), ...(models ? [num(total(i))] : [])]))];
    });
  }

  function alltime(el, W, list) {
    const max = list[0][1];
    el.replaceChildren(legend([['Lifetime downloads', navy], ['December rank', blue, 'open'],
      ['Outside the top 100', warm, 'open']]),
      ...list.map(([id, life, rank, dec], i) => {
        const c = rank > 100 ? warm : blue;
        return h('div', { class: 'hf-row hf-life' + (W < 590 ? ' tight' : ''),
          ...hov(id, [[num(life), 'lifetime downloads · rank ' + (i + 1), navy],
            [num(dec), 'December downloads · rank ' + num(rank), c]]) },
        span('lb', sh(id, 80)), h('span', { class: 'trk' }, bar(0, 100 * life / max, navy)),
        span('vl', (life / 1e9).toFixed(2) + 'bn'),
        h('span', { class: 'hf-rank', style: 'color:' + c, text: rank }));
      }),
      table(['Model', 'Lifetime downloads', 'December rank', 'December downloads'],
        () => list.map(([id, life, rank, dec]) => [id, num(life), num(rank), num(dec)])));
  }

  // Both bars use the same zero and scale. Leave room for both percentages,
  // even where the marks would be too close to distinguish as a dumbbell.
  function shares(W, list, kind, publishers = false) {
    const label = kind === 'models' ? 'Models' : 'Data sets';
    const repos = sum(list, 1), requests = sum(list, 2);
    const parts = list.map(([name, n, d, accounts]) => ({
      name: name === 'none stated' ? 'No licence stated' : name[0].toUpperCase() + name.slice(1),
      n, d, accounts, a: 100 * n / repos, b: 100 * d / requests
    }));
    const max = Math.ceil(Math.max(...parts.flatMap(r => [r.a, r.b])) / 10) * 10;
    return [legend([[label, blue], ['Downloads in December', warm]]),
      ...parts.map(r => {
        const mark = (v, c, top) => h('b', { style: `top:${top}px;height:10px;width:${v / max * 100}%;background:${c}` });
        return h('div', { class: 'hf-row hf-pair' + (W < 550 ? ' tight' : ''),
          ...hov(r.name, [[num(r.n), label.toLowerCase() + ' · ' + pct(r.a), blue],
            [num(r.d), 'downloads · ' + pct(r.b), warm], ...(publishers ? [[num(r.accounts), 'accounts']] : [])]) },
        span('lb', r.name), h('span', { class: 'trk' }, mark(r.a, blue, 5), mark(r.b, warm, 24)),
        h('span', { class: 'vl' }, h('div', { style: 'color:' + blue, text: pct(r.a) }),
          h('div', { style: 'color:' + warm, text: pct(r.b) })));
      }),
      table([publishers ? 'Account type' : 'Licence', label, 'Share of ' + label.toLowerCase(), 'Downloads',
        'Share of downloads', ...(publishers ? ['Accounts'] : [])],
      () => parts.map(r => [r.name, num(r.n), pct(r.a), num(r.d), pct(r.b), ...(publishers ? [num(r.accounts)] : [])]))];
  }

  function publishers(el, W, list) {
    const unknown = list.find(r => r[0] === 'unclassified');
    const users = list.find(r => r[0] === 'user (selected)');
    el.replaceChildren(note(`Accounts of unknown type hold ${pct(100 * unknown[2] / sum(list, 2))} of the models. The sample of ${num(users[1])} user accounts favours popular publishers and can include teams.`),
      ...shares(W, list.map(([name, accounts, n, d]) => [name, n, d, accounts]), 'models', true));
  }

  function hublic(el, W, groups) {
    choose(el, kinds, 'models', key => {
      const parts = shares(W, groups[key], key);
      parts.splice(-1, 0, note('Only the first licence tag counts. A repository without a tag may still contain a licence file.'));
      return parts;
    });
  }

  function datasets(el, W, list) {
    const values = list.map(([id, content, dec, july]) => ({ id, label: sh(id, 80), content, dec, july }));
    const max = Math.max(...values.flatMap(r => [r.dec, r.july]));
    const x = n => n / max * 100;
    const plotRows = rows(values, { x, ticks: [0, 1, 2, 3, 4, 5].map(v => [v * 1e6, v ? v + 'M' : '0']),
      marks: r => [bar(0, x(r.dec), navy), r.july == null ? null : dot(x(r.july), blue, true)],
      val: r => mil(r.dec / 1e6),
      tipr: r => hov(r.id, [[num(r.dec), 'December downloads', navy],
        r.july == null ? ['No July match'] : [num(r.july), 'July downloads', blue]]) });
    plotRows.classList.add('hf-datasets');
    plotRows.querySelectorAll('.rw:not(.ax) .lb').forEach((label, i) =>
      label.append(h('small', { text: values[i].content })));
    el.replaceChildren(legend([['December downloads', navy], ['July downloads', blue, 'open']]),
      plotRows, note('A missing circle means there was no match in July.'),
      table(['Data set', 'Contents', 'December', 'July'], () => values.map(r =>
        [r.id, r.content, num(r.dec), r.july == null ? 'No match' : num(r.july)])));
  }

  function speakers(el, W, list) {
    const points = list.map(([label, m, n]) => ({ label, m, n, rate: n / m }));
    const x = v => (Math.log10(v) + .5) / (W < 310 ? 3.3 : 3.1) * 100;
    const plotRows = rows(points, { x, ticks: [.5, 1, 10, 100, 300].filter(v => W >= 500 || v === 1 || v === 10 || v === 100)
      .map(v => [v, String(v)]), marks: r => dot(x(r.rate), navy),
    val: r => +r.rate.toFixed(r.rate < 1 ? 2 : 1),
    tipr: r => hov(r.label, [[num(r.n), 'model repositories'], [num(r.m) + ' million', 'speakers'],
      [+r.rate.toFixed(2), 'models per million speakers']]) });
    plotRows.classList.add('hf-speakers');
    if (W < 550) plotRows.classList.add('tight');
    el.replaceChildren(note('Models that name each language, per million speakers. Each step from 1 to 10 to 100 is a tenfold increase.'),
      plotRows, table(['Language', 'Speakers (millions)', 'Models', 'Models per million'],
        () => points.map(r => [r.label, num(r.m), num(r.n), +r.rate.toFixed(2)])));
  }

  // Spread the text on each side independently. The dots stay at the measured
  // heights, so the slope between them always describes the actual change.
  function spread(items, gap, top, bottom) {
    const blocks = [];
    items.sort((a, b) => a.y - b.y).forEach((p, i) => {
      blocks.push({ mean: p.y - i * gap, n: 1 });
      while (blocks.length > 1 && blocks.at(-1).mean < blocks.at(-2).mean) {
        const b = blocks.pop(), a = blocks.pop();
        blocks.push({ mean: (a.mean * a.n + b.mean * b.n) / (a.n + b.n), n: a.n + b.n });
      }
    });
    let i = 0;
    for (const block of blocks) {
      const first = Math.max(top, Math.min(block.mean, bottom - (items.length - 1) * gap));
      for (let j = 0; j < block.n; j++, i++) items[i].labelY = first + i * gap;
    }
  }

  function formats(el, W) {
    const narrow = W < 620, tiny = W < 330;
    const gap = tiny ? 48 : narrow ? 36 : 23, height = tiny ? 740 : narrow ? 620 : 490;
    const top = narrow ? 48 : 40, bottom = height - (narrow ? 22 : 14);
    const side = tiny ? 100 : narrow ? 123 : 222;
    const chart = s('svg', { width: W, height, class: 'pl' });
    const short = { 'single file for ComfyUI': 'ComfyUI file', 'other or unknown': 'Other / unknown' };
    const wrap = { 'PyTorch .bin only': ['PyTorch', '.bin only'], 'Other / unknown': ['Other /', 'unknown'],
      'FP8, INT8, NVFP4': ['FP8, INT8,', 'NVFP4'], 'bitsandbytes, EXL': ['bitsandbytes,', 'EXL'] };
    const list = data.formats.map(([name, v]) => ({ name, values: [v[1], v[6]], c: v[6] > v[1] ? warm : blue }));
    const values = list.flatMap(r => r.values), lo = Math.min(...values), hi = Math.max(...values);
    const y = v => top + (bottom - top) * Math.log(hi / v) / Math.log(hi / lo);
    const millions = v => v.toLocaleString('en-GB', { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + 'M';
    const ends = [0, 1].map(j => {
      const points = list.map(r => ({ r, y: y(r.values[j]) }));
      spread(points, gap, top, bottom);
      const x = j ? W - side : side;
      chart.append(s('text', { x, y: 17, class: 'tk', 'text-anchor': 'middle', text: j ? 'December' : 'July' }));
      return new Map(points.map(p => [p.r, { ...p, x }]));
    });
    const groups = [];
    const select = target => groups.forEach(g => g.setAttribute('opacity', !target || g === target ? 1 : .22));
    list.forEach(r => {
      const [a, b] = ends.map(side => side.get(r)), [july, dec] = r.values;
      const group = s('g', { class: 'pt', ...hov(r.name, [[millions(july), 'July'], [millions(dec), 'December'],
        [pct(Math.abs(100 * (dec - july) / july)), dec > july ? 'increase' : 'decrease', r.c]]),
      onpointerenter: () => select(group), onpointerleave: () => select(null),
      onfocusin: () => select(group), onfocusout: () => select(null) });
      const line = { x1: a.x, x2: b.x, y1: a.y, y2: b.y };
      group.append(s('line', { ...line, stroke: 'transparent', 'stroke-width': 12 }),
        s('line', { ...line, stroke: r.c, 'stroke-width': 2.2 }));
      [a, b].forEach(({ x, y, labelY }, j) => {
        const sign = j ? 1 : -1, tx = x + sign * (narrow ? 15 : 24);
        const anchor = j ? 'start' : 'end', name = narrow ? short[r.name] || r.name : r.name;
        const value = millions(r.values[j]);
        group.append(s('line', { x1: x, y1: y, x2: tx - sign * 4, y2: labelY, class: 'lead' }),
          s('circle', { cx: x, cy: y, r: 4, fill: r.c, stroke: 'white' }),
          s('rect', { x: j ? x : 0, width: side, y: labelY - gap / 2, height: gap, fill: 'transparent' }));
        if (narrow) {
          const lines = tiny && wrap[name] || [name], first = labelY - (lines.length > 1 ? 11 : 3);
          lines.forEach((text, i) => group.append(s('text', { class: 'sm', x: tx,
            y: first + i * 15, 'text-anchor': anchor, text })));
          group.append(s('text', { class: 'el', x: tx, y: first + lines.length * 15,
            'text-anchor': anchor, style: 'fill:' + r.c, text: value }));
        } else {
          group.append(s('text', { class: 'el', x: tx, y: labelY + 4, 'text-anchor': anchor,
            text: j ? value + '  ' + name : name + '  ' + value }));
        }
      });
      groups.push(group);
      chart.append(group);
    });
    el.replaceChildren(legend([['Grew', warm], ['Shrank', blue]]),
      note('Downloads in 30 days on a logarithmic scale. The same slope means the same percentage change.'),
      chart, table(['Format', 'July', 'December'], () => list.map(r => [r.name, ...r.values.map(millions)])));
  }

  const packageName = key => ({
    transformers: 'Transformers', 'sentence-transformers': 'Sentence Transformers',
    diffusers: 'Diffusers', vllm: 'vLLM', 'llama-cpp-python': 'llama-cpp-python / GGUF',
    'six Python': 'All six libraries'
  })[key];
  const day = date => new Date(date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', timeZone: 'UTC' });
  const tick = (x, y, text, anchor = 'middle') => s('text', { x, y, class: 'tk', 'text-anchor': anchor, text });
  const grid = (x1, x2, y) => s('line', { x1, x2, y1: y, y2: y, class: 'grd' });
  const index = v => +v.toFixed(1);

  function clients(el, W, { series, october }) {
    const width = W < 660 ? W : Math.floor((W - 18) / 2);
    const left = 37, right = width - 18, base = 152, foot = 220;
    const shade = 'var(--q3)';
    const panel = ({ key, version, shipped, weeks }) => {
      const name = packageName(key), first = weeks[0][1];
      const start = Date.parse(weeks[0][0]), end = Date.parse(weeks.at(-1)[0]);
      const X = d => left + (Date.parse(d) - start) / (end - start) * (right - left);
      const Y = v => base - v * .86;
      const A = v => foot - v * 104;
      const g = s('svg', { class: 'pl', width, height: foot + 26 });
      for (const v of [0, 50, 100, 150]) g.append(grid(left, right, Y(v)), tick(left - 5, Y(v) + 4, v, 'end'));
      for (const v of [0, .5]) g.append(grid(left, right, A(v)), tick(left - 5, A(v) + 4, pct(v * 100), 'end'));
      const points = weeks.map(([d, n, share]) => ({ x: X(d), y: Y(n / first * 100), share, d, n }));
      // Weekly shares are known at the ends of the intervals. Start the
      // shaded area on release day, so it never suggests early adoption.
      const area = points.filter(p => p.d >= shipped).map(p => 'L' + p.x + ',' + A(p.share)).join('');
      g.append(s('path', { d: 'M' + X(shipped) + ',' + foot + area + 'V' + foot + 'Z', fill: shade }),
        s('line', { x1: X(shipped), x2: X(shipped), y1: 12, y2: foot, stroke: warm, 'stroke-width': 1.5 }),
        s('path', { d: 'M' + points.map(p => p.x + ',' + p.y).join('L'), fill: 'none',
          stroke: navy, 'stroke-width': 2.2, 'stroke-linejoin': 'round' }),
        s('circle', { cx: right, cy: points.at(-1).y, r: 3.5, fill: navy }));
      for (const d of ['2026-08-01', '2026-09-01', '2026-10-01', '2026-11-01', '2026-12-01']) {
        g.append(tick(X(d), foot + 18, day(d).split(' ')[1]));
      }
      points.forEach(({ x, d, n, share }, i) => {
        const a = i ? (points[i - 1].x + x) / 2 : left - 6;
        const b = i === points.length - 1 ? right + 6 : (points[i + 1].x + x) / 2;
        g.append(s('rect', { x: a, width: b - a, y: 10, height: foot - 10, class: 'hf-week',
          ...hov(name + ' · week to ' + day(d), [[num(Math.round(n)), 'model downloads per day', navy],
            [index(n / first * 100), 'index'], [pct(100 * share), 'of package downloads with the change', shade],
            [version, 'released ' + day(shipped), warm]]) }));
      });
      return h('div', { style: 'width:' + width + 'px' },
        h('div', { class: 'hf-head' }, name, span('', version + ' · ' + day(shipped))), g);
    };
    const [, july, dec] = extra.explain.find(r => r[0] === 'sentence-transformers');
    const released = series.find(r => r.key === 'sentence-transformers').shipped;
    const lost = Math.round(100 * (july - october) / (july - dec));
    el.replaceChildren(note('Models created before June 2026. Daily downloads in the week to ' + day(series[0].weeks[0][0]) + ' = 100.'),
      legend([['Model downloads per day', navy], ['First release with the change', warm],
        ['Share of package downloads with the change', shade]]),
      h('div', { class: 'hf-client' }, series.map(panel)),
      note(`For Sentence Transformers models, ${lost}% of the July to December fall in 30-day downloads had already happened by 17 October. The change arrived on ${day(released)}.`),
      table(['Package', 'Week to', 'Downloads per day', 'Index', 'Share with change', 'First release'],
        () => series.flatMap(q => q.weeks.map(([d, n, share]) => [packageName(q.key), day(d), num(Math.round(n)),
          index(n / q.weeks[0][1] * 100), pct(share * 100), q.version + ' · ' + day(q.shipped)]))));
  }

  function explain(el, W, list) {
    const value = h('output');
    const slider = h('input', { type: 'range', min: 0, max: 100, step: 1, value: el.dataset.warm || 50,
      oninput: update });
    const output = h('div'), sentence = h('p', { 'aria-live': 'polite' });
    const numbers = h('div');
    el.replaceChildren(note('Fall in 30-day downloads from July to December for models created before June 2026.'),
      h('label', { class: 'hf-slider' }, 'Share of program starts that already have the model on the disk',
      slider, value), legend([['Possible effect of fewer checks', warm], ['Rest of the fall', 'var(--q2)']]),
    output, sentence, note('The estimate holds starts at July levels and uses the new versions’ share of December package downloads. The total includes the predicted effect for Diffusers and assumes no change for timm or pyannote.audio.'),
    numbers);
    function update() {
      const w = slider.valueAsNumber / 100, c = 1;
      el.dataset.warm = slider.value;
      value.value = slider.value + '%';
      let predicted = 0;
      const parts = list.map(([key, july, dec, share]) => {
        const effect = share == null ? predicted : july * share * w / (w + c * (1 - w));
        if (share != null) predicted += effect;
        return { label: packageName(key), july, dec, share, loss: july - dec, effect };
      });
      const total = parts.at(-1), x = n => 100 * n / total.loss;
      const fmt = n => mil(n / 1e6);
      const chart = rows(parts, { x, ticks: [],
        marks: r => r.loss > 0 ? [bar(0, x(r.loss), 'var(--q2)'),
          r.effect ? h('b', { style: `left:0;width:${x(r.effect)}%;background:${warm}` }) : null] : [],
        val: r => r.loss > 0 ? fmt(r.effect) + ' of ' + fmt(r.loss) : 'Up ' + fmt(-r.loss),
        tipr: r => hov(r.label, [[num(r.july), 'July downloads'], [num(r.dec), 'December downloads'],
          [num(Math.abs(r.loss)), r.loss > 0 ? 'lost' : 'gained'],
          ...(r.share == null ? [] : [[pct(100 * r.share), 'of December packages with the change']]),
          [num(Math.round(r.effect)), 'fewer downloads predicted', warm]]) });
      chart.lastChild.remove();
      chart.classList.add('hf-loss');
      output.replaceChildren(chart);
      sentence.textContent = `At ${slider.value}%, fewer checks could explain ${Math.round(predicted / 1e6)} million of the ${Math.round(total.loss / 1e6)} million lost downloads (${Math.round(predicted / total.loss * 100)}%). Diffusers rose, so it has no loss to explain.`;
      const open = numbers.firstChild?.open;
      const detail = table(['Library', 'July', 'December', 'Net fall', 'Package share', 'Predicted fall'],
        () => parts.map(r => [r.label, num(r.july), num(r.dec), num(r.loss),
          r.share == null ? '–' : pct(r.share * 100), num(Math.round(r.effect))]));
      numbers.replaceChildren(detail);
      if (open) detail.open = true;
    }
    update();
  }

  function installs(el, W, list) {
    const points = list.map(([key, a, b, c, d]) => ({
      label: packageName(key), pkg: 100 * b / a, model: 100 * d / c, a, b, c, d
    }));
    const x = n => (n - 50) / 130 * 100;
    const chart = rows(points, { x, ticks: [50, 75, 100, 125, 150, 175].map(v => [v, v === 100 ? '100' : String(v)]),
      val: () => '', marks: r => [link(x(r.pkg), x(r.model), 'var(--s7)'), dot(x(r.pkg), warm), dot(x(r.model), blue)],
      tipr: r => hov(r.label, [[index(r.pkg), 'package index', warm], [index(r.model), 'model index', blue],
        [num(r.b), 'package downloads in December'], [num(r.d), 'model downloads in December']]) });
    chart.classList.add('hf-match');
    chart.querySelectorAll('.rw:not(.ax) .vl').forEach((label, i) => {
      label.append(h('span', { text: Math.round(points[i].pkg), style: 'color:' + warm }),
        h('span', { text: Math.round(points[i].model), style: 'color:' + blue }));
    });
    chart.querySelectorAll('.trk u:nth-child(3)').forEach(e => { e.style.background = 'var(--s7)'; });
    el.replaceChildren(note('Four weeks to 17 December 2026. The four weeks to 24 September = 100 for each series.'),
      legend([['Package downloads', warm, 'dot'], ['Model downloads', blue, 'dot']]), chart,
      note('Models created before June 2026. Many programs can use GGUF files.'),
      table(['Package / model group', 'Packages, Sept', 'Packages, Dec', 'Index', 'Models, Sept', 'Models, Dec', 'Index'],
        () => points.map(r => [r.label, num(r.a), num(r.b), index(r.pkg), num(r.c), num(r.d), index(r.model)])));
  }

  function days(el, W, series) {
    const notes = {
      'Alibaba-NLP/gte-multilingual-base': ['GTE', 'A new configuration on 21 November broke the Text Embeddings Inference server for this model. Failed restarts can repeat the download.', '2026-11-21'],
      'argmaxinc/whisperkit-coreml': ['WhisperKit', 'Each model.mil file counts separately. No clear cause was found for the jump.'],
      'google/electra-base-discriminator': ['ELECTRA', 'Downloads fell sharply between 13 and 14 October. No clear cause was found.'],
      'autogluon/chronos-2': ['Chronos-2', 'AutoGluon loads its own copy by default. No clear cause was found for the jump. The wide bar shows a five-day average.']
    };
    const options = Object.keys(series).map(key => [key, notes[key][0]]);
    choose(el, options, options[0][0], key => {
      const list = series[key], [, text, event] = notes[key];
      const start = Date.parse(list[0][0]), end = Date.parse(list.at(-1)[1]);
      const left = 51, bottom = 245, top = 29;
      const X = d => left + (Date.parse(d) - start) / (end - start) * (W - left - 6);
      const max = Math.max(...list.map(r => r[2])) * 1.06, step = nice(max);
      const Y = n => bottom - n / max * (bottom - top);
      const g = s('svg', { width: W, height: bottom + 30, class: 'pl' });
      for (let v = 0; v <= max; v += step) g.append(grid(left, W - 6, Y(v)), tick(left - 5, Y(v) + 4, mil(v / 1e6), 'end'));
      const label = (a, b) => Date.parse(b) - Date.parse(a) > 86400000 ? day(a) + ' to ' + day(b) : day(b);
      list.forEach(([a, b, v]) => {
        const x = X(a), width = X(b) - x, gap = width * .065;
        const info = hov(key, [[num(v), 'downloads per day'], [day(a) + ' to ' + day(b), '']]);
        const group = s('g', { ...info });
        group.append(s('rect', { x, y: top, width, height: bottom - top + 23, fill: 'transparent' }),
          s('rect', { x: x + gap, y: Y(v), width: width - 2 * gap, height: bottom - Y(v), rx: 2, fill: navy }),
          tick(x + width / 2, bottom + 19, width >= 51 ? label(a, b) : Number(b.slice(-2))));
        g.append(group);
      });
      if (event) g.append(s('line', { x1: X(event), x2: X(event), y1: 22, y2: bottom,
        stroke: warm, 'stroke-width': 1.6, 'pointer-events': 'none' }),
        s('text', { x: X(event), y: 14, class: 'el', style: 'fill:' + warm, 'text-anchor': 'middle', text: 'New configuration' }));
      return [h('p', { class: 'yl', style: 'overflow-wrap:anywhere',
        text: key + ' · downloads per day, ' + day(list[0][0]) + ' to ' + day(list.at(-1)[1]) }),
        g, note(text), table(['From', 'To', 'Downloads per day'], () => list.map(([a, b, v]) => [day(a), day(b), num(v)]))];
    });
  }

  const groupName = name => ({
    'test stubs': 'tiny test models', 'text encoders (raw)': 'raw text encoders', 'OCR, documents': 'documents',
    'text classification, NER, PII': 'text classification', 'chat, text only': 'text-only chat',
    'translation, summarising': 'translation, summaries', rerankers: 'ranking search results', all: 'all models'
  })[name] || name;
  const weekendColour = q => q < 1 ? blue : q > 1 ? warm : 'var(--s7)';
  const perHundred = q => (100 * q).toFixed(1);
  const daily = r => num(Math.round(r.mean_day));

  function calendar(el, W, groups) {
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    const column = i => i + (i < 5 ? 2 : 3);
    const options = groups.map(g => [g.name, groupName(g.name)]);
    const tight = W < 500, cellWidth = (W - (tight ? 75 : 94)) / 7;
    choose(el, options, options[0][0], key => {
      const { weeks, q50 } = groups.find(g => g.name === key);
      const chart = h('div', { class: 'hf-calendar' + (tight ? ' tight' : '') });
      chart.append(span('lb', 'Week'), ...days.map((text, i) =>
        h('span', { text, style: 'grid-column:' + column(i) })));
      for (const [monday, ...values] of weeks) {
        if (monday === '2026-11-30') chart.append(span('lb', '23 Nov'), span('hf-gap', 'one day missing'));
        const mean = values.reduce((a, b) => a + b) / 7;
        chart.append(span('lb', day(monday)));
        values.forEach((v, j) => {
          const ratio = v / mean, intensity = Math.min(1, Math.abs(ratio - 1) * 2);
          const fill = 'color-mix(in srgb,' + weekendColour(ratio) + ' ' + intensity * 100 + '%,white)';
          // White text reaches adequate contrast later on the warmer scale.
          const ink = intensity > (ratio < 1 ? .79 : .96) ? 'white' : 'black';
          const date = day(Date.parse(monday) + j * 86400000);
          chart.append(h('span', { class: 'hf-cell',
            style: `grid-column:${column(j)};background:${fill};color:${ink}`,
            'aria-label': days[j] + ' ' + date + ', ' + num(v) + ' downloads, ' + perHundred(ratio) + '% of the daily mean',
            text: cellWidth >= 27 ? Math.round(ratio * 100) + (cellWidth >= 36 ? '%' : '') : '',
            ...hov(days[j] + ' ' + date, [[num(v), 'downloads'], [perHundred(ratio) + '%', 'of the week’s daily mean']]) }));
        });
        if (monday === '2026-10-19' || monday === '2026-11-30') chart.append(h('b', { text: '✱' }));
      }
      return [h('p', { class: 'hint hf-scale' + (tight ? ' tight' : '') }, '100% = the week’s daily mean',
        h('span', { class: 'ramp' }, '≤50%', h('i'), '≥150%')), chart,
      h('p', {}, 'In the median week, Sat and Sun averaged ', h('b', { text: Math.round(q50 * 100) }),
        ' downloads a day for every 100 from Tue to Thu.'),
      note('✱ the counter stood still for a day or two and caught up later'),
      table(['Week of', ...days], () => weeks.map(([monday, ...values]) => [day(monday), ...values.map(num)]))];
    });
  }

  function weekend(el, W, groups) {
    const short = {
      'paraphrase-multilingual-MiniLM-L12-v2': 'Multilingual MiniLM',
      'wav2vec2-large-xlsr-53-japanese': 'wav2vec2 Japanese', 'whisperkit-coreml': 'WhisperKit',
      'clip-vit-base-patch32': 'CLIP ViT-B/32', 'ms-marco-MiniLM-L6-v2': 'MS MARCO MiniLM',
      'gte-multilingual-base': 'Multilingual GTE'
    };
    choose(el, [['tasks', 'By task'], ['formats', 'By format'], ['models', 'Single models']], 'tasks', view => {
      const models = view === 'models', tight = W < 600;
      const list = [...groups.packages, ...groups[view]].map((r, i) => {
        const name = i < 2 ? 'Installations of ' + packageName(r.name) : groupName(r.name);
        const label = models && i >= 2 ? short[sh(name, 80)] || sh(name, 80) : name;
        return { ...r, name, label, c: i < 2 ? 'var(--text)' : weekendColour(r.q50) };
      });
      const x = q => (q * 100 - 55) / (models ? 110 : 70) * 100;
      const ticks = (models ? [60, 80, 100, 120, 140, 160] : [60, 80, 100, 120]).map(v => [v / 100, v]);
      const range = r => perHundred(r.q25) + '–' + perHundred(r.q75);
      const chart = rows(list, { x, ticks,
        marks: r => [bar(x(r.q25), x(r.q75), r.c), dot(x(r.q50), r.c)],
        val: r => perHundred(r.q50),
        tipr: r => hov(r.name, [[perHundred(r.q50), 'median week', r.c],
          [range(r), 'middle half of ' + r.weeks + ' weeks'], [daily(r), 'downloads per day']]) });
      chart.classList.add('hf-weekend');
      if (tight) chart.classList.add('tight');
      if (models && W < 320) chart.classList.add('tiny');
      return [note('Weekend downloads per day for every 100 a day from Tuesday to Thursday.'),
        legend([['Median week', 'var(--text)', 'dot'], ['Middle half of weeks', 'var(--text)', 'hf-range']]),
        chart, table(['Group', 'Median', 'Middle half', 'Downloads per day', 'Weeks'],
          () => list.map(r => [r.name, perHundred(r.q50), range(r), daily(r), r.weeks]))];
    });
  }

  function home(el, W, tasks) {
    const narrow = W < 600, left = 43, right = W - 13, top = 14, bottom = narrow ? 464 : 554;
    const X = v => left + (v - 60) / (narrow ? 50 : 56) * (right - left);
    const Y = v => top + (60 - v) / 100 * (bottom - top);
    const change = v => (v > 0 ? '+' : '') + v.toFixed(1) + '%';
    const max = Math.max(...tasks.map(r => r.mean_day));
    const maxRadius = narrow ? Math.min(7, (right - left) / 47) : 8.5;
    const points = tasks.map(r => ({
      ...r, x: X(100 * r.q50), y: Y(r.change_pct), radius: maxRadius * Math.sqrt(r.mean_day / max),
      info: [[perHundred(r.q50), 'at weekends per 100 in midweek', weekendColour(r.q50)],
        [change(r.change_pct), 'at Christmas'], [daily(r), 'downloads per day']]
    }));
    const g = s('svg', { width: W, height: bottom + 30, class: 'pl hf-home' });
    for (let v = -40; v <= 60; v += 20) {
      g.append(grid(left, right, Y(v)), tick(left - 6, Y(v) + 4, (v > 0 ? '+' : '') + v + '%', 'end'));
    }
    for (let v = 60; v <= 110; v += 10) g.append(tick(X(v), bottom + 21, v));
    g.append(s('line', { x1: left, x2: right, y1: Y(0), y2: Y(0), class: 'cross' }),
      s('line', { x1: X(100), x2: X(100), y1: top, y2: bottom, class: 'cross' }),
      tick(right, Y(56) + 4, 'busier when offices are closed', 'end'),
      tick(left + 3, Y(-36) + 4, 'quieter when offices are closed', 'start'));

    // Label positions are in axis units. Fan the dense cluster out on both
    // sides, keeping the circle centres and area scale unchanged.
    const labels = {
      'test stubs': [67, undefined, 'start'], 'image generation': [99],
      'video generation': [102.5], 'text to speech': [100, 17],
      'speech to text': [92, 12], embeddings: narrow ? [84, -15] : [76, -16],
      'chat that sees images': narrow ? [110, -3.5] : [102, -7, 'start']
    };
    if (!narrow) Object.assign(labels, {
      'OCR, documents': [76, -4], 'text encoders (raw)': [76, -8],
      'image understanding': [76, -12], 'other audio': [76, -20],
      'other or unknown': [88, 4.5], 'time series': [91, -4],
      'translation, summarising': [100.8, 6, 'start'], 'chat, text only': [94, -28, 'middle'],
      rerankers: [102, -12, 'start'], 'text classification, NER, PII': [102, -16, 'start'],
      code: [102, -21, 'start']
    });

    // A tap just outside a small circle also finds the nearest task.
    function nearest(e) {
      const box = g.getBoundingClientRect();
      let best, distance = 16;
      for (const p of points) {
        const d = Math.hypot(p.x - e.clientX + box.left, p.y - e.clientY + box.top);
        if (d < distance) { best = p; distance = d; }
      }
      if (best) show(e, groupName(best.name), best.info);
      else hide();
    }
    g.append(s('rect', { x: left, y: top, width: right - left, height: bottom - top, fill: 'transparent',
      onpointermove: nearest, onpointerdown: nearest,
      onpointerleave: e => { if (e.pointerType !== 'touch') hide(); } }));
    const leaders = s('g', { 'pointer-events': 'none' });
    g.append(leaders);
    for (const p of points) {
      const name = groupName(p.name), colour = weekendColour(p.q50);
      const group = s('g', { class: 'pt', 'aria-label': name, ...hov(name, p.info) },
        s('circle', { cx: p.x, cy: p.y, r: p.radius, fill: colour }));
      if (labels[p.name]) {
        const [u, v = p.change_pct, anchor = 'end'] = labels[p.name], x = X(u), y = Y(v);
        const vertical = (narrow && p.name === 'chat that sees images') || anchor === 'middle';
        const tx = vertical ? p.x : x + (anchor === 'end' ? 4 : -4), ty = vertical ? y + Math.sign(p.y - y) * 10 : y;
        const length = Math.hypot(tx - p.x, ty - p.y), start = (p.radius + 2) / length;
        if (length > p.radius + 7) leaders.append(s('line', { class: 'lead',
          x1: p.x + (tx - p.x) * start, y1: p.y + (ty - p.y) * start, x2: tx, y2: ty }));
        group.append(s('text', { x, y: y + 4, class: 'el halo', 'text-anchor': anchor, text: name }));
      }
      g.append(group);
    }
    el.replaceChildren(h('p', { class: 'yl', text: 'Change at Christmas, 24–29 December 2026' }),
      g, h('p', { class: 'xl', text: 'Weekend downloads per 100 in midweek' }),
      note('Circle area shows downloads per day. Christmas is compared with the same weekdays from 1 to 15 December.'),
      table(['Task', 'Weekend per 100', 'Christmas change', 'Downloads per day'],
        () => points.map(p => [groupName(p.name), perHundred(p.q50), change(p.change_pct), daily(p)])));
  }

  // Fetch once, when HFX first draws a figure that needs the extra tables.
  const renderers = { tail, births, alltime, publishers, datasets, speakers, hublic, clients, explain, installs, days, calendar, weekend, home };
  let extra, pending, failed = false;
  function refresh() {
    Object.keys(renderers).forEach(name => redraw(name));
  }
  function load() {
    failed = false;
    pending = fetch(url).then(response => {
      if (!response.ok) throw Error(response.statusText);
      return response.json();
    }).then(result => { extra = result; }).catch(error => {
      console.error('Additional Hugging Face figures', error);
      failed = true;
      pending = null;
    }).then(refresh);
  }
  for (const [name, draw] of Object.entries(renderers)) {
    fig[name] = (el, W) => {
      if (extra) {
        // Changing a card's height inside its ResizeObserver callback can
        // trigger a loop warning in WebKit. Keep the first render synchronous.
        const paint = () => draw(el, W, extra[name]);
        if (el.firstElementChild) requestAnimationFrame(paint);
        else paint();
      } else if (failed) el.replaceChildren(h('button', { type: 'button', text: 'Retry loading figures',
        onclick: () => { if (!pending) load(); } }));
      else if (!pending) load();
    };
  }
  fig.formats = formats;
  refresh();
  redraw('formats');
})();
