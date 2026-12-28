(() => {
const D = window.WALK, root = document.getElementById('walk'), $ = (s) => root.querySelector(s);
const NS = 'http://www.w3.org/2000/svg';
const film = new URLSearchParams(location.search).has('film');
if (film) document.body.classList.add('film');
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const media = $('.wk-media'), lines = $('.wk-lines'), labels = $('.wk-labels'), screen = $('.wk-screen');
if (film) D.forEach((st) => st.media.forEach((m) => { m.show = Math.round(m.show * 7.8) / 10; }));
const dur = (it) => it.show;
let s = 0, k = 0, tau = 0, playing = false, live = false, last = 0, els = [];

/* ---------- plan of the works (own drawing) ---------- */
const P = [[62,66],[150,52],[236,66],[236,156],[172,188],[108,222],[62,278],[62,348],[140,366],[182,424],[244,480]];
function plan() {
  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('viewBox', '0 0 280 520'); svg.setAttribute('role', 'img'); svg.setAttribute('aria-label', 'Plan of the works with the current position');
  const st = 'stroke="#04204b" stroke-width="1.3"', hall = 'fill="#eef1f7" stroke="#8b98b3" stroke-width="1"';
  let g = `<path d="M0 0H30C22 40 36 80 26 130S14 190 0 205Z" fill="#cfe0f3"/>
  <path d="M8 40q9 -8 16 0v50h-16z" fill="#8b98b3" ${st}/>
  <path d="M36 42 L84 34 L90 48 L42 56Z" fill="#b4552f"/><path d="M38 66 L88 58 L94 72 L44 80Z" fill="#b4552f" opacity=".75"/><path d="M40 92 L92 84 L97 98 L46 106Z" fill="#3a3f4a"/>
  <g ${st} fill="#fff">${Array.from({length:14},(_, i)=>`<rect x="${120+i*4.6}" y="34" width="3.6" height="34"/>`).join('')}<rect x="190" y="30" width="7" height="44"/></g>
  <rect x="206" y="56" width="64" height="20" ${hall}/><path d="M212 66h52" stroke="#b4552f" stroke-width="6" stroke-dasharray="7 2"/>
  <circle cx="236" cy="156" r="17" fill="#fff" ${st}/><circle cx="236" cy="156" r="8" fill="#b4552f"/>
  <g fill="#fff" ${st}><circle cx="268" cy="134" r="7"/><circle cx="268" cy="152" r="7"/><circle cx="268" cy="170" r="7"/></g>
  <path d="M205 130 L228 147" ${st}/>
  <rect x="152" y="172" width="54" height="34" ${hall}/><path d="M222 165 L160 194" stroke="#b4552f" stroke-width="3" fill="none"/>
  <path d="M172 188 L108 222 L66 262" stroke="#8b98b3" stroke-width="7" fill="none" stroke-dasharray="1.5 3"/>
  <g fill="#3a3f4a"><ellipse cx="108" cy="222" rx="16" ry="7" transform="rotate(-28 108 222)"/></g>
  <rect x="24" y="254" width="96" height="122" ${hall}/>
  <g fill="#fff" ${st}><circle cx="62" cy="278" r="12"/><circle cx="92" cy="278" r="12"/><circle cx="62" cy="348" r="10"/></g>
  <path d="M55 270l14 16M55 286l14-16" ${st}/>
  <rect x="122" y="340" width="40" height="54" ${hall}/><path d="M134 348v14q0 26 30 30" stroke="#b4552f" stroke-width="4" fill="none"/>
  <path d="M148 388 L258 500" stroke="#eef1f7" stroke-width="34" /><g ${st} fill="#fff">${[[170,411],[186,427],[194,435],[202,443],[210,451],[218,459]].map(([x,y])=>`<rect x="${x-2}" y="${y-11}" width="4" height="22" transform="rotate(-45 ${x} ${y})"/>`).join('')}</g>
  <g fill="#8b98b3" ${st}>${[[228,495],[244,499],[260,495],[236,509],[252,509]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="6"/>`).join('')}</g>
  <g font-size="12" fill="#6b7280">
  <text x="34" y="24">ore and coal</text><text x="128" y="22">coke ovens</text><text x="212" y="48">sinter</text><text x="180" y="132">furnace</text><text x="142" y="222">cast house</text><text x="30" y="212">torpedo rail</text><text x="26" y="396">steel shop</text><text x="170" y="350">caster</text><text x="112" y="468">rolling mill</text><text x="180" y="518">coils</text></g>`;
  const route = 'M' + P.map((p) => p.join(' ')).join(' L');
  g += `<path id="wk-route" d="${route}" fill="none" stroke="#0b4fc0" stroke-width="1.5" stroke-dasharray="3 4"/><path class="done" d="${route}" fill="none" stroke="#0b4fc0" stroke-width="3" stroke-linejoin="round"/>`;
  g += P.map(([x,y],i)=>`<g class="stop" data-i="${i}" style="cursor:pointer"><circle cx="${x}" cy="${y}" r="9.5" fill="#fff" stroke="#0b4fc0" stroke-width="1.5"/><text x="${x}" y="${y+3.8}" text-anchor="middle" font-size="10.5" fill="#04204b">${i+1}</text></g>`).join('');
  g += `<circle class="you" r="11" fill="#0b4fc0" stroke="#fff" stroke-width="3"/><text class="youn" text-anchor="middle" font-size="11" font-weight="700" fill="#fff"></text>`;
  svg.innerHTML = g; $('.wk-plan').append(svg);
  svg.querySelectorAll('.stop').forEach((e) => e.addEventListener('click', () => go(+e.dataset.i)));
  return svg;
}
const svg = plan();
const done = svg.querySelector('.done'), you = svg.querySelector('.you'), youn = svg.querySelector('.youn');
const cum = [0]; for (let i = 1; i < P.length; i++) cum.push(cum[i-1] + Math.hypot(P[i][0]-P[i-1][0], P[i][1]-P[i-1][1]));
const total = cum[cum.length-1];
let pos = 0; // length along the route, eased towards the current stop
function drawPos(len) {
  pos = len; const p = done.getPointAtLength(len);
  you.setAttribute('cx', p.x); you.setAttribute('cy', p.y); youn.setAttribute('x', p.x); youn.setAttribute('y', p.y + 4); youn.textContent = s + 1;
  done.setAttribute('stroke-dasharray', `${len} ${total}`);
  // on a phone the plan is a window that travels along with you
  svg.setAttribute('viewBox', root.clientWidth <= 760 ? `0 ${Math.max(0, Math.min(320, p.y - 112))} 280 200` : '0 0 280 520');
}
let tween = 0;
function moveTo(i) {
  cancelAnimationFrame(tween);
  if (reduced || film) return drawPos(cum[i]);
  const a = pos, b = cum[i], t0 = performance.now();
  const step = (n) => { const u = Math.min(1, (n - t0) / 900), e = u < .5 ? 2*u*u : 1 - 2*(1-u)*(1-u); drawPos(a + (b - a) * e); if (u < 1) tween = requestAnimationFrame(step); };
  tween = requestAnimationFrame(step);
}

/* ---------- media ---------- */
function make(it) {
  let e;
  if (it.type === 'video') { e = document.createElement('video'); e.muted = true; e.loop = true; e.playsInline = true; e.preload = 'auto'; e.poster = it.poster; e.src = it.src; e.setAttribute('aria-label', it.alt); }
  else { e = document.createElement('img'); e.src = it.src; e.alt = it.alt; }
  return e;
}
function push(it, t) { const u = reduced ? 0 : Math.min(1, t / it.show); return { sc: it.type === 'photo' ? 1 + .08 * u : 1 }; }
function paint() {
  const it = D[s].media[k], e = els[els.length-1]; if (!e) return;
  const { sc } = push(it, tau), [ox, oy] = it.focus || [50, 50];
  if (it.type === 'photo') { e.style.transformOrigin = `${ox}% ${oy}%`; e.style.transform = `scale(${sc})`; }
  const W = screen.clientWidth, H = screen.clientHeight;
  lines.setAttribute('viewBox', `0 0 ${W} ${H}`);
  let l = '';
  (it.labels || []).forEach(([txt, x, y, lx, ly], i) => {
    const px = (ox + (x - ox) * sc) * W / 100, py = (oy + (y - oy) * sc) * H / 100;
    l += `<line x1="${lx*W/100}" y1="${ly*H/100}" x2="${px}" y2="${py}"/><circle cx="${px}" cy="${py}" r="4"/>`;
    const num = labels.querySelectorAll('b')[i]; if (num) { num.style.left = px + 'px'; num.style.top = py + 'px'; }
  });
  lines.innerHTML = l;
  $('.wk-bar i').style.width = (100 * (s + (D[s].media.slice(0,k).reduce((a,m)=>a+dur(m),0) + tau) / D[s].media.reduce((a,m)=>a+dur(m),0)) / D.length) + '%';
}
function show() {
  if (!live) return;
  const st = D[s], it = st.media[k];
  const e = make(it); media.append(e); els.push(e);
  requestAnimationFrame(() => e.classList.add('on'));
  if (film) { e.classList.add('on'); e.style.transition = 'none'; }
  while (els.length > (film ? 1 : 2)) els.shift().remove();
  if (els.length === 2) { const old = els[0]; setTimeout(() => { if (els[0] === old && els.length === 2) els.shift().remove(); }, 480); }
  if (e.tagName === 'VIDEO' && playing && !film) e.play().catch(() => {});
  labels.innerHTML = (it.labels || []).map(([txt, , , lx, ly], i) => `<span style="left:${lx}%;top:${ly}%">${txt}</span><b>${i+1}</b>`).join('');
  $('.wk-legend').innerHTML = (it.labels || []).map(([txt], i) => `<li><b>${i+1}</b>${txt}</li>`).join('');
  $('.wk-year').innerHTML = `<strong>${it.year === 'undated' ? 'date not stated' : it.year}</strong>${it.plant}`;
  $('.wk-today').textContent = it.today || '';
  $('.wk-credit').innerHTML = `${it.type === 'video' ? 'Film' : 'Photo'}${st.media.length > 1 ? ` ${k+1} of ${st.media.length}` : ''}: <a href="${it.page}" target="_blank" rel="noopener">${it.title}</a>, ${it.author}, ${it.licence}. ${it.edit}`;
  paint();
  const nx = st.media[k+1] || D[(s+1) % D.length].media[0];
  if (nx.type === 'photo') new Image().src = nx.src;
}
function caption() {
  const st = D[s];
  $('.wk-cap h3').textContent = `${s+1}. ${st.name}`;
  $('.wk-text').textContent = st.text; $('.wk-in').textContent = st.in; $('.wk-out').textContent = st.out;
  $('.wk-count').textContent = `Station ${s+1} of ${D.length}`;
  [...$('.wk-chapters').children].forEach((b, i) => { if (i === s) { b.setAttribute('aria-current', 'step'); const n = b.parentNode; n.scrollLeft = b.offsetLeft - n.offsetLeft - n.clientWidth / 2 + b.clientWidth / 2; } else b.removeAttribute('aria-current'); });
}
function go(i, kk = 0) { s = (i + D.length) % D.length; k = kk; tau = 0; caption(); moveTo(s); show(); }
function setPlaying(v) {
  playing = v; $('[data-a=play]').textContent = v ? 'Pause' : 'Play';
  const e = els[els.length-1]; if (e && e.tagName === 'VIDEO') v ? e.play().catch(() => {}) : e.pause();
  if (v) { last = performance.now(); requestAnimationFrame(loop); }
}
let looping = false;
function loop() {
  if (looping) return; looping = true;
  const step = (now) => {
    if (!playing) { looping = false; return; }
    tau += Math.min(.1, Math.max(0, (now - last) / 1000)); last = now;
    if (tau >= dur(D[s].media[k])) {
      if (k + 1 < D[s].media.length) { k++; tau = 0; show(); }
      else if (s + 1 < D.length) go(s + 1);
      else { tau = dur(D[s].media[k]); paint(); setPlaying(false); looping = false; return; }
    }
    paint(); requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}
D.forEach((st, i) => { const b = document.createElement('button'); b.type = 'button'; b.innerHTML = `<b>${i+1}</b><i>${st.short}</i>`; b.addEventListener('click', () => go(i)); $('.wk-chapters').append(b); });
const act = { prev: () => go(Math.max(0, s - 1)), next: () => go(Math.min(D.length - 1, s + 1)), play: () => { if (!playing && s === D.length - 1 && tau >= dur(D[s].media[k])) go(0); setPlaying(!playing); } };
root.querySelectorAll('[data-a]').forEach((b) => b.addEventListener('click', () => act[b.dataset.a]()));
screen.addEventListener('click', () => act.play());
root.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowRight') act.next(); else if (e.key === 'ArrowLeft') act.prev();
  else if (e.key === 'Home') go(0); else if (e.key === 'End') go(D.length - 1);
  else if (e.key === ' ' && e.target.tagName !== 'BUTTON') act.play(); else return;
  e.preventDefault();
});
let sx = null;
screen.addEventListener('touchstart', (e) => { sx = e.touches[0].clientX; }, { passive: true });
screen.addEventListener('touchend', (e) => { if (sx == null) return; const d = e.changedTouches[0].clientX - sx; if (Math.abs(d) > 50) { e.preventDefault(); d < 0 ? act.next() : act.prev(); } sx = null; });
new ResizeObserver(() => { drawPos(pos); paint(); }).observe(screen);
caption(); drawPos(0);
new IntersectionObserver((en, o) => { if (en[0].isIntersecting) { o.disconnect(); live = true; show(); } }, { rootMargin: '300px' }).observe(root);
new IntersectionObserver((en) => { if (!en[0].isIntersecting && playing) setPlaying(false); }).observe(root);

/* film capture: put the card at time T of the whole run */
window.__len = D.reduce((a, st) => a + st.media.reduce((b, m) => b + m.show, 0), 0);
let shown = '';
window.__seek = async (T) => {
  live = true;
  let t = T, i = 0, j = 0;
  outer: for (i = 0; i < D.length; i++) for (j = 0; j < D[i].media.length; j++) { if (t < D[i].media[j].show || (i === D.length-1 && j === D[i].media.length-1)) break outer; t -= D[i].media[j].show; }
  if (shown !== i + '.' + j) { shown = i + '.' + j; s = i; k = j; caption(); tau = t; show(); }
  tau = t;
  const local = D[i].media.slice(0, j).reduce((a, m) => a + m.show, 0) + t;
  const u = Math.min(1, local / 1.2);
  drawPos(i === 0 ? 0 : cum[i-1] + (cum[i] - cum[i-1]) * u * u * (3 - 2*u));
  const e = els[els.length-1], it = D[i].media[j];
  if (it.type === 'video') {
    if (e.readyState < 2) await new Promise((r) => e.addEventListener('loadeddata', r, { once: true }));
    const want = t % it.len;
    if (Math.abs(e.currentTime - want) > .01) await new Promise((r) => { e.addEventListener('seeked', r, { once: true }); e.currentTime = want; });
  } else await e.decode().catch(() => {});
  paint();
};
})();
