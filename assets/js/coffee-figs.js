// Interactive figures of the coffee long read (/blog/2026/coffee/). Each <figure data-cf="..."> is filled when it
// scrolls near the viewport. Data: assets/coffee-article/coffee.json (bin/coffee_article/build.py: FAOSTAT production
// and trade of green coffee, IMF prices via FRED), the food article's world.json for the map, mol.json for the 3D
// figures (coffee-mol3d.js). Everything else (caffeine kinetics, brewing chart, roast chemistry) is computed here from
// the constants named in the comments. Nothing is loaded from outside the site.
import { figPocket, figShelf } from './coffee-mol3d.js';

const NS = 'http://www.w3.org/2000/svg';
const INK = '#04204B', BLUE = '#0b4fc0', WARM = '#b4552f', TEAL = '#138374', MUTED = '#6b7280', RULE = '#e3e8f0', GOLD = '#c99a1e';
const BROWN = ['#f3e9da', '#e3c9a2', '#c8a165', '#a87a44', '#8b5a2b', '#64391b', '#3d2210'];
const REDUCED = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const BASE = (document.querySelector('script[src*="coffee-figs.js"]')?.src || '').replace(/js\/coffee-figs\.js.*$/, '') + 'coffee-article/';
const FOOD = BASE.replace('coffee-article/', 'food-article/');

function h(tag, attrs, ...kids) {
  const svg = tag.startsWith('svg:');
  const e = svg ? document.createElementNS(NS, tag.slice(4)) : document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v == null || v === false) continue;
    if (k === 'class') e.setAttribute('class', v);
    else if (k === 'style') e.style.cssText = v;
    else if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
    else e.setAttribute(k, v === true ? '' : v);
  }
  for (const c of kids.flat()) if (c != null && c !== false) e.append(c.nodeType ? c : document.createTextNode(c));
  return e;
}
const S = (tag, attrs, ...kids) => h('svg:' + tag, attrs, ...kids);
const T = (x, y, txt, o = {}) => S('text', { x, y, 'font-size': o.s || 12, fill: o.c || INK, 'text-anchor': o.a || 'start', 'font-weight': o.w || 400, class: o.cls || 'cf-t' }, txt);
const fmt = (v, d = 0) => v == null || isNaN(v) ? '–' : v.toLocaleString('en-GB', { maximumFractionDigits: d, minimumFractionDigits: d });
const kt = (t) => fmt(t / 1000) + ' kt';

function frame(root, kind) {
  root.classList.add('concept', 'bx', 'cf');
  const title = root.dataset.title, cap = root.dataset.caption;
  root.innerHTML = '';
  const ctrl = h('div', { class: 'bx-ctrl' }), stage = h('div', { class: 'bx-stage' }), legend = h('div', { class: 'bx-legend' });
  const hd = h('header', {}, h('span', { class: 'concept-kind' }, kind), h('span', { class: 'concept-title' }));
  hd.lastChild.innerHTML = title || '';
  root.append(hd, ctrl, stage, legend);
  if (cap) { const fc = h('figcaption'); fc.innerHTML = cap; root.append(fc); }
  return { ctrl, stage, legend };
}
const setSeg = (wrap, v) => [...wrap.children].forEach((b) => { b.classList.toggle('on', b.dataset.v === v); b.setAttribute('aria-pressed', b.dataset.v === v ? 'true' : 'false'); });
function seg(options, current, onPick) {
  const wrap = h('span', { class: 'bx-seg' });
  for (const [v, label] of options) wrap.append(h('button', { type: 'button', class: v === current ? 'on' : '', 'data-v': v, 'aria-pressed': v === current ? 'true' : 'false', onclick: () => { setSeg(wrap, v); onPick(v); } }, label));
  return wrap;
}
const chip = (label, on, fn) => { const b = h('button', { type: 'button', class: 'bx-chip' + (on ? ' on' : ''), 'aria-pressed': on ? 'true' : 'false', onclick: () => { const v = !b.classList.contains('on'); b.classList.toggle('on', v); b.setAttribute('aria-pressed', v); fn(v); } }, label); return b; };
const slider = (min, max, value, step, fn, label) => { const r = h('input', { type: 'range', class: 'bx-range', min, max, step: step || 'any', value, 'aria-label': label || 'value' }); r.addEventListener('input', () => fn(+r.value)); return r; };
const lbl = (t) => h('span', { class: 'bx-lbl' }, t);
const UI = { h, seg, chip, slider, lbl };

// one tooltip for the page
let TIP = null;
function tip(ev, html) {
  if (!TIP) { TIP = h('div', { class: 'bx-tip', role: 'tooltip' }); document.body.append(TIP); }
  if (!html) { TIP.hidden = true; return; }
  TIP.hidden = false; TIP.innerHTML = html;
  const x = Math.min(window.innerWidth - TIP.offsetWidth - 10, ev.clientX + 14), y = Math.min(window.innerHeight - TIP.offsetHeight - 10, ev.clientY + 14);
  TIP.style.left = x + 'px'; TIP.style.top = y + 'px';
}

const cache = {};
const load = (url) => (cache[url] ||= fetch(url).then((r) => { if (!r.ok) throw new Error(url + ' ' + r.status); return r.json(); }));
const data = () => load(BASE + 'coffee.json');
const world = () => load(FOOD + 'world.json');

