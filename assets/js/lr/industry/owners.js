// Part b, "Who owns whom". Data: owners.json (made by bin/industry_article/20_build_owners.py) and the sources named in the captions.
const pc = (v) => (v === null || v === undefined ? 'not stated' : (v > 0 && v < 0.1 ? '0.01' : +v.toFixed(1)) + ' %');
const TYPES = (c, K) => ({ family: ['Family or person', c.b], foundation: ['Foundation or trustees', c.a], state: ['State, city or state fund', c.d], company: ['Another company in the graph', c.ink], fund: ['Fund, parent company or cooperative', K.mix(c.mut, '#ffffff', 0.25)], rest: ['Free float and others', K.mix(c.line, c.mut, 0.12)] });

/** Explorer: choose a company, owners above, holdings below. */
export default async function explorer(el, K) {
  const { h, c } = K, D = await K.json('owners.json'), T = TYPES(c, K);
  const pick = ['volkswagen', 'porsche-se', 'bmw', 'mercedes-benz-group', 'robert-bosch', 'zf-friedrichshafen', 'mahle', 'continental', 'siemens', 'sap', 'carl-zeiss', 'trumpf', 'merck-kgaa', 'henkel', 'beiersdorf', 'fresenius', 'bertelsmann', 'schwarz-gruppe', 'thyssenkrupp', 'salzgitter', 'aurubis', 'evonik', 'deutsche-telekom', 'uniper', 'enbw', 'hapag-lloyd', 'lufthansa', 'commerzbank', 'kion', 'kuka', 'rossmann', 'miele'].filter((k) => D[k]);
  const rest = Object.keys(D).filter((k) => !pick.includes(k)).sort((a, b) => D[a].n.localeCompare(D[b].n, 'en'));
  const box = h('div', {}), trail = [];
  const sel = K.select([...pick, ...rest].map((k) => [k, D[k].n]), (k) => { trail.length = 0; show(k); }, { label: 'Company', value: 'volkswagen' });
  const back = K.button('One step back', () => { if (trail.length > 1) { trail.pop(); show(trail.pop()); } });
  el.append(K.row(h('span', { style: { fontSize: '13.5px', color: c.mut } }, 'Company'), sel, back), box);
  const card = (o, col, line, go) => {
    const e = h(go ? 'button' : 'div', { type: go ? 'button' : null, onclick: go ? () => show(go) : null, style: { font: 'inherit', textAlign: 'left', background: c.paper, border: `1px solid ${c.line}`, borderTop: `4px solid ${col}`, borderRadius: '6px', padding: '8px 10px', flex: '1 1 150px', maxWidth: '250px', minWidth: '0', color: c.ink, cursor: go ? 'pointer' : 'default' } }, h('b', { style: { display: 'block', fontSize: '13.5px', lineHeight: '1.25', overflowWrap: 'anywhere' } }, o.n), h('span', { style: { display: 'block', fontSize: '12.5px', color: c.mut, marginTop: '3px' } }, line), go ? h('span', { style: { display: 'block', fontSize: '12.5px', color: c.a, marginTop: '3px' } }, 'open') : null);
    return e;
  };
  const wrap = (k) => h('div', { style: { display: 'flex', flexWrap: 'wrap', gap: '8px', justifyContent: 'center' } }, k);
  const head = (t) => h('div', { style: { fontSize: '13px', fontWeight: 600, color: c.mut, margin: '10px 0 6px', textAlign: 'center' } }, t);
  const down = () => h('div', { style: { textAlign: 'center', color: c.mut, fontSize: '18px', lineHeight: '1', margin: '6px 0' }, 'aria-hidden': 'true' }, '↓');
  function bar(name, o, key) {
    const parts = o.filter((x) => x[key] > 0).map((x) => [x[key], T[x.t][1], x.n]), s = parts.reduce((t, p) => t + p[0], 0);
    if (s < 99.4) parts.push([100 - s, T.rest[1], 'Free float and others']);
    return h('div', { style: { display: 'grid', gridTemplateColumns: '64px 1fr', gap: '8px', alignItems: 'center', margin: '5px 0' } }, h('span', { style: { fontSize: '13px', color: c.ink } }, name), h('div', { style: { display: 'flex', height: '26px', borderRadius: '4px', overflow: 'hidden' } }, parts.map(([v, col, n], i) => K.tip(h('div', { style: { width: v / Math.max(100, s) * 100 + '%', background: col, borderLeft: i ? `1.5px solid ${c.paper}` : 'none', color: col === T.rest[1] ? c.ink : '#fff', fontSize: '12.5px', lineHeight: '26px', textAlign: 'center', overflow: 'hidden', whiteSpace: 'nowrap' } }, v >= 11 ? pc(v) : ''), `${n}\n${pc(v)} of ${name.toLowerCase()}`))));
  }
  function show(k) {
    trail.push(k); back.disabled = trail.length < 2; sel.value = k;
    const d = D[k], votes = d.o.some((x) => x.v !== null), cap = d.o.some((x) => x.c !== null), used = [...new Set(d.o.map((x) => x.t))];
    const line = (x) => [x.c !== null ? `${pc(x.c)} of capital` : null, x.v !== null ? `${pc(x.v)} of votes` : null, x.y].filter(Boolean).join(' · ');
    const facts = [d.p, d.r ? `revenue € ${K.fmt(d.r / 1000, 1)} bn` : null, d.e ? `${K.fmt(d.e, 0)} staff` : null, (d.r || d.e) && d.y ? d.y : null].filter(Boolean).join(' · ');
    box.replaceChildren(...[
      head(d.o.length ? 'Owners' : 'No holder in this graph'), d.o.length ? wrap(d.o.map((x) => card(x, T[x.t][1], line(x), x.id && D[x.id] ? x.id : null))) : null, down(),
      h('div', { style: { background: c.soft, border: `1px solid ${c.line}`, borderRadius: '8px', padding: '12px 14px' } }, h('b', { style: { fontSize: '17px', color: c.ink } }, d.n), h('div', { style: { fontSize: '13px', color: c.mut, margin: '2px 0 8px' } }, facts), cap ? bar('Capital', d.o, 'c') : null, votes ? bar('Votes', d.o, 'v') : null, d.o.length && !votes ? h('div', { style: { fontSize: '13px', color: c.mut } }, 'One share, one vote, or no separate figure for votes published.') : null,
        h('div', { class: 'lr-key', style: { display: 'flex', flexWrap: 'wrap', gap: '4px 14px', marginTop: '6px' } }, [...used, 'rest'].map((t) => h('span', { style: { fontSize: '12.5px', color: c.ink, display: 'inline-flex', alignItems: 'center', gap: '5px' } }, h('i', { style: { width: '11px', height: '11px', background: T[t][1], borderRadius: '2px', display: 'inline-block' } }), T[t][0])))),
      d.q.length ? down() : null, d.q.length ? head('Holds shares in') : null, d.q.length ? wrap(d.q.map((x) => card(x, c.ink, line(x), D[x.id] ? x.id : null))) : null].filter(Boolean));
  }
  show('volkswagen');
}

