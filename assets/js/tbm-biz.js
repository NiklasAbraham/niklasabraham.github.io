// Business figures of the tunnel-boring-machine long read. Data: assets/tbm-article/biz.json (bin/tbm_article/build_biz.py);
// every row there carries its source keys, shown as links in the line under each chart.
import { INK, BLUE, WARM, TEAL, MUTED, RULE, GOLD, REDUCED, h, S, T, fmt, frame, seg, setSeg, chip, param, scale, ticks, axisX, axisY, svgBox, load, ASSETS, WORLD } from './tbm-ui.js?v=2';

let NAMES = {};
const data = () => load(ASSETS + 'biz.json' + new URL(import.meta.url).search).then((d) => { NAMES = d.refs; return d; });
const LAND = { DE: BLUE, CN: WARM, JP: TEAL, US: INK, FR: GOLD };
const LANDN = { DE: 'Germany', CN: 'China', JP: 'Japan', US: 'United States', FR: 'France' };
const src = (keys) => keys?.length ? ` <span class="tz-src">Source: ${keys.map((k) => `<a href="#r-${k}">${NAMES[k] || k}</a>`).join(', ')}</span>` : '';
const usd = (v) => v >= 100 ? fmt(v) : fmt(v, v < 10 ? 1 : 0);

// A chart drawn at the real width of its card, so that text keeps its size on a phone; redrawn when the width changes
function sheet(stage, draw) {
  const box = h('div'), read = h('div', { class: 'tb-read tz-read', 'aria-live': 'polite' }); stage.append(box, read);
  let W = 0;
  const go = () => { const w = Math.max(300, Math.floor(box.clientWidth || stage.clientWidth || 700)); W = w; box.innerHTML = ''; const s = draw(w, w < 600); s.setAttribute('class', 'bx-svg tz-svg'); box.append(s); };
  go(); new ResizeObserver(() => { if (Math.abs(box.clientWidth - W) > 8) go(); }).observe(stage);
  return { go, say: (t) => { read.innerHTML = t; } };
}
// Hover, tap and keyboard all show the same line under the chart
const hot = (el, fn) => { el.classList.add('tz-hot'); el.setAttribute('tabindex', 0); el.setAttribute('role', 'button'); for (const e of ['pointerenter', 'click', 'focus']) el.addEventListener(e, fn); return el; };
const row = (...k) => h('div', { class: 'tb-row' }, ...k);
const key = (items) => h('div', { class: 'tb-key' }, ...items.map(([c, t, ring]) => h('span', {}, h('i', { style: ring ? `background:#fff;border:2px solid ${c};border-radius:50%` : `background:${c}` }), t)));
const path = (pts) => pts.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ',' + p[1].toFixed(1)).join('');
// push labels apart vertically: [{y, …}] sorted in place
function spread(l, gap, lo, hi) { l.sort((a, b) => a.y - b.y); for (let k = 0; k < 40; k++) { let mv = 0; for (let i = 1; i < l.length; i++) { const o = gap - (l[i].y - l[i - 1].y); if (o > 0.1) { l[i].y += o / 2; l[i - 1].y -= o / 2; mv = 1; } } for (const q of l) q.y = Math.max(lo, Math.min(hi, q.y)); if (!mv) break; } return l; }

// 1 ---- the makers: who is trading, who was bought, who is gone
async function makers(root) {
  const { ctrl, stage } = frame(root, 'chart'), d = await data(); let order = 'land', cur = 'hk';
  const sorts = { land: (a, b) => 'DECNJPUSFR'.indexOf(a.c) - 'DECNJPUSFR'.indexOf(b.c) || a.a - b.a, year: (a, b) => a.a - b.a, end: (a, b) => (a.b || 3000) - (b.b || 3000) || a.a - b.a };
  ctrl.append(row(h('span', { class: 'bx-lbl' }, 'Order'), seg([['land', 'Owner'], ['year', 'Age'], ['end', 'Exits first']], order, (v) => { order = v; ch.go(); })));
  stage.append(key(Object.entries(LAND).map(([k, c]) => [c, 'Owner: ' + LANDN[k]])));
  const say = (m) => { cur = m.id; ch.say(`<b>${m.n}</b>, ${m.place}. ${m.status}. Owner: ${m.own}. Size: ${m.scale}. Largest machine: ${m.big}.${m.ev.length ? ' ' + m.ev.map(([y, t]) => `<b>${y}</b> ${t}`).join('; ') + '.' : ''}${src(m.src)}`); };
  const ch = sheet(stage, (W, ph) => {
    const L = [...d.makers].sort(sorts[order]), rh = ph ? 32 : 29, x0 = ph ? 14 : 168, x1 = W - 14, H = L.length * rh + 44, g = svgBox(W, H, 'Makers of tunnel boring machines, by years in business'), x = scale([1950, 2027], [x0, x1]);
    axisX(g, x, ph ? [1950, 1975, 2000, 2025] : [1950, 1960, 1970, 1980, 1990, 2000, 2010, 2020], 8, H - 26, (v) => v);
    L.forEach((m, i) => { const y = 14 + i * rh, by = ph ? y + 14 : y + 3, c = LAND[m.c], bh = ph ? 9 : 14, e = m.b || 2027, r = S('g', {});
      r.append(S('rect', { x: 0, y: y - 4, width: W, height: rh - 1, fill: m.id === cur ? '#f0f4fb' : 'transparent' }));
      r.append(ph ? T(x0, y + 9, m.n + (m.b ? ', gone ' + m.b : ''), { s: 12, w: 600, cls: 'tb-t tb-halo' }) : T(x0 - 10, by + 11.5, m.n, { s: 12.5, w: 600, a: 'end' }));
      r.append(S('rect', { x: x(m.a), y: by, width: Math.max(4, x(e) - x(m.a)), height: bh, rx: 2, fill: c, opacity: m.b ? 0.45 : 0.9 }));
      if (m.soft) for (let k = 0; k < 3; k++) r.append(S('rect', { x: x(m.a) + k * 5 + 2, y: by, width: 2, height: bh, fill: '#fff' }));
      m.ev.forEach(([yy]) => yy > m.a && r.append(S('circle', { cx: x(yy + 0.5), cy: by + bh / 2, r: ph ? 3.6 : 4.2, fill: '#fff', stroke: INK, 'stroke-width': 1.5 })));
      if (m.b && !ph) r.append(T(x(e) + 13, by + bh - 1.5, 'gone ' + m.b, { s: 11, c: MUTED }));
      hot(r, () => { const was = cur; say(m); if (was !== m.id) [...g.querySelectorAll('g>rect:first-child')].forEach((q, k) => q.setAttribute('fill', k === i ? '#f0f4fb' : 'transparent')); }); g.append(r); });
    return g;
  });
  say(d.makers.find((m) => m.id === cur));
}

