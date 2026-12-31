// The barriers of a repository in crystalline rock, after Onkalo.
import { scene } from './nuclear_lib.js';
export default async function (el, K) {
  const { s, c, mix } = K, CU = '#c47a45', CL = '#cbb692', RK = '#b7bcbd', IR = '#5d676d', lt = (a, t) => mix(a, '#ffffff', t);
  const steps = [
    { t: 'More than 400 metres down', d: 'A ramp and shafts lead into old, solid rock. From a tunnel at the bottom, holes are drilled into the floor, one for each canister. The Finnish licence covers up to 6,500 tonnes of uranium.' },
    { t: 'First barrier: the fuel itself', d: 'The fuel is a ceramic that hardly dissolves in water. It has cooled for decades before it comes here. Most of the radioactive atoms are locked inside the pellets.' },
    { t: 'Second barrier: the canister', d: 'A cast iron insert carries the load of rock and ice ages. Around it is a thick shell of <b>copper</b>, which hardly corrodes in water without oxygen.' },
    { t: 'Third barrier: the clay', d: '<b>Bentonite</b> swells when it gets wet and seals every gap. It keeps water from flowing past, and it cushions small movements of the rock.' },
    { t: 'Fourth barrier: the rock', d: 'Hundreds of metres of granite keep people, weather and ice away. Water moves very slowly here. The tunnels are filled with clay and closed with concrete plugs.' },
    { t: 'The long wait', d: 'After about 100,000 years the radioactivity is down to roughly that of the ore the fuel came from. No one has to guard the place for the barriers to work.' }];
  K.stepper(el, { steps, draw(stage) {
    const sc = scene(stage, K, 440, 300, 640, (svg, tx) => {
      const G = {}, g = (k) => { const e = s('g', { style: { transition: 'opacity .4s' } }); G[k] = e; svg.append(e); return e; }, T = (x, y, t, a = 'start', w = 600) => tx(x, y, t, { a, size: 13, w, halo: true });
      let e = g('rock'); e.append(s('rect', { x: 0, y: 48, width: 210, height: 244, fill: RK }), s('path', { d: 'M20 90L70 140M120 70L90 120L104 176M160 200L200 250M14 210L60 262', stroke: mix(RK, c.ink, 0.25), fill: 'none' }), s('path', { d: 'M0 48Q60 42 210 48V54H0Z', fill: mix(c.b, '#ffffff', 0.35) }), s('rect', { x: 36, y: 34, width: 40, height: 14, fill: lt(IR, 0.3) }), s('path', { d: 'M36 34L56 24L76 34Z', fill: IR }), s('path', { d: 'M196 270V48M56 48V236', stroke: '#fff', 'stroke-width': 6 }), s('path', { d: 'M84 50L176 82L84 114L176 146L84 178L176 210L100 236', stroke: '#fff', 'stroke-width': 6, fill: 'none', 'stroke-linejoin': 'round' }), s('path', { d: 'M34 238H200', stroke: '#fff', 'stroke-width': 12 }));
      for (let j = 0; j < 9; j++) e.append(s('rect', { x: 64 + j * 14, y: 246, width: 6, height: 20, fill: CL }), s('rect', { x: 65.4 + j * 14, y: 250, width: 3.2, height: 14, fill: CU }));
      e.append(s('path', { d: 'M12 50V238', stroke: c.ink }), s('path', { d: 'M8 50h8M8 238h8', stroke: c.ink })); const dl = T(18, 78, 'over 400 m'); e.append(dl);
      e.append(s('rect', { x: 128, y: 243, width: 14, height: 26, fill: 'none', stroke: c.a, 'stroke-width': 2 }), s('path', { d: 'M142 243L236 20M142 269L236 290', stroke: c.a, 'stroke-dasharray': '3 4', fill: 'none' }));
      svg.append(s('rect', { x: 236, y: 20, width: 196, height: 270, fill: RK, stroke: c.a, 'stroke-width': 1.5 })); let k = g('rock2'); k.append(s('path', { d: 'M244 60L262 110L250 170M420 130L408 190L424 250', stroke: mix(RK, c.ink, 0.3), fill: 'none' }));
      k = g('clay'); k.append(s('path', { d: 'M237 21H431V62H237Z', fill: lt(CL, 0.25) }), s('rect', { x: 284, y: 60, width: 100, height: 218, fill: CL })); for (let j = 0; j < 40; j++) k.append(s('circle', { cx: 288 + ((j * 53) % 92), cy: 66 + ((j * 87) % 208), r: 1.1, fill: mix(CL, c.ink, 0.35) }));
      k = g('can'); k.append(s('rect', { x: 306, y: 92, width: 56, height: 168, rx: 5, fill: CU, stroke: mix(CU, c.ink, 0.4) }), s('rect', { x: 312, y: 98, width: 44, height: 156, rx: 2, fill: IR }));
      k = g('fuel'); for (const x of [318, 337]) { k.append(s('rect', { x, y: 104, width: 13, height: 144, fill: '#e9ecec' })); for (let j = 0; j < 4; j++) k.append(s('rect', { x: x + 1 + j * 3, y: 106, width: 2, height: 140, fill: c.d })); }
      const heat = s('g', {}); svg.append(heat); const H = [0, 1, 2].map(() => { const q = s('rect', { fill: 'none', stroke: c.a, 'stroke-width': 1.5 }); heat.append(q); return q; });
      const L = [[1, T(334, 82, 'used fuel', 'middle')], [2, T(334, 82, 'copper and iron', 'middle')], [3, T(334, 44, 'clay all round', 'middle')], [4, T(334, 180, 'old, quiet rock', 'middle')], [0, T(334, 82, 'one hole, enlarged', 'middle')], [5, T(334, 82, 'heat fades first', 'middle')]]; L.forEach((q) => svg.append(q[1])); let cur = 0;
      const on = [null, ['fuel'], ['can', 'fuel'], ['clay', 'can', 'fuel'], ['rock', 'rock2'], null];
      return { at(i) { cur = i; for (const n in G) G[n].style.opacity = !on[i] || on[i].includes(n) ? 1 : 0.25; L.forEach(([j, q]) => q.setAttribute('display', j === i ? 'inline' : 'none')); heat.setAttribute('display', i === 5 ? 'inline' : 'none'); }, tick(t) { if (cur !== 5) return; H.forEach((q, j) => { const u = (t * 0.22 + j / 3) % 1, d = u * 40; q.setAttribute('x', 306 - d); q.setAttribute('y', 92 - d * 0.7); q.setAttribute('width', 56 + 2 * d); q.setAttribute('height', 168 + d * 0.9); q.setAttribute('rx', 5 + d / 2); q.setAttribute('opacity', (1 - u) * 0.8 * Math.max(0.15, 1 - ((t * 0.08) % 1))); }); } };
    }); K.loop(stage, (t) => sc.tick(t)); return (i) => sc.at(i);
  } });
}