/** The split share: money to a charity, votes to trustees. Bosch 2026, then ZF. */
export function split(el, K) {
  const { c, s, txt } = K;
  const S = [
    { t: 'One founder, one share', d: 'A share in a company is two rights in one paper: a claim on the <b>money</b> (profit, and the proceeds of a sale) and a <b>vote</b>. At the start the founder holds all of both.', cap: [0, 0, 100], vote: [0, 0, 100] },
    { t: 'The founder dies', d: 'The heirs get the shares and an inheritance tax bill. The top rate for children is 30 per cent above €26 million, before the reliefs for business property. Several heirs also mean several opinions, and any of them may want to sell.', cap: [0, 0, 100], vote: [0, 0, 100], tax: 1 },
    { t: 'Cut the share in two', d: 'The way out: treat the two rights separately. The articles of a German GmbH may give one share many votes and another none.', cap: [0, 0, 100], vote: [0, 0, 100], cut: 1 },
    { t: 'The money right goes to a charity', d: 'Robert Bosch Stiftung has been the majority shareholder since 1964 and holds about <b>94 %</b> of the capital. It has <b>no vote</b>. A gift to a charity is free of inheritance tax.', cap: [94, 0, 6], vote: [0, 0, 100] },
    { t: 'The votes go to trustees', d: 'Robert Bosch Industrietreuhand KG holds <b>0.01 %</b> of the capital and about <b>93 %</b> of the votes. It decides like an owner and earns next to nothing from it.', cap: [94, 0.01, 6], vote: [0, 93, 7] },
    { t: 'The family keeps a small part', d: 'The founder’s descendants keep about 7 % of the votes; about 5 % of the capital is in their non-profit company ERBO II. The last 1 % or so is held by Bosch itself.', cap: [94, 0.01, 5], vote: [0, 93, 7] },
    { t: 'Where a dividend goes', d: 'Of every €100 Bosch pays out to its outside shareholders, about €95 goes to the foundation, for health, education and other causes. The trustees get about one cent.', cap: [94, 0.01, 5], vote: [0, 93, 7], flow: 1 },
    { t: 'Nobody can buy it', d: 'A bidder would need the votes. They are not for sale: the trustees have no gain from a high price. So no fund and no rival can take over Bosch against their will.', cap: [94, 0.01, 5], vote: [0, 93, 7], lock: 1 },
    { t: 'The price of being safe', d: 'The company cannot raise money by selling new shares on the stock market without breaking the design. It grows from its own profits and from loans. In a bad year it has to cut costs instead of asking shareholders.', cap: [94, 0.01, 5], vote: [0, 93, 7], own: 1 },
    { t: 'Another way: ZF belongs to a city', d: 'At ZF there is no split. The Zeppelin Foundation, run by the city of Friedrichshafen, holds <b>93.8 %</b> and the Ulderup Foundation <b>6.2 %</b>, money and votes together. So a town owns most of a group with sales of €38.8 billion (2025).', cap: [93.8, 6.2, 0], vote: [93.8, 6.2, 0], zf: 1 },
  ];
  K.stepper(el, { steps: S, h: 400, draw(stage) {
    let i = 0, set = () => {}; const ph = { t: 0 }; let dots = [];
    const tick = (dt) => { ph.t += dt; dots.forEach(([e, p, L, o]) => { const u = 1 - ((ph.t * 0.22 + o) % 1), a = p.getPointAtLength(u * L); e.setAttribute('cx', a.x); e.setAttribute('cy', a.y); }); };
    K.fit(stage, (w) => {
      const n = w < 560, H = 400, bw = n ? Math.floor((w - 16) / 3) : Math.min(230, (w - 60) / 3), X = [bw / 2 + 2, w / 2, w - bw / 2 - 2], y1 = 92, y2 = 292, cw = n ? w * 0.8 : 420;
      const g = s('g', {}), sv = s('svg', { viewBox: `0 0 ${w} ${H}`, width: '100%', role: 'img', 'aria-label': 'Who holds the capital and who holds the votes' }, g); stage.replaceChildren(sv);
      set = () => {
        const q = S[i], nm = q.zf ? [['Zeppelin', 'Foundation'], ['Ulderup', 'Foundation'], ['', '']] : [['Charity', '(foundation)'], ['Trustees', '(KG)'], ['Founder,', 'later family']], col = [c.a, c.d, c.b]; g.replaceChildren(); dots = [];
        nm.forEach((a, k) => { const on = q.cap[k] > 0 || q.vote[k] > 0; if (!a[0]) return; const o = on ? 1 : 0.28;
          g.append(s('g', { opacity: o }, s('rect', { x: X[k] - bw / 2, y: 8, width: bw, height: y1 - 8, rx: 7, fill: K.mix(col[k], '#ffffff', 0.88), stroke: col[k], 'stroke-width': 1.4 }), txt(X[k], 32, a[0], { a: 'middle', w: 650, size: n ? 13 : 15 }), txt(X[k], 50, a[1], { a: 'middle', size: 12.5, c: c.mut }), txt(X[k], 74, on ? (n ? `${pc(q.cap[k])} | ${pc(q.vote[k])}` : `money ${pc(q.cap[k])}, votes ${pc(q.vote[k])}`) : 'nothing yet', { a: 'middle', size: n ? 11.5 : 13, w: 600 })));
          const tx = w / 2 + (k - 1) * cw * 0.3; [[q.cap[k], -1, c.a], [q.vote[k], 1, c.d]].forEach(([v, d, cc]) => { if (!(v > 0)) return; const W = Math.max(1.4, v * 0.17), off = d * (n ? 12 : 16), P = [[X[k] + off, y1 + 2], [tx + off, y2 - 4]], dd = `M${P[0]}C${P[0][0]} ${y1 + 90} ${P[1][0]} ${y2 - 90} ${P[1]}`; const p = s('path', { d: dd, fill: 'none', stroke: cc, 'stroke-width': W, opacity: 0.75, 'stroke-dasharray': q.cut ? '10 6' : null }); g.append(p); if (q.flow && d < 0) for (let m = 0; m < (k === 0 ? 5 : k === 2 ? 1 : 0); m++) { const e = s('circle', { r: 5.5, fill: c.b, stroke: '#fff', 'stroke-width': 1.5 }); g.append(e); dots.push([e, p, p.getTotalLength(), m / 5]); } }); });
        g.append(s('rect', { x: w / 2 - cw / 2, y: y2, width: cw, height: 58, rx: 8, fill: c.ink }), txt(w / 2, y2 + 23, q.zf ? 'ZF Friedrichshafen' : i < 3 ? 'The company' : 'Robert Bosch GmbH', { a: 'middle', size: 16, w: 650, c: '#ffffff' }), txt(w / 2, y2 + 42, q.zf ? 'gearboxes, chassis, brakes' : i < 3 ? 'one share = money + vote' : 'sales €91 bn (2025)', { a: 'middle', size: 12.5, c: '#dfeae6' }));
        const note = q.tax ? 'Tax office: up to 30 % of what passes to a child' : q.cut ? 'Green: the money right. Blue: the vote.' : q.flow ? 'Dividends go up the green lines' : q.lock ? 'Bidder: no votes for sale' : q.own ? 'New money: own profit and loans, no new shares' : n ? 'Green: money. Blue: votes. Numbers: money | votes.' : 'Green line: money. Blue line: votes. Width = share.';
        g.append(txt(w / 2, H - 22, note, { a: 'middle', size: n ? 12.5 : 14, w: q.tax || q.lock || q.own ? 650 : 400, c: q.tax || q.lock ? c.b : c.mut })); tick(0.02);
      }; set();
    });
    K.loop(stage, (t, dt) => tick(dt));
    return (k) => { i = k; set(); };
  } });
}

