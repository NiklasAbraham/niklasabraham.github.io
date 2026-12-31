// Karlsruhe–Basel step by step: strip of the line (sketch) and a time axis 1970 to 2045.
const ST = [['Karlsruhe', 0], ['Rastatt', 23], ['Offenburg', 72], ['Freiburg', 135], ['Müllheim', 162], ['Basel', 195]];
const steps = [
  [1970, 'The need', 'A programme of 1970 already wants about 50 km of new line to relieve the busiest section. By the mid-1980s around <b>290 trains a day</b> run between Rastatt and Offenburg, about 30 per cent more than the line was thought to bear. In general: a line starts as a bottleneck that somebody has measured.'],
  [1980, 'Into the federal plan', 'The project enters the federal transport plan of 1980. In general: experts compare the benefit of each project with its cost, and only what passes gets onto the list.'],
  [1984, 'Finding a corridor', 'The first <b>regional planning procedure</b> ends in autumn 1984. It asks roughly where the line may run: along the motorway, along the old line, around the towns. Towns, farmers and nature agencies are heard.'],
  [1987, 'Permission and first pile', 'In December 1987 the first section has its <b>plan approval</b> and work begins at Achern. This decision replaces dozens of single permits. In 1986 the railway expected to finish the whole line by <b>1994</b>.'],
  [1996, 'A promise to Switzerland', 'In the agreement of <b>Lugano</b> Germany promises to extend the line so that it can feed the new Swiss tunnels under the Alps. By now four tracks are planned all the way to Basel. Switzerland starts to dig.'],
  [1998, 'Approved, and no money', 'The tunnel under Rastatt has its final approval in 1998. Between 1998 and 2003 there is <b>no federal money</b> for building new track here. A permit alone moves no soil.'],
  [2004, 'The first part is complete', 'Single pieces have opened since the 1990s. In December 2004 the last gap between Rastatt and Offenburg closes, <b>17 years</b> after the first pile. This part now has four tracks.'],
  [2012, 'A tunnel in the south', 'The Katzenberg tunnel, more than 9 km long, takes the fast line past the villages north of Basel from 2012 on.'],
  [2016, 'Protest changes the plan', 'An advisory board with citizens has met since 2009. In 2015 it ends with extra wishes worth about <b>2 billion euros</b>. In January 2016 the Bundestag agrees to pay for a tunnel under Offenburg and a freight line beside the motorway.'],
  [2017, 'The accident at Rastatt', 'Building there began in 2013. On 12 August 2017 soil and water break into the tunnel and the old track above sinks. The main line is shut for <b>51 days</b>. The loss is put at about 2 billion euros.'],
  [2026, 'The tunnel opens', 'Since 13 December 2026 trains use the 4.27 km tunnel, <b>28 years</b> after its approval. Karlsruhe to Offenburg now has four tracks throughout.'],
  [2041, 'The whole line', 'Offenburg to Freiburg and on to the south is still being planned or built. The date for the last track is <b>2041</b>: 57 years after the first procedure, 47 years after the date once hoped for.'],
];
const DONE = [[25, 72, 2004], [168, 188, 2012], [0, 25, 2026], [72, 168, 2041], [188, 195, 2041]];
export default async function (el, K) {
  const { c, s, txt, mix } = K;
  K.stepper(el, { h: 250, steps: steps.map((q) => ({ t: `${q[0]}: ${q[1]}`, d: q[2] })), draw(stage) {
    let W = 0, i = 0; const box = K.h('div', {}); stage.append(box); K.fit(box, (w) => { W = w; draw(); });
    function draw() {
      if (!W) return; const yr = steps[i][0], n = W < 560, H = 250, L = 26, R = W - 26, x = (k) => L + k / 195 * (R - L), t = (y) => L + (y - 1968) / (2043 - 1968) * (R - L), y0 = 92, sv = s('svg', { viewBox: `0 0 ${W} ${H}`, width: '100%', role: 'img', 'aria-label': `The line in ${yr}` });
      sv.append(txt(L, 14, n ? 'North' : 'North, towards the ports', { size: 12.5, c: c.mut }), txt(R, 14, n ? 'South' : 'South, towards the Alps', { size: 12.5, c: c.mut, a: 'end' }));
      [-3, 3].forEach((o) => sv.append(s('line', { x1: x(0), x2: x(195), y1: y0 + o, y2: y0 + o, stroke: mix(c.mut, c.paper, 0.25), 'stroke-width': 3 })));
      DONE.forEach(([a, b, y]) => { if (y <= yr) [-10, 10].forEach((o) => sv.append(s('line', { x1: x(a), x2: x(b), y1: y0 + o, y2: y0 + o, stroke: c.a, 'stroke-width': 4 }))); else if (yr >= 1996) [-10, 10].forEach((o) => sv.append(s('line', { x1: x(a), x2: x(b), y1: y0 + o, y2: y0 + o, stroke: mix(c.a, c.paper, 0.6), 'stroke-width': 1.5, 'stroke-dasharray': '4 5' }))); });
      ST.forEach(([m, k], j) => { if (n && m === 'Müllheim') return; const up = j % 2; sv.append(s('circle', { cx: x(k), cy: y0, r: 6, fill: c.paper, stroke: c.ink, 'stroke-width': 2 }), txt(x(k), up ? y0 - 27 : y0 + 29, m, { a: j === 0 ? 'start' : j === 5 ? 'end' : 'middle', w: 600, size: 12.5, halo: true })); });
      if (yr === 2017) sv.append(s('circle', { cx: x(23), cy: y0, r: 17, fill: 'none', stroke: c.ink, 'stroke-width': 3 }), txt(x(23) + 24, y0 - 40 + (n ? -6 : 0), 'line shut', { size: 13, w: 700, halo: true }));
      const four = DONE.filter((q) => q[2] <= yr).reduce((z, q) => z + q[1] - q[0], 0); sv.append(txt(W / 2, 154, four ? `Four tracks on about ${Math.round(four / 1.95)} % of the way` : 'Two tracks all the way', { a: 'middle', w: 600, size: 13, c: four ? c.a : c.mut }));
      const ty = 200; sv.append(s('line', { x1: L, x2: R, y1: ty, y2: ty, stroke: c.line, 'stroke-width': 4 }), s('line', { x1: t(1970), x2: t(yr), y1: ty, y2: ty, stroke: c.ink, 'stroke-width': 4 })); steps.forEach((q, j) => sv.append(s('circle', { cx: t(q[0]), cy: ty, r: j === i ? 7 : 4, fill: j <= i ? c.ink : c.paper, stroke: c.ink, 'stroke-width': 1.5 })));
      (n ? [1970, 1990, 2010, 2041] : [1970, 1980, 1990, 2000, 2010, 2020, 2030, 2041]).forEach((y) => sv.append(txt(t(y), ty + 24, String(y), { a: 'middle', size: 12, c: c.mut })));
      sv.append(txt(Math.max(L + 14, Math.min(R - 14, t(yr))), ty - 18, String(yr), { a: 'middle', w: 700, size: 13.5 })); box.replaceChildren(sv);
    }
    return (k) => { i = k; draw(); };
  } });
}