// ================================================================================================ 1. the bean belt map
async function figBelt(root) {
  const { ctrl, stage, legend } = frame(root, 'map');
  const [D, W] = await Promise.all([data(), world()]);
  const prod = Object.fromEntries(D.snap.map((s) => [s.m, s]));
  const tot = D.world.p[D.years.indexOf(D.year)];
  const st = { mode: 'prod' };
  const svg = S('svg', { viewBox: `0 0 ${W.w} ${W.h}`, class: 'cf-map', role: 'img', 'aria-label': 'World map of coffee production in 2023' });
  stage.append(svg);
  const bins = { prod: [1e3, 1e4, 5e4, 2e5, 6e5, 2e6], yld: [0.3, 0.5, 0.7, 1.0, 1.5, 2.5] };
  const col = (v, b) => BROWN[b.filter((x) => v >= x).length];
  const L = D.geo.lat;
  svg.append(S('path', { d: W.o, fill: '#f8fafc', stroke: 'none' }));
  svg.append(S('rect', { x: 0, y: L['23.44'], width: W.w, height: L['-23.44'] - L['23.44'], fill: '#f6efe4' }));
  const g = S('g'); svg.append(g);
  const paths = {};
  for (const [m, c] of Object.entries(W.c)) {
    const p = S('path', { d: c.d, stroke: '#fff', 'stroke-width': 0.4, class: 'cf-ctry' });
    p.addEventListener('mousemove', (ev) => {
      const s = prod[m];
      if (!s) return tip(ev, `<b>${c.n}</b><br>no coffee in FAOSTAT`);
      tip(ev, `<b>${s.n}</b><table><tr><td>green coffee ${D.year}</td><td>${kt(s.t)}</td></tr><tr><td>share of world</td><td>${fmt(s.t / tot * 100, 1)} %</td></tr><tr><td>area harvested</td><td>${s.a ? fmt(s.a / 1000) + ' kha' : '–'}</td></tr><tr><td>yield</td><td>${s.a ? fmt(s.t / s.a, 2) + ' t/ha' : '–'}</td></tr></table>`);
    });
    p.addEventListener('mouseleave', (ev) => tip(ev, null));
    g.append(p); paths[m] = p;
  }
  for (const [k, lab] of [['23.44', 'Tropic of Cancer'], ['-23.44', 'Tropic of Capricorn']]) {
    svg.append(S('line', { x1: 0, x2: W.w, y1: L[k], y2: L[k], stroke: WARM, 'stroke-width': 0.8, 'stroke-dasharray': '4 4', opacity: 0.7 }));
    svg.append(T(8, L[k] - 4, lab, { s: 10, c: WARM }));
  }
  const paint = () => {
    for (const [m, p] of Object.entries(paths)) {
      const s = prod[m];
      const v = !s ? null : st.mode === 'prod' ? s.t : s.a && s.t > 5000 ? s.t / s.a : null;
      p.setAttribute('fill', v == null ? '#e9ecf1' : col(v, bins[st.mode]));
    }
    key.innerHTML = '';
    const b = bins[st.mode];
    key.append(lbl(st.mode === 'prod' ? 'tonnes of green coffee' : 'yield, t per hectare'));
    b.forEach((x, i) => key.append(h('span', { class: 'cf-sw' }, h('i', { style: `background:${BROWN[i + 1]}` }), (st.mode === 'prod' ? (x >= 1e6 ? fmt(x / 1e6) + ' Mt' : fmt(x / 1e3) + ' kt') : fmt(x, 1)) + '+')));
  };
  const key = h('div', { class: 'cf-key' }); legend.append(key);
  ctrl.append(lbl('show'), seg([['prod', 'production'], ['yld', 'yield per hectare']], 'prod', (v) => { st.mode = v; paint(); }));
  // top producers as bars below the map
  const bars = h('div', { class: 'cf-bars' });
  D.snap.slice(0, 12).forEach((s, i) => bars.append(h('div', { class: 'cf-bar' }, h('span', { class: 'n' }, `${i + 1}. ${s.n}`), h('span', { class: 'b' }, h('i', { style: `width:${s.t / D.snap[0].t * 100}%` })), h('span', { class: 'v' }, `${fmt(s.t / 1000)} kt · ${fmt(s.t / tot * 100, 1)} %`))));
  stage.append(bars);
  paint();
}

// ================================================================================================ 2. production since 1961
async function figGrowth(root) {
  const { ctrl, stage, legend } = frame(root, 'chart');
  const D = await data();
  const TOP = [['76', WARM], ['704', TEAL], ['360', GOLD], ['170', BLUE], ['231', '#6a47c2'], ['800', '#8a9a5b']];
  const yrs = D.years.filter((y) => y <= D.year);
  const series = TOP.map(([m, c]) => ({ m, c, n: D.countries[m].n, v: yrs.map((y) => D.countries[m].p[y] || 0) }));
  const wv = yrs.map((y) => D.world.p[D.years.indexOf(y)]);
  const rest = wv.map((w, i) => w - series.reduce((a, s) => a + s.v[i], 0));
  series.push({ m: 'rest', c: '#c9d0dc', n: 'all others', v: rest });
  const st = { share: false };
  const Wd = 900, Hd = 360, P = { l: 52, r: 120, t: 14, b: 30 };
  const svg = S('svg', { viewBox: `0 0 ${Wd} ${Hd}`, class: 'cf-svg' }); stage.append(svg);
  const read = h('div', { class: 'cf-read' }); legend.append(read);
  const x = (i) => P.l + (i / (yrs.length - 1)) * (Wd - P.l - P.r);
  function draw(hi = yrs.length - 1) {
    svg.innerHTML = '';
    const tot = (i) => st.share ? wv[i] : 1;
    const ymax = st.share ? 1 : 12e6;
    const y = (v) => Hd - P.b - (v / ymax) * (Hd - P.t - P.b);
    for (let k = 0; k <= 4; k++) {
      const v = (ymax / 4) * k;
      svg.append(S('line', { x1: P.l, x2: Wd - P.r, y1: y(v), y2: y(v), stroke: RULE }));
      svg.append(T(P.l - 6, y(v) + 4, st.share ? fmt(v * 100) + ' %' : fmt(v / 1e6) + ' Mt', { s: 11, a: 'end', c: MUTED }));
    }
    for (let yy = 1965; yy <= 2020; yy += 10) svg.append(T(x(yy - yrs[0]), Hd - 10, yy, { s: 11, a: 'middle', c: MUTED }));
    let base = yrs.map(() => 0);
    for (const s of [...series].reverse()) {
      const top = base.map((b, i) => b + s.v[i] / tot(i));
      const d = 'M' + top.map((v, i) => `${x(i)},${y(v)}`).join('L') + 'L' + base.map((v, i) => `${x(i)},${y(v)}`).reverse().join('L') + 'Z';
      svg.append(S('path', { d, fill: s.c, opacity: s.m === 'rest' ? 0.7 : 0.88 }));
      const i = yrs.length - 1, mid = (top[i] + base[i]) / 2;
      if (top[i] - base[i] > (st.share ? 0.025 : 0.3e6)) svg.append(T(Wd - P.r + 6, y(mid) + 4, s.n, { s: 11, c: s.m === 'rest' ? MUTED : s.c, w: 600 }));
      base = top;
    }
    svg.append(S('line', { x1: x(hi), x2: x(hi), y1: P.t, y2: Hd - P.b, stroke: INK, 'stroke-width': 1, 'stroke-dasharray': '3 3' }));
    const rows = series.map((s) => `<span><i style="background:${s.c}"></i>${s.n} <b>${fmt(s.v[hi] / 1e6, 2)} Mt</b> (${fmt(s.v[hi] / wv[hi] * 100)} %)</span>`).join('');
    read.innerHTML = `<b>${yrs[hi]}</b>: world ${fmt(wv[hi] / 1e6, 2)} Mt. ${rows}`;
  }
  svg.addEventListener('mousemove', (ev) => { const r = svg.getBoundingClientRect(); const px = (ev.clientX - r.left) / r.width * Wd; const i = Math.max(0, Math.min(yrs.length - 1, Math.round((px - P.l) / (Wd - P.l - P.r) * (yrs.length - 1)))); draw(i); });
  svg.addEventListener('mouseleave', () => draw());
  ctrl.append(lbl('scale'), seg([['t', 'tonnes'], ['s', 'share of world']], 't', (v) => { st.share = v === 's'; draw(); }));
  draw();
}

