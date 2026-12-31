// Two value chains on the map. Every tie is in refs/50.yml; places by town, lines are straight.
const P = { duisburg: ['Duisburg', 6.73, 51.49, 'r'], muenster: ['Münster', 7.64, 51.89, 'r'], dresden: ['Dresden', 13.73, 51.13, 'm'], arnstadt: ['Arnstadt', 10.95, 50.83, 'l'], leipzig: ['Leipzig', 12.4, 51.4, 'r'], dingolfing: ['Dingolfing', 12.5, 48.64, 'r'], regensburg: ['Regensburg', 12.1, 49.05, 'r'], ingolstadt: ['Ingolstadt', 11.42, 48.79, 'l'], bremerhaven: ['Bremerhaven', 8.55, 53.58, 'r'], oberkochen: ['Oberkochen', 10.1, 48.78, 'r'], wetzlar: ['Wetzlar', 8.5, 50.55, 'r'], jena: ['Jena', 11.59, 50.93, 'l'], ditzingen: ['Ditzingen', 9.07, 48.83, 'l'], berlin: ['Berlin', 13.4, 52.5, 'm'], veldhoven: ['Veldhoven', 5.42, 51.42, 'b'] };
const CAR = [
  { t: 'Sheet steel from the Ruhr', d: 'Thyssenkrupp in Duisburg rolls iron and scrap into sheet. It agreed to supply BMW from 2026 with steel of a lower carbon footprint, for body panels and battery housings.', at: ['duisburg'], l: [] },
  { t: 'Paint from Münster', d: 'Surventis, until 2026 the coatings arm of BASF, has its head office and largest works here. Nearly all large car makers are among its customers.', at: ['muenster'], l: [] },
  { t: 'Battery cells from Thuringia', d: 'CATL of China makes cells in Arnstadt with about 1,700 people. They go to Ingolstadt for the Audi Q6 e-tron and to Leipzig for the Porsche Macan.', at: ['arnstadt'], l: [['arnstadt', 'ingolstadt'], ['arnstadt', 'leipzig']] },
  { t: 'Bumpers from Saxony', d: 'BMW in Leipzig moulds over a million plastic outer parts a year. They supply its own line and the BMW plants in Dingolfing and Regensburg.', at: ['leipzig'], l: [['leipzig', 'dingolfing'], ['leipzig', 'regensburg']] },
  { t: 'Sorted at the fence', d: 'Beside the Audi plant in Ingolstadt stands a logistics centre of 16 halls. Suppliers put parts into the order of the cars, and a covered bridge of 400 metres takes them to the line.', at: ['ingolstadt'], l: [] },
  { t: 'Put together', d: 'Final assembly joins what came from all over the country. In 2014 a trade journal counted 650 lorries a day arriving in Ingolstadt.', at: ['ingolstadt', 'dingolfing', 'regensburg', 'leipzig'], l: [['arnstadt', 'ingolstadt'], ['arnstadt', 'leipzig'], ['leipzig', 'dingolfing'], ['leipzig', 'regensburg']] },
  { t: 'Out to sea', d: 'Bremerhaven handled about 1.25 million finished vehicles in 2025, in both directions. The United States is its largest route. From here the car leaves the German statistics as an export.', at: ['bremerhaven'], l: [] }];
const EUV = [
  { t: 'Research on mirrors in Jena', d: 'Lenses swallow extreme ultraviolet light, so mirrors must lead it. The Fraunhofer institute IOF in Jena helped to develop their coatings and shared the German Future Prize of 2020 with Zeiss and Trumpf.', at: ['jena'], l: [['jena', 'oberkochen', 1]] },
  { t: 'Mirrors from Oberkochen and Wetzlar', d: 'Zeiss SMT builds the optical columns at these two places only. ASML bought goods and services for 4.41 billion euros from Zeiss SMT in 2025.', at: ['oberkochen', 'wetzlar'], l: [['oberkochen', 'veldhoven'], ['wetzlar', 'veldhoven']] },
  { t: 'The laser from Ditzingen', d: 'Trumpf builds the drive laser. It hits drops of tin, which glow and give the light. The newest version has more than 450,000 parts and weighs over 20 tonnes.', at: ['ditzingen'], l: [['ditzingen', 'veldhoven']] },
  { t: 'Holders and modules from Berlin', d: 'ASML Berlin, the former Berliner Glas, makes the holders for wafers and masks and optical modules. It had 1,729 employees and sales of 471 million euros in 2025.', at: ['berlin'], l: [['berlin', 'veldhoven']] },
  { t: 'One machine in Veldhoven', d: 'ASML joins the parts in the Netherlands. In the trade figures the German parts are exports to a neighbour, and the finished machine is a Dutch one.', at: ['veldhoven'], l: [['oberkochen', 'veldhoven'], ['wetzlar', 'veldhoven'], ['ditzingen', 'veldhoven'], ['berlin', 'veldhoven']] },
  { t: 'Chips for cars from Dresden', d: 'The new chip factory ESMC belongs to TSMC (70 percent) and to Bosch, Infineon and NXP (10 percent each). It is to start mass production at the end of 2027, with simpler and larger structures of 28 to 12 nanometres, made for cars and industry.', at: ['dresden'], l: [] }];