// generic line chart with direct labels
function lines(W, ph, { series, x: xd, y: yd, xt, yf, yt, label, H = ph ? 300 : 340, say, right = ph ? 114 : 170 }) {
  const x0 = ph ? 44 : 60, x1 = W - right, y0 = 30, y1 = H - 34, g = svgBox(W, H, label), x = scale(xd, [x0, x1]), y = scale(yd, [y1, y0]);
  axisY(g, y, ticks(yd[0], yd[1], 5), x0, x1, yf, yt); axisX(g, x, xt || ticks(xd[0], xd[1], ph ? 4 : 8).filter((v) => v % 1 === 0), y0, y1, (v) => v);
  for (const s of series) {
    let seg0 = []; const runs = [seg0]; s.rows.forEach((r, i) => { if (i && r[0] - s.rows[i - 1][0] > 1 && s.gap) { seg0 = []; runs.push(seg0); } seg0.push([x(r[0]), y(r[1])]); });
    if (s.line !== false) { g.append(S('path', { d: path(s.rows.map((r) => [x(r[0]), y(r[1])])), fill: 'none', stroke: s.c, 'stroke-width': s.gap ? 1.2 : 2.4, 'stroke-dasharray': s.gap ? '3 4' : null, 'stroke-linejoin': 'round' })); if (s.gap) runs.forEach((r) => g.append(S('path', { d: path(r), fill: 'none', stroke: s.c, 'stroke-width': 2.4, 'stroke-linejoin': 'round' }))); }
    s.rows.forEach((r) => { const open = s.open?.includes(r[0]); g.append(hot(S('circle', { cx: x(r[0]), cy: y(r[1]), r: s.r || 4, fill: open ? '#fff' : s.c, stroke: s.c, 'stroke-width': 2 }), () => say(s, r))); g.lastChild.after(S('circle', { cx: x(r[0]), cy: y(r[1]), r: 0 })); });
  }
  const lb = spread(series.filter((s) => s.lab).map((s) => ({ s, y: y(s.rows.at(-1)[1]) + 4, x: x(s.rows.at(-1)[0]) + 10 })), 28, y0 + 6, y1);
  lb.forEach((q) => q.s.lab.forEach((t, i) => g.append(T(q.x, q.y + i * 13 - (q.s.lab.length - 1) * 5, t, { s: ph ? 11 : 12, c: q.s.c, w: i ? 400 : 600, cls: 'tb-t tb-halo' }))));
  return g;
}

// 2 ---- revenue and margin of the three makers that publish
async function revenue(root) {
  const { ctrl, stage } = frame(root, 'chart'), d = await data(), C = { hk: BLUE, creg: WARM, crchi: GOLD }; let mode = 'eur';
  const nm = { hk: ['Herrenknecht', 'whole group'], creg: ['CREG', 'tunnel equipment'], crchi: ['CRCHI', 'tunnel machines'] };
  ctrl.append(row(h('span', { class: 'bx-lbl' }, 'Show'), seg([['eur', 'Revenue in €'], ['cny', 'Revenue in RMB'], ['gm', 'Gross margin']], mode, (v) => { mode = v; ch.go(); hint(); })));
  const say = (s, r) => ch.say(`<b>${s.n}, ${r[0]}</b>: ${mode === 'gm' ? fmt(r[1], 1) + ' % gross margin' : (mode === 'eur' ? '€' : 'RMB ') + fmt(r[1]) + ' million'}.${s.open?.includes(r[0]) ? ' Seen only as a search excerpt of a trade magazine.' : ''}${mode !== 'gm' && (s.id === 'hk') === (mode === 'cny') ? ' Converted at the average rate of the year.' : ''}${src(s.src)}`);
  const hint = () => ch.say(mode === 'gm' ? 'Gross margin is what is left of revenue after the direct cost of making the machines. For CREG the figure covers the parent segment with other construction machinery. Herrenknecht does not publish one.' : 'Point at or tap a dot for its value and source. Open dots are weaker sources, dotted stretches are years without a figure.');
  const ch = sheet(stage, (W, ph) => {
    const series = d.revenue.filter((r) => r[mode]).map((r) => ({ id: r.id, n: r.n, c: C[r.id], rows: r[mode], open: mode === 'gm' ? [] : r.snip, src: r.src, gap: r.id === 'hk', lab: nm[r.id] }));
    const top = { eur: 1500, cny: 10000, gm: 45 }[mode];
    return lines(W, ph, { series, x: [mode === 'gm' ? 2017 : 2014, 2025], y: [0, top], yf: (v) => mode === 'gm' ? v + ' %' : fmt(v), yt: { eur: 'million €', cny: 'million RMB', gm: 'gross margin' }[mode], label: 'Revenue of three makers', say, xt: ph ? [mode === 'gm' ? 2017 : 2014, 2019, 2022, 2025] : null });
  }); hint();
}

// 3 ---- Chinese output in machines, every source beside the others
async function output(root) {
  const { ctrl, stage } = frame(root, 'chart'), d = await data(), C = [INK, BLUE, TEAL, GOLD, '#7a5ea8'];
  const say = (s, r) => ch.say(`<b>${s.n}, ${r[0]}</b>: ${fmt(r[1])} machines.${src(s.src)}`);
  let firms = true; ctrl.append(row(chip('Two makers on their own', true, (v) => { firms = v; ch.go(); })));
  stage.append(key([...d.output.map((o, i) => [C[i], o.n]), [WARM, 'One maker, from its annual reports', 1]]));
  const ch = sheet(stage, (W, ph) => lines(W, ph, { right: ph ? 58 : 110, x: [2016, 2025], y: [0, 800], yf: fmt, yt: 'machines a year', label: 'Tunnel machines made in China per year',
    xt: ph ? [2016, 2019, 2022, 2025] : null, say, series: [...d.output.map((o, i) => ({ n: o.n, c: C[i], rows: o.rows, line: o.id === 'fx' || o.id === 'ccma', r: 5.5, src: o.src })), ...(firms ? d.units.map((o) => ({ n: o.n, c: WARM, rows: o.rows, open: o.rows.map((r) => r[0]), src: o.src, lab: o.id === 'crchi' ? ['CRCHI'] : ['CREG, new', 'only'] })) : [])] }));
  ch.say('Point at or tap a dot. For 2022 the sources are 122 machines apart. They count rebuilt machines and small diameters differently, or do not say how they count.');
}