// ================================================================================================ 3. the spread of coffee
async function figSpread(root) {
  const { ctrl, stage, legend } = frame(root, 'map');
  const [D, W] = await Promise.all([data(), world()]);
  const pts = D.geo.spread.map((p) => ({ ...p, yr: p.y === 'origin' ? 1400 : p.y === '1500s' ? 1505 : +p.y }));
  // the chains of transmission (who got the plant from whom)
  const LINKS = [[0, 1], [1, 2], [1, 3], [3, 4], [4, 5], [5, 6], [4, 7], [1, 8], [8, 9], [9, 10], [10, 11], [11, 12], [10, 13], [13, 14], [12, 15], [9, 16], [14, 17], [11, 18]];
  const svg = S('svg', { viewBox: `0 0 ${W.w} ${W.h}`, class: 'cf-map' }); stage.append(svg);
  svg.append(S('path', { d: W.o, fill: '#f8fafc' }));
  for (const c of Object.values(W.c)) svg.append(S('path', { d: c.d, fill: '#e6e9ef', stroke: '#fff', 'stroke-width': 0.4 }));
  const gl = S('g'), gp = S('g'); svg.append(gl, gp);
  const read = h('div', { class: 'cf-read' }); legend.append(read);
  const st = { yr: 1400, playing: !REDUCED };
  const yo = h('span', { class: 'bx-yr' });
  const sl = slider(1400, 2000, 1400, 1, (v) => { st.yr = v; st.playing = false; play.textContent = '▶ play'; draw(); }, 'year');
  const play = h('button', { type: 'button', class: 'bx-play', onclick: () => { st.playing = !st.playing; if (st.playing && st.yr >= 2000) st.yr = 1400; play.textContent = st.playing ? '❚❚ pause' : '▶ play'; } }, st.playing ? '❚❚ pause' : '▶ play');
  ctrl.append(play, lbl('year'), sl, yo);
  function arc(a, b) {
    const [x1, y1] = a.p, [x2, y2] = b.p, mx = (x1 + x2) / 2, my = (y1 + y2) / 2, dx = x2 - x1, dy = y2 - y1;
    const k = 0.22; return `M${x1},${y1}Q${mx - dy * k},${my + dx * k} ${x2},${y2}`;
  }
  function draw() {
    gl.innerHTML = ''; gp.innerHTML = '';
    yo.textContent = st.yr <= 1400 ? 'origin' : Math.round(st.yr);
    sl.value = st.yr;
    for (const [a, b] of LINKS) if (pts[b].yr <= st.yr) gl.append(S('path', { d: arc(pts[a], pts[b]), fill: 'none', stroke: WARM, 'stroke-width': 1.4, opacity: 0.75, 'marker-end': 'url(#cfar)' }));
    let last = null;
    pts.forEach((p) => {
      if (p.yr > st.yr) return;
      last = !last || p.yr >= last.yr ? p : last;
      const c = S('circle', { cx: p.p[0], cy: p.p[1], r: 4.2, fill: p.y === 'origin' ? TEAL : WARM, stroke: '#fff', 'stroke-width': 1.2 });
      c.addEventListener('mousemove', (ev) => tip(ev, `<b>${p.n}</b><br>${p.d}`)); c.addEventListener('mouseleave', (ev) => tip(ev, null));
      gp.append(c);
    });
    if (last) { gp.append(T(last.p[0] + 7, last.p[1] - 6, last.n, { s: 12, w: 700, cls: 'cf-t cf-halo' })); read.innerHTML = `<b>${last.y === 'origin' ? 'Origin' : last.y}</b> · ${last.n}: ${last.d}`; }
  }
  svg.prepend(S('defs', {}, S('marker', { id: 'cfar', viewBox: '0 0 10 10', refX: 9, refY: 5, markerWidth: 5, markerHeight: 5, orient: 'auto-start-reverse' }, S('path', { d: 'M0,0L10,5L0,10z', fill: WARM }))));
  let t0 = 0, vis = false;
  new IntersectionObserver((es) => { vis = es[es.length - 1].isIntersecting; }).observe(root);
  function tick(t) { const dt = Math.min(0.1, (t - (t0 || t)) / 1000); t0 = t; if (vis && st.playing) { st.yr += dt * 45; if (st.yr >= 2000) { st.yr = 2000; st.playing = false; play.textContent = '▶ play'; } draw(); } requestAnimationFrame(tick); }
  draw(); requestAnimationFrame(tick);
}