/** The pyramid over Volkswagen: money and votes multiplied level by level. */
export function pyramid(el, K) {
  const { c, s, txt } = K, F = 0.5, V = F * 0.319, PA = F * (0.319 * 0.754 + 0.125), TR = V * 0.875;
  const B = [['fam', 'Porsche and Piëch families', 100, 100], ['pse', 'Porsche SE', F * 100, 100], ['vw', 'Volkswagen AG', V * 100, 53.3], ['pag', 'Porsche AG', PA * 100, 100], ['audi', 'Audi', V * 100, 100], ['tra', 'Traton (MAN, Scania)', TR * 100, 87.5]];
  const st = [
    ['Start at the top', 'The Porsche and Piëch families hold their stake through a listed holding company in Stuttgart, <b>Porsche SE</b>. It must not be confused with Porsche AG, which builds the sports cars.', ['fam', 'pse']],
    ['Level 1: shares without votes', 'Porsche SE has 153.1 million ordinary shares with a vote and as many preference shares without one. All ordinary shares belong to the families, the preference shares are traded on the stock exchange. So <b>half of the money</b> is enough for <b>all of the votes</b>.', ['pse']],
    ['Level 2: the same trick again', 'Porsche SE holds 31.9 % of the capital of Volkswagen, but 53.3 % of the ordinary shares, the ones that vote. That is a majority.', ['pse', 'vw']],
    ['Multiply the money', '50 % of 31.9 % is <b>16.0 %</b>. Of €100 that Volkswagen pays out in dividends, about €16 belongs to the families’ shares. The votes do not shrink on the way down: control passes on whole.', ['vw']],
    ['Level 3: the brands', 'Volkswagen owns all of Audi and 87.5 % of the lorry maker Traton. Money share of the families: 16.0 % and 14.0 %. Volkswagen decides in both.', ['vw', 'audi', 'tra']],
    ['A special case: Porsche AG', 'Volkswagen holds 75.4 % of the capital of the sports car maker and Porsche SE another 12.5 % directly. 0.5 × (0.319 × 0.754 + 0.125) makes <b>18.3 %</b>. All voting shares are with these two.', ['pse', 'vw', 'pag']],
    ['The brake: Lower Saxony', 'The state holds 20.0 % of the votes. The VW Act asks for <b>more than four fifths</b> of the capital represented for the big decisions, where company law normally asks for three quarters. With 20 % the state can say no.', ['vw'], 1],
    ['What the pyramid does', 'Without the holding company and without shares that have no vote, a majority at Volkswagen would take just over 50 % of its capital. Here 16 % is enough. The other 84 % comes from shareholders who have no vote or who can be outvoted.', ['fam', 'pse', 'vw', 'pag', 'audi', 'tra']],
  ].map(([t, d, on, ls]) => ({ t, d, on, ls }));
  K.stepper(el, { steps: st, h: 450, draw(stage) {
    let i = 0, set = () => {};
    K.fit(stage, (w) => {
      const n = w < 600, H = n ? 470 : 450, bw = n ? w * 0.62 : 270, cx = w * (n ? 0.36 : 0.42), lw = n ? (w - 12) / 3 : Math.min(230, (w - 40) / 3), bh = 72;
      const P = { fam: [cx, 6, bw], pse: [cx, 116, bw], vw: [cx, 226, bw], pag: [lw / 2 + 1, 356, lw], audi: [w / 2, 356, lw], tra: [w - lw / 2 - 1, 356, lw] }, G = {}, sv = s('svg', { viewBox: `0 0 ${w} ${H}`, width: '100%', role: 'img', 'aria-label': 'Ownership pyramid of Volkswagen' });
      const ln = (a, b, t, dx = 0, off = 0) => { const p = P[a], q = P[b], x1 = p[0] + off, y1 = p[1] + (a === 'fam' ? 60 : bh), x2 = q[0], y2 = q[1]; const e = s('g', {}, s('path', { d: `M${x1} ${y1}C${x1} ${y1 + 24} ${x2} ${y2 - 26} ${x2} ${y2 - 2}`, fill: 'none', stroke: c.mut, 'stroke-width': 1.6 }), t ? txt((x1 + x2) / 2 + dx, (y1 + y2) / 2, t, { size: n ? 11.5 : 12.5, halo: true, c: c.ink }) : null); sv.append(e); return e; };
      ln('fam', 'pse', n ? '50 % money, 100 % votes' : '50 % of capital, 100 % of votes', 8); ln('pse', 'vw', n ? '31.9 % money, 53.3 % votes' : '31.9 % of capital, 53.3 % of votes', 8);
      ln('vw', 'pag', '75.4 %', n ? -30 : -44); ln('vw', 'audi', '100 %', 6); ln('vw', 'tra', '87.5 %', 10);
      B.forEach(([k, nm, m, v]) => { const [x, y, W] = P[k], L = x - W / 2, sm = n && y > 300, name = sm ? nm.split(' (')[0] : nm, bx = L + 10, bl = W - (sm ? 20 : 118), hh = k === 'fam' ? 60 : bh;
        const e = s('g', {}, s('rect', { x: L, y, width: W, height: hh, rx: 7, fill: c.paper, stroke: k === 'fam' ? c.b : c.ink, 'stroke-width': 1.4 }), txt(L + 10, y + 16, name, { size: sm ? 12.5 : 14, w: 650 }));
        if (k === 'fam') e.append(txt(L + 10, y + 40, n ? 'the owners at the top' : 'own the voting shares of Porsche SE', { size: 12.5, c: c.mut }));
        else if (sm) e.append(txt(L + 8, y + 37, `money ${m.toFixed(1)} %`, { size: 11.5, w: 600, c: c.a }), txt(L + 8, y + 56, `control ${v === 100 ? '100' : v} %`, { size: 11.5, w: 600, c: c.d }));
        else [[m, c.a, 'money'], [v, c.d, 'control']].forEach(([a, col, t], j) => e.append(s('rect', { x: bx, y: y + 29 + j * 20, width: bl, height: 12, fill: c.soft }), s('rect', { x: bx, y: y + 29 + j * 20, width: bl * a / 100, height: 12, fill: col }), txt(bx + bl + 6, y + 35.5 + j * 20, `${a.toFixed(a === 100 ? 0 : 1)} % ${t}`, { size: 12.5, w: 600 })));
        G[k] = e; sv.append(e); });
      const sx = n ? w - w * 0.27 : cx + bw / 2 + 24, sw = n ? w * 0.265 : Math.min(215, w - sx - 4), sd = s('g', {}, s('rect', { x: sx, y: 226, width: sw, height: bh, rx: 7, fill: K.mix(c.d, '#ffffff', 0.86), stroke: c.d }), n ? [txt(sx + 6, 243, 'L. Saxony', { size: 12.5, w: 650 }), txt(sx + 6, 262, '20 % votes', { size: 11.5 }), txt(sx + 6, 280, 'can block', { size: 11.5 })] : [txt(sx + 10, 243, 'Lower Saxony', { size: 14, w: 650 }), txt(sx + 10, 263, '20.0 % of votes', { size: 12.5 }), txt(sx + 10, 281, '11.8 % of capital, can block', { size: 12.5 })]); sv.append(sd);
      stage.replaceChildren(sv);
      set = () => { for (const k in G) G[k].setAttribute('opacity', st[i].on.includes(k) ? 1 : 0.32); sd.setAttribute('opacity', st[i].ls ? 1 : 0.25); }; set();
    });
    return (k) => { i = k; set(); };
  } });
}

