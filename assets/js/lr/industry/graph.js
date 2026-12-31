/* The whole graph of German industry: network (packed circles), map of Germany, tree of one node, path between two.
   Data: layout.json (drawing) and graph_detail.json (facts), both from bin/industry_article/05_layout.py. No library. */
const norm = s => s.toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss').normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const fmt = n => n == null ? '' : Number(n).toLocaleString('en-GB', {maximumFractionDigits: 2});
const TN = {group: 'Group', company: 'Company', site: 'Plant or site', startup: 'Start-up', owner_family: 'Owner: family or person', owner_foundation: 'Owner: foundation', owner_state: 'Owner: a state', owner_fund: 'Owner: fund, investor or company from abroad', state: 'Federal state', sector: 'Branch', region: 'Region'};
const STN = {BW: 'Baden-Württemberg', BY: 'Bavaria', BE: 'Berlin', BB: 'Brandenburg', HB: 'Bremen', HH: 'Hamburg', HE: 'Hesse', MV: 'Mecklenburg-Vorpommern', NI: 'Lower Saxony', NW: 'North Rhine-Westphalia', RP: 'Rhineland-Palatinate', SL: 'Saarland', SN: 'Saxony', ST: 'Saxony-Anhalt', SH: 'Schleswig-Holstein', TH: 'Thuringia'};
// edge type -> family of edges
const EF = {owns: 'own', subsidiary_of: 'tree', site_of: 'tree', partner_of: 'biz', supplies: 'biz', invested_in: 'vc', acquired: 'vc', flows_to: 'flow', makes: 'ctx', founded_in: 'ctx', located_in: 'ctx'};
const EN = {own: 'Ownership', tree: 'Subsidiaries and plants', biz: 'Partners and supply', vc: 'Money into start-ups', flow: 'Flows between states'};
// sentences: forward (source is the subject), backward (target is the subject)
const SAY = {owns: ['owns', 'is owned by'], subsidiary_of: ['is a subsidiary of', 'has the subsidiary'], site_of: ['is a plant of', 'has the plant'], partner_of: ['is a partner of', 'is a partner of'], supplies: ['supplies', 'is supplied by'], invested_in: ['invested in', 'has the investor'], acquired: ['bought', 'was bought by'], makes: ['belongs to the branch', 'includes'], founded_in: ['was founded in', 'is the birthplace of'], located_in: ['is located in', 'is home to'], flows_to: ['sends goods to', 'receives goods from']};
let cache = null;

async function data(K) {
  if (cache) return cache;
  cache = (async () => {
    const L = await K.json('layout.json'), n = L.ids.length, ix = new Map(L.ids.map((d, i) => [d, i]));
    const T = i => L.types[L.type[i]]; L.ids.forEach((_, i) => { if (T(i) === 'state') L.name[i] = STN[L.states[L.state[i]]] || L.name[i]; if (L.name[i] === 'Deutschland') L.name[i] = 'Federal Republic of Germany'; }); const adj = Array.from({length: n}, () => []);
    L.e.forEach((e, k) => { adj[e[0]].push([e[1], k, 0]); adj[e[1]].push([e[0], k, 1]); });
    const kids = Array.from({length: n}, () => []);
    L.par.forEach((p, i) => { if (p >= 0) kids[p].push(i); });
    const imp = L.ids.map((_, i) => Math.sqrt(L.emp[i]) * (T(i) === 'site' ? .25 : 1) + 6 * Math.sqrt(adj[i].length) + (T(i).startsWith('owner') ? 14 : 0) + (T(i) === 'group' ? 20 : 0) - (T(i) === 'sector' || T(i) === 'state' ? 1e4 : 0));
    const order = [...imp.keys()].sort((a, b) => imp[b] - imp[a]);
    kids.forEach(k => k.sort((a, b) => imp[b] - imp[a]));
    const g = {L, n, ix, T, adj, kids, imp, order, key: L.name.map(norm), et: k => L.etypes[L.e[k][2]], ef: k => EF[L.etypes[L.e[k][2]]] || 'ctx', D: null};
    g.detail = K.json('graph_detail.json').then(D => { g.D = D; return D; }).catch(() => null);
    g.fact = (i, f) => g.D ? g.D.n[i][g.D.cols.indexOf(f)] || null : null;
    return g;
  })();
  return cache;
}

function css(K) {
  const c = K.c;
  return `.igx{--ink:${c.ink};--a:${c.a};--b:${c.b};--d:${c.d};--mut:${c.mut};--line:${c.line};--soft:${c.soft};--paper:${c.paper || '#fff'};color:var(--ink);font-size:14px;line-height:1.4;position:relative;text-align:left}
.igx *{box-sizing:border-box}.igx button,.igx input,.igx select{font:inherit;color:inherit}
.igx [hidden]{display:none!important}.igx .gx-tb{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 8px;align-items:center}
.igx .gx-bt,.igx select,.igx input{border:1px solid var(--line);background:var(--paper);border-radius:7px;padding:6px 11px;min-height:36px;cursor:pointer}
.igx input{cursor:text;width:100%}.igx .gx-bt:hover{border-color:var(--ink)}.igx .gx-bt[aria-pressed=true]{background:var(--ink);color:var(--paper);border-color:var(--ink)}
.igx .gx-bt:disabled{opacity:.4;cursor:default}
.igx .gx-sg{display:flex}.igx .gx-sg .gx-bt{border-radius:0;margin-left:-1px}.igx .gx-sg .gx-bt:first-child{border-radius:7px 0 0 7px;margin:0}.igx .gx-sg .gx-bt:last-child{border-radius:0 7px 7px 0}
.igx .gx-se{position:relative;flex:1 1 210px;min-width:150px}.igx .gx-ls{position:absolute;z-index:9;left:0;right:0;top:40px;background:var(--paper);border:1px solid var(--line);border-radius:8px;box-shadow:0 8px 24px rgba(0,0,0,.13);max-height:300px;overflow:auto;margin:0;padding:4px;list-style:none}
.igx .gx-ls li{margin:0;padding:6px 8px;border-radius:5px;cursor:pointer;display:flex;gap:8px;justify-content:space-between}.igx .gx-ls li[aria-selected=true]{background:var(--soft)}.igx small{color:var(--mut);font-size:12.5px}
.igx .gx-fl{border:1px solid var(--line);border-radius:8px;padding:10px;margin:0 0 8px;display:flex;flex-wrap:wrap;gap:8px 14px;align-items:center}.igx .gx-fl label{display:flex;gap:6px;align-items:center}.igx .gx-fl input{width:auto;min-height:0}
.igx .gx-st{position:relative;border:1px solid var(--line);border-radius:8px;overflow:hidden;background:var(--paper)}
.igx canvas{display:block;touch-action:pan-y;cursor:grab;outline-offset:-3px}.igx .gx-zm{position:absolute;right:10px;bottom:10px;display:flex;gap:4px}.igx .gx-zm .gx-bt{width:36px;padding:0}
.igx .gx-rd{position:absolute;left:10px;bottom:8px;font-size:12.5px;color:var(--mut);background:var(--paper);padding:1px 5px;border-radius:4px;pointer-events:none;max-width:72%}
.igx .gx-tr{position:absolute;inset:0;background:var(--paper);display:flex}.igx .gx-tm{flex:1;overflow:auto;padding:14px;min-width:0}.igx .gx-pn{width:270px;border-left:1px solid var(--line);overflow:auto;padding:14px;background:var(--soft)}
.igx .gx-pn h4,.igx .gx-pn p{margin:0 0 8px}.igx .gx-pn h4{font-size:18px;line-height:1.25;color:var(--ink)}.igx dl{display:grid;grid-template-columns:auto 1fr;gap:3px 10px;margin:0 0 10px;font-size:13.5px}.igx dt{color:var(--mut);font-weight:400}.igx dd{margin:0;overflow-wrap:anywhere}
.igx .gx-lv{display:flex;flex-wrap:wrap;gap:6px;justify-content:center}.igx .gx-lb{font-size:12.5px;color:var(--mut);text-align:center;margin:0 0 5px}.igx .gx-vl{width:1px;height:16px;background:var(--mut);margin:4px auto}
.igx .gx-ch{border:1px solid var(--line);border-left:4px solid var(--k,var(--ink));background:var(--paper);border-radius:5px;padding:5px 8px;text-align:left;cursor:pointer;font-size:13.5px;line-height:1.25;max-width:230px;min-height:32px}.igx .gx-ch:hover,.igx .gx-ch:focus-visible{border-color:var(--ink)}.igx .gx-ch b{font-weight:600}.igx .gx-ch small{display:block}
.igx .gx-me{font-size:17px;background:var(--ink);color:var(--paper);border-color:var(--ink);max-width:90%;padding:9px 14px}.igx .gx-me small{color:inherit;opacity:.8}
.igx .gx-gr{display:grid;grid-template-columns:1fr;gap:16px}.igx .gx-gr.gx-sd{grid-template-columns:minmax(0,1fr) 180px}.igx .gx-cs{column-width:165px;column-gap:14px;margin-top:4px}.igx .gx-cs>div{break-inside:avoid;margin:0 0 12px}.igx .gx-cs .gx-ch{width:100%;max-width:none}
.igx ul.gx-k{list-style:none;margin:0 0 0 9px;padding:0;border-left:1px solid var(--line)}.igx ul.gx-k li{margin:0;padding:0 0 0 10px;position:relative}.igx ul.gx-k li:before{content:"";position:absolute;left:0;top:13px;width:7px;border-top:1px solid var(--line)}
.igx .gx-ln{border:0;background:none;padding:3px 0;font-size:13px;text-align:left;cursor:pointer;line-height:1.25}.igx .gx-ln:hover{text-decoration:underline}.igx .gx-sid .gx-ch{width:100%;margin:0 0 5px}.igx .gx-sid .gx-lb{text-align:left;margin-top:8px}
.igx .gx-ph{max-width:520px;margin:0 auto}.igx .gx-ph .gx-ch{width:100%;max-width:none;font-size:15px}.igx .gx-ph p{margin:0;padding:7px 0 7px 18px;border-left:2px solid var(--b);margin-left:18px;font-size:13.5px}
.igx.gx-nr .gx-tr{flex-direction:column;position:relative;inset:auto}.igx.gx-nr .gx-pn{width:auto;border-left:0;border-top:1px solid var(--line)}.igx.gx-nr .gx-gr.gx-sd{grid-template-columns:1fr}.igx.gx-nr .gx-tm{overflow:visible}.igx.gx-nr .gx-cs{column-width:140px}
.igx .gx-lg{display:flex;flex-wrap:wrap;gap:4px 14px;font-size:12.5px;color:var(--mut);margin:7px 0 0}.igx .gx-lg i{display:inline-block;width:10px;height:10px;border-radius:50%;margin-right:5px;vertical-align:-1px}`;
}

