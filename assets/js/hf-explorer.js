/* A self-contained, local explorer for the December top 30,000. */
(() => {
  const script = document.currentScript;
  const url = new URL('explorer.json', new URL(script.dataset.base || '/assets/hf-article/', document.baseURI));
  url.search = new URL(script.src).search;
  const root = document.querySelector('.viz[data-sky]');
  if (!root) return;
  const $ = (selector) => root.querySelector(selector);
  async function load() {
    root.textContent = 'Loading 30,000 models…';
    try {
      const response = await fetch(url);
      if (!response.ok) throw Error(response.statusText);
      const data = await response.json();
      const bytes = Uint8Array.from(atob(data.columnsGzip), (ch) => ch.charCodeAt(0));
      const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'));
      data.c = await new Response(stream).json();
      delete data.columnsGzip;
      start(data);
    } catch (error) {
      console.error('Download explorer', error);
      root.textContent = 'The model data could not be opened. ';
      const retry = document.createElement('button');
      retry.type = 'button';
      retry.textContent = 'Try again';
      retry.onclick = load;
      root.append(retry);
    }
  }
  new IntersectionObserver(
    (entries, observer) => {
      if (entries.some((e) => e.isIntersecting)) {
        observer.disconnect();
        load();
      }
    },
    { rootMargin: '700px 0px' }
  ).observe(root);

  function start(H) {
    root.innerHTML = `
      <div class="ctl">
        <input type="search" placeholder="Search a model, lab or base model" aria-label="Search a model, lab or base model">
        <div class="seg">
          <button type="button" data-q="mistralai/">mistralai/</button>
          <button type="button" data-q="minilm">MiniLM</button>
          <button type="button" data-q="qwen">Qwen</button>
          <button type="button" data-q="">Clear</button>
        </div>
      </div>
      <div class="sky-filters">
        <label>Task<select name="task"></select></label>
        <label>Format<select name="fmt"></select></label>
        <label>Release date<select name="rel"><option value="">Any time</option><option value="new">From 17 Jul ’26</option><option value="old">Before 17 Jul ’26</option></select></label>
        <label>Colour by<select name="color"><option value="task">Type of task</option><option value="origin">Publisher</option><option value="root">Original</option></select></label>
        <label>Height<select name="y"><option value="sqrt">Square root</option><option value="log">Logarithmic</option></select></label>
        <label>30 days to<select name="day"><option value="0">17 Dec 2026</option><option value="1">25 Dec 2026</option></select></label>
      </div>
      <div class="sky-axis"><span>Downloads in 30 days</span>
        <div class="seg"><button type="button" class="z-in" aria-label="Zoom in">+</button>
        <button type="button" class="z-out" aria-label="Zoom out">−</button>
        <button type="button" class="z-all">All sizes</button></div>
      </div>
      <canvas role="img" aria-label="Models by number of parameters and downloads in 30 days"></canvas>
      <p class="xl">Parameters</p>
      <div class="sky-detail"></div>
      <p class="sky-read" aria-live="polite"></p>
      <div class="chips c-k" role="group" aria-label="Type of task"></div>
      <div class="chips c-o" role="group" aria-label="Origin"></div>
      <details class="sky-table"><summary>Top 15 in this selection</summary>
        <table><thead><tr><th>#</th><th>Model</th><th>Downloads</th><th>Size</th><th>Task</th><th>Publisher</th><th>Original</th></tr></thead><tbody></tbody></table>
      </details>`;
    const read = $('.sky-read'),
      c = H.c,
      cv = $('canvas'),
      g = cv.getContext('2d');
    const OC = ['#d9dfe8', '#138374', '#04204b', '#b4552f', '#9aa6b8'];
    const GN = [
      'Chat and code',
      'Search and text',
      'Images and video',
      'Speech and audio',
      'Vision and documents',
      'Time series',
      'Other',
    ];
    const GC = ['#b4552f', '#0b4fc0', '#7fa3e0', '#138374', '#7cc0b4', '#04204b', '#9aa6b8'];
    const grp = (t) =>
        /chat|^code/.test(t)
          ? 0
          : /embed|rerank|encoder|classif|transl/.test(t)
            ? 1
            : /(image|video) gen/.test(t)
              ? 2
              : /speech|audio/.test(t)
                ? 3
                : /image und|OCR|vision/.test(t)
                  ? 4
                  : /time/.test(t)
                    ? 5
                    : 6,
      TG = H.tasks.map(grp);
    const LO = 1,
      HI = 12.6;
    let v = [5, HI],
      sel = null,
      hov = null,
      vis = [],
      pts = [],
      W = 0,
      Ht = 0,
      frame = 0;
    const st = {
      color: 'task',
      y: 'sqrt',
      day: 0,
      q: '',
      task: '',
      fmt: '',
      rel: '',
      o: new Set(H.origins.map((_, i) => i)),
      k: new Set(GN.map((_, i) => i)),
    };
    const D = c.name.map((n, i) => {
      const id = H.pubs[c.pub[i]] + '/' + n,
        r = H.roots[c.r[i]];
      return {
        i,
        id,
        lo: id.toLowerCase(),
        dl: c.dl[i],
        p: c.p[i],
        a: c.a[i],
        o: c.o[i],
        ro: c.ro[i],
        t: c.t[i],
        k: TG[c.t[i]],
        fo: c.fo[i],
        c: H.countries[c.c[i]],
        l: H.licences[c.l[i]],
        live: c.live[i],
        cr: new Date(Date.UTC(2020, 0, 1 + c.cr[i])).toISOString().slice(0, 10),
        root: r || '',
        rl: (r || '').toLowerCase(),
        h: H.h[i],
      };
    });
    const val = (d) => (st.day ? d.live : d.dl);
    const big = (n) =>
      n >= 1e12
        ? +(n / 1e12).toFixed(2) + 'tn'
        : n >= 1e9
          ? (n / 1e9).toFixed(n < 1e10 ? 1 : 0) + 'bn'
          : n >= 1e6
            ? (n / 1e6).toFixed(n < 1e7 ? 1 : 0) + 'M'
            : n >= 1e3
              ? +(n / 1e3).toPrecision(3) + 'k'
              : '' + Math.round(n);
    const dls = (n) => (n >= 1e6 ? (n / 1e6).toFixed(1) + 'M' : big(n));
    const org = (d) => (st.color === 'root' ? d.ro : d.o);
    const col = (d) => (st.color === 'task' ? GC[d.k] : OC[org(d)]);
    const h = (t, a, ...k) => {
      const e = document.createElement(t);
      for (const x in a || {}) x === 'text' ? (e.textContent = a[x]) : e.setAttribute(x, a[x]);
      e.append(...k.filter((x) => x != null));
      return e;
    };
    const f = (n) => (st.y === 'sqrt' ? Math.sqrt(n) : Math.log10(Math.max(n, 1000)) - 3);
    const fill = (name, all, list) => {
      const s = $(`select[name=${name}]`);
      s.replaceChildren(
        h('option', { value: '', text: all }),
        ...list.map(([i, n]) => h('option', { value: i, text: n }))
      );
    };
    const byCount = (arr, key) =>
      arr
        .map((n, i) => [i, n, D.reduce((a, d) => a + (d[key] === i ? d.dl : 0), 0)])
        .filter((x) => x[2])
        .sort((a, b) => b[2] - a[2])
        .map((x) => [x[0], `${x[1]} (${big(x[2])})`]);
    fill('task', 'All tasks', byCount(H.tasks, 't'));
    fill('fmt', 'All formats', byCount(H.formats, 'fo'));
    function chips(el, names, set, colors) {
      el.replaceChildren(
        ...names.map((n, i) => {
          const b = h(
            'button',
            { type: 'button', 'aria-pressed': set.has(i) },
            colors ? h('i', { style: `background:${colors[i]}` }) : null,
            n[0].toUpperCase() + n.slice(1)
          );
          b.onclick = () => {
            set.size === names.length ? (set.clear(), set.add(i)) : set.has(i) ? set.delete(i) : set.add(i);
            if (!set.size) names.forEach((_, j) => set.add(j));
            update();
          };
          return b;
        })
      );
    }
    function filter() {
      const q = st.q.toLowerCase().trim(),
        t = st.task === '' ? -1 : +st.task,
        m = st.fmt === '' ? -1 : +st.fmt;
      vis = D.filter(
        (d) =>
          val(d) > 0 &&
          st.o.has(org(d)) &&
          st.k.has(d.k) &&
          (t < 0 || d.t === t) &&
          (m < 0 || d.fo === m) &&
          (!st.rel || (st.rel === 'new' ? d.cr >= '2026-07-17' : d.cr < '2026-07-17')) &&
          (!q || d.lo.includes(q) || d.rl.includes(q))
      ).sort((a, b) => val(b) - val(a));
    }
    function draw() {
      const ratio = window.devicePixelRatio || 1;
      frame = 0;
      W = cv.clientWidth;
      Ht = cv.clientHeight;
      if (!W || !Ht) return;
      if (cv.width !== Math.round(W * ratio) || cv.height !== Math.round(Ht * ratio)) {
        cv.width = Math.round(W * ratio);
        cv.height = Math.round(Ht * ratio);
      }
      g.setTransform(ratio, 0, 0, ratio, 0, 0);
      g.fillStyle = '#fff';
      g.fillRect(0, 0, W, Ht);
      const left = 44,
        right = W - 15,
        top = 29,
        base = Ht - 30;
      const X = (p) => left + ((Math.log10(p) - v[0]) / (v[1] - v[0])) * (right - left);
      const Y = (n) => base - (f(n) / f(1.5e8)) * (base - top);
      g.font = '12px Inter, system-ui, sans-serif';
      g.textAlign = 'center';
      let prev = -Infinity;
      const interval = v[1] - v[0] < 1 ? 0.1 : v[1] - v[0] < 3 ? 0.5 : 1;
      for (let k = Math.ceil(v[0] / interval); k * interval <= v[1]; k++) {
        const p = 10 ** (k * interval),
          x = X(p);
        const unit = Math.min(4, Math.floor((k * interval) / 3));
        const text = +(p / 1000 ** unit).toPrecision(3) + ['', 'k', 'M', 'bn', 'tn'][unit];
        const w = g.measureText(text).width;
        if (x - w / 2 < prev + 8 || x + w / 2 > W) continue;
        g.fillStyle = '#59677b';
        g.fillText(text, x, Ht - 8);
        g.fillStyle = '#e3e8f0';
        g.fillRect(Math.round(x), top, 1, base - top);
        prev = x + w / 2;
      }
      g.textAlign = 'right';
      for (const n of st.y === 'sqrt' ? [1e6, 1e7, 5e7, 1e8] : [1e4, 1e5, 1e6, 1e7, 1e8]) {
        g.fillStyle = '#e3e8f0';
        g.fillRect(left, Math.round(Y(n)), right - left, 1);
        g.fillStyle = '#59677b';
        g.fillText(big(n).replace('.0', ''), left - 6, Y(n) + 4);
      }
      g.fillStyle = '#9aa6b8';
      g.fillRect(left, base, right - left, 1);
      const scale = Math.min(1, W / 700);
      pts = [];
      for (const d of vis) {
        if (!d.p) continue;
        const x = X(d.p),
          n = val(d),
          y = Y(n);
        if (x < left || x > right) continue;
        const radius = Math.max(1, 21 * scale * Math.sqrt(n / 1.5e8));
        pts.push([x, y, radius, d]);
      }
      const outside = vis.length - pts.length - unknown;
      const status =
        summary + (outside ? ' The current size range excludes ' + outside.toLocaleString('en-GB') + ' more.' : '');
      if (read.textContent !== status) read.textContent = status;
      // Paint the small models first so the largest dots remain identifiable.
      g.globalAlpha = 0.83;
      for (let i = pts.length - 1; i >= 0; i--) {
        const [x, y, radius, d] = pts[i];
        g.fillStyle = col(d);
        g.beginPath();
        g.arc(x, y, radius, 0, 2 * Math.PI);
        g.fill();
      }
      g.globalAlpha = 1;
      g.textAlign = 'left';
      const used = [],
        large = pts.filter((p) => p[2] >= 3);
      for (const [x, y, radius, d] of pts.slice(0, 22)) {
        if (y > base - 28) continue;
        const text = c.name[d.i],
          w = g.measureText(text).width;
        for (const [a, b] of [
          [x + radius + 5, y],
          [x - radius - w - 5, y],
          [x - w / 2, y - radius - 11],
        ]) {
          if (
            a < left ||
            a + w > W - 2 ||
            b < 9 ||
            used.some(([u, t, z]) => Math.abs(b - t) < 17 && a < u + z + 6 && a + w > u - 6)
          )
            continue;
          if (
            large.some(
              ([px, py, r, model]) => model !== d && Math.abs(b - py) < 9 + r && px + r > a - 2 && px - r < a + w + 2
            )
          )
            continue;
          used.push([a, b, w]);
          g.fillStyle = '#fff';
          g.fillRect(a - 1, b - 8, w + 2, 16);
          g.fillStyle = '#04204b';
          g.fillText(text, a, b + 4);
          break;
        }
        if (used.length >= (W < 500 ? 4 : 9)) break;
      }
      for (const d of [hov, sel]) {
        const p = d && pts.find((q) => q[3] === d);
        if (!p) continue;
        g.strokeStyle = '#04204b';
        g.lineWidth = 1.6;
        g.beginPath();
        g.arc(p[0], p[1], p[2] + 4, 0, 2 * Math.PI);
        g.stroke();
      }
    }
    const redraw = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };
    function detail() {
      const d = hov || sel,
        el = $('.sky-detail');
      if (!d) {
        el.replaceChildren(
          h('span', {
            text: 'Point at a dot or tap it for details. The top 1,500 include monthly counts. Drag sideways to pan.',
          })
        );
        return;
      }
      const t = [
        `${dls(d.dl)} to 17 Dec`,
        d.live >= 0 && `${dls(d.live)} to 25 Dec`,
        d.p ? `${big(d.p)} parameters${d.a ? ` (${big(d.a)} active per token)` : ''}` : 'size not known',
        H.tasks[d.t],
        H.formats[d.fo],
        `publisher: ${H.origins[d.o]}${d.c && d.c !== H.origins[d.o] ? ` (${d.c})` : ''}`,
        d.root && `built on ${d.root} (${H.origins[d.ro]})`,
        d.l && `licence: ${d.l}`,
        `created ${d.cr}`,
      ]
        .filter(Boolean)
        .join(' · ');
      const kids = [
        h(
          'div',
          {},
          h('a', { href: 'https://huggingface.co/' + d.id, target: '_blank', rel: 'noopener', text: d.id }),
          h('p', { text: t })
        ),
      ];
      if (d.h) {
        const m = Math.max(...d.h, 1);
        kids.push(
          h(
            'div',
            { class: 'bars' },
            ...d.h.map((x, i) =>
              h(
                'span',
                {},
                h('b', { style: `height:${Math.max(1, (x / m) * 44)}px` }),
                h('small', { text: x < 1e6 && x >= 1000 ? Math.round(x / 1000) + 'k' : big(x).replace('.0M', 'M') }),
                h('small', { text: String(H.months[i]).slice(0, 3) })
              )
            )
          )
        );
      }
      el.replaceChildren(...kids);
    }
    const total = [0, 1].map((k) => D.reduce((a, d) => a + Math.max(0, k ? d.live : d.dl), 0));
    let summary = '',
      unknown = 0;
    function update() {
      filter();
      hov = null;
      if (!vis.includes(sel)) sel = null;
      const s = vis.reduce((a, d) => a + val(d), 0);
      unknown = vis.filter((d) => !d.p).length;
      summary = `${vis.length.toLocaleString('en-GB')} models · ${big(s)} downloads (${((s / total[st.day]) * 100).toFixed(1)}% of the list).`;
      if (unknown) summary += ' No published size for ' + unknown.toLocaleString('en-GB') + '.';
      chips($('.c-o'), H.origins, st.o, st.color === 'task' ? null : OC);
      chips($('.c-k'), GN, st.k, st.color === 'task' ? GC : null);
      $('.sky-table tbody').replaceChildren(
        ...vis
          .slice(0, 15)
          .map((d, i) =>
            h(
              'tr',
              { 'data-i': d.i },
              h('td', { class: 'n', text: i + 1 }),
              h('td', {}, h('button', { type: 'button', text: d.id })),
              h('td', { class: 'n', text: dls(val(d)) }),
              h('td', { class: 'n', text: d.p ? big(d.p) : '–' }),
              h('td', { text: H.tasks[d.t] }),
              h('td', { text: H.origins[d.o] }),
              h('td', { text: H.origins[d.ro] })
            )
          )
      );
      redraw();
      detail();
    }
    const hit = (e) => {
      const b = cv.getBoundingClientRect(),
        x = e.clientX - b.left,
        y = e.clientY - b.top;
      let best = null,
        bd = 1e9;
      for (const p of pts) {
        const q = Math.hypot(p[0] - x, p[1] - y) - p[2];
        if (q < 12 && q < bd) {
          bd = q;
          best = p[3];
        }
      }
      return best;
    };
    const clampV = (a, w) => {
      w = Math.min(HI - LO, Math.max(0.25, w));
      a = Math.max(LO, Math.min(HI - w, a));
      v = [a, a + w];
      redraw();
    };
    const zoom = (k, at = 0.5) => {
      const w = v[1] - v[0],
        m = v[0] + w * at,
        next = Math.max(0.25, w * k);
      clampV(m - next * at, next);
    };
    let drag = null;
    cv.addEventListener('pointerdown', (e) => {
      drag = { x: e.clientX, v: v.slice(), moved: false };
    });
    addEventListener('pointerup', (e) => {
      if (drag && !drag.moved && e.target === cv) {
        sel = hit(e);
        hov = null;
        redraw();
        detail();
      }
      drag = null;
    });
    addEventListener('pointercancel', () => {
      drag = null;
    });
    cv.addEventListener('pointermove', (e) => {
      if (drag) {
        const dx = e.clientX - drag.x;
        if (Math.abs(dx) > 4) drag.moved = true;
        if (drag.moved) clampV(drag.v[0] - (dx / (W - 59)) * (drag.v[1] - drag.v[0]), drag.v[1] - drag.v[0]);
        return;
      }
      if (e.pointerType === 'mouse') {
        const n = hit(e);
        if (n !== hov) {
          hov = n;
          redraw();
          detail();
        }
      }
    });
    cv.addEventListener('pointerleave', () => {
      hov = null;
      redraw();
      detail();
    });
    cv.addEventListener('dblclick', (e) => zoom(0.5, (e.offsetX - 44) / (W - 59)));
    $('.z-in').onclick = () => zoom(0.6);
    $('.z-out').onclick = () => zoom(1 / 0.6);
    $('.z-all').onclick = () => clampV(LO, HI - LO);
    root.querySelectorAll('select').forEach(
      (s) =>
        (s.onchange = () => {
          st[s.name] = s.name === 'day' ? +s.value : s.value;
          update();
        })
    );
    $('input').oninput = (e) => {
      st.q = e.target.value;
      update();
    };
    root.querySelectorAll('[data-q]').forEach(
      (b) =>
        (b.onclick = () => {
          $('input').value = st.q = b.dataset.q;
          update();
        })
    );
    $('.sky-table tbody').onclick = (e) => {
      const r = e.target.closest('tr');
      if (r) {
        sel = D[+r.dataset.i];
        hov = null;
        redraw();
        detail();
        $('.sky-detail').scrollIntoView({ block: 'nearest' });
      }
    };
    new ResizeObserver(redraw).observe(cv);
    document.fonts.ready.then(redraw);
    update();
  }
})();
