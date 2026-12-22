// Shared helpers of the tunnel-boring-machine long read (/blog/2026/tunnel-boring-machine/): the figure card, controls,
// tooltip, SVG helpers, axes and data loading. Used by tbm-fig3d.js, tbm-phys.js and tbm-biz.js.
export const ASSETS = new URL('../tbm-article/', import.meta.url).href;
export const WORLD = new URL('../food-article/world.json', import.meta.url).href;
const NS = 'http://www.w3.org/2000/svg';
const INK = '#04204B', BLUE = '#0b4fc0', WARM = '#b4552f', TEAL = '#138374', MUTED = '#6b7280', RULE = '#e3e8f0', GOLD = '#c99a1e';
const REDUCED = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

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
const T = (x, y, txt, o = {}) => S('text', { x, y, 'font-size': o.s || 12, fill: o.c || INK, 'text-anchor': o.a || 'start', 'font-weight': o.w || 400, class: o.cls || 'tb-t' }, txt);
const fmt = (v, d = 0) => v == null || isNaN(v) ? '–' : v.toLocaleString('en-GB', { maximumFractionDigits: d, minimumFractionDigits: d });

function frame(root, kind) {
  root.classList.add('concept', 'bx', 'tb');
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
export const load = (url) => (cache[url] ||= fetch(url).then((r) => { if (!r.ok) throw new Error(url + ' ' + r.status); return r.json(); }));
export { NS, INK, BLUE, WARM, TEAL, MUTED, RULE, GOLD, REDUCED, h, S, T, fmt, frame, seg, setSeg, chip, slider, lbl, tip };

// A slider with its name and a live value: param('Diameter', 3, 16, 6.6, 0.1, (v) => v.toFixed(1) + ' m', fn)
export function param(name, min, max, value, step, show, fn) {
  const out = h('output', { class: 'tb-out' }, show(value));
  const r = slider(min, max, value, step, (v) => { out.textContent = show(v); fn(v); }, name);
  const el = h('label', { class: 'tb-param' }, h('span', { class: 'bx-lbl' }, name), r, out);
  el.set = (v) => { r.value = v; out.textContent = show(v); };
  return el;
}

// Linear or log scale: scale([0, 10], [40, 600]) / scale([1, 1000], [..], true)
export const scale = (d, r, log) => { const f = log ? Math.log10 : (x) => x; const a = f(d[0]), b = f(d[1]); return (v) => r[0] + (f(v) - a) / (b - a) * (r[1] - r[0]); };
export const ticks = (lo, hi, n = 5) => { const s0 = (hi - lo) / n, m = 10 ** Math.floor(Math.log10(s0)), s = [1, 2, 2.5, 5, 10].map((k) => k * m).find((x) => x >= s0 - 1e-12); const out = []; for (let v = Math.ceil(lo / s - 1e-9) * s; v <= hi + s * 1e-6; v += s) out.push(+v.toFixed(10)); return out; };
// Hairline grid with labels: axisX(svg, x, ticks, y0, y1, fmtFn) draws under the plot, axisY to its left
export function axisX(g, x, tk, y0, y1, f = (v) => fmt(v), title) { tk.forEach((v) => { g.append(S('line', { x1: x(v), x2: x(v), y1: y0, y2: y1, stroke: RULE })); g.append(T(x(v), y1 + 16, f(v), { s: 11, a: 'middle', c: MUTED })); }); if (title) g.append(T((x(tk[0]) + x(tk[tk.length - 1])) / 2, y1 + 34, title, { s: 11, a: 'middle', c: MUTED })); }
export function axisY(g, y, tk, x0, x1, f = (v) => fmt(v), title) { tk.forEach((v) => { g.append(S('line', { x1: x0, x2: x1, y1: y(v), y2: y(v), stroke: RULE })); g.append(T(x0 - 7, y(v) + 4, f(v), { s: 11, a: 'end', c: MUTED })); }); if (title) g.append(T(x0 - 7, Math.min(...tk.map(y)) - 12, title, { s: 11, c: MUTED })); }
export const svgBox = (w, hh, label) => S('svg', { viewBox: `0 0 ${w} ${hh}`, class: 'bx-svg', role: 'img', 'aria-label': label });
// Run fn(dt, t) every frame while el is on screen; returns {play, stop, on}
export function animate(el, fn) {
  let on = true, vis = false, last = 0, t = 0, raf = 0;
  const step = (now) => { raf = 0; if (!on || !vis) return; const dt = Math.min(0.1, (now - last) / 1000); last = now; t += dt; fn(dt, t); raf = requestAnimationFrame(step); };
  const kick = () => { if (on && vis && !raf) { last = performance.now(); raf = requestAnimationFrame(step); } };
  new IntersectionObserver((e) => { vis = e[e.length - 1].isIntersecting; kick(); }).observe(el);
  return { play() { on = true; kick(); }, stop() { on = false; }, get on() { return on; } };
}