function engine(K, g, box, w, h, o = {}) {
  const {L, n, T} = g, c = K.c, red = matchMedia('(prefers-reduced-motion: reduce)').matches, port = w < 600;
  const cv = K.h('canvas', {tabindex: o.tour ? -1 : 0, 'aria-label': 'Drawing of the graph. Use the search field to reach every node by keyboard.'}); box.append(cv);
  const dpr = Math.min(2, devicePixelRatio || 1); cv.width = w * dpr; cv.height = h * dpr; cv.style.width = w + 'px'; cv.style.height = h + 'px';
  const x = cv.getContext('2d'), font = "Inter,'Hanken Grotesk',system-ui,sans-serif"; document.fonts && Promise.all([400, 600].map(q => document.fonts.load(q + ' 13px Inter'))).then(() => { wid.clear(); ask(); });
  const cx = L.clusters.map(q => port ? q.px - q.x : 0), cy = L.clusters.map(q => port ? q.py - q.y : 0);
  const X = L.x.map((v, i) => v + cx[L.c[i]]), Y = L.y.map((v, i) => v + cy[L.c[i]]);
  const hasM = L.mx.map(v => v != null), S = {m: 0, V: null, hl: null, lab: null, path: null, vis: null, ed: {own: 1, tree: 1, biz: 0, vc: 0, flow: 0}, hover: -1, sel: -1, maxFlow: 1};
  L.e.forEach((e, k) => { if (g.ef(k) === 'flow') S.maxFlow = Math.max(S.maxFlow, e[3] || 0); });
  const col = i => { const t = T(i); return t.startsWith('owner') ? c.b : t === 'startup' ? c.d : t === 'site' ? K.mix(c.a, c.paper || '#fff', .5) : t === 'company' ? c.a : c.ink; };
  const cols = L.ids.map((_, i) => col(i));
  const wid = new Map(), tw = (s, f) => { const k = f + s; if (!wid.has(k)) { x.font = f; wid.set(k, x.measureText(s).width); } return wid.get(k); };
  const P = i => { const m = S.m; return m === 0 ? [X[i], Y[i]] : m === 1 ? [L.mx[i], L.my[i]] : hasM[i] ? [X[i] + (L.mx[i] - X[i]) * m, Y[i] + (L.my[i] - Y[i]) * m] : [X[i], Y[i]]; };
  const on = i => (S.m < 1 || hasM[i]) && T(i) !== 'sector' && !(T(i) === 'state' && S.m < .5 && !(S.hl && S.hl.has(i)));
  const rad = i => Math.max(T(i) === 'site' ? 1 : 1.5, L.r[i] * S.V.k * (S.m > .5 ? .42 : 1)) * (T(i) === 'state' ? .01 : 1);
  function fitBox(b, pad = 26) { const k = Math.min((Math.max(w, 120) - 2 * pad) / Math.max(b[2] - b[0], 1), (h - 2 * pad) / Math.max(b[3] - b[1], 1), 9); return {k, x: w / 2 - k * (b[0] + b[2]) / 2, y: h / 2 - k * (b[1] + b[3]) / 2}; }
  function whole(m) {
    if (m) return fitBox([-292, -392, 292, 398], 14);
    const q = L.clusters, X0 = q.map(d => port ? d.px : d.x), Y0 = q.map(d => port ? d.py : d.y), f = (a, s) => a.map((v, i) => v + s * q[i].r);
    return fitBox([Math.min(...f(X0, -1)), Math.min(...f(Y0, -1)), Math.max(...f(X0, 1)), Math.max(...f(Y0, 1))], 16);
  }
  function fitIds(ids, m, pad = 60) {
    const q = [...ids].filter(i => !m || hasM[i]); if (!q.length) return whole(m);
    const xs = q.map(i => m ? L.mx[i] : X[i]), ys = q.map(i => m ? L.my[i] : Y[i]), r = m ? 12 : 18;
    return fitBox([Math.min(...xs) - r, Math.min(...ys) - r, Math.max(...xs) + r, Math.max(...ys) + r], pad);
  }
  S.V = whole(0);
  let raf = 0, anim = null;
  const ask = () => { if (!raf) raf = requestAnimationFrame(tick); };
  function tick(now) {
    raf = 0;
    if (anim) {
      const t = Math.max(0, Math.min(1, (now - anim.t0) / anim.d)), s = t * t * (3 - 2 * t), a = anim.a, b = anim.b;
      const k = Math.exp(Math.log(a.k) + (Math.log(b.k) - Math.log(a.k)) * s), u = Math.abs(b.k - a.k) < 1e-6 ? s : (k - a.k) / (b.k - a.k);
      S.V = {k, x: a.x + (b.x - a.x) * u, y: a.y + (b.y - a.y) * u}; S.m = anim.ma + (anim.mb - anim.ma) * s;
      if (t >= 1) { S.V = {...b}; S.m = anim.mb; anim = null; } else ask();
    }
    draw();
  }
  function go(V, m, d = 900) { if (red || !d) { anim = null; S.V = {...V}; S.m = m; ask(); return; } anim = {t0: performance.now(), d, a: {...S.V}, b: V, ma: S.m, mb: m}; ask(); }
  const ecol = {own: c.b, tree: K.mix(c.a, c.paper || '#fff', .45), biz: c.ink, vc: c.d, flow: c.d, ctx: c.mut};
  function draw() {
    const {k} = S.V, m = S.m, hl = S.hl; x.setTransform(dpr, 0, 0, dpr, 0, 0); x.fillStyle = c.paper || '#fff'; x.fillRect(0, 0, w, h);
    const sx = v => v * k + S.V.x, sy = v => v * k + S.V.y, boxes = [];
    if (m > 0) {
      x.globalAlpha = m; x.fillStyle = c.soft; x.strokeStyle = c.line; x.lineWidth = 1.2; x.beginPath();
      for (const [, rs] of L.geo) for (const r of rs) { for (let i = 0; i < r.length; i += 2) i ? x.lineTo(sx(r[i]), sy(r[i + 1])) : x.moveTo(sx(r[0]), sy(r[1])); x.closePath(); }
      x.fill('evenodd'); x.stroke();
    }
    if (m < 1) {
      x.globalAlpha = (1 - m) * (hl ? .5 : 1); x.fillStyle = c.soft; x.beginPath();
      for (const [i, r, dx, dy] of L.discs) { const a = sx(X[i] + dx), b = sy(Y[i] + dy), q = r * k; if (a + q < 0 || a - q > w || b + q < 0 || b - q > h) continue; x.moveTo(a + q, b); x.arc(a, b, q, 0, 7); }
      x.fill();
    }
    // edges, one path per family; the lit ones on top
    const path = {}, lit = {}, flows = [];
    L.e.forEach((e, j) => {
      const f = g.ef(j), [a, b] = e, both = hl && hl.has(a) && hl.has(b), inPath = S.path && S.path.has(j);
      if (f === 'ctx' && !inPath) return; if (!inPath && !S.ed[f]) return; if (!inPath && S.vis && !(S.vis[a] && S.vis[b])) return;
      if (f === 'flow') { if (m > .5) flows.push([e, both]); return; }
      if (!on(a) || !on(b)) return; if (S.path && !inPath && both) return;
      const p = P(a), q = P(b), x1 = sx(p[0]), y1 = sy(p[1]), x2 = sx(q[0]), y2 = sy(q[1]);
      if ((x1 < 0 && x2 < 0) || (x1 > w && x2 > w) || (y1 < 0 && y2 < 0) || (y1 > h && y2 > h)) return;
      ((both || inPath ? lit : path)[f] ||= []).push(x1, y1, x2, y2);
    });
    const lines = (set, al, lw) => { for (const f in set) { const s = set[f]; x.globalAlpha = al * (f === 'tree' && !hl ? 1 : .8); x.strokeStyle = ecol[f]; x.lineWidth = lw; x.beginPath(); for (let i = 0; i < s.length; i += 4) { x.moveTo(s[i], s[i + 1]); const dx = s[i + 2] - s[i], dy = s[i + 3] - s[i + 1]; f === 'tree' && m < .5 ? x.lineTo(s[i + 2], s[i + 3]) : x.quadraticCurveTo((s[i] + s[i + 2]) / 2 - dy * .12, (s[i + 1] + s[i + 3]) / 2 + dx * .12, s[i + 2], s[i + 3]); } x.stroke(); } };
    lines(path, hl ? .07 : m > .5 ? (S.ed.flow ? .03 : .1) : .26, .8); 
    const step = hl ? 2 : 1;
    for (let z = 0; z < step; z++) for (let q = n - 1; q >= 0; q--) {
      const i = g.order[q]; if (!on(i)) continue; const inH = hl && hl.has(i); if (hl && (z === 1) !== !!inH) continue;
      const p = P(i), a = sx(p[0]), b = sy(p[1]), r = rad(i); if (a < -r || a > w + r || b < -r || b > h + r) continue;
      x.globalAlpha = (hasM[i] ? 1 : 1 - m) * (S.vis && !S.vis[i] ? .06 : hl && !inH ? .13 : m > .5 ? (S.ed.flow ? .18 : .82) : 1);
      x.fillStyle = cols[i]; x.beginPath(); x.arc(a, b, r + (inH && r < 3 ? 1 : 0), 0, 7); x.fill();
      if (i === S.sel || i === S.hover) { x.globalAlpha = 1; x.strokeStyle = c.ink; x.lineWidth = 2; x.beginPath(); x.arc(a, b, r + 3, 0, 7); x.stroke(); }
    }
    lines(lit, 1, 1.7);
    if (flows.length) { const sl = S.sel >= 0 && T(S.sel) === 'state' ? S.sel : -1; flows.sort((a, b) => a[0][3] - b[0][3]); for (const [e] of flows.filter(([e]) => sl < 0 || e[0] === sl || e[1] === sl).slice(-30)) { const p = P(e[0]), q = P(e[1]), a = sx(p[0]), b = sy(p[1]), d = sx(q[0]), f = sy(q[1]), dx = d - a, dy = f - b, W = Math.max(.6, 11 * Math.sqrt((e[3] || 0) / S.maxFlow)), mx = (a + d) / 2 - dy * .2, my = (b + f) / 2 + dx * .2, len = Math.hypot(d - mx, f - my) || 1, ux = (d - mx) / len, uy = (f - my) / len, hd = 5 + W * .9; x.globalAlpha = m * .6; x.strokeStyle = x.fillStyle = ecol.flow; x.lineWidth = W; x.beginPath(); x.moveTo(a, b); x.quadraticCurveTo(mx, my, d - ux * hd, f - uy * hd); x.stroke(); x.beginPath(); x.moveTo(d, f); x.lineTo(d - ux * hd - uy * hd * .7, f - uy * hd + ux * hd * .7); x.lineTo(d - ux * hd + uy * hd * .7, f - uy * hd - ux * hd * .7); x.fill(); } }
    // words
    const put = (s, a, b, size, bold, color, force, cen) => {
      const f = `${bold ? 600 : 400} ${size}px ${font}`, W = tw(s, f), x0 = cen ? a - W / 2 : a, bx = [x0 - 3, b - size * .8, x0 + W + 3, b + size * .4];
      if (!force && (bx[0] < 2 || bx[2] > w - 2 || bx[1] < 2 || bx[3] > h - 2)) return false;
      for (const q of boxes) if (bx[0] < q[2] && bx[2] > q[0] && bx[1] < q[3] && bx[3] > q[1]) return false;
      boxes.push(bx); x.font = f; x.lineWidth = 3.5; x.lineJoin = 'round'; x.strokeStyle = c.paper || '#fff'; x.strokeText(s, x0, b); x.fillStyle = color; x.fillText(s, x0, b); return true;
    };
    x.globalAlpha = 1; x.textAlign = 'left';
    if (m < .3 && k < whole(0).k * 2.6) for (const [j, q] of L.clusters.entries()) { if (q.r * k < 22 || q.k === '_states') continue; const a = sx(port ? q.px : q.x), yy = port ? q.py : q.y; x.globalAlpha = hl ? .45 : 1; const W = tw(q.name, `600 ${port ? 13 : 16}px ${font}`) / 2; put(q.name, Math.max(W + 6, Math.min(w - W - 6, a)), Math.max(16, sy(yy - q.r) + 4), port ? 13 : 16, 1, c.b === c.ink ? c.a : c.ink, false, true); }
    x.globalAlpha = 1;
    const cap = hl ? (port ? 14 : 34) : (port ? 15 : 40) * Math.min(2, Math.max(1, k / whole(m > .5 ? 1 : 0).k / 2)); let cnt = 0; const did = new Set();
    const lab = i => { if (cnt >= cap || did.has(i) || (S.ed.flow && m === 1 && !S.lab) || !on(i) || (S.vis && !S.vis[i]) || (m > .01 && m < .99)) return; const p = P(i), a = sx(p[0]), b = sy(p[1]); if (a < 0 || a > w || b < 0 || b > h) return; const r = rad(i), s = L.name[i].length > 30 ? L.name[i].slice(0, 28) + '…' : L.name[i], z = T(i) === 'site' ? 12.5 : 13; const cl = T(i).startsWith('owner') ? K.mix(c.b, c.ink, .25) : c.ink; if (put(s, a + r + 3, b + 4, z, T(i) === 'group', cl) || put(s, a - r - 6 - tw(s, `${T(i) === 'group' ? 600 : 400} ${z}px ${font}`), b + 4, z, T(i) === 'group', cl)) { cnt++; did.add(i); } };
    if (S.hover >= 0) lab(S.hover);
    if (S.lab) S.lab.forEach(lab);
    if (!(S.lab && S.only)) for (const i of g.order) { if (cnt >= cap) break; if (hl && !hl.has(i)) continue; if (g.imp[i] > -99) lab(i); }
    if (m === 1 && (S.ed.flow || S.stateNames)) for (let i = 0; i < n; i++) if (T(i) === 'state') { const p = P(i); put(STN[L.states[L.state[i]]] || L.name[i], sx(p[0]), sy(p[1]) - 8, 12.5, 1, c.ink, true, true); }
  }
  function hit(a, b, tol) { let best = -1, bd = 1e9; for (let i = 0; i < n; i++) { if (!on(i) || (S.vis && !S.vis[i])) continue; const p = P(i), d = Math.hypot(p[0] * S.V.k + S.V.x - a, p[1] * S.V.k + S.V.y - b) - rad(i); if (d < tol && d < bd) { bd = d; best = i; } } return best; }
  function zoom(f, a = w / 2, b = h / 2, d = 0) { const k0 = whole(S.m > .5 ? 1 : 0).k, k = Math.max(k0 * .7, Math.min(14, S.V.k * f)), q = k / S.V.k, V = {k, x: a - (a - S.V.x) * q, y: b - (b - S.V.y) * q}; if (d) go(V, S.m, d); else { anim = null; S.V = V; ask(); } }
  if (!o.tour) {
    const pt = new Map(); let mv = 0, pinch = 0, act = false;
    cv.addEventListener('pointerdown', e => { cv.setPointerCapture(e.pointerId); pt.set(e.pointerId, [e.offsetX, e.offsetY]); if (pt.size === 1) mv = 0; pinch = 0; act = true; });
    cv.addEventListener('pointermove', e => {
      if (!pt.has(e.pointerId)) { const i = hit(e.offsetX, e.offsetY, 5); if (i !== S.hover) { S.hover = i; cv.style.cursor = i >= 0 ? 'pointer' : 'grab'; ask(); } return; }
      const q = pt.get(e.pointerId), dx = e.offsetX - q[0], dy = e.offsetY - q[1]; mv += Math.abs(dx) + Math.abs(dy); pt.set(e.pointerId, [e.offsetX, e.offsetY]); anim = null;
      if (pt.size === 2) { const [a, b] = [...pt.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (pinch) zoom(d / pinch, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); pinch = d; S.V.x += dx / 2; S.V.y += dy / 2; } else { S.V.x += dx; S.V.y += dy; } ask();
    });
    const end = e => { if (e.type === 'pointerup' && pt.size === 1 && mv < 7) { const i = hit(e.offsetX, e.offsetY, e.pointerType === 'touch' ? 16 : 7); if (i >= 0) o.pick(i); else o.miss && o.miss(); } pt.delete(e.pointerId); pinch = 0; };
    cv.addEventListener('pointerup', end); cv.addEventListener('pointercancel', end); cv.addEventListener('pointerleave', () => { act = false; if (S.hover >= 0) { S.hover = -1; ask(); } });
    cv.addEventListener('wheel', e => { if (!(e.ctrlKey || e.metaKey || act)) return; e.preventDefault(); zoom(Math.exp(-e.deltaY * (e.ctrlKey ? .01 : .0016)), e.offsetX, e.offsetY); }, {passive: false});
    cv.addEventListener('keydown', e => { const q = {ArrowLeft: [60, 0], ArrowRight: [-60, 0], ArrowUp: [0, 60], ArrowDown: [0, -60]}[e.key]; if (q) { S.V.x += q[0]; S.V.y += q[1]; ask(); e.preventDefault(); } else if (e.key === '+' || e.key === '=') zoom(1.35); else if (e.key === '-') zoom(1 / 1.35); });
  }
  ask();
  return {S, ask, go, whole, fitIds, zoom, hasM, cv};
}

const isUp = f => f === 'owns';
// owners and parents of i: [node, edge index or -1]
function ups(g, i) { const r = new Map(); for (const [j, k, back] of g.adj[i]) { const t = g.et(k); if (back && t === 'owns') { if (!(r.get(j) >= 0) || !g.L.e[k][4]) r.set(j, k); } else if (!back && (t === 'subsidiary_of' || t === 'site_of') && !r.has(j)) r.set(j, k); } const p = g.L.par[i]; if (p >= 0 && !r.has(p)) r.set(p, -1); return [...r].sort((a, b) => (b[1] >= 0 ? g.L.e[b[1]][3] || 0 : 0) - (a[1] >= 0 ? g.L.e[a[1]][3] || 0 : 0)); }
function downs(g, i) { const r = new Map(); for (const [j, k, back] of g.adj[i]) { const t = g.et(k); if (!back && t === 'owns') { if (!(r.get(j) >= 0) || !g.L.e[k][4]) r.set(j, k); } else if (back && (t === 'subsidiary_of' || t === 'site_of') && !r.has(j)) r.set(j, k); } for (const j of g.kids[i]) if (!r.has(j)) r.set(j, -1); return [...r].sort((a, b) => (g.kids[b[0]].length - g.kids[a[0]].length) || g.imp[b[0]] - g.imp[a[0]]); }
function around(g, i) { const s = new Set([i]); let f = [i]; for (let d = 0; d < 3; d++) { const q = []; for (const v of f) for (const [j] of ups(g, v)) if (!s.has(j)) { s.add(j); q.push(j); } f = q; } f = [i]; for (let d = 0; d < 3; d++) { const q = []; for (const v of f) for (const [j] of downs(g, v)) if (!s.has(j)) { s.add(j); q.push(j); } f = q; } for (const [j, k] of g.adj[i]) if (g.ef(k) !== 'ctx') s.add(j); return s; }

// shortest path over owners, plants, partners, investors; only if there is none, also through a shared branch or state
export const route = (g, a, b) => hops(g, a, b, false) || hops(g, a, b, true);
function hops(g, a, b, wide) {
  const d = new Float64Array(g.n).fill(Infinity), pr = new Array(g.n), done = new Uint8Array(g.n), q = [[0, a]]; d[a] = 0;
  while (q.length) {
    let m = 0; for (let i = 1; i < q.length; i++) if (q[i][0] < q[m][0]) m = i; const [dv, v] = q[m]; q[m] = q[q.length - 1]; q.pop();
    if (done[v]) continue; done[v] = 1; if (v === b) break;
    for (const [j, k, back] of g.adj[v]) { const f = g.ef(k); if (!wide && (f === 'ctx' || f === 'flow')) continue; if (j !== b && / \(until \d{4}\)$/.test(g.L.name[j])) continue; const c = dv + (f === 'flow' ? 3 : 1); if (c < d[j]) { d[j] = c; pr[j] = [v, k, back]; q.push([c, j]); } }
  }
  if (!isFinite(d[b])) return null; const r = []; let v = b; while (v !== a) { const p = pr[v]; r.unshift({from: p[0], to: v, k: p[1], back: p[2]}); v = p[0]; } return r;
}

function searchBox(K, g, ph, pick, keep) {
  const id = 'ls' + Math.random().toString(36).slice(2, 8), inp = K.h('input', {type: 'search', placeholder: ph, 'aria-label': ph, role: 'combobox', 'aria-expanded': 'false', 'aria-controls': id, autocomplete: 'off'}), ul = K.h('ul', {class: 'gx-ls', id, role: 'listbox', hidden: ''}), el = K.h('div', {class: 'gx-se'}, inp, ul); let res = [], cur = 0;
  const show = () => { ul.replaceChildren(...res.map((i, j) => { const li = K.h('li', {role: 'option', id: id + j, 'aria-selected': String(j === cur)}, K.h('span', {}, g.L.name[i]), K.h('small', {}, (TN[g.T(i)] || '').replace(/:.*/, ''))); li.addEventListener('pointerdown', e => { e.preventDefault(); take(i); }); return li; })); ul.hidden = !res.length; inp.setAttribute('aria-expanded', String(!!res.length)); inp.setAttribute('aria-activedescendant', res.length ? id + cur : ''); const s = ul.children[cur]; s && s.scrollIntoView && ul.scrollHeight > ul.clientHeight && (ul.scrollTop = s.offsetTop - 120); };
  const take = i => { inp.value = keep ? g.L.name[i] : ''; res = []; show(); pick(i); };
  inp.addEventListener('input', () => { const q = norm(inp.value.trim()); cur = 0; res = []; if (q) { const s = []; for (let i = 0; i < g.n; i++) { const p = g.key[i].indexOf(q); if (p < 0) continue; s.push([(p === 0 ? 0 : /[\s\-(]/.test(g.key[i][p - 1]) ? 1 : 2) * 200 - Math.max(-50, g.imp[i]) - (g.key[i] === q ? 400 : 0), i]); } s.sort((a, b) => a[0] - b[0]); res = s.slice(0, 12).map(v => v[1]); } show(); });
  inp.addEventListener('keydown', e => { if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { if (res.length) { cur = (cur + (e.key === 'ArrowDown' ? 1 : res.length - 1)) % res.length; show(); } e.preventDefault(); } else if (e.key === 'Enter' && res.length) { take(res[cur]); e.preventDefault(); } else if (e.key === 'Escape') { res = []; show(); } e.stopPropagation(); });
  inp.addEventListener('blur', () => setTimeout(() => { res = []; show(); }, 150)); el.inp = inp; return el;
}

export default async function graph(el, K) {
  const g = await data(K), {L, T} = g, w = el.clientWidth || 900, nr = w < 640, h = nr ? 540 : 610;
  const root = K.h('div', {class: 'igx' + (nr ? ' gx-nr' : '')}); el.append(K.h('style', {}, css(K)), root);
  const F = {t: {org: 1, site: 1, startup: 1, own: 1}, state: '', sector: '', size: 0}; let mode = 'net', sel = -1, G, chain = null;
  const bt = (t, f, a = {}) => { const b = K.h('button', {type: 'button', class: 'gx-bt', ...a}, t); b.addEventListener('click', f); return b; };
  const tabs = {net: bt('Network', () => set('net')), map: bt('Map', () => set('map')), tree: bt('Tree', () => set('tree'), {disabled: ''})};
  const se = searchBox(K, g, 'Search a company, plant, owner…', i => open(i)), fb = bt('Filter', () => { fl.hidden = !fl.hidden; fb.setAttribute('aria-pressed', String(!fl.hidden)); }, {'aria-pressed': 'false'}), pb = bt('Path between two', () => { pp.hidden = !pp.hidden; pb.setAttribute('aria-pressed', String(!pp.hidden)); if (!pp.hidden) pa.inp.focus({preventScroll: true}); }, {'aria-pressed': 'false'});
  const re = bt('Reset', reset);
  // filters
  const tick = (t, get, put) => { const i = K.h('input', {type: 'checkbox'}); i.checked = !!get(); i.addEventListener('change', () => { put(i.checked ? 1 : 0); filter(); }); i.sync = () => { i.checked = !!get(); }; const l = K.h('label', {}, i, t); l.sync = i.sync; return l; };
  const pick = (name, opts, put) => { const s = K.h('select', {'aria-label': name}, ...opts.map(([v, t]) => K.h('option', {value: v}, t))); s.addEventListener('change', () => { put(s.value); filter(); }); return s; };
  const chk = [['org', 'Companies'], ['site', 'Plants'], ['startup', 'Start-ups'], ['own', 'Owners']].map(([k, t]) => tick(t, () => F.t[k], v => F.t[k] = v));
  const fams = Object.keys(EN).filter(f => L.e.some((_, k) => g.ef(k) === f)), ech = fams.map(f => tick(EN[f], () => G ? G.S.ed[f] : {own: 1, tree: 1}[f], v => { G.S.ed[f] = v; if (f === 'flow' && v && mode !== 'map') set('map'); }));
  const secs = [...L.clusters.map((c, j) => ['c' + j, c.name]).filter((_, j) => !['_owners', '_states'].includes(L.clusters[j].k)), ...L.sectors.filter(s => s[0].startsWith('startup'))].sort((a, b) => a[1].localeCompare(b[1])), sels = [pick('State', [['', 'All states'], ...Object.entries(STN).sort((a, b) => a[1].localeCompare(b[1]))], v => F.state = v), pick('Branch', [['', 'All branches'], ...secs], v => F.sector = v), pick('Size', [[0, 'Any size'], [1000, '1,000 employees or more'], [10000, '10,000 or more'], [50000, '50,000 or more']], v => F.size = +v)];
  const fl = K.h('div', {class: 'gx-fl', hidden: ''}, K.h('small', {}, 'Show'), ...chk, ...sels, K.h('small', {}, 'Lines'), ...ech);
  // path
  let A = -1, B = -1; const pa = searchBox(K, g, 'From…', i => { A = i; way(); }, true), pz = searchBox(K, g, 'To…', i => { B = i; way(); }, true), pp = K.h('div', {class: 'gx-fl', hidden: ''}, pa, pz);
  const st = K.h('div', {class: 'gx-st'}); if (!nr) st.style.height = h + 'px';
  const zm = K.h('div', {class: 'gx-zm'}, bt('+', () => G.zoom(1.6, undefined, undefined, 250), {'aria-label': 'Zoom in'}), bt('−', () => G.zoom(1 / 1.6, undefined, undefined, 250), {'aria-label': 'Zoom out'})), rd = K.h('div', {class: 'gx-rd', 'aria-live': 'polite'}), tr = K.h('div', {class: 'gx-tr', hidden: ''});
  tr.style.display = 'none';
  const dot = (cl, t) => K.h('span', {}, K.h('i', {style: 'background:' + cl}), t), lg = K.h('div', {class: 'gx-lg'}, dot(K.c.ink, 'group'), dot(K.c.a, 'company'), dot(K.mix(K.c.a, K.c.paper || '#fff', .5), 'plant'), dot(K.c.b, 'owner'), dot(K.c.d, 'start-up'), K.h('span', {}, 'Size of a dot: employees, where known.'), K.h('span', {}, nr ? 'Two fingers move and zoom.' : 'Click the drawing, then the wheel zooms.'));
  root.append(K.h('div', {class: 'gx-tb'}, se, K.h('div', {class: 'gx-sg'}, ...Object.values(tabs)), fb, pb, re), fl, pp, st, lg);
  G = engine(K, g, st, st.clientWidth || w, h, {pick: i => open(i), miss: () => { if (G.S.hl) { sel = -1; G.S.sel = -1; chain = null; light(); say(); } }}); st.append(zm, rd, tr);
  const kind = i => { const t = T(i); return t.startsWith('owner') ? 'own' : t === 'group' || t === 'company' ? 'org' : t; };
  let shown = g.n;
  function filter() {
    const all = Object.values(F.t).every(Boolean) && !F.state && !F.sector && !F.size;
    if (all) { G.S.vis = null; shown = g.n; } else {
      const v = new Uint8Array(g.n); shown = 0; const place = F.state || F.sector || F.size;
      for (let i = 0; i < g.n; i++) { const k = kind(i); if (k in F.t && !F.t[k]) continue; if (k === 'own' && place) continue; if (F.state && L.states[L.state[i]] !== F.state) continue; if (F.sector && 'c' + L.c[i] !== F.sector && L.sectors[L.sector[i]][0] !== F.sector) continue; if (F.size && L.emp[i] < F.size) continue; v[i] = 1; }
      if (place && F.t.own) for (let i = 0; i < g.n; i++) if (kind(i) === 'own' && g.adj[i].some(([j, k]) => g.ef(k) === 'own' && v[j] === 1 && kind(j) !== 'own')) v[i] = 1;
      for (let i = 0; i < g.n; i++) shown += v[i]; G.S.vis = v;
    }
    chk.concat(ech).forEach(q => q.sync()); if (sel >= 0 || chain) { sel = -1; chain = null; light(); if (mode === 'tree') set(back); } say(); G.ask();
  }
  let back = 'net';
  const say = () => { rd.textContent = chain ? `Path: ${chain.length} steps` : sel >= 0 ? L.name[sel] + (mode === 'map' && !G.hasM[sel] ? ' has no place on the map; its companies are lit' : '') : G.S.vis ? `${fmt(shown)} of ${fmt(g.n)} nodes shown` : `${fmt(g.n)} nodes, ${fmt(L.e.length)} links. Tap one.`; };
  const near = i => { const q = [i], o = []; while (q.length) { const v = q.pop(); o.push(v); q.push(...g.kids[v]); } if (L.par[i] >= 0) o.push(L.par[i]); return o; };
  function light() { const S = G.S; S.sel = sel; if (chain) { S.hl = new Set(chain.flatMap(s => [s.from, s.to])); S.path = new Set(chain.map(s => s.k)); S.lab = [...S.hl]; } else { S.path = null; S.hl = sel >= 0 ? around(g, sel) : null; S.lab = sel >= 0 ? [sel] : null; } G.ask(); }
  function set(m, fly = true) {
    if (m !== 'tree') back = m; mode = m; for (const k in tabs) tabs[k].setAttribute('aria-pressed', String(k === m)); const t = m === 'tree';
    tr.hidden = !t; tr.style.display = t ? '' : 'none'; G.cv.style.display = nr && t ? 'none' : ''; zm.hidden = t; zm.style.display = t ? 'none' : ''; rd.style.display = t ? 'none' : ''; if (t) chain ? drawPath() : drawTree(); else if (fly) { const M = m === 'map' ? 1 : 0; G.go(G.S.hl ? G.fitIds(!M && sel >= 0 ? near(sel) : G.S.hl, M) : G.whole(M), M); } say();
  }
  function open(i, m = 'tree') { chain = null; sel = i; tabs.tree.disabled = false; light(); set(m); }
  function reset() { sel = -1; chain = null; A = B = -1; pa.inp.value = pz.inp.value = ''; Object.keys(F.t).forEach(k => F.t[k] = 1); F.state = F.sector = ''; F.size = 0; sels.forEach(s => s.selectedIndex = 0); Object.assign(G.S.ed, {own: 1, tree: 1, biz: 0, vc: 0, flow: 0}); tabs.tree.disabled = true; light(); filter(); set('net'); }
  const kc = i => { const t = T(i); return t.startsWith('owner') ? K.c.b : t === 'startup' ? K.c.d : t === 'group' ? K.c.ink : t === 'site' ? K.mix(K.c.a, K.c.paper || '#fff', .5) : K.c.a; };
  const chip = (i, sub, me) => { const b = K.h('button', {type: 'button', class: 'gx-ch' + (me ? ' gx-me' : ''), style: '--k:' + kc(i)}, K.h('b', {}, L.name[i]), ...(sub ? [K.h('small', {}, sub)] : [])); if (!me) b.addEventListener('click', () => open(i)); return b; };
  const share = k => { if (k < 0) return ''; const e = L.e[k], v = e[3]; if (e[4]) return v ? `${fmt(v)} % of votes` : ''; const q = g.adj[e[0]].find(([j, z]) => j === e[1] && L.e[z][4]), y = q && L.e[q[1]][3]; return (v ? `${fmt(v)} %` : '') + (y && y !== v ? `${v ? ', ' : ''}${fmt(y)} % of votes` : ''); };
  const val = k => { const v = L.e[k][3], d = g.D && g.D.e[k]; return [v ? fmt(v) + (d && d[0] ? ' ' + d[0] : '') : '', d && d[1] ? d[1] : ''].filter(Boolean).join(', '); };
  const more = (a, cap, f, wrap) => { const r = a.slice(0, cap).map(f); if (a.length > cap) { const b = K.h('button', {type: 'button', class: 'gx-ln'}, `+ ${a.length - cap} more`), q = wrap(b); b.addEventListener('click', () => q.replaceWith(...a.slice(cap).map(f))); r.push(q); } return r; };
  function facts(i) {
    const f = k => g.fact(i, k), rows = [['What', TN[T(i)]], ['Place', [f('place'), STN[L.states[L.state[i]]]].filter((v, q, a) => v && a.indexOf(v) === q).join(', ')], ['Founded', f('founded')], ['Ended', f('ended')], ['Employees', L.emp[i] ? fmt(L.emp[i]) + (f('year') ? ` (${f('year')})` : '') : ''], ['Revenue', f('revenue_eur_m') ? '€' + (f('revenue_eur_m') >= 1000 ? fmt(f('revenue_eur_m') / 1000) + ' bn' : fmt(f('revenue_eur_m')) + ' m') + (f('year') ? ` (${f('year')})` : '') : ''], ['Branch', !T(i).startsWith('owner') && T(i) !== 'state' && (L.sectors[L.sector[i]] || [])[0] ? L.sectors[L.sector[i]][1] : '']].filter(r => r[1]);
    const makes = [...new Set(g.adj[i].filter(([, k, b]) => !b && g.et(k) === 'makes').map(([, k]) => g.D && g.D.e[k][2]).filter(Boolean))]; if (makes.length) rows.push(['Makes', makes.slice(0, 4).join('; ')]);
    const keys = new Set([f('src'), ...g.adj[i].filter(([, k]) => g.ef(k) !== 'ctx').map(([, k]) => g.D && g.D.e[k][3])].filter(Boolean).flatMap(s => String(s).split(/[\s;,|]+/))), src = [...keys].slice(0, 6).map(k => { const s = g.D && g.D.src[k]; return s && s[1] ? K.h('a', {href: s[1], target: '_blank', rel: 'noopener'}, s[0]) : s ? K.h('span', {}, s[0]) : null; }).filter(Boolean);
    if (f('wikidata')) src.push(K.h('a', {href: 'https://www.wikidata.org/wiki/' + f('wikidata'), target: '_blank', rel: 'noopener'}, 'Wikidata'));
    const pn = K.h('div', {class: 'gx-pn'}, K.h('h4', {}, L.name[i]), K.h('dl', {}, ...rows.flatMap(([a, b]) => [K.h('dt', {}, a), K.h('dd', {}, String(b))])), ...(f('note') ? [K.h('p', {}, String(f('note')))] : []));
    if (src.length) { const p = K.h('p', {}, K.h('small', {}, src.length > 1 ? 'Sources: ' : 'Source: ')); src.forEach((s, j) => { if (j) p.append(', '); p.append(s); }); pn.append(p); }
    pn.append(K.h('div', {class: 'gx-tb'}, bt('In the network', () => set('net')), bt('On the map', () => set('map')), bt('Path from here', () => { pp.hidden = false; pb.setAttribute('aria-pressed', 'true'); A = i; pa.inp.value = L.name[i]; pz.inp.focus(); })));
    return pn;
  }
  function drawTree() {
    const i = sel; if (i < 0) return; if (!g.D) g.detail.then(() => { if (mode === 'tree' && sel === i && g.D) drawTree(); });
    const main = K.h('div'), t = T(i), side = K.h('div', {class: 'gx-sid'}), vl = () => K.h('div', {class: 'gx-vl'});
    const lv = []; let f = ups(g, i); const seen = new Set([i]);
    for (let d = 0; d < 3 && f.length; d++) { f = f.filter(([j]) => !seen.has(j)); if (!f.length) break; f.forEach(([j]) => seen.add(j)); lv.push(f); f = d < 2 ? f.slice(0, 6).flatMap(([j]) => ups(g, j)).filter(([j], q, a) => a.findIndex(z => z[0] === j) === q) : []; }
    lv.reverse().forEach((r, q) => { main.append(K.h('p', {class: 'gx-lb'}, q === lv.length - 1 ? 'Owned by' : 'and above them'), K.h('div', {class: 'gx-lv'}, ...more(r, nr ? 5 : 8, ([j, k]) => chip(j, share(k)), b => b)), vl()); });
    main.append(K.h('div', {class: 'gx-lv'}, chip(i, TN[t] + (L.emp[i] ? `, ${fmt(L.emp[i])} employees` : ''), true)));
    let dn = downs(g, i), head = '';
    if (t === 'sector') { const k = L.ids[i].slice(7); dn = g.order.filter(j => ['group', 'company'].includes(T(j)) && L.sectors[L.sector[j]][0] === k && L.par[j] < 0).map(j => [j, -1]); head = 'Its largest companies in the graph'; } else if (t === 'state') { dn = g.order.filter(j => ['group', 'company'].includes(T(j)) && L.state[j] === L.state[i]).map(j => [j, -1]); head = 'Its largest companies in the graph'; } else { const p = dn.filter(([j]) => T(j) === 'site').length, s = dn.length - p; head = [s ? `${s} ${t.startsWith('owner') ? 'holding' : 'subsidiar'}${t.startsWith('owner') ? (s > 1 ? 's' : '') : (s > 1 ? 'ies' : 'y')}` : '', p ? `${p} plant${p > 1 ? 's' : ''} of its own` : ''].filter(Boolean).join(' and '); }
    if (dn.length) {
      const line = ([j]) => { const b = K.h('button', {type: 'button', class: 'gx-ln'}, L.name[j]); b.addEventListener('click', () => open(j)); return K.h('li', {}, b, ...(L.emp[j] ? [K.h('small', {}, ' ' + fmt(L.emp[j]))] : [])); };
      const col = ([j, k]) => { const q = downs(g, j).filter(([z]) => z !== i && !seen.has(z)); return K.h('div', {}, chip(j, [share(k), L.emp[j] ? fmt(L.emp[j]) + ' employees' : ''].filter(Boolean).join(', ')), ...(q.length ? [K.h('ul', {class: 'gx-k'}, ...more(q, nr ? 3 : 5, line, b => K.h('li', {}, b)))] : [])); };
      main.append(vl(), K.h('p', {class: 'gx-lb'}, head), K.h('div', {class: 'gx-cs'}, ...more(dn, nr ? 6 : 30, col, b => K.h('div', {}, b))));
    }
    const grp = {}; for (const [j, k, b] of g.adj[i]) { const e = g.et(k); if (['owns', 'subsidiary_of', 'site_of'].includes(e) || (e === 'makes' && t === 'sector') || (e === 'located_in' && b)) continue; const s = SAY[e] ? SAY[e][b] : e; ((grp[s] ||= [])).push([j, k]); }
    for (const s in grp) { grp[s].sort((a, b) => (L.e[b[1]][3] || 0) - (L.e[a[1]][3] || 0)); side.append(K.h('p', {class: 'gx-lb'}, s[0].toUpperCase() + s.slice(1)), ...more(grp[s], 6, ([j, k]) => chip(j, val(k)), b => b)); }
    const has = side.childElementCount > 0; tr.replaceChildren(K.h('div', {class: 'gx-tm'}, K.h('div', {class: 'gx-gr' + (has ? ' gx-sd' : '')}, main, ...(has ? [side] : []))), facts(i)); tr.firstChild.scrollTop = 0;
  }
  function drawPath() {
    const out = K.h('div', {class: 'gx-ph'}); out.append(chip(chain[0].from, TN[T(chain[0].from)]));
    for (const s of chain) { const e = g.et(s.k), d = g.D && g.D.e[s.k], v = e === 'owns' ? share(s.k) : e === 'flows_to' ? val(s.k) : ''; out.append(K.h('p', {}, `${SAY[e] ? SAY[e][s.back] : e}${v ? ' (' + v + ')' : ''}${d && d[1] && e !== 'flows_to' ? ', ' + d[1] : ''}`), chip(s.to, TN[T(s.to)])); }
    const ctx = chain.some(s => g.ef(s.k) === 'ctx'), pn = K.h('div', {class: 'gx-pn'}, K.h('h4', {}, `${chain.length} step${chain.length > 1 ? 's' : ''}`), K.h('p', {}, ctx ? 'No chain of owners, plants, partners or investors connects the two in this graph. They meet only through a branch or a state.' : 'The shortest chain of documented links through companies that still exist. It says that a connection exists, and nothing about influence: a fund with three per cent is a link too.'), K.h('div', {class: 'gx-tb'}, bt('In the network', () => set('net')), bt('On the map', () => set('map')))); tr.replaceChildren(K.h('div', {class: 'gx-tm'}, out), pn);
  }
  function way() { if (A < 0 || B < 0 || A === B) return; const r = route(g, A, B); if (!r) { rd.textContent = 'No connection in this graph.'; return; } chain = r; sel = -1; tabs.tree.disabled = false; light(); set('tree'); }
  // links in the text: <a href="#graph-explorer" data-graph="org:trumpf"> or "a>b" for a path or "map"
  document.addEventListener('click', e => { const a = e.target.closest && e.target.closest('[data-graph]'); if (!a) return; const q = a.dataset.graph.split('>').map(s => g.ix.get(s)); if (a.dataset.graph === 'map') { reset(); G.S.ed.flow = 1; filter(); set('map'); } else if (q.length === 2 && q.every(v => v >= 0)) { A = q[0]; B = q[1]; pp.hidden = false; pa.inp.value = L.name[A]; pz.inp.value = L.name[B]; way(); } else if (q[0] >= 0) open(q[0]); });
  set('net', false); say();
}
/** The guided tour: the same drawing, ten stops. Every number in the text is counted from the graph itself. */
export async function tour(el, K) {
  const g = await data(K); await g.detail; const {L, T, n} = g, w = el.clientWidth || 720, h = w < 600 ? 430 : 540, all = [...Array(n).keys()];
  const desc = i => { const o = [], q = [i], s = new Set(q); while (q.length) { const v = q.pop(); o.push(v); for (const k of g.kids[v]) if (!s.has(k)) { s.add(k); q.push(k); } } return o; };
  const id = (...a) => a.map(v => g.ix.get(v)).find(v => v !== undefined), org = i => T(i) === 'group' || T(i) === 'company', top = all.filter(org).sort((a, b) => desc(b).length - desc(a).length)[0];
  const vw = id('org:volkswagen', 'org:volkswagen-group') ?? top, V = desc(vw).filter(i => !T(i).startsWith('owner')), sites = V.filter(i => T(i) === 'site'), subs = V.filter(i => org(i) && i !== vw);
  const above = new Set([vw]); { let f = [vw]; for (let d = 0; d < 4 && f.length; d++) { f = f.flatMap(v => ups(g, v).map(q => q[0])).filter(j => !above.has(j)); f.forEach(j => above.add(j)); } }
  const own = t => { const o = all.filter(i => T(i) === t), d = [...new Set(o.flatMap(i => g.adj[i].filter(([, k, b]) => !b && g.et(k) === 'owns').map(([j]) => j)))]; return {o, d, s: new Set([...o, ...d])}; };
  const fam = own('owner_family'), fou = own('owner_foundation'), fun = own('owner_fund'), sta = own('owner_state');
  const st = i => L.states[L.state[i]], su = all.filter(i => T(i) === 'startup'), nb = c => su.filter(i => st(i) === c).length, sw = fou.d.filter(i => st(i) === 'BW').length;
  const byN = r => [...r.o].sort((a, b) => g.adj[b].length - g.adj[a].length), fl = L.e.map((e, k) => k).filter(k => g.ef(k) === 'flow').sort((a, b) => L.e[b][3] - L.e[a][3]), big = fl[0] === undefined ? null : L.e[fl[0]];
  const vc = L.e.map((e, k) => k).filter(k => g.ef(k) === 'vc'), vcs = new Set(vc.flatMap(k => [L.e[k][0], L.e[k][1]])), N = i => L.name[i], up1 = ups(g, vw).slice(0, 4).map(([j, k]) => N(j) + (k >= 0 && L.e[k][3] ? ` (${fmt(L.e[k][3])} %)` : '')).join(', ');
  const u = big && g.D ? g.D.e[fl[0]] : null, cnt = t => all.filter(i => T(i) === t).length, sn = i => STN[st(i)] || N(i), E0 = {own: 1, tree: 1, biz: 0, vc: 0, flow: 0}, disc = i => { const o = []; for (const v of desc(i)) o.push(v); return o; };
  const lab = a => [...a].sort((p, q) => g.imp[q] - g.imp[p]).slice(0, w < 600 ? 9 : 18);
  const vcHub = vc.length ? +Object.entries(vc.reduce((o, k) => (o[L.e[k][0]] = (o[L.e[k][0]] || 0) + 1, o), {})).sort((a, b) => b[1] - a[1])[0][0] : -1;
  const S = [
    {t: 'Everything at once', d: `Each dot is one thing with a name: ${fmt(cnt('group') + cnt('company'))} groups and companies, ${fmt(cnt('site'))} plants, ${fmt(su.length)} start-ups and ${fmt(fam.o.length + fou.o.length + fun.o.length + sta.o.length)} owners. A pale disc is one group with everything it owns. Discs of the same branch stand together.`, m: 0},
    {t: `One group: ${N(vw)}`, d: `The dark dot in the middle is the group. Around it stand ${subs.length} subsidiaries, and around those ${sites.length} plants. Many of the names on factory gates belong to one of these discs.`, m: 0, hl: V, fit: V},
    {t: 'Who stands above it', d: `Now upwards. Directly above the group: ${up1}. Some of these owners have owners of their own, so the chain goes on until it reaches people, a foundation or a state.`, m: 0, hl: above, fit: [...above], lab: [...above]},
    {t: 'The same group on the map', d: `The same dots move to their real places. The ${sites.length} plants stand in ${new Set(sites.map(i => g.fact(i, 'place')).filter(Boolean)).size || sites.length} different towns. Places abroad are pulled in to a ring around the country, in their true direction.`, m: 1, hl: V, lab: lab(sites)},
    {t: 'Families at the top', d: `${fam.o.length} families and persons are in the graph as owners, with direct stakes in ${fam.d.length} companies. They stand at the head of car makers, chemists, shops and machine builders alike.`, m: 0, hl: fam.s, lab: byN(fam).slice(0, 14)},
    {t: 'Foundations as owners', d: `${fou.o.length} foundations own all or part of ${fou.d.length} companies here. ${sw} of those companies sit in Baden-Württemberg, among them Bosch, Mahle and ZF, and ${fou.d.filter(i => st(i) === 'NW').length} in North Rhine-Westphalia. A foundation has no heirs, so nobody inherits the company and has to pay out brothers and sisters.`, m: 1, hl: fou.s, lab: lab(fou.d)},
    {t: 'Owners from abroad, funds and investors', d: `${fun.o.length} owners are funds, holdings and parent companies, many of them from abroad. They hold stakes in ${fun.d.length} companies. Some own a company whole or by majority: Ford has Ford-Werke, Stellantis has Opel, ACS of Spain has Hochtief, Midea of China has Kuka. Others hold a few per cent in many: ${N(byN(fun).filter(i => i !== vcHub && g.adj[i].some(q => g.et(q[1]) === 'owns'))[0])} is linked to ${g.adj[byN(fun).filter(i => i !== vcHub && g.adj[i].some(q => g.et(q[1]) === 'owns'))[0]].length}.`, m: 0, hl: fun.s, lab: byN(fun).slice(0, 16)},
    {t: 'Start-ups gather in two cities', d: `${fmt(su.length)} start-ups at the places where they are based. Berlin has ${nb('BE')} of them and Bavaria, ${nb('BY')}, of which ${su.filter(i => g.fact(i, 'place') === 'München').length} in Munich. These are the start-ups that open sources name, a sample. The dots of one city are fanned out so that they can be counted by eye.`, m: 1, hl: su},
    {t: 'Where the money for the young ones is known', d: vcHub < 0 ? '' : `${vc.length} links lead from an investor to a start-up, and ${g.adj[vcHub].filter(q => g.ef(q[1]) === 'vc').length} of them start at one dot: ${N(vcHub)}, a seed fund paid for by the federal government, its development bank and industry. It publishes its list. Most private funds do not, so the picture shows who is open about it as much as who pays.`, m: 0, hl: vcs, ed: {own: 0, tree: 0, vc: 1}, lab: lab(vcs)},
    {t: 'What moves between the states', d: big ? `At last the goods. The arrows are the 30 largest flows between federal states. The widest runs from ${sn(big[0])} to ${sn(big[1])}: ${fmt(big[3])} ${u && u[0] ? u[0] : ''}${u && u[1] ? ' in ' + u[1] : ''}.` : 'The federal states, the last layer of the graph.', m: 1, ed: {own: 0, tree: 0, flow: 1}},
  ].filter(q => q.d && !(q.hl && ![...q.hl].length));
  let G; const box = K.h('div', {class: 'igx'});
  K.stepper(el, {h, steps: S.map(({t, d}) => ({t, d})), draw(stage) {
    const st = K.h('div', {class: 'gx-st'}); box.append(st); stage.append(K.h('style', {}, css(K)), box); G = engine(K, g, st, st.clientWidth || w - 34, h, {tour: 1});
    return i => { const q = S[i]; G.S.ed = {...E0, ...(q.ed || {})}; G.S.hl = q.hl ? new Set(q.hl) : null; G.S.lab = q.lab || null; const V = q.fit ? G.fitIds(q.fit, q.m) : G.whole(q.m); G.go(V, q.m, 1300); };
  }});
}
export {hops, data, engine, around, ups, downs, css, EF, STN};