// ================================================================================================ 4. trade flows
async function figFlows(root) {
  const { ctrl, stage, legend } = frame(root, 'map');
  const [D, W] = await Promise.all([data(), world()]);
  const N = D.names, T2 = D.trade;
  const COL = { 76: WARM, 704: TEAL, 170: BLUE, 800: '#8a9a5b', 340: '#6a47c2', 231: GOLD };
  const svg = S('svg', { viewBox: `0 0 ${W.w} ${W.h}`, class: 'cf-map' }); stage.append(svg);
  svg.append(S('path', { d: W.o, fill: '#f8fafc' }));
  const exp = new Set(T2.exp.slice(0, 12).map((e) => e[0]));
  for (const [m, c] of Object.entries(W.c)) svg.append(S('path', { d: c.d, fill: exp.has(m) ? '#efe3d3' : '#e6e9ef', stroke: '#fff', 'stroke-width': 0.4 }));
  const ga = S('g'), gp = S('g'); svg.append(ga, gp);
  for (const p of D.geo.ports) { gp.append(S('circle', { cx: p.p[0], cy: p.p[1], r: 2.6, fill: INK })); gp.append(T(p.p[0] + 4, p.p[1] - 3, p.n, { s: 9, c: INK, cls: 'cf-t cf-halo' })); }
  const read = h('div', { class: 'cf-read' }); legend.append(read);
  const st = { ex: 'all' };
  const A = (m) => W.c[m] ? [W.c[m].x, W.c[m].y] : null;
  function draw() {
    ga.innerHTML = '';
    const fl = T2.flows.filter((f) => st.ex === 'all' || f[0] === st.ex).slice(0, st.ex === 'all' ? 70 : 40);
    const max = T2.flows[0][2];
    for (const f of [...fl].reverse()) {
      const a = A(f[0]), b = A(f[1]); if (!a || !b) continue;
      const dx = b[0] - a[0], dy = b[1] - a[1], mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, k = 0.2;
      const p = S('path', { d: `M${a[0]},${a[1]}Q${mx - dy * k},${my + dx * k} ${b[0]},${b[1]}`, fill: 'none', stroke: COL[f[0]] || '#8a93a6', 'stroke-width': 0.6 + 7 * Math.sqrt(f[2] / max), opacity: 0.55, 'stroke-linecap': 'round', class: 'cf-arc' });
      p.addEventListener('mousemove', (ev) => tip(ev, `<b>${N[f[0]]} → ${N[f[1]]}</b><br>${kt(f[2])} of green coffee in ${D.year}${f[3] ? `, ${fmt(f[3] / 1e3)} million USD (${fmt(f[3] / f[2], 2)} USD/kg)` : ''}`));
      p.addEventListener('mouseleave', (ev) => tip(ev, null));
      ga.append(p);
    }
    if (st.ex === 'all') read.innerHTML = `<b>${fmt(T2.total / 1e6, 2)} Mt</b> of green coffee crossed a border in ${D.year} (${fmt(T2.total / D.world.p[D.years.indexOf(D.year)] * 100)} % of the harvest), worth ${fmt(T2.value / 1e6, 1)} billion USD. The ${fl.length} largest flows are drawn; width ∝ √tonnes.`;
    else {
      const e = T2.exp.find((x) => x[0] === st.ex);
      const dest = T2.flows.filter((f) => f[0] === st.ex).slice(0, 6).map((f) => `${N[f[1]]} ${fmt(f[2] / e[1] * 100)} %`).join(' · ');
      read.innerHTML = `<b>${N[st.ex]}</b> exported ${kt(e[1])} (${fmt(e[2] / e[1] / 1000, 2)} USD/kg on average). Largest buyers: ${dest}.`;
    }
  }
  ctrl.append(lbl('exporter'), seg([['all', 'all'], ['76', 'Brazil'], ['704', 'Vietnam'], ['170', 'Colombia'], ['800', 'Uganda'], ['340', 'Honduras'], ['231', 'Ethiopia']], 'all', (v) => { st.ex = v; draw(); }));
  // exporters and importers side by side
  const two = h('div', { class: 'cf-two' });
  for (const [lab, arr] of [['largest exporters', T2.exp], ['largest importers', T2.imp]]) {
    const col = h('div', { class: 'cf-bars' }, h('div', { class: 'cf-bh' }, lab));
    arr.slice(0, 8).forEach((e) => col.append(h('div', { class: 'cf-bar' }, h('span', { class: 'n' }, N[e[0]]), h('span', { class: 'b' }, h('i', { style: `width:${e[1] / arr[0][1] * 100}%;background:${COL[e[0]] || '#8a93a6'}` })), h('span', { class: 'v' }, kt(e[1])))));
    two.append(col);
  }
  stage.append(two);
  draw();
}

// ================================================================================================ 5. prices
async function figPrices(root) {
  const { ctrl, stage, legend } = frame(root, 'chart');
  const D = await data();
  const cpi = Object.fromEntries(D.cpi), cLast = D.cpi[D.cpi.length - 1];
  const ar = D.prices.arabica, ro = Object.fromEntries(D.prices.robusta);
  const st = { real: false, from: '1992' };
  const EV = [['1994-07', 'two frosts in Brazil'], ['1997-05', 'highest price of the series in today\'s dollars'], ['2001-10', 'the coffee crisis: lowest real price of the series'], ['2011-04', 'short crops and tight stocks'], ['2021-07', 'frost and drought in Minas Gerais'], ['2025-02', 'nominal record after short Brazilian and Vietnamese crops'], ['2025-11', 'arabica peak; US tariff on Brazil lifted on 20 Nov']];
  const Wd = 900, Hd = 340, P = { l: 52, r: 16, t: 18, b: 30 };
  const svg = S('svg', { viewBox: `0 0 ${Wd} ${Hd}`, class: 'cf-svg' }); stage.append(svg);
  const read = h('div', { class: 'cf-read' }); legend.append(read);
  function draw(hi = null) {
    svg.innerHTML = '';
    const rows = ar.filter((r) => r[0] >= st.from);
    const conv = (d, v) => st.real && cpi[d] ? v * cLast[1] / cpi[d] : v;
    const A = rows.map((r) => [r[0], conv(r[0], r[1]), ro[r[0]] != null ? conv(r[0], ro[r[0]]) : null]);
    const ymax = Math.ceil(Math.max(...A.map((a) => Math.max(a[1], a[2] || 0))) / 100) * 100;
    const x = (i) => P.l + (i / (A.length - 1)) * (Wd - P.l - P.r), y = (v) => Hd - P.b - (v / ymax) * (Hd - P.t - P.b);
    for (let v = 0; v <= ymax; v += ymax > 600 ? 200 : 100) { svg.append(S('line', { x1: P.l, x2: Wd - P.r, y1: y(v), y2: y(v), stroke: RULE })); svg.append(T(P.l - 6, y(v) + 4, v, { s: 11, a: 'end', c: MUTED })); }
    svg.append(T(P.l, 11, st.real ? `US cents per lb, in ${cLast[0].slice(0, 4)} dollars` : 'US cents per lb', { s: 10, c: MUTED }));
    A.forEach((a, i) => { if (a[0].endsWith('-01') && +a[0].slice(0, 4) % 5 === 0) svg.append(T(x(i), Hd - 10, a[0].slice(0, 4), { s: 11, a: 'middle', c: MUTED })); });
    for (const [d, t] of EV) { const i = A.findIndex((a) => a[0] === d); if (i < 0) continue; svg.append(S('circle', { cx: x(i), cy: y(A[i][1]), r: 3.5, fill: '#fff', stroke: INK, 'stroke-width': 1.2 })); }
    const line = (k, c) => svg.append(S('path', { d: 'M' + A.map((a, i) => a[k] == null ? null : `${x(i)},${y(a[k])}`).filter(Boolean).join('L'), fill: 'none', stroke: c, 'stroke-width': 1.7 }));
    line(2, TEAL); line(1, WARM);
    svg.append(T(Wd - P.r - 4, P.t + 12, 'arabica', { s: 12, a: 'end', c: WARM, w: 700 }), T(Wd - P.r - 4, P.t + 28, 'robusta', { s: 12, a: 'end', c: TEAL, w: 700 }));
    const i = hi == null ? A.length - 1 : hi, a = A[i];
    svg.append(S('line', { x1: x(i), x2: x(i), y1: P.t, y2: Hd - P.b, stroke: INK, 'stroke-dasharray': '3 3' }));
    const ev = EV.find((e) => e[0] === a[0]);
    read.innerHTML = `<b>${a[0]}</b>: arabica ${fmt(a[1])} ¢/lb (${fmt(a[1] * 22.0462 / 1000, 2)} USD/kg), robusta ${a[2] == null ? '–' : fmt(a[2]) + ' ¢/lb'}${st.real ? ' in today\'s dollars' : ''}.${ev ? ' <i>' + ev[1] + '</i>' : ''}`;
    svg.onmousemove = (e) => { const r = svg.getBoundingClientRect(); const px = (e.clientX - r.left) / r.width * Wd; const j = Math.max(0, Math.min(A.length - 1, Math.round((px - P.l) / (Wd - P.l - P.r) * (A.length - 1)))); draw(j); };
    svg.onmouseleave = () => draw();
  }
  ctrl.append(lbl('dollars'), seg([['n', 'nominal'], ['r', 'inflation-adjusted']], 'n', (v) => { st.real = v === 'r'; draw(); }), lbl('from'), seg([['1992', '1992'], ['2015', '2015']], '1992', (v) => { st.from = v; draw(); }));
  draw();
}

