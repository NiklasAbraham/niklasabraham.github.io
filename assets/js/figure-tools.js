// Long-read figures: a "PNG" button in every figure header (the number "Figure N" is a CSS counter, see _sass/_figure_tools.scss).
// The world maps of the food post have their own exporter (window.fdSavePng, which adds title, legend and source);
// every other figure is rasterised with html-to-image (MIT, self-hosted in assets/vendor/html-to-image/), loaded on the first click.
(function () {
  'use strict';
  const art = document.querySelector('article.da');
  if (!art) return;
  const SEL = 'figure.concept:not(.concept-formula), figure.ee';
  const base = document.currentScript ? new URL('../vendor/html-to-image/html-to-image.js', document.currentScript.src).href : null;
  let loading = null;
  const lib = () => (window.htmlToImage ? Promise.resolve(window.htmlToImage) : loading || (loading = new Promise((ok, no) => { const s = document.createElement('script'); s.src = base; s.onload = () => ok(window.htmlToImage); s.onerror = () => no(new Error('could not load the image library')); document.head.append(s); })));
  const slug = (t) => t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60);
  const figs = () => [...art.querySelectorAll(SEL)];

  // a machine (div.si-stage) has thousands of parts, and html-to-image copies every style of each one: draw the stage in one piece with its own style sheet, leave its place empty while the image is made
  async function flatten(f) {
    const st = f.querySelector('.si-stage'); if (!st || !st.querySelector('svg')) return null;
    const w = st.clientWidth, h = st.clientHeight, css = [...f.querySelectorAll('style')].map((s) => s.textContent).join('\n'), copy = st.cloneNode(true); copy.style.cssText += `;width:${w}px;height:${h}px;margin:0;border:0`;
    let box = copy; for (let p = st.parentElement; p; p = p === f ? null : p.parentElement) { const c = document.createElement('div'); c.className = p.className; for (const a of p.attributes) if (a.name.startsWith('data-')) c.setAttribute(a.name, a.value); c.style.cssText = 'margin:0;padding:0;border:0;max-width:none;display:block'; c.append(box); box = c; }
    const sty = document.createElement('style'); sty.textContent = css + '.si-stage svg{will-change:auto!important}'; box.prepend(sty);
    const xml = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><foreignObject width="${w}" height="${h}">${new XMLSerializer().serializeToString(box)}</foreignObject></svg>`;
    const im = new Image(); im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(xml); await im.decode();
    const c = document.createElement('canvas'); c.width = w * 2; c.height = h * 2; c.getContext('2d').drawImage(im, 0, 0, w * 2, h * 2);
    const kids = [...st.childNodes], hold = document.createElement('div'), F = f.getBoundingClientRect(), S = st.getBoundingClientRect(), at = [S.left - F.left + st.clientLeft, S.top - F.top + st.clientTop]; hold.style.height = h + 'px'; st.replaceChildren(hold);
    // Safari leaves out pictures inside such an image, so the drawing is laid onto the finished one
    return { undo: () => st.replaceChildren(...kids), lay: async (url) => { const i = new Image(); i.src = url; await i.decode(); const o = document.createElement('canvas'); o.width = i.naturalWidth; o.height = i.naturalHeight; const x = o.getContext('2d'); x.drawImage(i, 0, 0); x.drawImage(c, Math.round(at[0] * 2), Math.round(at[1] * 2)); return o.toDataURL('image/png'); } };
  }

  async function save(f, btn) {
    const n = figs().indexOf(f) + 1, title = ((f.querySelector('.concept-title') || {}).textContent || 'figure').trim();
    const name = 'figure-' + String(n).padStart(2, '0') + '-' + slug(title) + '.png';
    const map = f.querySelector('svg.fd-map');
    if (map && window.fdSavePng) { window.fdSavePng(map, name, n); return; }
    const old = btn.textContent; let back = null; btn.textContent = '…'; btn.disabled = true;
    try {
      const h2i = await lib();
      const bg = getComputedStyle(f).backgroundColor, opaque = bg && !/rgba?\(.*,\s*0\)$/.test(bg) && bg !== 'transparent';
      f.style.counterReset = 'figno ' + (n - 1); // the clone is rendered out of context: keep its number (this element also increments)
      back = await flatten(f);
      let url = await h2i.toPng(f, { pixelRatio: 2, style: { margin: '0' }, backgroundColor: opaque ? bg : '#ffffff', filter: (el) => !(el.classList && el.classList.contains('fig-dl')) });
      f.style.counterReset = '';
      if (back) url = await back.lay(url);
      const a = document.createElement('a'); a.href = url; a.download = name; document.body.append(a); a.click(); a.remove();
    } catch (e) { f.style.counterReset = ''; console.error(e); btn.textContent = 'failed'; setTimeout(() => { btn.textContent = old; btn.disabled = false; }, 2000); return; } finally { if (back) back.undo(); }
    btn.textContent = old; btn.disabled = false;
  }

  function ensure() {
    for (const f of figs()) {
      if (f.querySelector('video') && !f.querySelector('img, canvas, svg')) continue; // nothing to take a still of
      const head = f.querySelector(':scope > header');
      if (!head || head.querySelector('.fig-dl')) continue;
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'fig-dl'; b.textContent = '↓ PNG'; b.title = 'Save this figure as a PNG image';
      b.addEventListener('click', () => save(f, b));
      head.append(b);
    }
  }
  ensure();
  new MutationObserver(ensure).observe(art, { childList: true, subtree: true });
})();
