// Moving figures of the sections on what people ski (prose/72_what.md of /blog/2026/skiing/): kind="what-flow" and kind="what-you".
// Data: assets/ski-article/what.json (nights: bin/ski_article/notes/data/what_nights.csv; people: notes/data/who_*.csv).
import { h, S, T, fmt, frame, seg, slider, load, tip } from './tbm-ui.js?v=2';
const DATA = () => load(new URL('../ski-article/what.json?v=1', import.meta.url).href), INK = '#04204b', TEXT = '#5a667d', EDGE = '#7f8aa0';
const row = (...k) => h('div', { class: 'tb-row' }, ...k), lab = (t) => h('span', { class: 'bx-lbl' }, t), mio = (v) => (v >= 950 ? fmt(v / 1000, 1) + ' million' : fmt(Math.round(v / 10) * 10) + ',000').replace(/^(\d+),000$/, '$1,000');
const onWidth = (root, draw) => { let w = root.clientWidth < 600; new ResizeObserver(() => { const v = root.clientWidth < 600; if (v !== w) { w = v; draw(); } }).observe(root); draw(); };

export async function flow(root) {
  const { flow: { dest: D, orig: O, nights: N } } = await DATA(), { stage, legend } = frame(root, 'explorer'), say = h('div', { class: 'tb-read', 'aria-live': 'polite' }); let pick = ['o', 5], hover = null;
  const sum = (a) => a.reduce((p, q) => p + q, 0), oT = O.map((_, i) => sum(N.map((r) => r[i]))), dT = N.map(sum);
  const PEOPLE = ['Germans', 'Austrians', 'Italians', 'Swiss', 'Dutch', 'British', 'Belgians', 'Poles', 'Czechs', 'Americans', 'Danes', 'Guests from elsewhere'];
  const tell = () => {
    const [k, i] = pick;
    if (k === 'o') { const L = N.map((r, j) => [r[i], D[j][0]]).filter((q) => q[0] > 0).sort((a, b) => b[0] - a[0]); say.innerHTML = `<b>${PEOPLE[i]}: ${mio(oT[i])} nights</b> in the counts shown. ` + L.map(([v, t]) => `${t} ${mio(v)}`).join(', ') + '.' + (i === 4 || i === 6 || i === 10 ? ' For South Tyrol they are not listed on their own and sit under “elsewhere”.' : ''); }
    else { const L = N[i].map((v, j) => [v, O[j]]).filter((q) => q[0] > 0).sort((a, b) => b[0] - a[0]); say.innerHTML = `<b>${D[i][0]}: ${mio(dT[i])} nights</b> (${D[i][1]}). ` + L.slice(0, 5).map(([v, t]) => `${t} ${Math.round((v / dT[i]) * 100)}\u00a0%`).join(', ') + '.'; }
  };
  const draw = () => {
    const n = root.clientWidth < 600, W = n ? 400 : 1000, H = n ? 600 : 590, x0 = n ? 112 : 190, x1 = n ? 268 : 740, bw = n ? 10 : 14, go = n ? 9 : 10, gd = (go * (O.length - 1)) / (D.length - 1), fs = n ? 12.5 : 15, top = 10;
    const all = sum(dT), k = (H - 2 * top - go * (O.length - 1)) / all, kd = k, svg = S('svg', { viewBox: `0 0 ${W} ${H}`, class: 'bx-svg what-flow', role: 'img', 'aria-label': 'Nights by origin and destination' });
    let y = top; const oy = O.map((_, i) => { const q = y; y += oT[i] * k + go; return q; }); y = (H - all * kd - gd * (D.length - 1)) / 2; const dy = D.map((_, j) => { const q = y; y += dT[j] * kd + gd; return q; }), ou = [...oy], du = [...dy], R = [];
    const L1 = S('g'), L2 = S('g');
    O.forEach((_, i) => D.forEach((_, j) => { const v = N[j][i]; if (!v) return; const a = ou[i], b = du[j], t = v * k, m = (x0 + x1) / 2; ou[i] += t; du[j] += t;
      const p = S('path', { d: `M${x0 + bw} ${a}C${m} ${a} ${m} ${b} ${x1} ${b}V${b + t}C${m} ${b + t} ${m} ${a + t} ${x0 + bw} ${a + t}Z` }); p.addEventListener('pointermove', (e) => e.pointerType === 'mouse' && tip(e, `${O[i]} → ${D[j][0]}<br><b>${mio(v)} nights</b>`)); p.addEventListener('pointerleave', () => tip()); p.addEventListener('click', () => { tip(); set(['o', i]); }); R.push([p, i, j]); L1.append(p); }));
    const node = (kind, i, x, yy, hh, name, sub, left) => { const g = S('g', { class: 'what-node', tabindex: 0, role: 'button', 'aria-label': name }), tx = left ? x - 8 : x + bw + 8, a = left ? 'end' : 'start', lines = n && !left && name.includes(' ') ? (name.startsWith('Grau') ? ['Graubünden', 'and Valais'] : [name]) : [name], c = yy + hh / 2, lh = fs + 2;
      g.append(S('rect', { x: left ? 0 : x - 4, y: Math.min(yy, c - fs * 0.8) - 1, width: left ? x + bw : W - x + 4, height: Math.max(hh, fs * 1.6) + 2, fill: 'transparent' }), S('rect', { class: 'bar', x, y: yy, width: bw, height: Math.max(hh, 1.5), stroke: INK, 'stroke-width': 0.8 }));
      const tot = lines.length + (sub ? 1 : 0); lines.forEach((t, q) => g.append(T(tx, c - ((tot - 1) * lh) / 2 + q * lh + fs * 0.35, t, { s: fs, a, w: 600 }))); if (sub) g.append(T(tx, c - ((tot - 1) * lh) / 2 + lines.length * lh + fs * 0.35, n ? sub.replace('foreign guests, part', 'foreign, part') : sub, { s: fs - 2, a, c: TEXT }));
      g.addEventListener('click', () => set([kind, i])); g.addEventListener('keydown', (e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), set([kind, i]))); g.dataset.k = kind + i; L2.append(g); };
    O.forEach((t, i) => node('o', i, x0, oy[i], oT[i] * k, t, '', true)); D.forEach((d, j) => node('d', j, x1, dy[j], dT[j] * kd, d[0], d[1], false));
    const mark = () => { const [q, i] = pick; for (const [p, a, b] of R) p.setAttribute('class', (q === 'o' ? a : b) === i ? 'on' : ''); for (const [p, a, b] of R) if ((q === 'o' ? a : b) === i) L1.append(p); L2.querySelectorAll('.what-node').forEach((g) => g.classList.toggle('on', g.dataset.k === q + i)); tell(); };
    const set = (v) => { pick = v; mark(); }; svg.append(L1, L2); stage.replaceChildren(svg); mark();
  };
  legend.append(say); onWidth(root, draw);
}

