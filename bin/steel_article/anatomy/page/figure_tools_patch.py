# The site's download button (assets/js/figure-tools.js, used by ten posts): two repairs, applied by golive.py.
# 1. the outer margin of a figure was copied into the image: a white strip on top, the end cut off.  2. machines of thousands of parts are drawn into a canvas first (seconds instead of half a minute).
OLD_CALL = "const url = await h2i.toPng(f, { pixelRatio: 2,"
NEW_CALL = "back = await flatten(f);\n      let url = await h2i.toPng(f, { pixelRatio: 2, style: { margin: '0' },"
FLAT = r'''  // a machine (div.si-stage) has thousands of parts, and html-to-image copies every style of each one: draw the stage in one piece with its own style sheet, leave its place empty while the image is made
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

'''
def patch(t):
    if 'flatten(f)' in t: return t
    for old, new in ((OLD_CALL, NEW_CALL), ("      const a = document.createElement('a'); a.href = url;", "      if (back) url = await back.lay(url);\n      const a = document.createElement('a'); a.href = url;"), ("    const old = btn.textContent; btn.textContent = '…'; btn.disabled = true;\n", "    const old = btn.textContent; let back = null; btn.textContent = '…'; btn.disabled = true;\n"),
                     ("btn.textContent = old; btn.disabled = false; }, 2000); return; }", "btn.textContent = old; btn.disabled = false; }, 2000); return; } finally { if (back) back.undo(); }"),
                     ("  async function save(f, btn) {", FLAT + "  async function save(f, btn) {")):
        assert t.count(old) == 1, (t.count(old), old); t = t.replace(old, new)
    return t
