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