export default function (el, K) {
  const { c, s, h, txt } = K, host = h('div', {}); let kind = 'car';
  el.append(K.row(K.seg([['car', 'A car'], ['euv', 'A chip machine']], (v) => { kind = v; make(); }, { value: kind, label: 'Chain' })), host);
  function make() {
    host.replaceChildren(); const S = kind === 'car' ? CAR : EUV;
    K.stepper(host, { steps: S, h: 440, draw(stage) {
      let M = null, cur = 0, tok = 0;
      const show = () => {
        if (!M) return; M.clear(); const q = S[cur], X = (k) => M.project([P[k][1], P[k][2]]), all = [...new Set(S.flatMap((z) => [...z.at, ...z.l.flatMap((l) => l.slice(0, 2))]))], hot = new Set([...q.at, ...q.l.flatMap((l) => l.slice(0, 2))]);
        const line = (l, on) => { const [x1, y1] = X(l[0]), [x2, y2] = X(l[1]), d = Math.hypot(x2 - x1, y2 - y1), t = Math.max(0, 1 - 11 / d); return s('line', { x1, y1, x2: x1 + (x2 - x1) * t, y2: y1 + (y2 - y1) * t, stroke: on ? c.b : c.mut, 'stroke-width': on ? 3 : 1.4, 'stroke-opacity': on ? 1 : 0.45, 'stroke-dasharray': l[2] ? '7 5' : null, 'marker-end': on ? 'url(#e-arr)' : null }); };
        M.g.append(s('defs', {}, s('marker', { id: 'e-arr', viewBox: '0 0 8 8', refX: 5, refY: 4, markerWidth: 4.2, markerHeight: 4.2, orient: 'auto' }, s('path', { d: 'M0 0L8 4L0 8Z', fill: c.b }))));
        S.slice(0, cur).flatMap((z) => z.l).forEach((l) => M.g.append(line(l, false))); q.l.forEach((l) => M.g.append(line(l, true)));
        all.forEach((k) => { const [x, y] = X(k), on = hot.has(k), main = q.at.includes(k), sd = P[k][3]; M.g.append(s('circle', { cx: x, cy: y, r: main ? 7.5 : on ? 5.5 : 4, fill: main ? c.a : on ? '#ffffff' : c.mut, stroke: on ? c.a : '#ffffff', 'stroke-width': on ? 2.5 : 1 }), txt(x + (sd === 'b' ? -4 : sd === 'l' ? -12 : sd === 'm' ? 0 : 12), y + (sd === 'b' ? 20 : sd === 'm' ? -18 : 0), P[k][0], { a: sd === 'l' ? 'end' : sd === 'm' ? 'middle' : 'start', size: main ? 14.5 : 12.5, w: main ? 700 : on ? 600 : 400, c: on ? c.ink : c.mut, stroke: '#ffffff' })); });
      };
      K.fit(stage, async (w) => { const t = ++tok; M = null; stage.replaceChildren(); const m = await K.map(stage, { fit: 'de', zoom: false, box: [4.7, 47.15, 15.3, 55.1], h: w < 520 ? 440 : 540 }); if (t === tok) { M = m; Object.values(m.shapes).forEach((p) => { p.setAttribute('fill', '#ffffff'); p.setAttribute('stroke', c.line); }); show(); } });
      return (i) => { cur = i; show(); };
    } });
  }
  make();
}