/** Owner types of the 100 largest companies. */
export function types(el, K) {
  const c = K.c, part = [['Widely held shares', K.mix(c.mut, '#ffffff', 0.35)], ['Families and their foundations', c.b], ['Foreign parent or investor', c.ink], ['Public sector', c.d], ['No majority owner', K.mix(c.a, '#ffffff', 0.45)], ['Other (cooperatives, mutuals)', K.mix(c.a, c.ink, 0.1)]].map(([name, col], i) => ({ key: 'k' + i, name, c: col }));
  const row = (name, v) => ({ name, values: Object.fromEntries(v.map((x, i) => ['k' + i, x])) });
  const Q = { n: { unit: 'Number of companies among the 100 largest, by who holds the majority', rows: [row('2022', [25, 27, 25, 13, 4, 6]), row('2024', [26, 30, 18, 17, 3, 6])] }, v: { unit: 'Share of the value added of the 100 largest, per cent', rows: [row('2022', [35, 29, 13, 10, 8, 5]), row('2024', [36, 30, 11, 13, 5, 5])] } };
  const holder = K.h('div', {}), draw = (k) => { holder.replaceChildren(); K.chart.bars(holder, { unit: Q[k].unit + ', 2024 (in brackets 2022)', rows: part.map((p) => ({ name: p.name, value: Q[k].rows[1].values[p.key], c: p.c, note: `(${Q[k].rows[0].values[p.key]})` })), fmt: (v) => String(v) + (k === 'v' ? ' %' : '') }); };
  el.append(K.row(K.seg([['n', 'Number of companies'], ['v', 'Value added']], draw, { label: 'Measure' })), holder); draw('n');
}

