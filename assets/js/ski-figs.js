// The moving figures of /blog/2026/skiing/. Two kinds, each fetched or drawn when it comes near the screen:
// machines  <figure data-iso="name">  drawing, model and controls in one piece, assets/ski-article/iso/<name>.html, built in bin/ski_article/anatomy/
// charts    <figure data-sk="kind">   ski-charts.js; card and controls are shared with the tunnel post (tbm-ui.js), the physics is in ski-phys-core.js
import { h } from './tbm-ui.js?v=2';
import { CHART } from './ski-charts.js?v=4';
import { ten } from './ski-ten.js?v=1';
CHART.ten = ten; // the map of the next ten years
const V = 7; // count up when a file in ski-article/iso/ changes
const near = (list, margin, fn) => { const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { io.unobserve(e.target); fn(e.target); } }), { rootMargin: margin + 'px 0px' }); list.forEach((f) => io.observe(f)); };
near(document.querySelectorAll('figure[data-iso]'), 1400, async (f) => {
  const slot = f.querySelector('.si-slot');
  try {
    const r = await fetch(new URL(`../ski-article/iso/${f.dataset.iso}.html?v=${V}`, import.meta.url)); if (!r.ok) throw new Error('HTTP ' + r.status);
    const t = await r.text(); slot.style.minHeight = slot.offsetHeight + 'px'; slot.replaceChildren(document.createRange().createContextualFragment(t)); f.classList.add('on'); requestAnimationFrame(() => { slot.style.minHeight = ''; });
  } catch (err) { console.error(f.dataset.iso, err); } // the still picture stays
});
// kind="measured-x", "speed-x", "body-x", "what-x": function x of ski-measured.js, ski-speed.js, ski-body.js, ski-what.js, ski-crystal.js, ski-glacier.js, fetched when needed
const PART = 3, draw = async (k) => { const m = /^(measured|speed|body|what|crystal|glacier)-(\w+)$/.exec(k); return m ? (await import(`./ski-${m[1]}.js?v=${PART}`))[m[2]] : CHART[k]; }; // count PART up when one of them changes
const figs = [...document.querySelectorAll('figure[data-sk]')];
for (const f of figs) f.append(h('div', { class: 'tb-load' }, h('b', {}, (f.dataset.title || '').replace(/<[^>]*>/g, '')), h('span', {}, 'Loading the figure')));
near(figs, 1200, async (f) => { f.style.minHeight = f.offsetHeight + 'px'; try { await (await draw(f.dataset.sk))(f); f.style.minHeight = ''; } catch (err) { console.error(err); f.append(h('div', { class: 'bx-err' }, 'This figure could not be drawn: ' + err.message)); } });