// ================================================================================================ 6. caffeine in the body
// One-compartment model with first-order absorption (Bateman function). ka = 4 /h gives the peak 50 min after a cup
// (observed 30–60 min); k = ln2 / t½. Volume of distribution 0.6 L/kg (caffeine spreads in body water). Molar mass
// 194.19 g/mol. A2A affinity Ki ≈ 2.4 µM (human receptor, Fredholm et al. 1999, Pharmacol Rev 51:83) for the
// occupancy line. All values typical, not personal.
async function figPK(root) {
  const { ctrl, stage, legend } = frame(root, 'model');
  const st = { half: 5, mg: 95, kg: 70, cups: new Set([7.5, 10.5, 14]) };
  const KA = 4, VD = 0.6, MW = 194.19, KI = 2.4;
  const Wd = 900, Hd = 320, P = { l: 52, r: 58, t: 16, b: 30 }, T0 = 6, T1 = 30;
  const svg = S('svg', { viewBox: `0 0 ${Wd} ${Hd}`, class: 'cf-svg' }); stage.append(svg);
  const read = h('div', { class: 'cf-read' }); legend.append(read);
  const amt = (t) => { const k = Math.LN2 / st.half; let s = 0; for (const c of st.cups) if (t > c) { const u = t - c; s += st.mg * KA / (KA - k) * (Math.exp(-k * u) - Math.exp(-KA * u)); } return s; };
  const uM = (mg) => mg / (VD * st.kg) / MW * 1000; // mg/L -> µM
  function draw() {
    svg.innerHTML = '';
    const N = 300, pts = [];
    for (let i = 0; i <= N; i++) { const t = T0 + (T1 - T0) * i / N; pts.push([t, amt(t)]); }
    const ymax = Math.max(200, Math.ceil(Math.max(...pts.map((p) => p[1])) / 100) * 100);
    const x = (t) => P.l + (t - T0) / (T1 - T0) * (Wd - P.l - P.r), y = (v) => Hd - P.b - v / ymax * (Hd - P.t - P.b);
    svg.append(S('rect', { x: x(23), y: P.t, width: x(30) - x(23), height: Hd - P.t - P.b, fill: '#eef2fa' }));
    svg.append(T(x(23) + 6, P.t + 14, 'night', { s: 11, c: BLUE }));
    for (let v = 0; v <= ymax; v += ymax > 400 ? 100 : 50) { svg.append(S('line', { x1: P.l, x2: Wd - P.r, y1: y(v), y2: y(v), stroke: RULE })); svg.append(T(P.l - 6, y(v) + 4, v, { s: 11, a: 'end', c: MUTED })); svg.append(T(Wd - P.r + 6, y(v) + 4, fmt(uM(v), 0) + ' µM', { s: 10, c: MUTED })); }
    svg.append(T(P.l, 11, 'mg of caffeine in the body', { s: 10, c: MUTED })); svg.append(T(Wd - P.r + 6, 11, 'plasma', { s: 10, c: MUTED }));
    for (let t = 6; t <= 30; t += 3) svg.append(T(x(t), Hd - 10, String(t % 24).padStart(2, '0') + ':00', { s: 11, a: 'middle', c: MUTED }));
    svg.append(S('path', { d: 'M' + pts.map((p) => `${x(p[0])},${y(p[1])}`).join('L') + `L${x(T1)},${y(0)}L${x(T0)},${y(0)}Z`, fill: 'rgba(180,85,47,0.12)' }));
    svg.append(S('path', { d: 'M' + pts.map((p) => `${x(p[0])},${y(p[1])}`).join('L'), fill: 'none', stroke: WARM, 'stroke-width': 2 }));
    for (const c of st.cups) { svg.append(S('path', { d: `M${x(c) - 6},${Hd - P.b - 2}h12l-2,-11h-8z`, fill: '#6b4226' })); }
    const a23 = amt(23), a7 = amt(31) || amt(30);
    for (const [t, lab] of [[23, '23:00']]) { svg.append(S('circle', { cx: x(t), cy: y(amt(t)), r: 4, fill: '#fff', stroke: INK, 'stroke-width': 1.5 })); svg.append(T(x(t) + 7, y(amt(t)) - 7, `${fmt(amt(t))} mg at ${lab}`, { s: 12, w: 700, cls: 'cf-t cf-halo' })); }
    const occ = (mg) => { const c = uM(mg); return c / (c + KI); };
    const peak = Math.max(...pts.map((p) => p[1]));
    read.innerHTML = `Peak <b>${fmt(peak)} mg</b> (${fmt(uM(peak), 1)} µM in plasma; at that level caffeine alone would occupy about <b>${fmt(occ(peak) * 100)} %</b> of A2A receptors). At 23:00 <b>${fmt(a23)} mg</b> are still in the body, about ${fmt(a23 / st.mg * 100)} % of one cup; at 06:00 the next morning ${fmt(amt(30))} mg.`;
  }
  const hs = seg([['3', 'smoker, 3 h'], ['5', 'typical, 5 h'], ['10', 'the pill, 10 h'], ['15', 'late pregnancy, 15 h']], '5', (v) => { st.half = +v; draw(); });
  const mgOut = h('span', { class: 'bx-yr' }, '95 mg');
  const ms = slider(30, 200, 95, 5, (v) => { st.mg = v; mgOut.textContent = v + ' mg'; draw(); }, 'caffeine per cup');
  ctrl.append(lbl('half-life'), hs, lbl('per cup'), ms, mgOut);
  const chips = h('div', { class: 'bx-chips' }, lbl('cups at'));
  for (const t of [7.5, 9, 10.5, 12, 14, 15.5, 17, 19, 21]) chips.append(chip(`${Math.floor(t)}:${t % 1 ? '30' : '00'}`, st.cups.has(t), (on) => { on ? st.cups.add(t) : st.cups.delete(t); draw(); }));
  root.insertBefore(chips, stage);
  draw();
}

