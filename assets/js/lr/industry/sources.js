// what each source knows: choose a question, see who answers it
export default async function (el, K) {
  const { c, h, mix } = K;
  const Q = [['name', 'Name and seat'], ['owner', 'Who owns it'], ['size', 'Size'], ['site', 'Plants'], ['old', 'History']];
  // 0 no, 1 partly, 2 yes ; access: open, look, paid, shut
  const R = [
    ['GLEIF', 'open', '245,934 active German entities with an LEI, 31 Dec 2026', [2, 1, 0, 0, 1], 'Only entities that needed the code, mostly for trading securities. 7,691 of them name a parent.'],
    ['Wikidata', 'open', '1,597 German companies, living and dissolved, with 250+ staff or €50m sales', [2, 1, 1, 1, 2], 'Written by volunteers. Numbers are often years old or without a year. Large brands are well covered, quiet family firms badly.'],
    ['OffeneRegister', 'open', 'over 5 million register entries, state of January 2019', [2, 0, 0, 0, 1], 'The only free bulk copy of the commercial register. It stopped in 2019 and names managers, not owners.'],
    ['Industrial Emissions Portal', 'open', 'large plants in Europe, reports for 2007 to 2024', [1, 1, 0, 2, 1], 'Plants above a pollution or size threshold. An assembly plant without a paint shop or furnace can be missing.'],
    ['OpenStreetMap', 'open', '245,514 objects tagged as works, worldwide', [1, 0, 0, 2, 0], 'Shapes on the ground. The operator is often not noted.'],
    ['BaFin voting rights', 'open', '1,907 current notices on 330 listed companies', [1, 2, 0, 0, 0], 'Exact, dated shares, from 3 per cent of the votes. Listed companies only.'],
    ['Monopolies Commission', 'open', 'the 100 largest by value added in Germany, 2024', [1, 1, 2, 0, 1], 'The best list of the largest, with staff in Germany. One hundred names every two years.'],
    ['Destatis register', 'open', '3,431,452 legal entities, 2025, as totals', [0, 0, 2, 0, 1], 'Complete, and never by name: statistical secrecy.'],
    ['Handelsregister', 'look', 'every registered company, one by one', [2, 1, 0, 0, 2], 'The original. About 60 look-ups an hour are allowed and copying the register is forbidden. Lists of GmbH shareholders are scans.'],
    ['Unternehmensregister', 'look', 'published annual accounts, one by one', [2, 1, 2, 0, 1], 'Accounts carry the list of holdings. Small firms show little, and every firm words it differently.'],
    ['North Data', 'paid', 'register entries and accounts joined up', [2, 2, 2, 0, 2], 'A commercial service: it has done the joining that this graph does by hand, and sells the result.'],
    ['Orbis (Moody’s)', 'paid', '650+ million entities worldwide', [2, 2, 2, 1, 2], 'The large commercial database. Data are sold by licence, so a public graph cannot be built on it.'],
    ['Listflix', 'paid', 'address lists by branch, from €0.10 a firm', [2, 0, 1, 0, 0], 'Made for selling. Shareholdings and groups are missing.'],
    ['EuroGroups Register', 'shut', 'multinational groups in the EU', [2, 2, 2, 0, 1], 'Exactly the graph one would want. Only statistical offices may look inside.'],
  ];
  const A = { open: ['Open data', c.a], look: ['Look up one by one', c.d], paid: ['Paid', c.b], shut: ['Closed', c.mut] };
  let q = 'owner'; const out = h('div', {}), info = h('p', { style: { margin: '4px 0 10px', minHeight: '3.2em', fontSize: '14px', color: c.mut } });
  const draw = (w) => {
    const n = w < 560, qi = Q.findIndex((x) => x[0] === q), rows = R.map((r, i) => [r, i]).sort((a, b) => b[0][3][qi] - a[0][3][qi] || a[1] - b[1]);
    out.replaceChildren(...rows.map(([r]) => {
      const v = r[3][qi], [al, col] = A[r[1]];
      return h('button', { type: 'button', onclick: () => { info.innerHTML = `<b style="color:${c.ink}">${r[0]}.</b> ${r[4]}`; }, style: { display: 'grid', gridTemplateColumns: n ? '84px 1fr' : '118px 210px 1fr 150px', gap: '2px 12px', alignItems: 'center', width: '100%', textAlign: 'left', background: 'none', border: 0, borderTop: `1px solid ${c.line}`, padding: '8px 2px', cursor: 'pointer', font: 'inherit', fontSize: '14px', color: c.ink, opacity: v ? 1 : 0.42 } },
        h('span', { style: { display: 'block', height: '10px', borderRadius: '5px', background: c.line, position: 'relative' }, title: ['no', 'partly', 'yes'][v] }, h('span', { style: { position: 'absolute', inset: '0 auto 0 0', width: v * 50 + '%', borderRadius: '5px', background: c.a } })),
        h('b', { style: { fontWeight: 600 } }, r[0]),
        n ? h('span', { style: { fontSize: '12.5px', color: col, fontWeight: 600 } }, al) : null,
        h('span', { style: { fontSize: '13px', color: c.mut } }, r[2]),
        n ? null : h('span', { style: { fontSize: '13px', color: col, fontWeight: 600 } }, al));
    }));
  };
  info.textContent = 'Full bar: answers the question for what it covers. Half bar: partly. Press a row for its weak spot.';
  el.append(K.row(K.seg(Q, (k) => { q = k; draw(out.clientWidth); }, { value: 'owner', label: 'Question' })), info, out);
  K.fit(out, draw);
}