const MAN = 'M0-9.2a2.5 2.5 0 1 1 0 5a2.5 2.5 0 1 1 0-5M-3.6 3.6V-.6Q-3.6-3.2-1-3.2H1Q3.6-3.2 3.6-.6V3.6H2.2V10H-2.2V3.6Z';
export async function you(root) {
  const { you: C } = await DATA(), { ctrl, stage, legend } = frame(root, 'explorer'), say = h('div', { class: 'tb-read', 'aria-live': 'polite' }); let c = 'CH', sex = 'w', age = 35, lev = 'x';
  const odds = (p) => p / (100 - p), back = (o) => (100 * o) / (1 + o);
  const calc = (id) => { // published cell, or odds of the groups multiplied as if they had nothing to do with each other
    const q = C[id], i = q.ages.findIndex(([a, b]) => age >= a && age <= b); if (i < 0) return { none: true, band: null }; const band = q.ages[i], young = id === 'NO' && i === 0 && lev !== 'x', L = lev === 'x' || young ? null : +lev;
    let p, made = false; if (q.cross) p = q[sex][i]; else if (q.sex) { p = back((odds(q.age[i]) * odds(q.sex[sex === 'w' ? 0 : 1])) / odds(q.total)); made = true; } else p = q.age[i];
    if (L !== null) { p = back((odds(p) * odds(q.lv[L])) / odds(q.lt)); made = true; } return { p, made, band, i, L, young, r: made ? Math.max(0, Math.round(p / 5) * 5) : Math.round(p) };
  };
  const word = (z) => (z.none ? 'not asked' : z.made ? (z.r < 5 ? 'under 5' : `about ${z.r}`) : `${z.r}`), bandT = (b) => (b[1] === 99 ? `${b[0]} and older` : `${b[0]} to ${b[1]}`);
  const out = h('b', { class: 'what-age' }), levSeg = h('span'), crowd = h('div'), others = h('div', { class: 'what-rows' });
  const paint = () => {
    const q = C[c], z = calc(c), n = root.clientWidth < 600, cols = n ? 10 : 20, dx = n ? 34 : 34, dy = 34, W = cols * dx, H = (100 / cols) * dy; out.textContent = age;
    const svg = S('svg', { viewBox: `0 0 ${W} ${H}`, class: 'bx-svg what-crowd', role: 'img', 'aria-label': word(z) + ' of 100 ski' }); for (let i = 0; i < 100; i++) svg.append(S('path', { d: MAN, transform: `translate(${(i % cols) * dx + dx / 2} ${Math.floor(i / cols) * dy + dy / 2 + 1}) scale(1.35)`, class: !z.none && i < z.r ? 'on' : '' })); crowd.replaceChildren(svg);
    const who = `${sex === 'w' ? 'women' : 'men'}`, grp = q.sex === null ? 'people' : who;
    say.innerHTML = z.none ? `The ${q.name === 'Finland' ? 'Finnish' : 'German'} survey did not ask people of ${age}.` : `<b>${word(z)[0].toUpperCase() + word(z).slice(1)} of 100</b> ${grp} of ${bandT(z.band)} in ${q.name} ski` + (z.L === null ? '' : ` if ${q.key === 'household income' ? 'the household has ' + q.lev[z.L] : q.key === 'schooling' ? 'they finished ' + q.lev[z.L] : q.key === 'occupation' ? 'they do ' + q.lev[z.L] : 'their social standing is ' + q.lev[z.L]}`) + '. ' + (z.made ? 'Combined from separate tables, rounded to 5. ' : 'Published as it stands. ') + (z.young ? 'Many are still studying at this age, so schooling is left out. ' : '') + (q.sex === null ? 'Women and men are not listed apart. ' : '') + (q.daysAge ? q.daysAge[z.i] : q.days) + `<span class="what-src">${q.src[0].toUpperCase() + q.src.slice(1)}.${lev !== 'x' && c === 'DE' ? ' Social standing from another survey, ages 14 to 64.' : ''}</span>`;
    others.replaceChildren(...Object.entries(C).map(([id, o]) => { const v = calc(id); return h('button', { type: 'button', class: 'what-r' + (id === c ? ' on' : ''), onclick: () => { c = id; land.querySelector(`[data-v=${id}]`).click(); } }, h('span', {}, o.name), h('i', {}, h('u', { style: `width:${v.none ? 0 : Math.max(1, v.r)}%` })), h('em', {}, word(v))); }));
  };
  const land = seg(Object.entries(C).map(([k, v]) => [k, v.name]), c, (v) => { c = v; paint(); });
  land.classList.add('what-wrap'); ctrl.append(row(lab('country'), land), row(lab('sex'), seg([['w', 'woman'], ['m', 'man']], sex, (v) => { sex = v; paint(); }), lab('age'), slider(16, 80, age, 1, (v) => { age = Math.round(v); paint(); }, 'age'), out), row(lab('means'), seg([['x', 'any'], ['0', 'low'], ['1', 'middle'], ['2', 'high']], lev, (v) => { lev = v; paint(); })));
  stage.append(crowd, h('p', { class: 'what-sub' }, 'The same person in five countries, of 100'), others); legend.append(say); onWidth(root, paint);
}