// 4 ---- Chinese exports on a map, year by year
async function flows(root) {
  const { ctrl, stage } = frame(root, 'map'), [d, W0] = await Promise.all([data(), load(WORLD)]); let yr = 2025, sel = null, timer = 0;
  const at = { 840: [215, 150], 124: [205, 95], 643: [660, 80], 36: [858, 330], 250: [495, 122], 578: [510, 75], 344: [822, 187], 702: [788, 243], 360: [815, 262], 152: [288, 345], 156: [785, 152] };
  const box = h('div', { class: 'tz-map' }), read = h('div', { class: 'tb-read tz-read' }), bars = h('div'); stage.append(box, bars, read);
  const g = S('svg', { viewBox: `60 20 940 ${W0.h - 40}`, class: 'tz-svg', role: 'img', 'aria-label': 'Exports of tunnelling machinery from China' }); box.append(g);
  const el = {}; for (const [k, c] of Object.entries(W0.c)) { el[k] = S('path', { d: c.d, fill: k === '156' ? '#e9cfc4' : '#eef1f6', stroke: '#fff', 'stroke-width': 0.6 }); g.append(el[k]); }
  const lay = S('g'); g.append(lay); const pos = {};
  const where = (k) => pos[k] ||= at[k] || (el[k] ? (() => { const b = el[k].getBBox(); return [b.x + b.width / 2, b.y + b.height / 2]; })() : null);
  const total = (y) => d.trade.exports['156'][y];
  const say = () => { const o = d.trade.china[yr], L = Object.entries(o).sort((a, b) => b[1] - a[1]); read.innerHTML = sel && o[sel] ? `<b>${W0.c[sel]?.n}, ${yr}</b>: $${usd(o[sel])} million. Since 2014: ${Object.entries(d.trade.china).map(([y, q]) => `${y} ${q[sel] ? fmt(q[sel], q[sel] < 10 ? 1 : 0) : '0'}`).join(', ')}.${src(['comtrade'])}` : `<b>${yr}: $${fmt(total(yr))} million in all.</b> Largest buyers: ${L.slice(0, 6).map(([k, v]) => `${W0.c[k]?.n || 'other'} ${fmt(v)}`).join(', ')}. Tap a circle or a country for its history.${src(['comtrade'])}`; };
  const draw = () => { lay.innerHTML = ''; const [cx, cy] = where('156'), ph = stage.clientWidth < 600;
    const L = Object.entries(d.trade.china[yr]).filter(([c, v]) => v >= 1 && where(c)).sort((a, b) => b[1] - a[1]);
    L.forEach(([c, v]) => { const [x, y] = where(c); lay.append(S('path', { d: `M${cx},${cy}Q${(cx + x) / 2},${Math.min(cy, y) - Math.abs(cx - x) * 0.18} ${x},${y}`, fill: 'none', stroke: WARM, 'stroke-width': Math.max(0.6, Math.sqrt(v) / 4), opacity: 0.28 })); });
    L.forEach(([c, v]) => { const [x, y] = where(c); lay.append(hot(S('circle', { cx: x, cy: y, r: Math.max(2.2, Math.sqrt(v) * 1.35), fill: WARM, 'fill-opacity': c === sel ? 0.95 : 0.6, stroke: '#fff', 'stroke-width': 1 }), () => { if (sel !== c) { sel = c; say(); } })); });
    const used = []; L.slice(0, ph ? 7 : 9).forEach(([c, v]) => { const [x, y] = where(c), r = Math.max(3, Math.sqrt(v) * 1.35), right = x < 845, s = ph ? 16 : 13, n = (W0.c[c]?.n || '') + ' ' + fmt(v), w = n.length * s * 0.55, bx = right ? x + r + 4 : x - r - 4 - w; let by = y + 4;
      for (const dy of [0, s, -s, 2 * s, -2 * s, 3 * s]) { by = y + 4 + dy; if (!used.some((u) => bx < u[0] + u[2] && bx + w > u[0] && Math.abs(by - u[1]) < s)) break; } used.push([bx, by, w]);
      lay.append(T(bx, by, n, { s, w: 600, cls: 'tb-t tb-halo' })); });
    bars.innerHTML = ''; const W = Math.max(300, stage.clientWidth - 24), H = 92, b = svgBox(W, H, 'Chinese exports by year'), ys = Object.keys(d.trade.china), bw = W / ys.length; b.setAttribute('class', 'tz-svg');
    ys.forEach((y, i) => { const v = total(y), bh = v / 793.5 * 50, q = S('g', {}, S('rect', { x: i * bw, y: 0, width: bw, height: H, fill: 'transparent' }), S('rect', { x: i * bw + 3, y: 70 - bh, width: bw - 6, height: bh, fill: WARM, opacity: +y === yr ? 1 : 0.35 }), T(i * bw + bw / 2, 66 - bh, fmt(v), { s: 11, a: 'middle', c: MUTED }), T(i * bw + bw / 2, 85, ph ? "'" + y.slice(2) : y, { s: 11, a: 'middle', w: +y === yr ? 700 : 400 })); q.addEventListener('click', () => { yr = +y; stop(); draw(); }); q.style.cursor = 'pointer'; b.append(q); }); bars.append(b); say(); };
  requestAnimationFrame(() => { box.scrollLeft = 1e4; });
  const stop = () => { clearInterval(timer); timer = 0; play.textContent = '▶ Play 2014 to 2025'; };
  const play = h('button', { type: 'button', class: 'bx-chip', onclick: () => { if (timer) return stop(); yr = 2014; draw(); play.textContent = '❚❚ Stop'; timer = setInterval(() => { if (yr >= 2025) return stop(); yr++; draw(); }, REDUCED ? 1800 : 1000); } }, '▶ Play 2014 to 2025');
  ctrl.append(row(play, h('button', { type: 'button', class: 'bx-chip', onclick: () => { sel = null; say(); } }, 'All countries'), h('button', { type: 'button', class: 'bx-chip', onclick: () => { sel = '356'; draw(); } }, 'India')));
  for (const k in el) el[k].addEventListener('click', () => { sel = k; draw(); });
  draw();
}

