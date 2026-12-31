// one example through the whole graph: Bosch, eight steps, one new kind of node or edge each
export default async function (el, K) {
  const { c, s, txt, mix } = K;
  const steps = [
    { t: 'A node: the legal entity', d: 'Start with something a court has written down. <b>Robert Bosch GmbH</b> is a legal person: it has a register number, can sign contracts, own a building and be sued. In the graph it is one circle, a <b>node</b>, of the kind <i>company</i>.', on: ['gmbh'] },
    { t: 'Another entity below it', d: '<b>Bosch Rexroth AG</b> makes hydraulic drives. It is a legal person of its own, with its own board. All of its shares belong to Bosch. That fact joins two circles, so it is a line, an <b>edge</b>: <i>is a subsidiary of</i>. Edges have a direction and read like a sentence.', on: ['gmbh', 'rex', 'e-rex'] },
    { t: 'The group is a bracket', d: 'Newspapers say Bosch and mean all of it: around 500 subsidiaries and regional companies in some 60 countries, 412,800 people at the end of 2025. No court has a file with that name. The <b>group</b> is a bracket drawn by the annual accounts, and gets its own node.', on: ['gmbh', 'rex', 'bsh', 'e-rex', 'e-bsh', 'grp'] },
    { t: 'Who owns the capital', d: 'Three owners stand above. The Robert Bosch Stiftung, a charitable foundation, holds 94 per cent of the capital, the family 5 per cent. The edge <i>owns</i> carries that number.', on: ['gmbh', 'grp', 'fnd', 'fam', 'e-fnd', 'e-fam'] },
    { t: 'Who holds the votes', d: 'Now the same owners by votes. The foundation has <b>none</b>. A small trust, the Industrietreuhand, holds 93 per cent of the votes with 0.01 per cent of the capital. So there are two edges between each pair, one for money and one for power, and a source that gives only one tells half the story.', on: ['gmbh', 'grp', 'fnd', 'fam', 'tru', 'e-fam', 'e-tru'], votes: 1 },
    { t: 'The plant has an address', d: 'A <b>site</b> is a place with a gate and a chimney. It is no legal person: the Bamberg plant cannot sign anything. The edge says <i>is a site of</i>, and only here does the graph get real coordinates. A company sits in the register at its head office, which may be hundreds of kilometres from where the work is done.', on: ['gmbh', 'bam', 'feu', 'e-bam', 'e-feu'] },
    { t: 'What is made there', d: 'An edge <i>makes</i> goes from the plant to a line of business: spark plugs, injection parts and fuel-cell stacks in Bamberg. Statisticians have a code list for lines of business, called NACE. The branch is a node too, so you can walk from one plant to all others of its kind.', on: ['bam', 'feu', 'mk', 'e-mk', 'e-mk2'] },
    { t: 'The customer', d: 'Bamberg delivers fuel-cell stacks to the Bosch plant in Stuttgart-Feuerbach. This edge <i>supplies</i> is in the graph because it happens to have been published. The car makers that buy Bosch parts are known to everyone in general and published by nobody in detail. The dashed circle is what the graph does not know.', on: ['bam', 'feu', 'e-sup', 'cus', 'e-cus'] },
  ];
  K.stepper(el, {
    steps, h: 380, draw(stage) {
      let cur = 0; const box = K.h('div', {}); stage.append(box);
      let G = {};
      const paint = (i) => { const q = steps[i]; for (const k in G) { const on = q.on.includes(k); G[k].style.transition = 'opacity .45s'; G[k].style.opacity = on ? 1 : (steps.slice(0, i).some((p) => p.on.includes(k)) ? 0.22 : 0.05); } G['e-fam'].querySelector('text').textContent = q.votes ? '7 % of votes' : '5 % of capital'; };
      K.fit(box, (w) => {
        const n = w < 560, W = n ? 360 : 730, H = n ? 540 : 428, S = n ? 12.5 : 14; G = {};
        const P = n ? { fnd: [64, 48], fam: [180, 48], tru: [296, 48], gmbh: [180, 190], rex: [64, 262], bsh: [296, 262], bam: [100, 370], feu: [262, 370], mk: [100, 486], cus: [292, 486] }
          : { fnd: [130, 46], fam: [340, 46], tru: [550, 46], gmbh: [340, 170], rex: [130, 215], bsh: [550, 215], bam: [215, 312], feu: [465, 312], mk: [215, 398], cus: [668, 312] };
        const svg = s('svg', { viewBox: `0 0 ${W} ${H}`, width: '100%', role: 'img', 'aria-label': 'Bosch as a small graph of owners, companies, plants and products' });
        const put = (k, ...e) => { G[k] = s('g', {}, ...e); svg.append(G[k]); };
        const gx = n ? [6, 118, 348, 186] : [36, 102, 608, 158];
        put('grp', s('rect', { x: gx[0], y: gx[1], width: gx[2], height: gx[3], rx: 14, fill: mix(c.soft, c.a, 0.1), stroke: c.a, 'stroke-dasharray': '5 4' }), txt(gx[0] + 12, gx[1] + 17, 'Bosch, the group', { size: S, w: 600, c: c.a }));
        const line = (k, a, b, t, o = {}) => { const [x1, y1] = P[a], [x2, y2] = P[b], L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L, r = 21, tx = x1 + (x2 - x1) * (o.p || 0.5), ty = y1 + (y2 - y1) * (o.p || 0.5) + (o.dy || 0);
          const ex = x2 - ux * r, ey = y2 - uy * r; put(k, s('line', { x1: x1 + ux * r, y1: y1 + uy * r, x2: ex - ux * 6, y2: ey - uy * 6, stroke: o.c || c.ink, 'stroke-width': o.sw || 1.8, 'stroke-dasharray': o.dash }), s('path', { d: `M${ex} ${ey}L${ex - ux * 10 - uy * 4.5} ${ey - uy * 10 + ux * 4.5}L${ex - ux * 10 + uy * 4.5} ${ey - uy * 10 - ux * 4.5}Z`, fill: o.c || c.ink }), txt(tx + (o.dx || 0), ty, t, { size: 13, a: o.a || 'middle', c: o.c || c.ink, halo: true })); };
        line('e-fnd', 'fnd', 'gmbh', n ? '94 %' : '94 % of capital', { c: c.b, sw: 6, p: n ? 0.35 : 0.5 }); line('e-fam', 'fam', 'gmbh', '5 % of capital', { c: c.b, p: n ? 0.42 : 0.4 }); line('e-tru', 'tru', 'gmbh', n ? '93 %' : '93 % of votes', { c: c.b, sw: 6, p: n ? 0.35 : 0.5 });
        line('e-rex', 'rex', 'gmbh', 'subsidiary of', { dy: n ? 0 : 14 }); line('e-bsh', 'bsh', 'gmbh', n ? '' : 'subsidiary of', { dy: 14 });
        line('e-bam', 'bam', 'gmbh', 'site of', { c: c.d }); line('e-feu', 'feu', 'gmbh', 'site of', { c: c.d });
        line('e-mk', 'bam', 'mk', 'makes', { c: c.mut, dx: n ? 26 : 28 }); line('e-mk2', 'feu', 'mk', 'makes', { c: c.mut, p: n ? 0.55 : 0.45 });
        line('e-sup', 'bam', 'feu', 'supplies', { c: c.a, sw: 2.6, dy: -12 }); line('e-cus', 'feu', 'cus', '?', { c: c.mut, dash: '4 4', dy: n ? 0 : -12, dx: n ? 12 : 0 });
        const node = (k, l, col, o = {}) => { const [x, y] = P[k], ls = l.split('/'); const up = o.up; put(k, s('circle', { cx: x, cy: y, r: 16, fill: o.open ? c.paper : col, stroke: col, 'stroke-width': 2, 'stroke-dasharray': o.open ? '4 3' : null }), ls.map((q, i) => txt(o.r ? x + 24 : x, o.r ? y + (i - (ls.length - 1) / 2) * 15 : (up ? y - 25 - (ls.length - 1 - i) * 15 : y + 28 + i * 15), q, { a: o.r ? 'start' : 'middle', size: n ? 12.5 : 13.5, w: 500, halo: true }))); };
        node('fnd', n ? 'Foundation' : 'Robert Bosch Stiftung', c.b, { up: 1 }); node('fam', n ? 'Family' : 'Bosch family', c.b, { up: 1 }); node('tru', 'Industrietreuhand', c.b, { up: 1 });
        node('gmbh', 'Robert Bosch GmbH', c.a, { r: !n, up: n }); node('rex', 'Bosch Rexroth AG', c.a); node('bsh', n ? 'BSH' : 'BSH Hausgeräte GmbH', c.a); node('bam', n ? 'Bamberg' : 'Plant Bamberg', c.d); node('feu', n ? 'Feuerbach' : 'Plant Stuttgart-Feuerbach', c.d);
        node('mk', n ? 'Car parts' : 'Parts for cars', c.mut, { r: !n }); node('cus', 'Car makers', c.mut, { open: 1 });
        box.replaceChildren(svg, K.key([['Owner', c.b], ['Company', c.a], ['Plant', c.d], ['Line of business', c.mut]])); paint(cur);
      });
      return (i) => { cur = i; paint(i); };
    },
  });
}