/** Foreign share of the DAX, and the links between the 100 largest companies. */
export function foreign(el, K) {
  K.chart.line(el, { unit: 'Average share of DAX companies held by identified foreign investors, per cent', h: 310, x: [2001, 2024], y: [0, 70], xticks: [2002, 2006, 2010, 2014, 2018, 2022], series: [{ name: 'Held abroad', c: K.c.a, points: [[2001, 36], [2003, 41], [2005, 44], [2007, 52], [2009, 52], [2011, 53], [2013, 55], [2016, 54], [2018, 55], [2020, 53], [2022, 52], [2024, 52.6]] }], limits: [{ y: 50, t: 'half' }] });
}
export function links(el, K) {
  const y = [73, 75, 83, 88, 72, 77, 89, 105, 134, 143, 109, 81, 67, 45, 50, 47, 37, 58, 47, 44, 53, 42, 40];
  K.chart.line(el, { unit: 'Shareholdings of the 100 largest companies in one another, number of links', h: 310, x: [1978, 2022], y: [0, 160], xticks: [1980, 1990, 2000, 2010, 2020], series: [{ name: 'Links', c: K.c.b, points: y.map((v, i) => [1978 + 2 * i, v]) }], marks: [{ x: 2002, t: 'gains tax-free' }] });
}
