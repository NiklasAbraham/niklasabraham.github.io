// The clickable atlas of the post on cartels and mafias. Country shapes and organisations: assets/mafia-article/atlas.json (bin/mafia_article/import.py),
// fetched when the figure comes near the screen.
(function () {
  'use strict';
  const root = document.getElementById('atlas'); if (!root) return;
  const load = () => fetch(root.dataset.src).then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); }).then(start).catch(() => { root.innerHTML = '<p class="mf-err">The atlas could not be loaded. Reload the page to try again.</p>'; });
  const io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { io.disconnect(); load(); } }, { rootMargin: '1200px' }); io.observe(root);
  function start({ land, orgs, views }) {
  const NS = 'http://www.w3.org/2000/svg';
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  root.innerHTML = `<div class="atlas-bar" role="group" aria-label="Region">${Object.keys(views).map((v, i) => `<button type="button" data-v="${v}" aria-pressed="${!i}">${v}</button>`).join('')}</div>
  <svg class="atlas-map" role="group" aria-label="Map of organisations by home base"><g class="l"></g><g class="p"></g></svg>
  <div class="atlas-lower"><div class="atlas-bar" style="border:0;padding-bottom:0"><select aria-label="Choose an organisation"></select></div><div class="atlas-peers"></div><div class="atlas-card" aria-live="polite"></div></div>`;
  const svg = root.querySelector('svg'), L = svg.querySelector('.l'), P = svg.querySelector('.p'), sel = root.querySelector('select'), peers = root.querySelector('.atlas-peers'), card = root.querySelector('.atlas-card');
  const shapes = {};
  for (const [c, [n, d]] of Object.entries(land)) { const p = document.createElementNS(NS, 'path'); p.setAttribute('d', d); p.innerHTML = `<title>${esc(n)}</title>`; L.appendChild(p); shapes[c] = p; }
  const regs = [...new Set(orgs.map((o) => o.reg))];
  sel.innerHTML = regs.map((r) => `<optgroup label="${esc(r)}">${orgs.map((o, i) => o.reg === r ? `<option value="${i}">${esc(o.name)}</option>` : '').join('')}</optgroup>`).join('');
  let view = Object.keys(views)[0], cur = 0, groups = [];
  function draw() {
    const [x, y, w] = views[view], h = w / 2, k = w / Math.max(320, svg.clientWidth || 720);   // map units per screen pixel
    svg.setAttribute('viewBox', `${x} ${y} ${w} ${h}`); groups = [];
    orgs.forEach((o, i) => { const g = groups.find((q) => Math.hypot(q.x - o.x, q.y - o.y) < 15 * k); if (g) g.m.push(i); else groups.push({ x: o.x, y: o.y, m: [i] }); });
    P.innerHTML = groups.map((g, i) => { const n = g.m.length, r = (n > 1 ? 7 + Math.min(5, Math.sqrt(n)) : 5.5) * k;
      return `<g class="pt${g.m.includes(cur) ? ' on' : ''}" data-i="${i}" tabindex="0" role="button" aria-label="${esc(g.m.map((j) => orgs[j].name).join(', '))}"><title>${esc(g.m.slice(0, 8).map((j) => orgs[j].name).join('\n') + (n > 8 ? '\n…' : ''))}</title><circle cx="${g.x}" cy="${g.y}" r="${r}" stroke-width="${1.4 * k}"/>${n > 1 ? `<text x="${g.x}" y="${g.y + 3.8 * k}" style="font-size:${10.5 * k}px">${n}</text>` : ''}</g>`; }).join('');
  }
  const link = (u) => { let h = u; try { h = new URL(u).hostname.replace(/^www\./, ''); } catch (e) { /* keep */ } return `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(h)}</a>`; };
  const claims = (a) => a.map((c) => `<p>${c.g ? `<span class="g ${c.g}">${c.g}</span> ` : ''}${esc(c.c)}${c.y ? ` (${esc(c.y)})` : ''}. <span style="color:var(--text-light)">${esc(c.o || '')}</span> ${c.s ? link(c.s) : ''}</p>`).join('');
  function show(i) {
    cur = i; const o = orgs[i]; sel.value = i;
    for (const p of Object.values(shapes)) p.classList.remove('on');
    o.co.forEach((c) => shapes[c] && shapes[c].classList.add('on'));
    draw();
    const g = groups.find((q) => q.m.includes(i));
    peers.innerHTML = g.m.length > 1 ? g.m.map((j) => `<button type="button" data-o="${j}" aria-pressed="${j === i}">${esc(orgs[j].name)}</button>`).join('') : '';
    const row = (t, v) => v ? `<dt>${t}</dt><dd>${v}</dd>` : '';
    card.innerHTML = `<h4>${esc(o.name)}</h4><p class="sub">${esc([o.type, o.base].filter(Boolean).join(' · '))}${o.f ? ` · founded ${esc(o.f)}` : ''}</p><dl>`
      + row('Named figures', o.lead.map((p) => `<p><strong>${esc(p.n)}</strong>, ${esc(p.r)}. ${esc(p.s)}${p.d ? ` <span style="color:var(--text-light)">(as of ${esc(p.d)})</span>` : ''}${p.l ? ` <em>Legal position:</em> ${esc(p.l)}` : ''} ${p.u ? link(p.u) : ''}</p>`).join('') || 'Nobody is named here: the sources give no person whom a court, a prosecutor, a sanctions list or the police have named as its head.')
      + row('How it is run', esc(o.str)) + row('Lines of business', esc(o.biz.join(', '))) + row('Role in drugs', esc(o.drug))
      + row('Size', o.size ? esc(o.size) : '') + row('Market share claims', o.sh.length ? claims(o.sh) : 'None published that names a source and a method.') + row('Money claims', claims(o.rev))
      + row('Rivals', esc(o.riv.join(', '))) + row('Partners', esc(o.al.join(', '))) + row('Latest', esc(o.now)) + row('Sources', `<span class="src">${o.src.map(link).join(' ')}</span>`) + '</dl>';
  }
  root.addEventListener('click', (e) => {
    const v = e.target.closest('[data-v]'), g = e.target.closest('g.pt'), b = e.target.closest('[data-o]');
    if (v) { view = v.dataset.v; root.querySelectorAll('[data-v]').forEach((x) => x.setAttribute('aria-pressed', x === v)); draw(); }
    if (g) show(groups[g.dataset.i].m[0]); if (b) show(+b.dataset.o);
  });
  P.addEventListener('keydown', (e) => { const g = e.target.closest('g.pt'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); show(groups[g.dataset.i].m[0]); } });
  sel.addEventListener('change', () => { show(+sel.value); });
  let t; window.addEventListener('resize', () => { clearTimeout(t); t = setTimeout(draw, 150); });
  show(0);
  }
})();