// 5 ---- price against diameter
async function price(root) {
  const { ctrl, stage } = frame(root, 'chart'), d = await data(); let real = 'p25';
  const K = { order: [BLUE, 'Order or buyer'], press: [TEAL, 'Press report'], snippet: [MUTED, 'Search excerpt only'], plan: [GOLD, 'Planning rate'], range: [WARM, 'Rule of thumb'] };
  ctrl.append(row(h('span', { class: 'bx-lbl' }, 'Prices in'), seg([['p25', 'dollars of 2025'], ['p', 'dollars of the year']], real, (v) => { real = v; ch.go(); })));
  stage.append(key(Object.values(K)));
  const short = { 'Rastatt, Germany': 'Rastatt', 'San José BART': 'San José', 'Seattle (Bertha)': 'Seattle, Bertha', 'Qinling, China': 'Qinling 1997', 'Guangzhou metro line 2': 'Guangzhou 2002', 'Auckland Waterview (Alice)': 'Auckland', 'Hampton Roads (Mary)': 'Hampton Roads', 'Sparvo, Italy (Martina)': 'Sparvo, Italy', 'Crossrail, London': 'Crossrail', 'Brisbane Airport Link': 'Brisbane', 'HS2 guide, slurry': 'HS2 guide', 'China, 12 to 15 m rock': 'China, large', 'China, metro size': 'China, metro', 'India, metro size': 'India, metro' };
  const ch = sheet(stage, (W, ph) => {
    const H = ph ? 420 : 470, x0 = 46, x1 = W - (ph ? 12 : 92), y0 = 26, y1 = H - 42, g = svgBox(W, H, 'Price of a machine against its diameter'), x = scale([5, 18.5], [x0, x1]), y = scale([4, 130], [y1, y0], true);
    axisY(g, y, [5, 10, 20, 50, 100], x0, x1, (v) => '$' + v + 'm'); axisX(g, x, ph ? [6, 9, 12, 15, 18] : [6, 8, 10, 12, 14, 16, 18], y0, y1, (v) => v + ' m', 'diameter of the machine');
    const used = d.prices.map((r) => [x(r.d) - 6, y(r[real]) - 6, 12, 12]);
    // guide lines: constant price per square metre of tunnel face
    for (const q of [100, 200, 400]) { const f = (D) => q * 1e3 * Math.PI * D * D / 4 / 1e6, pts = []; for (let D = 5; D <= 18.5; D += 0.25) if (f(D) >= 4 && f(D) <= 130) pts.push([x(D), y(f(D))]); g.append(S('path', { d: path(pts), fill: 'none', stroke: '#c3cad6', 'stroke-dasharray': '4 4' })); const e = pts.at(-1), m = pts[Math.round(pts.length * 0.2)]; used.push(ph ? [m[0] + 4, m[1] + 2, 58, 13] : [e[0] + 4, e[1] - 7, 84, 13]); g.append(ph ? T(m[0] + 4, m[1] + 13, `$${q}k/m²`, { s: 11, c: MUTED, cls: 'tb-t tb-halo' }) : T(e[0] + 4, e[1] + 4, `$${q}k per m²`, { s: 11, c: MUTED })); }
    d.prices.forEach((r) => { const cx = x(r.d), cy = y(r[real]); g.append(hot(S('circle', { cx, cy, r: 6, fill: K[r.k][0], stroke: '#fff', 'stroke-width': 1.4 }), () => ch.say(`<b>${r.n}, ${r.y}</b> (${r.mk}), ${fmt(r.d, 1)} m: ${r.as}. That is $${usd(r.p)} million a machine then, $${usd(r.p25)} million in dollars of 2025, or $${fmt(r[real] * 1e3 / (Math.PI * r.d ** 2 / 4))}k per square metre of face.${r.note ? ' ' + r.note + '.' : ''}${src(r.src)}`))); });
    const lab = ph ? ['Seattle (Bertha)', 'San José BART', 'Rastatt, Germany', 'China, metro size', 'China, 12 to 15 m rock', 'Bhopal metro', 'Qinling, China'] : d.prices.map((r) => r.n).filter((n) => n !== 'HS2 guide, EPB');
    lab.map((n) => d.prices.find((r) => r.n === n)).forEach((r) => { const t = short[r.n] || r.n.split(',')[0], w = t.length * 6.3, cx = x(r.d), cy = y(r[real]);
      for (const [dx, dy] of [[10, 4], [-10 - w, 4], [-w / 2, -11], [-w / 2, 20], [8, -9], [8, 18], [-w - 6, -10], [-w - 6, 18]]) { const b = [cx + dx, cy + dy - 10, w, 13]; if (b[0] < x0 || b[0] + w > W - 2) continue; if (used.some((u) => b[0] < u[0] + u[2] && b[0] + b[2] > u[0] && b[1] < u[1] + u[3] && b[1] + b[3] > u[1])) continue; used.push(b); g.append(T(b[0], cy + dy, t, { s: 11.5, cls: 'tb-t tb-halo' })); break; } });
    return g;
  });
  ch.say('Point at or tap a dot for the price as published. The dashed lines are a constant price per square metre of tunnel face.');
}

// 6 ---- the largest machines
async function records(root) {
  const { ctrl, stage } = frame(root, 'chart'), d = await data(); let on = 1; ctrl.append(row(chip('Also large machines that were no record', true, (v) => { on = v; ch.go(); })));
  stage.append(key([[BLUE, 'German maker'], [TEAL, 'Japanese'], [GOLD, 'French'], [WARM, 'Chinese']]));
  const nm = { 1994: 'Tokyo Bay', 1997: 'Elbe, Hamburg', 2001: 'Groene Hart', 2005: 'Madrid', 2006: 'Shanghai', 2011: 'Sparvo', 2013: 'Seattle', 2015: 'Hong Kong' };
  const ch = sheet(stage, (W, ph) => { const H = ph ? 340 : 380, x0 = 46, x1 = W - 26, y0 = 34, y1 = H - 30, g = svgBox(W, H, 'Largest tunnel boring machines by year'), x = scale([1992, 2027], [x0, x1]), y = scale([13.5, 18], [y1, y0]);
    axisY(g, y, [14, 15, 16, 17, 18], x0, x1, (v) => v + ' m', ph ? '' : 'diameter (axis starts at 13.5 m)'); axisX(g, x, ph ? [1995, 2005, 2015, 2025] : [1995, 2000, 2005, 2010, 2015, 2020, 2025], y0, y1, (v) => v);
    const R = d.records.filter((r) => r.rec), pts = []; R.forEach((r, i) => { if (i) pts.push([x(r.y), y(R[i - 1].d)]); pts.push([x(r.y), y(r.d)]); }); pts.push([x(2026.9), y(R.at(-1).d)]); g.append(S('path', { d: path(pts), fill: 'none', stroke: INK, 'stroke-width': 1.6, opacity: 0.5 }));
    d.records.filter((r) => on || r.rec).forEach((r) => { const s = (r.d / 17.63) ** 2 * (ph ? 11 : 14); g.append(hot(S('circle', { cx: x(r.y), cy: y(r.d), r: s, fill: r.rec ? LAND[r.c] : '#fff', stroke: LAND[r.c], 'stroke-width': 2, 'fill-opacity': r.rec ? 0.88 : 1 }), () => ch.say(`<b>${r.n}, ${r.y}</b>: ${fmt(r.d, 2)} m, ${r.mk}. ${r.rec ? 'The largest at its time.' : 'Not a record.'} Its face covers ${fmt(Math.PI * r.d ** 2 / 4)} m².${src(r.src)}`)));
      if (r.rec && (!ph || [1994, 2001, 2011, 2013, 2015].includes(r.y))) { const [dx, dy, a] = { 1994: [-4, ph ? s + 14 : -s - 6, 'start'], 1997: [4, s + 14, 'start'], 2001: [6, s + 13, 'start'], 2005: [6, s + 14, 'start'], 2006: [-s - 5, -4, 'end'], 2011: [-s - 5, -4, 'end'], 2013: [-s - 5, 4, 'end'], 2015: [ph ? 6 : s + 5, ph ? -s - 5 : -5, 'start'] }[r.y]; g.append(T(x(r.y) + dx, y(r.d) + dy, nm[r.y] + ' ' + fmt(r.d, 1), { s: 11.5, a, cls: 'tb-t tb-halo' })); }
      else if (!ph && !r.rec) g.append(T(x(r.y) + (r.y === 2024 ? -s - 5 : 0), r.y === 2024 ? y(r.d) + 4 : y(r.d) - s - 6, r.n.split(/[ ,]/)[0] + ' ' + fmt(r.d, 1), { s: 11.5, a: r.y === 2024 ? 'end' : 'middle', c: MUTED, cls: 'tb-t tb-halo' })); });
    return g; });
  ch.say('Point at or tap a machine. Filled circles held the record when they were built.');
}

