// The map "Where can we ski in ten years" of /blog/2026/skiing/: every European ski area with 1 km of run or more as a dot, coloured by days of skiing.
// Data: assets/ski-article/ten.json and media/base_*.webp, written by bin/ski_article/maps_model.py ten_json from the snow model in bin/ski_article/model/.
import { h, S, T, fmt, frame, seg, load, tip } from './tbm-ui.js?v=2';
const AT = (p) => new URL('../ski-article/' + p + '?v=1', import.meta.url).href, INK = '#04204b', WARM = '#b4552f';
const STEP = [[120, '#04204b', '120 or more'], [100, '#4d6189', '100 to 119'], [60, '#a3b0c8', '60 to 99'], [30, '#dfe5ee', '30 to 59'], [-1, '#ffffff', 'under 30']], tone = (d) => STEP.find((s) => d >= s[0])[1];
const YEARS = [['0', '1961–90'], ['1', 'today'], ['2', '2036/37'], ['3', 'about 2050']], WIN = [['0', 'poor'], ['1', 'middling'], ['2', 'good']], row = (...k) => h('div', { class: 'tb-row' }, ...k), lab = (t) => h('span', { class: 'bx-lbl' }, t);
const LAND = { AT: 'Austria', CH: 'Switzerland', DE: 'Germany', FR: 'France', IT: 'Italy' };
export async function ten(root) {
  const { areas: A } = await load(AT('ten.json')), { ctrl, stage, legend } = frame(root, 'explorer'), say = h('div', { class: 'tb-read', 'aria-live': 'polite' }); let y = 2, w = 1, g = 1, m = 'a', pick = null;
  const days = (a, yy = y, ww = w, gg = g) => +a[8].substr((yy * 2 + gg) * 9 + ww * 3, 3), where = { a: [6, 7, 611], e: [4, 5, 810] }; let dots = [];
  const phrase = (a) => `<b>${a[0] || 'Ski area without a name'}</b> (${LAND[a[1]] || a[1]}, runs around ${fmt(a[3])} m): `;
  const tell = () => {
    const S_ = A.filter((a) => m === 'e' || a[6] >= 0), n = S_.filter((a) => days(a) >= 100).length, n0 = S_.filter((a) => days(a, 1) >= 100).length, place = m === 'e' ? 'Europe' : 'this map', kind = ['poor', 'middling', 'good'][w];
    say.innerHTML = (pick ? phrase(pick) + `<b>${days(pick)} days</b> in a ${kind} winter ${g ? 'with snow guns' : 'on natural snow'}. Today it is ${days(pick, 1)}, between 1961 and 1990 it was ${days(pick, 0)}. ` : '') + `<b>${fmt(n)} of ${fmt(S_.length)}</b> ski areas ${m === "e" ? "in" : "on"} ${place} have 100 days or more in a ${kind} winter` + (y === 1 ? '.' : `, against ${fmt(n0)} today.`);
  };
  const paint = () => { for (const [c, a] of dots) c.setAttribute('fill', tone(days(a))); tell(); };
  const draw = () => {
    const [ix, iy, H] = where[m], n = root.clientWidth < 560, k = m === 'a' ? 1 : 0.62, box = !n ? `0 0 1000 ${H}` : m === 'a' ? '45 70 735 500' : '290 170 470 560', z = n ? (m === 'a' ? 1.05 : 1) : 1, svg = S('svg', { viewBox: box, class: 'bx-svg', role: 'img', 'aria-label': 'Days of skiing per ski area' });
    svg.append(S('image', { href: AT(`media/base_${m}.webp`), x: 0, y: 0, width: 1000, height: H, preserveAspectRatio: 'none' }));
    const L = A.filter((a) => a[ix] >= 0).sort((p, q) => q[2] - p[2]); dots = L.map((a) => { const c = S('circle', { cx: a[ix], cy: a[iy], r: ((2.3 + 0.62 * Math.sqrt(a[2])) * k * z).toFixed(1), fill: '#fff', stroke: INK, 'stroke-width': m === 'a' ? 0.7 : 0.45 }); c.style.cursor = 'pointer';
      c.addEventListener('pointermove', (ev) => ev.pointerType === 'mouse' && tip(ev, phrase(a) + `${days(a)} days`)); c.addEventListener('pointerleave', () => tip()); c.addEventListener('click', () => { tip(); pick = a; mark(svg); tell(); }); return [c, a]; });
    svg.append(...dots.map((d) => d[0])); mark(svg); stage.replaceChildren(svg); paint();
  };
  const mark = (svg) => { svg.querySelector('.ten-pick')?.remove(); const [ix, iy] = where[m]; if (pick && pick[ix] >= 0) svg.append(S('circle', { class: 'ten-pick', cx: pick[ix], cy: pick[iy], r: (2.3 + 0.62 * Math.sqrt(pick[2])) * (m === 'a' ? 1.25 : 0.75) + 5, fill: 'none', stroke: WARM, 'stroke-width': m === 'a' ? 2.6 : 2, 'pointer-events': 'none' })); };
  const fold = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase(), id = 'ten-list', find = h('input', { type: 'search', class: 'ten-find', placeholder: 'e.g. Ischgl', list: id, 'aria-label': 'Find a ski area' }), names = h('datalist', { id }, ...[...new Set(A.filter((a) => a[0] && a[2] >= 8).map((a) => a[0]))].sort().map((v) => h('option', { value: v })));
  find.addEventListener('input', () => { const q = fold(find.value.trim()); if (q.length < 3) return; const hit = A.filter((a) => fold(a[0]).includes(q)).sort((p, r) => (fold(r[0]) === q) - (fold(p[0]) === q) || r[2] - p[2])[0]; if (!hit) { say.textContent = 'No ski area with this name on the map.'; return; } pick = hit; if (m === 'a' && hit[6] < 0) { m = 'e'; mapSeg.querySelector('[data-v=e]').click(); return; } draw(); });
  const mapSeg = seg([['a', 'Alps'], ['e', 'Europe']], m, (v) => { m = v; draw(); });
  ctrl.append(row(lab('climate of'), seg(YEARS, String(y), (v) => { y = +v; paint(); })), row(lab('winter'), seg(WIN, String(w), (v) => { w = +v; paint(); }), lab('snow'), seg([['0', 'natural'], ['1', 'with guns']], String(g), (v) => { g = +v; paint(); })), row(lab('map'), mapSeg, lab('find'), find, names));
  legend.append(h('div', { class: 'ten-key' }, h('span', { class: 'bx-lbl' }, 'days of skiing'), ...STEP.map(([, c, t]) => h('span', { class: 'ten-k' }, h('i', { style: `background:${c}` }), t))), say);
  let nw = root.clientWidth < 560; new ResizeObserver(() => { const v = root.clientWidth < 560; if (v !== nw) { nw = v; draw(); } }).observe(root); draw();
}
