// Mounts the figures of a long read: <figure data-lr="module[:export]"> inside <article data-lr-post="plants">. A module is fetched when its figure comes near.
const V = new URL(import.meta.url).search;
const { makeKit } = await import('./kit.js' + V);
const art = document.querySelector('[data-lr-post]'), K = makeKit(art.dataset.lrPost);
export async function mount(f) {
  const st = f.querySelector('.lr-stage'), [m, x] = f.dataset.lr.split(':');
  try { const mod = await import(`./${K.post}/${m}.js${V}`); st.replaceChildren(); await mod[x || 'default'](st, K); st.style.minHeight = ''; f.dataset.ready = '1'; }
  catch (e) { console.error(f.id, e); st.append(Object.assign(document.createElement('p'), { className: 'lr-err', textContent: 'This figure could not be drawn: ' + e.message })); f.dataset.ready = 'error'; }
}
const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { io.unobserve(e.target); mount(e.target); } }), { rootMargin: '1100px 0px' });
document.querySelectorAll('figure[data-lr]').forEach((f) => io.observe(f));
// A figure as wide as the screen (class lr-full): the contents rail steps aside while one is in view.
const wide = document.querySelectorAll('figure.lr-full'), seen = new Set();
// Its real place is measured: the column is not always in the middle of the window, and 100vw counts the scrollbar too.
const fit = () => wide.forEach((f) => { const p = f.parentElement, full = document.documentElement.clientWidth, left = p.getBoundingClientRect().left + parseFloat(getComputedStyle(p).paddingLeft || 0) + parseFloat(getComputedStyle(p).borderLeftWidth || 0); f.style.width = `${full}px`; f.style.marginLeft = `${-left}px`; f.style.marginRight = '0'; f.style.setProperty('--lr-full', `${full}px`); });
if (wide.length) { document.documentElement.classList.add('lr-clip'); fit(); addEventListener('resize', fit); addEventListener('load', fit); new ResizeObserver(() => requestAnimationFrame(fit)).observe(wide[0].parentElement); }
if (wide.length) { const w = new IntersectionObserver((es) => { es.forEach((e) => (e.isIntersecting ? seen.add(e.target) : seen.delete(e.target))); document.body.classList.toggle('lr-wide', seen.size > 0); }, { rootMargin: '-15% 0px -15% 0px' }); wide.forEach((f) => w.observe(f)); }
