// Fills every <figure data-tb="kind"> of the tunnel-boring-machine long read well before it scrolls into view, one at a time and the
// nearest first. Each module exports FIG = { kind: async (root) => … }; a module is fetched only when one of its figures is needed.
import { h } from './tbm-ui.js?v=2';
const MODS = { d3: './tbm-fig3d.js', phys: './tbm-phys.js', biz: './tbm-biz.js' };
const Q = new URL(import.meta.url).search; // cache-busting ?v= is handed on to the modules
const got = {};
const mod = (m) => (got[m] ||= import(new URL(MODS[m] + Q, import.meta.url).href));
// Height of every finished figure at some widths of its card, measured by bin/tbm_article/dev/heights.mjs, so that nothing below jumps
// when a figure is drawn (Safari does not hold the reader's place on its own).
const H = /*heights*/{"d3:machine":[[358,1404],[736,1274],[758,1187],[1048,964],[1198,964]],"d3:types":[[358,850],[736,743],[758,733],[1048,802],[1198,781]],"phys:ground":[[358,1219],[736,804],[758,804]],"d3:cutterhead":[[358,1460],[736,962],[758,867],[1048,828],[1198,828]],"phys:disc":[[358,1461],[736,879],[758,858],[1048,837],[1198,817]],"phys:head":[[358,1494],[736,831],[758,810],[1048,790],[1198,748]],"d3:drive":[[358,1109],[736,958],[758,895],[1048,918],[1198,876]],"phys:torque":[[358,867],[736,665],[758,665]],"phys:face":[[358,1194],[736,810],[758,782],[1048,735],[1198,714]],"phys:screw":[[358,920],[736,537],[758,537],[1048,496],[1198,475]],"phys:thrust":[[358,820],[736,564],[758,564]],"d3:ringbuild":[[358,1005],[736,901],[758,848],[1048,889],[1198,868]],"d3:steer":[[358,945],[736,776],[758,740],[1048,827],[1198,827]],"phys:settle":[[358,804],[736,643],[758,643],[1048,623],[1198,602]],"phys:cycle":[[358,864],[736,504],[758,504],[1048,436],[1198,436]],"phys:records":[[358,807],[736,557],[758,557]],"d3:launch":[[358,842],[736,729],[758,718],[1048,809],[1198,809]],"biz:makers":[[358,1157],[736,841],[758,841],[1048,800],[1198,779]],"biz:timeline":[[358,1176],[736,747],[758,747]],"biz:revenue":[[358,789],[736,655],[758,634]],"biz:output":[[358,924],[736,683],[758,683]],"biz:cash":[[358,950],[736,693],[758,693]],"biz:price":[[358,1013],[736,811],[758,791],[1048,763],[1198,763]],"biz:records":[[358,810],[736,691],[758,691]],"biz:bill":[[358,861],[736,574],[758,574]],"biz:drive":[[358,1026],[736,741],[758,741],[1048,659],[1198,659]],"biz:kmcost":[[358,1045],[736,859],[758,859],[1048,838],[1198,817]],"biz:slips":[[358,743],[736,609],[758,609]],"biz:flows":[[358,878],[736,685],[758,695],[1048,796],[1198,853]],"biz:india":[[358,1223],[736,791],[758,791],[1048,770],[1198,743]],"biz:imports":[[358,667],[736,556],[758,556]]}/*end*/;
const room = (k, w) => { const t = H[k]; if (!t) return 0; let i = t.findIndex((q) => q[0] >= w); if (i < 0) return t[t.length - 1][1]; if (!i || t[i][0] === w) return t[i][1]; const [a, b] = [t[i - 1], t[i]]; return Math.round(a[1] + ((b[1] - a[1]) * (w - a[0])) / (b[0] - a[0])); };
const figs = [...document.querySelectorAll('figure[data-tb]')], want = new Set();
const reserve = (f) => { const r = room(f.dataset.tb, f.clientWidth); f.style.minHeight = r ? r + 'px' : ''; };
for (const f of figs) { f.append(h('div', { class: 'tb-load' }, h('b', {}, (f.dataset.title || '').replace(/<[^>]*>/g, '')), h('span', {}, 'Loading the figure'))); reserve(f); }
const rz = () => figs.forEach((f) => { if (!f.dataset.done) reserve(f); }); addEventListener('resize', rz);
if (location.hash.length > 1 && scrollY > 0) { try { document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView(); } catch (e) { /* not an anchor */ } }

const far = (f) => { const r = f.getBoundingClientRect(); return r.top > innerHeight ? r.top - innerHeight : r.bottom < 0 ? -r.bottom * 1.5 : 0; };
const busy = {};
async function work(lane) { // the 3D figures wait for each other, the charts wait for nothing
  if (busy[lane]) return; busy[lane] = true; const mine = () => [...want].filter((f) => f.dataset.tb.startsWith('d3:') === (lane === 'd3')).sort((x, y) => far(x) - far(y));
  for (let f; (f = mine()[0]); ) {
    const [m, k] = f.dataset.tb.split(':'); want.delete(f);
    try { const x = await mod(m); if (!x.FIG[k]) throw new Error('no figure ' + m + ':' + k); await x.FIG[k](f); } catch (err) { console.error(err); f.inert = false; f.querySelector('.tb-load')?.remove(); f.append(h('div', { class: 'bx-err' }, 'This figure could not be drawn: ' + err.message)); }
    f.dataset.done = '1'; requestAnimationFrame(() => { f.style.minHeight = ''; }); await new Promise((r) => setTimeout(r)); // let a scroll through between two figures
  }
  busy[lane] = false;
}
const io = new IntersectionObserver((es) => { for (const e of es) if (e.isIntersecting) { io.unobserve(e.target); want.add(e.target); } work('d3'); work('2d'); }, { rootMargin: '1800px 0px' });
figs.forEach((f) => io.observe(f));
// the code of the later figures is fetched while the reader is still in the introduction
const ahead = () => (window.requestIdleCallback || ((f) => setTimeout(f, 400)))(() => { for (const m of new Set(figs.map((f) => f.dataset.tb.split(':')[0]))) mod(m).catch(() => { got[m] = null; }); });
if (document.readyState === 'complete') ahead(); else addEventListener('load', ahead);