// 7 ---- cost of underground transit lines per kilometre
const years = (a, b) => { const A = +a > 0, B = +b > 0; return A && B ? `, ${a} to ${b}` : A ? `, begun ${a}` : B ? `, opened ${b}` : ''; }; // the data set leaves some years out
async function kmcost(root) {
  const { ctrl, stage } = frame(root, 'chart'), d = await data(); let mode = 'med';
  ctrl.append(row(h('span', { class: 'bx-lbl' }, 'Order'), seg([['med', 'Median cost'], ['n', 'Number of lines']], mode, (v) => { mode = v; ch.go(); })));
  const ch = sheet(stage, (W, ph) => { const L = [...d.km].sort((a, b) => mode === 'med' ? b.med - a.med : b.rows.length - a.rows.length), rh = 23, x0 = ph ? 92 : 128, x1 = W - 54, H = L.length * rh + 66, g = svgBox(W, H, 'Cost per kilometre of mostly tunnelled transit lines by country'), x = scale([50, 5200], [x0, x1], true);
    axisX(g, x, ph ? [100, 300, 1000, 3000] : [50, 100, 200, 500, 1000, 2000, 5000], 14, H - 44, (v) => '$' + (v >= 1000 ? fmt(v / 1000, 0) + 'bn' : v + 'm'), 'per kilometre, dollars of 2023 at purchasing power');
    L.forEach((c, i) => { const y = 28 + i * rh, q = S('g', {}); q.append(S('rect', { x: 0, y: y - 11, width: W, height: rh, fill: 'transparent' }), T(x0 - 8, y + 4, ph && c.n.length > 13 ? c.n.replace('United Kingdom', 'UK').replace('United States', 'US') : c.n, { s: 12, a: 'end', w: ['China', 'Germany', 'United States'].includes(c.n) ? 700 : 400 }));
      hot(q, () => { const a = c.rows[0], b = c.rows.at(-1); ch.say(`<b>${c.n}</b>: ${c.rows.length} lines, median $${fmt(c.med)} million a kilometre. Cheapest: ${a[2]} at ${fmt(a[0])}. Dearest: ${b[2]} at ${fmt(b[0])}.${src(c.src)}`); }); g.append(q);
      c.rows.forEach((r) => g.append(hot(S('circle', { cx: x(r[0]), cy: y, r: Math.max(2.4, Math.min(6, Math.sqrt(r[1]))), fill: BLUE, 'fill-opacity': c.rows.length > 60 ? 0.13 : 0.3 }), () => ch.say(`<b>${r[2]}</b> (${c.n}${years(r[3], r[4])}): ${fmt(r[1], 1)} km at $${fmt(r[0])} million a kilometre.${src(c.src)}`))));
      g.append(S('line', { x1: x(c.med), x2: x(c.med), y1: y - 9, y2: y + 9, stroke: WARM, 'stroke-width': 3 }), T(x1 + 8, y + 4, fmt(c.med), { s: 12, c: WARM, w: 600 })); });
    g.append(T(x1 + 8, 12, 'median', { s: 11, c: WARM })); return g; });
  ch.say('Each dot is a line or a phase, its size grows with length. Point at or tap a dot or a country.');
}

// 8 ---- the bill of a twin tunnel, after the HS2 cost guide
export function hs2Bill(R, km, type, factor = 1) { const L = km * 1000, wk = L / R.adv + L / R.clear, shafts = Math.floor((km - 0.001) / R.shaft_km);
  const p = [['Two machines', 2 * R.tbm[type] * factor, WARM], ['Site plant, power, muck handling', R.fixed[type], '#8fa9d8'], ['Site staff and running, ' + fmt(wk) + ' weeks', wk * R.week, BLUE], ['Digging, lining, cross passages', L * R.tunnel[type], INK], ['Taking the spoil away', L * R.dispose, TEAL], ['Portals and shafts', 2 * R.portal + shafts * R.shaft, GOLD], ['Lighting, drainage, ventilation', L * R.me, '#8a93a6']]; return { p, sum: p.reduce((a, b) => a + b[1], 0), wk }; }
async function bill(root) {
  const { ctrl, stage } = frame(root, 'model'), d = await data(); let km = 7, type = 'slurry', f = 1;
  ctrl.append(row(h('span', { class: 'bx-lbl' }, 'Machine'), seg([['slurry', 'Slurry'], ['epb', 'Earth pressure']], type, (v) => { type = v; up(); })), row(param('Tunnel length', 3, 15, km, 0.5, (v) => fmt(v, 1) + ' km', (v) => { km = v; up(); }), param('Machine price', 0, 3, f, 0.1, (v) => '× ' + fmt(v, 1), (v) => { f = v; up(); })));
  const ch = sheet(stage, (W, ph) => { const B = hs2Bill(d.hs2, km, type, f), rh = ph ? 40 : 31, x0 = ph ? 4 : 238, x1 = W - 92, H = B.p.length * rh + 14, g = svgBox(W, H, 'Cost of a twin tunnel by item'), x = scale([0, Math.max(...B.p.map((q) => q[1]))], [x0, x1]);
    B.p.forEach(([n, v, c], i) => { const y = 8 + i * rh, by = ph ? y + 16 : y; g.append(ph ? T(x0, y + 11, n, { s: 12 }) : T(x0 - 10, y + 15, n, { s: 12.5, a: 'end' }), S('rect', { x: x0, y: by, width: Math.max(1, x(v) - x0), height: ph ? 16 : 21, fill: c, rx: 2 }), T(x(v) + 6, by + (ph ? 12 : 15), `£${fmt(v)}m, ${fmt(100 * v / B.sum, 0)} %`, { s: 12, w: i ? 400 : 700 })); }); return g; });
  const up = () => { ch.go(); const B = hs2Bill(d.hs2, km, type, f); ch.say(`<b>£${fmt(B.sum)} million</b> for ${fmt(km, 1)} km of twin tunnel, or £${fmt((B.sum - B.p[6][1]) / km / 2, 1)} million per kilometre of single tube without the fitted-out systems. The two machines are <b>${fmt(100 * B.p[0][1] / B.sum, 1)} %</b> of the bill. One week costs £1.1 million in site running alone.${src(['hs2-guide', 'est-biz'])}`); }; up();
}