// ================================================================================================ 7. the brewing control chart
// TDS = EY · dose / beverage; beverage = water − retained water (about 2 g per g of grounds in a paper filter).
// SCA "Golden Cup" box: extraction 18–22 %, strength 1.15–1.35 % TDS (SCA Brewing Handbook; Lingle 1996).
async function figBrew(root) {
  const { ctrl, stage, legend } = frame(root, 'chart');
  const st = { ratio: 60, ey: 20 }, RET = 2;
  const Wd = 900, Hd = 380, P = { l: 56, r: 20, t: 16, b: 40 };
  const X0 = 14, X1 = 26, Y0 = 0.8, Y1 = 1.8;
  const svg = S('svg', { viewBox: `0 0 ${Wd} ${Hd}`, class: 'cf-svg' }); stage.append(svg);
  const read = h('div', { class: 'cf-read' }); legend.append(read);
  const x = (v) => P.l + (v - X0) / (X1 - X0) * (Wd - P.l - P.r), y = (v) => Hd - P.b - (v - Y0) / (Y1 - Y0) * (Hd - P.t - P.b);
  const tds = (ey, r) => ey * r / (1000 - RET * r);
  function draw() {
    svg.innerHTML = '';
    svg.append(S('rect', { x: x(18), y: y(1.35), width: x(22) - x(18), height: y(1.15) - y(1.35), fill: 'rgba(19,131,116,0.12)', stroke: TEAL }));
    svg.append(T(x(20), y(1.35) - 6, 'SCA ideal', { s: 11, a: 'middle', c: TEAL, w: 700 }));
    for (let v = 14; v <= 26; v += 2) { svg.append(S('line', { x1: x(v), x2: x(v), y1: P.t, y2: Hd - P.b, stroke: RULE })); svg.append(T(x(v), Hd - 22, v + ' %', { s: 11, a: 'middle', c: MUTED })); }
    for (let v = 0.8; v <= 1.81; v += 0.2) { svg.append(S('line', { x1: P.l, x2: Wd - P.r, y1: y(v), y2: y(v), stroke: RULE })); svg.append(T(P.l - 6, y(v) + 4, fmt(v, 1) + ' %', { s: 11, a: 'end', c: MUTED })); }
    svg.append(T((P.l + Wd - P.r) / 2, Hd - 4, 'extraction yield: share of the dry grounds dissolved', { s: 11, a: 'middle', c: MUTED }));
    svg.append(T(P.l + 4, P.t + 12, 'strength, TDS (total dissolved solids)', { s: 11, c: MUTED }));
    for (const r of [45, 50, 55, 60, 65, 70, 80]) {
      const a = [X0, tds(X0, r)], b = [X1, tds(X1, r)];
      svg.append(S('line', { x1: x(a[0]), y1: y(a[1]), x2: x(b[0]), y2: y(b[1]), stroke: r === st.ratio ? WARM : '#cbd2de', 'stroke-width': r === st.ratio ? 1.6 : 1 }));
      const lx = Math.min(X1, (1.78 * (1000 - RET * r)) / r);
      svg.append(T(x(lx) - 4, y(tds(lx, r)) - 4, `${r} g/L`, { s: 10, a: 'end', c: r === st.ratio ? WARM : MUTED }));
    }
    for (const [lx, ly, t] of [[15, 1.72, 'strong, under-extracted (sour)'], [25.8, 1.72, 'strong, over-extracted (bitter)'], [15, 0.86, 'weak, under-extracted'], [25.8, 0.86, 'weak, over-extracted']]) svg.append(T(x(lx), y(ly), t, { s: 11, a: lx > 20 ? 'end' : 'start', c: MUTED }));
    const t = tds(st.ey, st.ratio);
    svg.append(S('circle', { cx: x(st.ey), cy: y(Math.min(Y1, Math.max(Y0, t))), r: 8, fill: WARM, stroke: '#fff', 'stroke-width': 2 }));
    const ok = st.ey >= 18 && st.ey <= 22 && t >= 1.15 && t <= 1.35;
    read.innerHTML = `${st.ratio} g of coffee per litre of water, ${st.ey} % extracted → <b>${fmt(t, 2)} % TDS</b>, ${fmt(t * 10, 1)} g of coffee solids per 1 kg of drink. ${ok ? 'Inside the box.' : st.ey < 18 ? 'Too little dissolved: the fast acids dominate, sour and thin.' : st.ey > 22 ? 'Too much dissolved: slow, bitter and astringent compounds come out.' : t < 1.15 ? 'Well extracted, but watery: use more coffee.' : 'Well extracted, but heavy: use less coffee.'}`;
  }
  const ro = h('span', { class: 'bx-yr' }, '60 g/L'), eo = h('span', { class: 'bx-yr' }, '20 %');
  ctrl.append(h('label', {}, lbl('dose '), slider(40, 85, 60, 1, (v) => { st.ratio = v; ro.textContent = v + ' g/L'; draw(); }, 'grams per litre'), ro), h('label', {}, lbl('extraction '), slider(14, 26, 20, 0.5, (v) => { st.ey = v; eo.textContent = v + ' %'; draw(); }, 'extraction yield'), eo));
  draw();
}

