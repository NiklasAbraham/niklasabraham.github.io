// Fills every <figure data-tb="kind"> of the tunnel-boring-machine long read when it scrolls near the viewport.
// Each module exports FIG = { kind: async (root) => … }; a module is fetched only when one of its figures is needed.
import { h } from './tbm-ui.js';
const MODS = { d3: './tbm-fig3d.js', phys: './tbm-phys.js', biz: './tbm-biz.js' };
const Q = new URL(import.meta.url).search; // cache-busting ?v= is handed on to the modules
const got = {};
const mod = (m) => (got[m] ||= import(new URL(MODS[m] + Q, import.meta.url).href));
const io = new IntersectionObserver((es) => {
  for (const e of es) {
    if (!e.isIntersecting) continue;
    io.unobserve(e.target);
    const [m, k] = e.target.dataset.tb.split(':');
    mod(m).then((x) => { if (!x.FIG[k]) throw new Error('no figure ' + m + ':' + k); return x.FIG[k](e.target); })
      .catch((err) => { console.error(err); e.target.append(h('div', { class: 'bx-err' }, 'This figure could not be drawn: ' + err.message)); });
  }
}, { rootMargin: '300px' });
document.querySelectorAll('figure[data-tb]').forEach((f) => io.observe(f));
