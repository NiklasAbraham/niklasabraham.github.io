// Visitor counter: the notice, the answer, and, only after "Allow", reading time and depth. Without an answer nothing is stored in the browser and nothing is sent from here.
// Cookies: nab_consent (yes | no, 180 days) remembers the answer; nab_id (random, 180 days) exists only after "Allow". Privacy policy: /datenschutz/#zaehlung
(function () {
  'use strict';
  const box = document.getElementById('nab-consent'); if (!box) return;
  const get = (k) => (document.cookie.match('(?:^|; )' + k + '=([^;]*)') || [])[1] || '';
  const set = (k, v, days) => { document.cookie = `${k}=${v}; Path=/; Max-Age=${days * 86400}; SameSite=Lax${location.protocol === 'https:' ? '; Secure' : ''}`; };
  const rnd = () => [...crypto.getRandomValues(new Uint8Array(16))].map((b) => b.toString(16).padStart(2, '0')).join('');
  const send = (o) => fetch('/_c', { method: 'POST', body: JSON.stringify(o), keepalive: true, credentials: 'omit' }).catch(() => {});
  const view = rnd(); let on = false, sec = 0, depth = 0, sent = -1, timer = 0, touched = Date.now();
  function report() { if (on && sec !== sent) { sent = sec; send({ id: get('nab_id'), view, path: location.pathname, seconds: sec, depth }); } }
  // A second counts while the page is in front and something was moved, pressed or scrolled in the last minute
  function tick() { if (document.hidden || Date.now() - touched > 60000) return; sec++; const a = document.querySelector('article') || document.body, r = a.getBoundingClientRect(); depth = Math.max(depth, Math.min(100, Math.max(0, Math.round((innerHeight - r.top) / Math.max(1, r.height) * 100)))); if (sec === 10 || sec % 60 === 0) report(); }
  const alive = () => { touched = Date.now(); };
  function start() { if (on || !get('nab_id')) return; on = true; timer = setInterval(tick, 1000); for (const e of ['scroll', 'pointermove', 'pointerdown', 'keydown']) addEventListener(e, alive, { passive: true }); }
  function stop() { on = false; clearInterval(timer); for (const e of ['scroll', 'pointermove', 'pointerdown', 'keydown']) removeEventListener(e, alive); }
  document.addEventListener('visibilitychange', () => { if (document.hidden) report(); }); addEventListener('pagehide', report);
  box.addEventListener('click', (e) => {
    const a = e.target.closest('[data-consent]'); if (!a) return; const yes = a.dataset.consent === 'yes', id = get('nab_id');
    set('nab_consent', yes ? 'yes' : 'no', 180);
    if (yes) { if (!id) set('nab_id', rnd(), 180); start(); } else { stop(); if (id) { send({ forget: id }); set('nab_id', '', 0); } }
    box.hidden = true;
  });
  for (const a of document.querySelectorAll('[data-consent-open]')) a.addEventListener('click', (e) => { e.preventDefault(); box.hidden = false; box.querySelector('button').focus(); });
  const c = get('nab_consent'); if (c === 'yes' && get('nab_id')) start(); else if (c !== 'no') box.hidden = false;
})();