// 9 ---- machine against drill and blast
export function drive(q) { const wkT = q.L * 1000 / q.advT, wkB = q.L * 1000 / q.advB; return { T: q.P * (1 - q.res / 100) + q.fixT + wkT * q.week + q.L * 1000 * q.mT / 1e6, B: q.fixB + wkB * q.week * 0.6 + q.L * 1000 * q.mB / 1e6, wkT, wkB }; }
export function breakEven(q) { const a = drive({ ...q, L: 0 }), b = drive({ ...q, L: 1 }), sT = b.T - a.T, sB = b.B - a.B; return sB > sT ? Math.max(0, (a.T - a.B) / (sB - sT)) : Infinity; }
async function driveFig(root) {
  const { ctrl, stage } = frame(root, 'model'); await data(); const Q0 = { L: 8, P: 16, res: 0, fixT: 22.5, week: 0.55, advT: 80, mT: 14750, fixB: 4, advB: 40, mB: 19000 }; let q = { ...Q0 };
  const ps = [param('Tunnel length', 1, 20, q.L, 0.5, (v) => fmt(v, 1) + ' km', (v) => { q.L = v; up(); }), param('Price of the machine', 5, 60, q.P, 1, (v) => '£' + v + 'm', (v) => { q.P = v; up(); }), param('Sold back for', 0, 50, q.res, 5, (v) => v + ' %', (v) => { q.res = v; up(); }), param('Machine advance', 20, 200, q.advT, 5, (v) => v + ' m/week', (v) => { q.advT = v; up(); }), param('Blasting advance', 15, 100, q.advB, 5, (v) => v + ' m/week', (v) => { q.advB = v; up(); }), param('Blasting, per metre', 10000, 30000, q.mB, 500, (v) => '£' + fmt(v), (v) => { q.mB = v; up(); })], ks = ['L', 'P', 'res', 'advT', 'advB', 'mB'];
  const set = (o) => { q = { ...Q0, ...o }; ks.forEach((k, i) => ps[i].set(q[k])); up(); };
  ctrl.append(row(...ps.slice(0, 3)), row(...ps.slice(3)), h('div', { class: 'tb-pre' }, h('span', { class: 'bx-lbl' }, 'Try'), h('button', { type: 'button', class: 'bx-chip', onclick: () => set({}) }, 'Start values'), h('button', { type: 'button', class: 'bx-chip', onclick: () => set({ advT: 30 }) }, 'Machine in bad rock'), h('button', { type: 'button', class: 'bx-chip', onclick: () => set({ advB: 80 }) }, 'Blast from two faces'), h('button', { type: 'button', class: 'bx-chip', onclick: () => set({ P: 8, res: 25 }) }, 'Half-price machine')));
  const ch = sheet(stage, (W, ph) => { const H = ph ? 300 : 340, x0 = 48, x1 = W - (ph ? 24 : 120), y0 = 30, y1 = H - 44, top = Math.max(drive({ ...q, L: 20 }).T, drive({ ...q, L: 20 }).B) * 1.04, g = svgBox(W, H, 'Cost of one tube against its length'), x = scale([0, 20], [x0, x1]), y = scale([0, top], [y1, y0]);
    axisY(g, y, ticks(0, top, 5), x0, x1, (v) => '£' + fmt(v) + 'm'); axisX(g, x, [0, 5, 10, 15, 20], y0, y1, (v) => v + ' km', 'length of one tube'); const a = drive({ ...q, L: 0 }), b = drive({ ...q, L: 20 }), be = breakEven(q);
    g.append(S('line', { x1: x(0), y1: y(a.B), x2: x(20), y2: y(b.B), stroke: WARM, 'stroke-width': 2.6 }), S('line', { x1: x(0), y1: y(a.T), x2: x(20), y2: y(b.T), stroke: BLUE, 'stroke-width': 2.6 }));
    const lb = spread([{ t: 'Drill and blast', c: WARM, y: y(b.B) + 4 }, { t: 'Boring machine', c: BLUE, y: y(b.T) + 4 }], 18, y0 + 4, y1); lb.forEach((l) => ph ? g.append(T(x0 + 8, y0 + 12 + (l.c === BLUE ? 16 : 0), l.t, { s: 12, c: l.c, w: 600, cls: 'tb-t tb-halo' })) : g.append(T(x1 + 8, l.y, l.t, { s: 12.5, c: l.c, w: 600 })));
    if (be < 20) g.append(S('line', { x1: x(be), x2: x(be), y1: y(drive({ ...q, L: be }).T), y2: y1, stroke: INK, 'stroke-dasharray': '3 3' }), S('circle', { cx: x(be), cy: y(drive({ ...q, L: be }).T), r: 5, fill: '#fff', stroke: INK, 'stroke-width': 2 }), T(x(be) + (be > 13 ? -8 : 8), y1 - 8, 'equal at ' + fmt(be, 1) + ' km', { s: 12, w: 600, a: be > 13 ? 'end' : 'start', cls: 'tb-t tb-halo' }));
    const now = drive(q); g.append(S('circle', { cx: x(q.L), cy: y(now.T), r: 5, fill: BLUE }), S('circle', { cx: x(q.L), cy: y(now.B), r: 5, fill: WARM })); return g; });
  const up = () => { ch.go(); const n = drive(q), be = breakEven(q); ch.say(`At ${fmt(q.L, 1)} km: <b>machine £${fmt(n.T)} million</b> in ${fmt(n.wkT / 52, 1)} years of digging, <b>drill and blast £${fmt(n.B)} million</b> in ${fmt(n.wkB / 52, 1)} years. ${be < 60 ? `The two cost the same at <b>${fmt(be, 1)} km</b>.` : 'With these values the machine never catches up.'}${src(['hs2-guide', 'est-biz'])}`); }; up();
}

// 10 ---- the money in one machine order, seen by the maker
export function cash({ dep, ret, buy, cost }) { // price = 100; order at 0, accepted in the factory at 12, on site at 16, digging 16 to 40, bought back at 40, resold at 50
  const out = []; let c = 0; for (let m = 0; m <= 54; m++) { if (m === 0) c += dep; if (m > 0 && m <= 12) { c -= cost / 12 * (0.45 + 1.1 * m / 13); if ([4, 8, 12].includes(m)) c += (100 - dep - ret) / 3; } if (m === 18) c += ret; if (m > 18 && m <= 40) c += 0.15; if (m === 40) c -= buy; if (m > 40 && m <= 48) c -= buy * 0.6 / 8; if (m === 50) c += buy ? buy * 1.8 : 0; out.push([m, c]); } return out; }