// ================================================================================================ 8. brewing methods
// Typical grind, contact time, ratio, pressure and strength of each method (rounded; SCA, the manufacturers' guides,
// and Rao's and Hoffmann's brewing guides). Strength is TDS of the drink.
const METHODS = [
  ['Turkish / cezve', 100, 180, '1:10', 'boiled, unfiltered', 'immersion', 'Powder-fine coffee simmered with water and often sugar in a cezve; the grounds settle in the cup. Unfiltered, so the diterpenes cafestol and kahweol stay in.', '≈ 3–5 %'],
  ['Espresso', 250, 28, '1:2', '9 bar', 'pressure', '18 g of fine coffee, 93 °C water at 9 bar for 25–30 s, 36 g out. Oils emulsify into crema; strength is six to eight times that of filter coffee.', '8–12 %'],
  ['Moka pot', 350, 240, '1:7', '≈ 1–1.5 bar of steam', 'pressure', 'Steam pressure in the lower chamber pushes near-boiling water up through the bed. Between espresso and filter in strength.', '≈ 3–6 %'],
  ['AeroPress', 450, 90, '1:12–1:16', 'hand pressure', 'immersion', 'Steeped for a minute or two, then pressed through a paper filter at a fraction of a bar.', '1.3–2 %'],
  ['Pour-over (V60)', 650, 180, '1:16', 'gravity', 'percolation', 'Water poured in stages over a cone of grounds; fresh water keeps the concentration gradient high, so extraction is efficient. Paper holds back oils.', '1.2–1.45 %'],
  ['Drip machine', 750, 300, '1:16–1:18', 'gravity', 'percolation', 'The same percolation, automated. Water at 92–96 °C is the SCA certification standard; many cheap machines run cooler.', '1.15–1.35 %'],
  ['French press', 1000, 240, '1:15', 'none', 'immersion', 'Coarse coffee steeped four minutes and pressed through a metal mesh: full-bodied, oily, some fines.', '1.3–1.5 %'],
  ['Siphon', 550, 90, '1:15', 'vapour pressure', 'immersion', 'Water pushed up by vapour pressure, steeped, and sucked back through a cloth filter when the heat is removed.', '1.2–1.4 %'],
  ['Cold brew', 1200, 57600, '1:5–1:8 (concentrate)', 'none', 'immersion', 'Steeped 12–24 h at room or fridge temperature. Less of the acids and aroma volatiles dissolve; usually diluted.', 'concentrate'],
];
async function figMethods(root) {
  const { ctrl, stage, legend } = frame(root, 'chart');
  const Wd = 900, Hd = 360, P = { l: 60, r: 24, t: 18, b: 42 };
  const lx = (s) => Math.log10(s), X0 = lx(15), X1 = lx(100000), Y0 = 50, Y1 = 1400;
  const x = (s) => P.l + (lx(s) - X0) / (X1 - X0) * (Wd - P.l - P.r), y = (v) => Hd - P.b - (Math.log10(v) - Math.log10(Y0)) / (Math.log10(Y1) - Math.log10(Y0)) * (Hd - P.t - P.b);
  const svg = S('svg', { viewBox: `0 0 ${Wd} ${Hd}`, class: 'cf-svg' }); stage.append(svg);
  const read = h('div', { class: 'cf-read' }); legend.append(read);
  const COLS = { pressure: WARM, percolation: BLUE, immersion: TEAL };
  let sel = 1;
  function draw() {
    svg.innerHTML = '';
    for (const [s, l] of [[15, '15 s'], [60, '1 min'], [300, '5 min'], [1800, '30 min'], [3600 * 4, '4 h'], [86400, '24 h']]) { svg.append(S('line', { x1: x(s), x2: x(s), y1: P.t, y2: Hd - P.b, stroke: RULE })); svg.append(T(x(s), Hd - 24, l, { s: 11, a: 'middle', c: MUTED })); }
    for (const v of [100, 200, 500, 1000]) { svg.append(S('line', { x1: P.l, x2: Wd - P.r, y1: y(v), y2: y(v), stroke: RULE })); svg.append(T(P.l - 6, y(v) + 4, v + ' µm', { s: 11, a: 'end', c: MUTED })); }
    svg.append(T((P.l + Wd - P.r) / 2, Hd - 6, 'contact time between water and coffee (log scale)', { s: 11, a: 'middle', c: MUTED }));
    svg.append(T(P.l + 4, P.t + 12, 'typical particle size (log)', { s: 11, c: MUTED }));
    svg.append(S('path', { d: `M${x(20)},${y(120)} Q${x(400)},${y(500)} ${x(60000)},${y(1300)}`, fill: 'none', stroke: '#d9dee8', 'stroke-width': 18, 'stroke-linecap': 'round', opacity: 0.6 }));
    METHODS.forEach((m, i) => {
      const g = S('g', { class: 'cf-pt', style: 'cursor:pointer' });
      g.append(S('circle', { cx: x(m[2]), cy: y(m[1]), r: i === sel ? 11 : 8, fill: COLS[m[5]], stroke: '#fff', 'stroke-width': 2, opacity: i === sel ? 1 : 0.85 }));
      g.append(T(x(m[2]) + 13, y(m[1]) + 4, m[0], { s: 12, w: i === sel ? 700 : 500, cls: 'cf-t cf-halo' }));
      g.addEventListener('click', () => { sel = i; draw(); });
      svg.append(g);
    });
    const m = METHODS[sel];
    read.innerHTML = `<b>${m[0]}</b> · grind ≈ ${m[1]} µm · contact ≈ ${m[2] >= 3600 ? fmt(m[2] / 3600) + ' h' : m[2] >= 120 ? fmt(m[2] / 60, 1) + ' min' : m[2] + ' s'} · ratio ${m[3]} · force: ${m[4]} · strength ${m[7]}. ${m[6]}`;
  }
  const key = h('div', { class: 'cf-key' }, ...Object.entries(COLS).map(([k, c]) => h('span', { class: 'cf-sw' }, h('i', { style: `background:${c};border-radius:50%` }), k)));
  legend.prepend(key);
  ctrl.append(lbl('click a method'));
  draw();
}

