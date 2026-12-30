// Page side, the same for every machine: controls, clock, names of the parts, numbers, phone view. The machine itself is LIVE (machines/<name>.live.js).
function mount(root) {
  if (root.dataset.on) return; root.dataset.on = '1';
  const $ = (q) => root.querySelector(q), $$ = (q) => [...root.querySelectorAll(q)], stage = $('.si-stage'), svgs = [...stage.querySelectorAll('svg')], foot = $('.si-read'), sr = $('.s1-sr'), sayEl = $('.s1-say'), cellEls = $$('.s1-cell b');
  // ids are made unique, so the same figure may stand on a page twice
  const uid = 'i' + Math.random().toString(36).slice(2, 8); $$('svg [id]').forEach((n) => (n.id = uid + n.id)); $$('svg [clip-path]').forEach((n) => n.setAttribute('clip-path', n.getAttribute('clip-path').replace('#', '#' + uid))); $$('svg use').forEach((n) => n.setAttribute('href', '#' + uid + n.getAttribute('href').slice(1)));
  const nodes = {}; $$('[data-k]').forEach((n) => (nodes[n.dataset.k] ??= []).push(n));
  const last = {}, set = (key, v, fn) => { if (last[key] === v) return; last[key] = v; fn(v); };
  const sink = { html: (n, h) => set(n, h, () => nodes[n]?.forEach((e) => (e.innerHTML = h))), attr: (n, a, v) => set(n + '@' + a, v, () => nodes[n]?.forEach((e) => e.setAttribute(a, v))), move: (n, v) => sink.attr(n, 'transform', `translate(${v[0].toFixed(1)} ${v[1].toFixed(1)})`) };
  const api = bound(geo(DATA.P), [0, 0, 0], DATA.s, DATA.args, sink, heat, heatTones), S = LIVE.init(DATA.args, PHYS), still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let named = null, quiet = 0;
  const words = () => { const p = LIVE.PARTS[named]; return p ? `<b>${p[0]}</b>: ${p[1]}` : ''; };
  function show() { const r = LIVE.read(S); r.cells?.forEach((c, i) => set('c' + i, c[1], (v) => (cellEls[i].textContent = v))); if (sayEl) set('say', r.say, (v) => (sayEl.innerHTML = v)); set('foot', words() || r.status || '', (v) => (foot.innerHTML = v)); for (const [key, b] of Object.entries(r.buttons ?? {})) set('b' + key, JSON.stringify(b), () => { const e = $(`button[data-c="${key}"]`); e.textContent = b.label; e.disabled = !!b.off; }); }
  const frameOne = (dt, jump) => { LIVE.step(S, dt, jump); LIVE.draw(api, S); show(); if (small && LIVE.pan) view(); };
  const tell = () => { clearTimeout(quiet); quiet = setTimeout(() => { const r = LIVE.read(S); sr.textContent = (r.cells ?? []).map((c) => `${c[0]} ${c[1]}`).join(', ') + '. ' + (r.say ?? r.status ?? '').replace(/<[^>]*>/g, ''); }, 800); };
  root.addEventListener('input', (e) => { const c = e.target.dataset?.c; if (!c) return; const v = +e.target.value, t = LIVE.format(c, v); S.set[c] = v; e.target.nextElementSibling.textContent = t; e.target.setAttribute('aria-valuetext', t); if (still) frameOne(0, true); tell(); });
  root.addEventListener('click', (e) => { const c = e.target.closest('button[data-c]')?.dataset.c; if (!c) return; LIVE.act?.(S, c, still); root.querySelectorAll('input[data-c]').forEach((i) => { const v = S.set[i.dataset.c]; if (v !== undefined && +i.value !== v) { i.value = v; i.nextElementSibling.textContent = LIVE.format(i.dataset.c, v); i.setAttribute('aria-valuetext', LIVE.format(i.dataset.c, v)); } }); /* a button may move a slider */ if (still) frameOne(0, true); else show(); tell(); });
  // names: hover, tap, or arrow keys while the stage has the focus
  const keys = Object.keys(LIVE.PARTS).filter((p) => $(`[data-n="${p}"]`));
  function name(p) { if (p === named) return; named = p; $$('[data-n][data-lit]').forEach((n) => n.removeAttribute('data-lit')); if (p) $$(`[data-n="${p}"]`).forEach((n) => n.setAttribute('data-lit', '')); show(); }
  const part = (e) => e.target.closest?.('[data-n]')?.dataset.n ?? null;
  let down = null; stage.addEventListener('pointerdown', (e) => (down = [e.clientX, e.clientY]));
  stage.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') name(part(e)); }); stage.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') name(null); });
  stage.addEventListener('click', (e) => { if (down && Math.hypot(e.clientX - down[0], e.clientY - down[1]) < 9) name(part(e)); });
  stage.addEventListener('keydown', (e) => { const i = keys.indexOf(named), d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (d) { name(keys[i < 0 ? (d > 0 ? 0 : keys.length - 1) : (i + d + keys.length) % keys.length]); sr.textContent = LIVE.PARTS[named].join(': '); } else if (e.key === 'Escape') name(null); else return; e.preventDefault(); });
  stage.addEventListener('blur', () => name(null));
  // phone: a closer view; a machine that travels may export pan(state) → [right, down] in screen metres
  let small = false; const view = () => { const [x, y, w, h] = DATA.views[small ? 'phone' : 'desk'], p = small && LIVE.pan ? LIVE.pan(S) : [0, 0], q = api.g.k * DATA.s, v = [(x + p[0] * q).toFixed(1), (y + p[1] * q).toFixed(1), w, h].join(' '); set('view', v, () => svgs.forEach((n) => n.setAttribute('viewBox', v))); };
  const size = () => { small = stage.clientWidth < 560 && !!DATA.views.phone; view(); }; new ResizeObserver(size).observe(stage);
  root.figure = { state: S, name, run: (sec, n = 1) => { for (let i = 0; i < n; i++) LIVE.step(S, sec, false); LIVE.draw(api, S); show(); view(); }, set: (o) => { for (const [c, v] of Object.entries(o)) { const e = $(`input[data-c="${c}"]`); e.value = v; e.dispatchEvent(new Event('input', { bubbles: true })); } } };
  frameOne(0, true); size(); if (still) return;
  // a browser that paints slowly gets fewer pictures, never a page that does not scroll: the model keeps its own time, the pause between two pictures is at least as long as painting took
  let owed = 0, cost = 0, at = performance.now(), until = 0, drew = false;
  root.figure.loop = loop(stage, () => {
    const now = performance.now(), gap = now - at; at = now; if (drew && gap < 1500) { cost = cost * 0.7 + gap * 0.3; until = cost > 45 ? now + Math.min(400, cost * 1.5) : 0; } drew = false;
    owed = Math.min(0.6, owed + (gap > 1500 ? 0.016 : gap / 1000)); if (now < until) return;
    for (; owed > 0.05; owed -= 0.05) LIVE.step(S, 0.05, false); frameOne(owed, false); owed = 0; drew = true;
  });
}