async function cashFig(root) {
  const { ctrl, stage } = frame(root, 'model'); await data(); const q = { dep: 30, ret: 10, buy: 20, cost: 94 };
  ctrl.append(row(param('Paid with the order', 0, 60, q.dep, 5, (v) => v + ' %', (v) => { q.dep = v; up(); }), param('Held back until it digs', 0, 30, q.ret, 5, (v) => v + ' %', (v) => { q.ret = v; up(); }), param('Buy-back price', 0, 40, q.buy, 5, (v) => v + ' %', (v) => { q.buy = v; up(); })));
  const ch = sheet(stage, (W, ph) => { const D = cash(q), H = ph ? 330 : 360, x0 = 46, x1 = W - 16, y0 = 40, y1 = H - 58, lo = Math.min(-20, ...D.map((r) => r[1])), hi = Math.max(50, ...D.map((r) => r[1])), g = svgBox(W, H, 'Cash of the maker over the life of one order'), x = scale([0, 54], [x0, x1]), y = scale([lo * 1.1, hi * 1.08], [y1, y0]);
    axisY(g, y, ticks(lo, hi, 6), x0, x1, (v) => fmt(v), ph ? '' : 'cash in hand, price of the machine = 100'); axisX(g, x, [0, 12, 24, 36, 48], y0, y1, (v) => v, 'months after the order');
    const st = []; D.forEach((r, i) => { if (i) st.push([x(r[0]), y(D[i - 1][1])]); st.push([x(r[0]), y(r[1])]); }); const z = y(0), id = 'tz' + Math.random().toString(36).slice(2, 7);
    g.append(S('clipPath', { id: id + 'a' }, S('rect', { x: x0, y: 0, width: x1, height: z })), S('clipPath', { id: id + 'b' }, S('rect', { x: x0, y: z, width: x1, height: H })));
    const ar = path([[x(0), z], ...st, [x(54), z]]); g.append(S('path', { d: ar, fill: TEAL, opacity: 0.22, 'clip-path': `url(#${id}a)` }), S('path', { d: ar, fill: WARM, opacity: 0.3, 'clip-path': `url(#${id}b)` }), S('line', { x1: x0, x2: x1, y1: z, y2: z, stroke: INK }), S('path', { d: path(st), fill: 'none', stroke: INK, 'stroke-width': 2 }));
    [[0, 12, ph ? 'build' : 'design and build'], [12, 16, ph ? '' : 'ship'], [16, 40, ph ? 'dig' : 'dig, with parts and service'], [40, 50, ph ? 'rebuild' : 'buy back, rebuild']].forEach(([a, b, t], i) => { g.append(S('rect', { x: x(a), y: 10, width: x(b) - x(a) - 2, height: 18, fill: ['#e8eefb', '#eef1f6', '#e6f2f0', '#f8ece6'][i], rx: 2 }), T((x(a) + x(b)) / 2, 23, t, { s: 11, a: 'middle' })); }); return g; });
  const up = () => { ch.go(); const D = cash(q), lo = (a) => a.reduce((p, r) => r[1] < p[1] ? r : p), m = lo(D.slice(0, 40)), b = lo(D.slice(40)), neg = D.slice(0, 40).filter((r) => r[1] < 0).length; ch.say(`${m[1] < 0 ? `Up to the end of the drive the maker is out of pocket for <b>${neg} months</b>, at worst by <b>${fmt(-m[1])} %</b> of the price in month ${m[0]}.` : 'The customers pay ahead of the work at every moment: the maker never needs its own money while it builds.'}${q.buy && b[1] < 0 ? ` After the buy-back the gap reaches <b>${fmt(-b[1])} %</b>, until the machine is sold again.` : ''} At the end it has earned <b>${fmt(D.at(-1)[1])} %</b> of the price${q.buy ? ', the second life of the machine included' : ''}.${src(['est-biz', 'hk-ar24'])}`); }; up();
}

// 11 ---- the Indian machines, drawn to one scale
async function india(root) {
  const { ctrl, stage } = frame(root, 'chart'), d = await data(), MK = { hk: [BLUE, 'Herrenknecht'], terratec: [TEAL, 'Terratec'], cn: [WARM, 'Chinese maker'], robbins: [INK, 'Robbins'] }; let cur = 'Delhi Airport Express';
  ctrl.remove(); stage.append(key(Object.values(MK)));
  const say = (r) => { cur = r.n; ch.say(`<b>${r.n}</b>: ${r.k} ${r.k > 1 ? 'machines' : 'machine'} of ${fmt(r.d, r.d % 1 && (r.d * 10) % 1 ? 2 : 1)} m, ${MK[r.mk][1]}. ${r.where}. One face covers ${fmt(Math.PI * r.d ** 2 / 4)} m².${src(r.src)}`); };
  const ch = sheet(stage, (W, ph) => { const L = [...d.india].sort((a, b) => a.y - b.y), k = ph ? 4.1 : 5.4, col = ph ? 1 : 2, cw = W / col, rh = ph ? 106 : 128, rows = Math.ceil(L.length / col), g = svgBox(W, rows * rh + 6, 'Tunnel boring machines in Indian projects, faces to scale');
    L.forEach((r, i) => { const cx = (i % col) * cw, cy = Math.floor(i / col) * rh, q = S('g', {}); q.append(S('rect', { x: cx + 2, y: cy + 2, width: cw - 6, height: rh - 5, fill: '#fff', stroke: RULE, rx: 4 }), T(cx + 12, cy + 20, r.n, { s: 12.5, w: 600 }), T(cx + cw - 14, cy + 20, r.y, { s: 11.5, a: 'end', c: MUTED }));
      const R = r.d / 2 * k; let px = cx + 14 + R; for (let j = 0; j < r.k; j++) { const y = cy + rh - 12 - R; q.append(S('circle', { cx: px, cy: y, r: R, fill: MK[r.mk][0], 'fill-opacity': 0.14, stroke: MK[r.mk][0], 'stroke-width': 1.8 })); for (let a = 0; a < 6; a++) q.append(S('line', { x1: px, y1: y, x2: px + R * Math.cos(a * Math.PI / 3), y2: y + R * Math.sin(a * Math.PI / 3), stroke: MK[r.mk][0], 'stroke-width': 1.1 })); px += Math.min(2 * R + 8, (cw - 90 - 2 * R) / Math.max(1, r.k - 1)); }
      q.append(T(cx + cw - 14, cy + rh - 18, fmt(r.d, 1) + ' m', { s: 13, a: 'end', w: 600, c: MK[r.mk][0], cls: 'tb-t tb-halo' })); hot(q, () => say(r)); g.append(q); }); return g; });
  say(d.india.find((r) => r.n === cur));
}