// ================================================================================================ 9. chemistry over the roast
// Composition of arabica by roast degree, g per 100 g dry matter (rounded central values; green after Farah 2012 and
// Clarke & Macrae; roasted after Farah 2012, Moon & Shibamoto 2009 for chlorogenic acids, and Bicho et al. 2013).
// Moisture is as-is. Light ≈ agtron 75 / 205 °C end, medium ≈ 55 / 215 °C, dark ≈ 35 / 230 °C. Approximate.
const ROAST = {
  deg: ['green', 'light', 'medium', 'dark'],
  rows: [
    ['moisture (as-is)', '#0b4fc0', [11, 3, 2, 1.5]],
    ['sucrose', '#c99a1e', [8, 2.5, 0.8, 0.1]],
    ['chlorogenic acids', '#138374', [6.5, 3.6, 2.2, 0.8]],
    ['trigonelline', '#6a47c2', [1.0, 0.85, 0.6, 0.3]],
    ['caffeine', '#04204b', [1.2, 1.2, 1.25, 1.3]],
    ['mass lost', '#b4552f', [0, 12, 16, 19]],
  ],
};
async function figRoast(root) {
  const { ctrl, stage, legend } = frame(root, 'chart');
  const Wd = 900, Hd = 330, P = { l: 52, r: 150, t: 16, b: 34 };
  const svg = S('svg', { viewBox: `0 0 ${Wd} ${Hd}`, class: 'cf-svg' }); stage.append(svg);
  const read = h('div', { class: 'cf-read' }); legend.append(read);
  const st = { log: false, on: new Set(ROAST.rows.map((r) => r[0]).filter((n) => n !== 'mass lost')) };
  const x = (i) => P.l + i / 3 * (Wd - P.l - P.r);
  function draw() {
    svg.innerHTML = '';
    const rows = ROAST.rows.filter((r) => st.on.has(r[0]));
    const ymax = Math.max(...rows.flatMap((r) => r[2])) * 1.08 || 1;
    const y = (v) => Hd - P.b - v / ymax * (Hd - P.t - P.b);
    ROAST.deg.forEach((d, i) => { svg.append(S('rect', { x: x(i) - 16, y: Hd - P.b + 6, width: 32, height: 10, rx: 5, fill: ['#9aa07a', '#c8a165', '#8b5a2b', '#3d2210'][i] })); svg.append(T(x(i), Hd - 2, d, { s: 11, a: 'middle', c: MUTED })); });
    for (let k = 0; k <= 4; k++) { const v = ymax / 4 * k; svg.append(S('line', { x1: P.l, x2: Wd - P.r, y1: y(v), y2: y(v), stroke: RULE })); svg.append(T(P.l - 6, y(v) + 4, fmt(v, ymax < 10 ? 1 : 0), { s: 11, a: 'end', c: MUTED })); }
    svg.append(T(P.l, 11, 'g per 100 g of dry bean (mass lost: % of green weight)', { s: 10, c: MUTED }));
    const ends = [];
    for (const [n, c, v] of rows) {
      svg.append(S('path', { d: 'M' + v.map((u, i) => `${x(i)},${y(u)}`).join('L'), fill: 'none', stroke: c, 'stroke-width': 2.2 }));
      v.forEach((u, i) => svg.append(S('circle', { cx: x(i), cy: y(u), r: 3.5, fill: c })));
      ends.push([y(v[3]), n, c]);
    }
    ends.sort((a, b) => a[0] - b[0]);
    for (let i = 1; i < ends.length; i++) if (ends[i][0] - ends[i - 1][0] < 14) ends[i][0] = ends[i - 1][0] + 14;
    for (const [yy, n, c] of ends) svg.append(T(x(3) + 10, yy + 4, n, { s: 12, c, w: 600 }));
    read.innerHTML = 'Click the names to add or remove a substance. Sucrose and chlorogenic acids are consumed and trigonelline breaks down; caffeine survives (it rises slightly per gram because the rest of the bean shrinks).';
  }
  const chips = h('div', { class: 'bx-chips' });
  ROAST.rows.forEach(([n, c]) => { const b = chip(n, st.on.has(n), (on) => { on ? st.on.add(n) : st.on.delete(n); draw(); }); b.prepend(h('i', { style: `background:${c}` })); chips.append(b); });
  root.insertBefore(chips, stage);
  ctrl.append(lbl('approximate values for arabica; robusta has more chlorogenic acid and caffeine, less sugar'));
  draw();
}

// ================================================================================================ 10. where the money goes
// Value chain of one kilogram of roasted supermarket coffee in Germany, rounded. Filled from the research notes
// (070_research/research_notes/coffee_2026/010_*.md): see the post's sources for each step.
async function figChain(root) {
  const { ctrl, stage, legend } = frame(root, 'chart');
  const steps = JSON.parse(root.dataset.steps || '[]');
  const tot = steps.reduce((a, s) => a + s[1], 0);
  const bar = h('div', { class: 'cf-chain' });
  steps.forEach(([n, v, c, note]) => {
    const seg = h('span', { style: `flex:${v};background:${c}`, tabindex: 0 }, v / tot > 0.07 ? h('b', {}, fmt(v, 2) + ' €') : '');
    seg.addEventListener('mousemove', (ev) => tip(ev, `<b>${n}</b><br>${fmt(v, 2)} € (${fmt(v / tot * 100)} %)<br>${note}`)); seg.addEventListener('mouseleave', (ev) => tip(ev, null));
    bar.append(seg);
  });
  stage.append(bar);
  const list = h('div', { class: 'cf-chain-k' });
  steps.forEach(([n, v, c]) => list.append(h('span', {}, h('i', { style: `background:${c}` }), `${n}: ${fmt(v, 2)} € (${fmt(v / tot * 100)} %)`)));
  legend.append(list);
  ctrl.remove();
}

const FIG = {
  belt: figBelt, growth: figGrowth, spread: figSpread, flows: figFlows, prices: figPrices, pk: figPK, brew: figBrew, methods: figMethods, roast: figRoast, chain: figChain,
  pocket: (r) => { const f = frame(r, '3D'); return figPocket(r, f.stage, f.ctrl, f.legend, BASE, UI); },
  shelf: (r) => { const f = frame(r, '3D'); return figShelf(r, f.stage, f.ctrl, f.legend, BASE, UI); },
};

const io = new IntersectionObserver((es) => {
  for (const e of es) {
    if (!e.isIntersecting) continue;
    io.unobserve(e.target);
    const k = e.target.dataset.cf;
    Promise.resolve(FIG[k] && FIG[k](e.target)).catch((err) => { console.error(err); e.target.append(h('div', { class: 'bx-err' }, 'This figure could not be drawn: ' + err.message)); });
  }
}, { rootMargin: '300px' });
document.querySelectorAll('figure[data-cf]').forEach((f) => io.observe(f));

// iframe height of the isometric drawings (assets/coffee-article/anatomy/*-light.html post {cfFig, h})
window.addEventListener('message', (e) => { const d = e.data || {}; if (!d.cfFig || !d.h) return; document.querySelectorAll(`[data-anat="${d.cfFig}"] iframe`).forEach((f) => { f.style.height = Math.ceil(d.h) + 'px'; }); });