// 12 ---- a timeline of the trade
async function timeline(root) {
  const { ctrl, stage } = frame(root, 'chart'), d = await data(), C = { tech: [MUTED, 'Before the industry'], west: [BLUE, 'Europe and America'], japan: [TEAL, 'Japan'], china: [WARM, 'China'] }, off = new Set();
  ctrl.append(row(...Object.entries(C).filter(([k]) => k !== 'tech').map(([k, [, n]]) => chip(n, true, (v) => { v ? off.delete(k) : off.add(k); ch.go(); }))));
  const wrap = (t, n) => { const o = ['']; t.split(' ').forEach((w) => { if ((o.at(-1) + ' ' + w).length > n) o.push(w); else o[o.length - 1] = (o.at(-1) + ' ' + w).trim(); }); return o; };
  const ch = sheet(stage, (W, ph) => { const n = Math.floor((W - 96) / 6.7), L = d.timeline.filter((r) => !off.has(r.g)).map((r) => ({ ...r, l: wrap(r.t, n) })); let y = 18; L.forEach((r) => { r.py = y; y += r.l.length * 16 + (ph ? 12 : 11); }); const g = svgBox(W, y, 'History of the business in tunnel boring machines');
    g.append(S('line', { x1: 66, x2: 66, y1: 10, y2: y - 12, stroke: RULE, 'stroke-width': 3 })); L.forEach((r) => { const q = S('g', {}); q.append(S('rect', { x: 0, y: r.py - 12, width: W, height: r.l.length * 16 + 8, fill: 'transparent' }), T(50, r.py + 4, r.y, { s: 12.5, a: 'end', w: 700, c: C[r.g][0] }), S('circle', { cx: 66, cy: r.py, r: 5.5, fill: C[r.g][0], stroke: '#fff', 'stroke-width': 2 })); r.l.forEach((t, i) => q.append(T(82, r.py + 4 + i * 16, t, { s: 13 }))); hot(q, () => ch.say(`<b>${r.y}</b> ${r.t}.${src(r.src)}`)); g.append(q); }); return g; });
  ch.say('Point at or tap an entry for its source.');
}

// 13 ---- how the estimates of large tunnel projects grew
async function slips(root) {
  const { ctrl, stage } = frame(root, 'chart'), d = await data(); ctrl.remove(); const C = [WARM, BLUE, TEAL, GOLD];
  const val = (r, v) => r.cur === '×' ? '× ' + v : (r.cur.startsWith('A$') ? 'A$' : r.cur[0]) + v + 'bn';
  const ch = sheet(stage, (W, ph) => { const rh = 84, x0 = 16, x1 = W - (ph ? 66 : 40), H = d.slips.length * rh + 34, g = svgBox(W, H, 'Growth of cost estimates of tunnel projects'), x = scale([1, 12], [x0, x1], true);
    axisX(g, x, [1, 2, 3, 5, 10], 6, H - 30, (v) => '× ' + v); d.slips.forEach((r, i) => { const y = 46 + i * rh, b = r.pts[0][1], q = S('g', {}); q.append(S('rect', { x: 0, y: y - 36, width: W, height: rh - 4, fill: 'transparent' }), T(x0, y - 18, r.n, { s: 13, w: 600, cls: 'tb-t tb-halo' }), S('line', { x1: x(1), x2: x(r.pts.at(-1)[1] / b), y1: y, y2: y, stroke: C[i], 'stroke-width': 5, opacity: 0.35 }));
      let last = -99; r.pts.forEach(([l, v], j) => { const px = x(v / b), t = [l, val(r, v)], w = Math.max(...t.map((s) => s.length)) * 6.2, a = px + w > W - 4 ? 'end' : 'start', lx = a === 'end' ? px + 6 : Math.max(px - 4, last + 8); q.append(S('circle', { cx: px, cy: y, r: 6, fill: j === r.pts.length - 1 ? C[i] : '#fff', stroke: C[i], 'stroke-width': 2 })); t.forEach((s, k) => q.append(T(lx, y + 20 + k * 13, s, { s: 11, a, c: k ? INK : MUTED, w: k ? 600 : 400, cls: 'tb-t tb-halo' }))); last = a === 'end' ? lx : lx + w; });
      hot(q, () => ch.say(`<b>${r.n}</b>: ${r.pts.map(([l, v]) => `${l} ${val(r, v)}`).join(', ')}. Opening: ${r.open}. ${r.why}.${src(r.src)}`)); g.append(q); }); return g; });
  ch.say('First dot: the first estimate, set to 1. Point at or tap a project for the reasons.');
}

// 14 ---- what India imports under the customs code of tunnelling machines
async function imports(root) {
  const { ctrl, stage } = frame(root, 'chart'), d = await data(), C = [['156', 'China', WARM], ['276', 'Germany', BLUE], ['842', 'United States', INK], ['702', 'Singapore', GOLD], ['246', 'Finland', TEAL], ['x', 'Others', '#c3cad6']]; ctrl.remove(); stage.append(key(C.map((c) => [c[2], c[1]])));
  const ch = sheet(stage, (W, ph) => { const ys = Object.keys(d.trade.india), H = ph ? 280 : 310, x0 = 44, x1 = W - 8, y0 = 28, y1 = H - 28, g = svgBox(W, H, 'Indian imports of tunnelling machinery'), y = scale([0, 240], [y1, y0]), bw = (x1 - x0) / ys.length; axisY(g, y, [0, 50, 100, 150, 200], x0, x1, (v) => '$' + v + 'm');
    ys.forEach((k, i) => { const o = d.trade.india[k], q = S('g', {}); q.append(S('rect', { x: x0 + i * bw, y: y0, width: bw, height: y1 - y0, fill: 'transparent' })); let a = 0, rest = o[0]; C.forEach(([c, , col]) => { const v = c === 'x' ? Math.max(0, rest) : (o[c] || 0); rest -= v; if (v > 0.4) q.append(S('rect', { x: x0 + i * bw + 3, y: y(a + v), width: bw - 6, height: y(a) - y(a + v), fill: col })); a += v; }); q.append(T(x0 + (i + 0.5) * bw, y1 + 17, ph ? "'" + k.slice(2) : k, { s: 11, a: 'middle', c: MUTED }), T(x0 + (i + 0.5) * bw, y(a) - 5, fmt(o[0]), { s: 11, a: 'middle' }));
      hot(q, () => ch.say(`<b>${k}</b>: $${fmt(o[0])} million. ${C.slice(0, 5).filter(([c]) => o[c] >= 0.1).map(([c, n]) => `${n} ${fmt(o[c], 1)}`).join(', ')}.${src(['comtrade'])}`)); g.append(q); }); return g; });
  ch.say('Point at or tap a year. The code also holds coal cutters, so the bars are an upper bound for tunnel machines.');
}

export const FIG = { makers, revenue, output, flows, price, records, kmcost, bill, drive: driveFig, cash: cashFig, india, imports, timeline, slips };
