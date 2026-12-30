/* Hugging Face figures. Register extra renderers on HFX.fig, then call
   HFX.redraw(name) when their data arrives. Widths are CSS pixels. */
(() => {
  const script = document.currentScript;
  const url = new URL('figs.json', new URL(script.dataset.base || '/assets/hf-article/', document.baseURI));
  url.search = new URL(script.src).search;
  const F = {};
  const NS = 'http://www.w3.org/2000/svg';
  const h = (t, a, ...k) => {
    const e = document.createElement(t);
    set(e, a);
    e.append(...k.flat().filter((x) => x != null && x !== false));
    return e;
  };
  const s = (t, a, ...k) => {
    const e = document.createElementNS(NS, t);
    set(e, a);
    e.append(...k.flat().filter((x) => x != null && x !== false));
    return e;
  };
  function set(e, a) {
    for (const [k, v] of Object.entries(a || {})) {
      if (v == null || (v === false && !k.startsWith('aria-'))) continue;
      if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
      else if (k === 'text') e.textContent = v;
      else e.setAttribute(k, v);
    }
  }
  const measure = document.createElement('canvas').getContext('2d');
  function textWidth(text, font = '12.5px Inter, system-ui, sans-serif') {
    measure.font = font;
    return measure.measureText(text).width;
  }
  function fitText(text, width, font) {
    if (textWidth(text, font) <= width) return text;
    let n = text.length;
    while (n && textWidth(text.slice(0, n) + '…', font) > width) n--;
    return n ? text.slice(0, n) + '…' : '';
  }
  const C = (n) => `var(--s${n})`;
  const mil = (v) =>
    v >= 1000
      ? (v / 1000).toFixed(2) + 'bn'
      : v >= 100
        ? Math.round(v) + 'M'
        : v >= 1
          ? v.toFixed(1) + 'M'
          : v > 0
            ? Math.max(1, Math.round(v * 1000)) + 'k'
            : '0';
  const trim = (t) => t.replace(/\.0+(?=\D|$)/, '');
  const par = (p) =>
    !p
      ? 'size not known'
      : p >= 1e12
        ? (p / 1e12).toFixed(2) + 'tn'
        : p >= 1e9
          ? +(p / 1e9).toPrecision(3) + 'bn'
          : p >= 1e6
            ? Math.round(p / 1e6) + 'M'
            : Math.round(p / 1e3) + 'k';
  const sh = (i, n = 28) => {
    const x = i.split('/').pop();
    return x.length > n ? x.slice(0, n - 1) + '…' : x;
  };
  const NAME = {
    'microsoft/MiniLM-L12-H384-uncased': 'MiniLM and its offspring',
    'amazon/chronos-2': 'chronos-2 (Amazon)',
  };
  const nm = (i, n) => (NAME[i] ? NAME[i] : sh(i, n));
  function compactName(id) {
    const name = sh(id, 80);
    return (
      {
        'autogluon/chronos-2': 'chronos-2 (AG)',
        'amazon/chronos-2': 'Amazon chronos',
        'sentence-transformers/paraphrase-multilingual-MiniLM-L12-v2': 'Para MiniLM',
        'jonatasgrosman/wav2vec2-large-xlsr-53-japanese': 'wav2vec2 Japan',
        'argmaxinc/whisperkit-coreml': 'WhisperKit',
        'Systran/faster-whisper-small': 'faster-whisper',
        'Qwen/Qwen3.8-Flash-Next': 'Qwen3.8 Flash',
        'thinkingmachines/Inkling-2-Mini-Base': 'Inkling 2 Mini',
        'deepseek-ai/DeepSeek-V4.1-Flash-1017': 'DeepSeek V4.1',
        'Alibaba-NLP/gte-multilingual-base': 'GTE multi',
        'BAAI/bge-small-en-v1.5': 'bge-small',
        'sentence-transformers/all-mpnet-base-v2': 'all-mpnet-v2',
        'ai-coustics/quail-voice-focus': 'quail',
        'nvidia/Qwen3.6-35B-A3B-NVFP4': 'Qwen3.6 NVFP4',
        'google/gemma-4-26B-A4B-it': 'gemma-4-26B',
        'cross-encoder/ms-marco-MiniLM-L6-v2': 'ms-marco MiniLM',
        'nomic-ai/nomic-embed-text-v1.5': 'nomic-embed v1.5',
        'pyannote/speaker-diarization-3.1': 'Diarisation 3.1',
        'BAAI/bge-reranker-v2-m3': 'bge-reranker',
        'openai/clip-vit-base-patch32': 'CLIP ViT-B/32',
        'openai/clip-vit-large-patch14': 'CLIP ViT-L/14',
        'intfloat/multilingual-e5-small': 'E5 small',
        'intfloat/multilingual-e5-large': 'E5 large',
        'google/vit-base-patch16-224': 'ViT-B/16',
        'unsloth/Qwen3.8-27B-GGUF': 'Qwen3.8 GGUF',
        'openai/whisper-large-v3': 'Whisper v3',
        'all others': 'Others',
        'microsoft/MiniLM-L12-H384-uncased': 'MiniLM family',
        'google/electra-base-discriminator': 'electra-base',
        'timm/mobilenetv3_small_100.lamb_in1k': 'MobileNetV3',
        'trl-internal-testing/tiny-Qwen2ForCausalLM-2.5': 'Tiny Qwen 2.5',
        'mudler/locate-anything.cpp-gguf': 'Locate Anything',
        'distilbert/distilbert-base-uncased': 'distilbert-base',
        'ibm-granite/granite-embedding-small-english-r2': 'Granite small',
        'sentence-transformers/paraphrase-multilingual-mpnet-base-v2': 'Para MPNet',
      }[id] || name.replace('-A3B', '').replace('-Instruct', '').replace('Embedding', 'Emb')
    );
  }
  const day = (d) =>
    +d.slice(-2) + ' ' + 'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ')[+d.slice(-5, -3) - 1];

  /* tooltip: one for the page, filled with text nodes only */
  const tip = h('div', { class: 'viz-tip', role: 'status' });
  document.body.append(tip);
  let tipTarget;
  function show(e, head, rows) {
    tipTarget = e.currentTarget;
    tip.replaceChildren(
      h('b', { text: head }),
      ...rows.map((r) =>
        h(
          'div',
          {},
          r[2] ? h('i', { style: `background:${r[2]}` }) : null,
          h('strong', { text: r[0] }),
          ' ' + (r[1] ?? '')
        )
      )
    );
    tip.style.display = 'block';
    const b =
      e.currentTarget && e.currentTarget.getBoundingClientRect
        ? e.currentTarget.getBoundingClientRect()
        : { left: 0, top: 0 };
    const x = e.clientX ?? b.left + 20,
      y = e.clientY ?? b.top,
      w = tip.offsetWidth,
      ht = tip.offsetHeight;
    tip.style.left = Math.max(6, Math.min(innerWidth - w - 6, x + 14)) + 'px';
    tip.style.top = Math.max(4, Math.min(innerHeight - ht - 5, y - ht - 12 < 4 ? y + 18 : y - ht - 12)) + 'px';
  }
  const hide = () => {
    tip.style.display = 'none';
    tipTarget = null;
  };
  addEventListener('scroll', hide, { passive: true });
  // Touch fires pointerleave immediately after a tap. Leave its value up until
  // the next tap or scroll, even when a chart is inside an overflow-hidden card.
  const leave = (e, reset) => {
    if (e.pointerType !== 'touch') hide();
    if (reset) reset();
  };
  document.addEventListener('pointerdown', hide, true);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') hide();
  });
  const hov = (head, rows) => ({
    tabindex: 0,
    onpointermove: (e) => show(e, head, rows),
    onpointerdown: (e) => show(e, head, rows),
    onpointerleave: (e) => leave(e),
    onfocus: (e) => {
      if (e.target.matches(':focus-visible')) show(e, head, rows);
    },
    onblur: (e) => {
      if (tipTarget === e.currentTarget) hide();
    },
  });

  const pick = (label, opts, cur, fn) =>
    h(
      'label',
      { class: 'pick' },
      label + ' ',
      h(
        'select',
        { onchange: (e) => fn(e.target.value) },
        opts.map((o) => {
          const [v, t] = Array.isArray(o) ? o : [o, o];
          return h('option', { value: v, ...(String(v) === String(cur) ? { selected: '' } : {}), text: sentence(t) });
        })
      )
    );
  const seg = (opts, cur, fn) =>
    h(
      'span',
      { class: 'seg' },
      opts.map(([v, t]) =>
        h('button', { type: 'button', 'aria-pressed': v === cur, onclick: () => fn(v), text: sentence(t) })
      )
    );
  const legend = (L) =>
    h(
      'div',
      { class: 'leg' },
      L.map(([t, c, k]) => h('span', {}, h('i', { class: k || '', style: `--c:${c}` }), t))
    );
  const table = (heads, rows) => {
    const d = h('details', { class: 'nums' }, h('summary', { text: 'The numbers as a table' }));
    d.addEventListener('toggle', () => {
      if (d.open && !d.querySelector('table'))
        d.append(
          h(
            'div',
            { class: 'scr' },
            h(
              'table',
              {},
              h(
                'thead',
                {},
                h(
                  'tr',
                  {},
                  heads.map((x) => h('th', { text: x }))
                )
              ),
              h(
                'tbody',
                {},
                rows().map((r) =>
                  h(
                    'tr',
                    {},
                    r.map((x, i) => h('td', { class: i && !isNaN(parseFloat(x)) ? 'n' : '', text: x }))
                  )
                )
              )
            )
          )
        );
    });
    return d;
  };

  /* rows of label, track, value; marks sit on the track in per cent, so they need no redraw when the width changes */
  function rows(list, { ticks, x, marks, val, tipr, click, cur }) {
    const body = list.map((r) => {
      const t = h(
        'span',
        { class: 'trk' },
        ticks.map(([v]) => h('u', { style: `left:${x(v)}%` })),
        marks(r)
      );
      return h(
        click ? 'button' : 'div',
        {
          class: 'rw',
          ...(click ? { type: 'button', 'aria-pressed': cur === r, onclick: () => click(r) } : {}),
          ...tipr(r),
        },
        h('span', { class: 'lb', text: r.label }),
        t,
        h('span', { class: 'vl', text: val(r) })
      );
    });
    return h(
      'div',
      { class: 'rows' },
      body,
      h(
        'div',
        { class: 'rw ax', 'aria-hidden': 'true' },
        h('span', { class: 'lb' }),
        h(
          'span',
          { class: 'trk' },
          ticks.map(([v, t]) =>
            h('em', { style: `left:${x(v)}%;${x(v) >= 99 ? 'transform:translateX(-100%)' : ''}`, text: t })
          )
        ),
        h('span', { class: 'vl' })
      )
    );
  }
  const bar = (a, b, c) =>
    h('b', { style: `left:${Math.min(a, b)}%;width:${Math.max(0.4, Math.abs(b - a))}%;background:${c}` });
  const dot = (a, c, open) => h('s', { class: open ? 'open' : '', style: `left:${a}%;--c:${c}` });
  const link = (a, b, c) =>
    h('b', { class: 'lnk', style: `left:${Math.min(a, b)}%;width:${Math.abs(b - a)}%;background:${c}` });

  /* line and stacked-area plot with one crosshair for all series */
  function plot(
    W,
    { x, series, ht = 300, stack, yfmt = mil, xt, right = 118, y0, ylab, tiphead, maxy, steps = false, tipfmt = yfmt }
  ) {
    const L = 48,
      T = 12,
      B = 34,
      w = W - L - right,
      H = ht - T - B,
      n = x.length,
      lo = x[0],
      hi = x[n - 1],
      X = (v) => L + ((v - lo) / (hi - lo)) * w;
    let acc = x.map(() => 0);
    const S = series.map((q) => {
      const bse = acc;
      if (stack) acc = acc.map((a, i) => a + (q.v[i] || 0));
      return { ...q, b: stack ? bse : null, t: stack ? acc : q.v };
    });
    let m = maxy || Math.max(...S.flatMap((q) => q.t.filter((z) => z != null))) * 1.04 || 1;
    const st = nice(m),
      Y = (v) => T + H - (v / m) * H,
      g = s('svg', { width: W, height: ht, class: 'pl' });
    for (let v = 0; v <= m; v += st)
      g.append(
        s('line', { x1: L, x2: L + w, y1: Y(v), y2: Y(v), class: 'grd' }),
        s('text', { x: L - 6, y: Y(v) + 4, 'text-anchor': 'end', class: 'tk', text: trim(yfmt(v)) })
      );
    let edge = -Infinity;
    for (const [v, t] of xt || []) {
      const half = textWidth(t) / 2;
      if (X(v) - half < edge + 5 || v < lo || v > hi) continue;
      g.append(s('text', { x: X(v), y: ht - 8, 'text-anchor': 'middle', class: 'tk', text: t }));
      edge = X(v) + half;
    }
    const lab = [];
    S.forEach((q) => {
      const p = q.t.map((v, i) => (v == null ? null : [X(q.x ? q.x[i] : x[i]), Y(v)])).filter(Boolean),
        d =
          'M' +
          p
            .flatMap(([x, y], i) =>
              steps && i
                ? [
                    [x, p[i - 1][1]],
                    [x, y],
                  ]
                : [[x, y]]
            )
            .map((a) => a[0].toFixed(1) + ' ' + a[1].toFixed(1))
            .join('L');
      if (stack)
        g.append(
          s('path', {
            d:
              d +
              'L' +
              q.b
                .map((v, i) => [X(x[i]), Y(v)])
                .reverse()
                .map((a) => a[0].toFixed(1) + ' ' + a[1].toFixed(1))
                .join('L') +
              'Z',
            fill: q.c,
            stroke: 'var(--card-bg)',
            'stroke-width': 1.5,
          })
        );
      else g.append(s('path', { d, fill: 'none', stroke: q.c, 'stroke-width': 2, 'stroke-linejoin': 'round' }));
      const e = p[p.length - 1],
        y = stack ? (Y(q.t[n - 1]) + Y(q.b[n - 1])) / 2 : e[1];
      lab.push({ x: e[0], y, y1: y, t: q.n, c: q.c });
      if (!stack)
        g.append(s('circle', { cx: e[0], cy: e[1], r: 4, fill: q.c, stroke: 'var(--card-bg)', 'stroke-width': 2 }));
    });
    if (right > 30) {
      lab.sort((a, b) => a.y - b.y);
      lab.forEach((l, i) => {
        if (i) l.y = Math.max(l.y, lab[i - 1].y + 17);
      });
      const over = lab.length ? lab[lab.length - 1].y - (T + H) : 0;
      if (over > 0)
        for (let i = lab.length - 1, lim = T + H; i >= 0; i--) {
          lab[i].y = Math.min(lab[i].y, lim);
          lim = lab[i].y - 17;
        }
      lab.forEach((l) => {
        const xx = L + w + 14;
        if (Math.abs(l.y - l.y1) > 3 || l.x < L + w - 2)
          g.append(s('path', { d: `M${l.x + 5} ${l.y1}L${xx - 3} ${l.y}`, class: 'lead' }));
        g.append(
          s('text', { x: xx, y: l.y + 4, class: 'el', text: fitText(l.t, right - 16) }, s('title', { text: l.t }))
        );
      });
    }
    const cr = s('line', { y1: T, y2: T + H, class: 'cross', visibility: 'hidden' });
    g.append(cr);
    const at = (e) => {
      const b = g.getBoundingClientRect(),
        px = e.clientX - b.left;
      let i = 0,
        bd = 1e9;
      x.forEach((v, k) => {
        const q = Math.abs(X(v) - px);
        if (q < bd) {
          bd = q;
          i = k;
        }
      });
      cr.setAttribute('visibility', 'visible');
      cr.setAttribute('x1', X(x[i]));
      cr.setAttribute('x2', X(x[i]));
      const R = S.filter((q) => !q.x)
        .map((q) => [q.v[i], q.n, q.c])
        .filter((r) => r[0] != null);
      if (!stack) R.sort((a, b) => b[0] - a[0]);
      else R.reverse();
      show(
        e,
        tiphead(i),
        (stack && yfmt === mil ? [[mil(R.reduce((a, r) => a + r[0], 0)), 'together']] : []).concat(
          R.map((r) => [tipfmt(r[0]), r[1], r[2]])
        )
      );
    };
    g.append(
      s('rect', {
        x: L,
        y: T,
        width: w,
        height: H,
        fill: 'transparent',
        style: 'touch-action:pan-y',
        onpointermove: at,
        onpointerdown: at,
        onpointerleave: (e) => leave(e, () => cr.setAttribute('visibility', 'hidden')),
      })
    );
    return ylab ? h('div', {}, h('p', { class: 'yl', text: sentence(ylab) }), g) : g;
  }
  const nice = (m) => {
    const e = 10 ** Math.floor(Math.log10(m / 4));
    return [1, 2, 5, 10].map((k) => k * e).find((k) => m / k <= 5);
  };

  /* scatter with nearest-point hover; labels only for the points named */
  function scatter(W, { pts, xl, yl, xt, yt, X, Y, ht = 380, names, xlab, ylab }) {
    const L = 46,
      R = 14,
      T = 12,
      B = 26,
      w = W - L - R,
      H = ht - T - B,
      px = (v) => L + X(v) * w,
      py = (v) => T + (1 - Y(v)) * H,
      g = s('svg', { width: W, height: ht, class: 'pl' });
    yt.forEach(([v, t]) =>
      g.append(
        s('line', { x1: L, x2: L + w, y1: py(v), y2: py(v), class: 'grd' }),
        s('text', { x: L - 6, y: py(v) + 4, 'text-anchor': 'end', class: 'tk', text: t })
      )
    );
    xt.forEach(([v, t]) => g.append(s('text', { x: px(v), y: ht - 8, 'text-anchor': 'middle', class: 'tk', text: t })));
    const P = pts.map((p) => ({ ...p, X: px(p.x), Y: py(p.y) }));
    [...P]
      .sort((a, b) => (b.r || 4) - (a.r || 4))
      .forEach((p) =>
        g.append(
          s('circle', {
            cx: p.X,
            cy: p.Y,
            r: p.r || 4,
            fill: p.c,
            'fill-opacity': p.o || 0.7,
            stroke: 'var(--card-bg)',
            'stroke-width': p.r > 5 ? 1.5 : 0.5,
          })
        )
      );
    const used = [];
    P.filter((p) => names[p.id])
      .sort((a, b) => (b.r || 4) - (a.r || 4))
      .forEach((p) => {
        const t = names[p.id],
          tw = textWidth(t) + 3;
        for (const [dx, dy, an] of [
          [(p.r || 4) + 5, 4, 'start'],
          [-(p.r || 4) - 5, 4, 'end'],
          [0, -(p.r || 4) - 6, 'middle'],
          [0, (p.r || 4) + 15, 'middle'],
        ]) {
          const x0 = p.X + dx - (an === 'end' ? tw : an === 'middle' ? tw / 2 : 0),
            y0 = p.Y + dy;
          if (
            x0 < L ||
            x0 + tw > W ||
            y0 < 12 ||
            y0 > T + H ||
            used.some((u) => x0 < u[1] && x0 + tw > u[0] && Math.abs(y0 - u[2]) < 17) ||
            P.some(
              (o) =>
                o !== p &&
                o.X + (o.r || 4) > x0 &&
                o.X - (o.r || 4) < x0 + tw &&
                o.Y + (o.r || 4) > y0 - 11 &&
                o.Y - (o.r || 4) < y0 + 4
            )
          )
            continue;
          used.push([x0, x0 + tw, y0]);
          g.append(s('text', { x: p.X + dx, y: y0, 'text-anchor': an, class: 'el halo', text: t }));
          break;
        }
      });
    const ring = s('circle', { r: 0, class: 'ring' });
    g.append(ring);
    const at = (e) => {
      const b = g.getBoundingClientRect(),
        x = e.clientX - b.left,
        y = e.clientY - b.top;
      let q = null,
        bd = 1e9;
      P.forEach((p) => {
        const k = Math.hypot(p.X - x, p.Y - y) - (p.r || 4);
        if (k < bd) {
          bd = k;
          q = p;
        }
      });
      if (bd > 26) {
        hide();
        ring.setAttribute('r', 0);
        return;
      }
      set(ring, { cx: q.X, cy: q.Y, r: (q.r || 4) + 3 });
      show(e, q.id, q.tip);
    };
    g.append(
      s('rect', {
        x: L,
        y: 0,
        width: w + R,
        height: T + H,
        fill: 'transparent',
        style: 'touch-action:pan-y',
        onpointermove: at,
        onpointerdown: at,
        onpointerleave: (e) => leave(e, () => ring.setAttribute('r', 0)),
      })
    );
    return h(
      'div',
      {},
      h('p', { class: 'yl', text: sentence(ylab) }),
      g,
      h('p', { class: 'xl', text: sentence(xlab) })
    );
  }
  const lg = (a, b) => (v) => (Math.log10(v) - a) / (b - a);
  const OC = { US: C(4), China: C(2), Europe: C(3), other: 'var(--g1)', unplaced: 'var(--g2)' };
  const MF = ['June', 'July', 'August', 'September', 'October', 'November', 'December'];

  const sentence = (text) => (typeof text === 'string' && text ? text[0].toUpperCase() + text.slice(1) : text);
  const integer = (n) => n.toLocaleString('en-GB');
  const percent = (v) => +v.toFixed(1) + '%';
  const hint = (text) => h('p', { class: 'hint', text });
  const control = (...kids) => h('div', { class: 'ctl' }, ...kids);
  const ramp = () => h('span', { class: 'ramp blue' }, '0 ', h('i'), ' 100');
  const shade = (v) => `color-mix(in srgb, var(--q7) ${Math.round(100 * Math.sqrt(v))}%, var(--q0))`;
  const months = ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  // Narrow grids use a separate line for the row title. Repeat the key so
  // a reader doesn't have to scroll to the top to identify a column.
  function heatmap(W, labels, list, cell, longNames) {
    const narrow = W < 590;
    const grid = h('div', { class: 'matrix' + (narrow ? ' narrow' : ''), style: `--cols:${labels.length}` });
    list.forEach((row, i) => {
      if (!i || (narrow && i % 6 === 0)) {
        grid.append(
          h(
            'div',
            { class: 'matrix-head' + (longNames ? ' upright' : '') },
            h('span', { class: 'row-title' }),
            labels.map((label) => h('span', { text: label }))
          )
        );
      }
      grid.append(
        h(
          'div',
          { class: 'matrix-row' },
          h('span', { class: 'row-title', text: row[0] }),
          labels.map((_, j) => {
            const { value, text, head, detail } = cell(row, j);
            return h('span', {
              class: 'square',
              style: `background:${shade(value)};color:var(--on${value >= 0.26 ? 1 : 0})`,
              text,
              ...hov(head, detail),
            });
          })
        )
      );
    });
    return grid;
  }

  // A shared vertical cursor for small multiples, snapped to a real observation.
  function cursor(g, x, top, bottom, read) {
    const cross = s('line', { class: 'cross', visibility: 'hidden', y1: top, y2: bottom });
    const at = (e) => {
      const px = e.clientX - g.getBoundingClientRect().left;
      const i = x.reduce((best, v, j) => (Math.abs(v - px) < Math.abs(x[best] - px) ? j : best), 0);
      set(cross, { x1: x[i], x2: x[i], visibility: 'visible' });
      show(e, ...read(i));
    };
    g.append(
      cross,
      s('rect', {
        x: x[0],
        y: top,
        width: x[x.length - 1] - x[0],
        height: bottom - top,
        fill: 'transparent',
        onpointerdown: at,
        onpointermove: at,
        onpointerleave: (e) => leave(e, () => cross.setAttribute('visibility', 'hidden')),
      })
    );
  }

  const fig = {
    requests(el, W) {
      const step = Math.min(15, (W - 40) / Math.max(...F.requests.map((r) => r.all_before)));
      const versions = [
        ['Old version', C(2)],
        ['New version', C(1)],
      ];
      el.replaceChildren(
        legend(versions.map(([n, c]) => [n, c, 'dot'])),
        ...F.requests.map((r) => {
          const g = s('svg', { width: W, height: 50, class: 'pl' });
          versions.forEach(([name, colour], i) => {
            const count = i ? r.all_after : r.all_before,
              counted = i ? r.counted_after : r.counted_before;
            const y = 12 + i * 23;
            const group = s('g', {
              ...hov(name, [
                [count, 'requests per start'],
                ...(counted == null ? [] : [[counted, 'counted as downloads']]),
                [r.source === 'measured by us' ? 'Measured on 25 Dec 2026' : sentence(r.source), ''],
              ]),
            });
            group.append(s('rect', { width: W, y: y - 11, height: 22, fill: 'transparent' }));
            for (let j = 0; j < count; j++)
              group.append(
                s('circle', {
                  cx: (j + 0.5) * step,
                  cy: y,
                  r: Math.min(4.5, step * 0.37),
                  fill: colour,
                })
              );
            group.append(s('text', { x: count * step + 6, y: y + 4, class: 'el', text: count }));
            g.append(group);
          });
          return h('div', { class: 'request' }, r.load.replace('Sentence Transf.', 'Sentence Transformers'), g);
        }),
        hint(
          'Each dot is one request with the model already on disk. For bert-base, the number counted as downloads fell from two to zero.'
        )
      );
    },

    phase(el, W) {
      const names = {},
        skip = ['GPT-OSS', 'Stable Diffusion', 'T5', 'E5', 'Nemotron', 'wav2vec 2.0'];
      const pts = F.phase
        .map(([id, july, dec]) => {
          if (!skip.includes(id)) names[id] = id.replace(' and relatives', '').replace(' / MPNet', '');
          const ratio = dec / july;
          return {
            id,
            x: dec / 1e6,
            y: ratio,
            r: 5,
            o: 0.95,
            c: ratio > 1.15 ? C(2) : ratio < 0.87 ? C(1) : C(7),
            tip: [
              [ratio.toFixed(2) + '×', 'July downloads'],
              [integer(july), 'July'],
              [integer(dec), 'December'],
            ],
          };
        })
        .sort((a, b) => b.x - a.x);
      el.replaceChildren(
        legend([
          ['Grew', C(2), 'dot'],
          ['Within about 15%', C(7), 'dot'],
          ['Shrank', C(1), 'dot'],
        ]),
        scatter(W, {
          pts,
          names,
          ht: W < 500 ? 465 : 430,
          X: lg(0.9, 3.18),
          Y: lg(-0.47, 1.34),
          xt: [10, 30, 100, 300, 1000].map((v) => [v, v === 1000 ? '1bn' : v + 'M']),
          yt: [
            [0.5, '½'],
            [1, 'Same'],
            [2, '2×'],
            [4, '4×'],
            [8, '8×'],
            [16, '16×'],
          ],
          xlab: 'December downloads',
          ylab: 'December downloads divided by July downloads',
        }),
        table(['Family', 'July', 'December', 'Ratio'], () =>
          F.phase.map(([id, a, b]) => [id, integer(a), integer(b), (b / a).toFixed(2) + '×'])
        )
      );
    },

    generations(el, W) {
      const { columns: dates, rows: list } = F.generations;
      const time = dates.map(Date.parse),
        start = time[0],
        end = time[time.length - 1];
      const X = (d) => 8 + ((d - start) / (end - start)) * (W - 16),
        x = time.map(X);
      const H = 78,
        base = list.length * H,
        g = s('svg', { class: 'pl', width: W, height: base + 27 });
      const colour = (r) => (r[1] < r[r.length - 1] ? C(2) : C(1));
      const max = Math.max(...list.flatMap((r) => r.slice(1)));
      for (let m = 7; m < 12; m++) {
        const pos = X(Date.UTC(2026, m, 1));
        g.append(
          s('line', { class: 'grd', x1: pos, x2: pos, y1: 0, y2: base }),
          s('text', { class: 'tk', x: pos, y: base + 19, 'text-anchor': 'middle', text: MF[m - 5].slice(0, 3) })
        );
      }
      list.forEach((r, i) => {
        const y = H * (i + 1),
          values = r.slice(1),
          c = colour(r);
        const d = x.map((a, j) => a + ',' + (y - (values[j] / max) * 50)).join('L');
        g.append(
          s('line', { class: 'grd', x1: 8, x2: W - 8, y1: y, y2: y }),
          s('path', { d: 'M8,' + y + 'L' + d + 'V' + y + 'Z', fill: c, opacity: 0.24 }),
          s('path', { d: 'M' + d, stroke: c, 'stroke-width': 2, fill: 'none' }),
          s('text', { class: 'el', x: 8, y: y - H + 18, text: 'Qwen ' + r[0] }),
          s('text', {
            class: 'el',
            x: W - 8,
            y: y - H + 18,
            'text-anchor': 'end',
            text: mil(values[values.length - 1]),
          })
        );
      });
      cursor(g, x, 0, base, (i) => [
        'Week to ' + day(dates[i]),
        list.map((r) => [mil(r[i + 1]), 'Qwen ' + r[0], colour(r)]),
      ]);
      el.replaceChildren(
        hint('Daily downloads in each week, including copies. The last week is shown on the right.'),
        g,
        table(['Week to', ...list.map((r) => 'Qwen ' + r[0])], () =>
          dates.map((d, i) => [day(d), ...list.map((r) => integer(Math.round(r[i + 1] * 1e6)))])
        )
      );
    },

    survival(el, W) {
      const x = Array.from({ length: 19 }, (_, i) => i);
      const series = F.survival.map(({ name, steps }, j) => {
        let value = 1;
        const changes = new Map(steps);
        return {
          n: { 'new, GGUF': 'New, GGUF', 'new, not GGUF': 'New, other', 'older than 2026': 'Before 2026' }[name],
          c: [C(2), C(1), C(7)][j],
          v: x.map((week) => {
            value = changes.get(week) ?? value;
            return value * 100;
          }),
        };
      });
      el.replaceChildren(
        legend(series.map((q, i) => [q.n + ' (' + integer(F.survival[i].count) + ')', q.c])),
        plot(W, {
          x,
          series,
          maxy: 100,
          steps: true,
          ht: 310,
          right: 98,
          yfmt: percent,
          ylab: 'Share still above half of peak downloads',
          tiphead: (i) => 'Week ' + i + ' after the peak',
          xt: x.filter((v) => v % 3 === 0).map((v) => [v, String(v)]),
        }),
        h('p', { class: 'xl', text: 'Weeks since the best 30 days' }),
        table(['Week', ...series.map((q) => q.n)], () => x.map((i) => [i, ...series.map((q) => percent(q.v[i]))]))
      );
    },

    retention(el) {
      const { rows: list, columns } = F.retention;
      const matrix = h(
        'div',
        { class: 'retention' },
        h('span'),
        columns.slice(1).map((text) => h('span', { text }))
      );
      list.slice(0, -1).forEach(([name, ...values], i) => {
        matrix.append(
          h('span', { text: name }),
          ...values.slice(1).map((v, j) =>
            j < i
              ? h('span')
              : h('span', {
                  class: 'square',
                  text: v,
                  style: `background:${shade((v - 40) / 60)};color:var(--on${v >= 56 ? 1 : 0})`,
                  ...hov(MF[i] + ' to ' + MF[j + 1], [
                    [v, 'of the same models in both top 100s'],
                    [100 - v, 'replaced'],
                  ]),
                })
          )
        );
      });
      el.replaceChildren(
        hint('Read across a row to see how many of that month’s top 100 were also in each later list.'),
        matrix
      );
    },

    ridge(el, W) {
      const { x, groups } = F.ridge;
      const stacked = W < 590,
        gap = 14,
        left = 34,
        width = stacked ? W : Math.floor((W - 2 * gap) / 3);
      const H = stacked ? 34 : 50,
        top = 26,
        height = top + H * 6 + 30;
      let shared = false;
      const max = groups.map((q) => Math.max(...q.values.flat()));
      function panel({ name, values }, k) {
        const g = s('svg', { width, height, class: 'pl' }),
          colour = [C(3), C(1), C(2)][k];
        const X = (v) => left + ((v - 6) / 6.6) * (width - left - 7);
        const scale = shared ? Math.max(...max) : max[k];
        for (const [v, text] of [
          [6, '1M'],
          [8, '100M'],
          [10, '10bn'],
          [12, '1tn'],
        ]) {
          g.append(
            s('line', { class: 'grd', x1: X(v), x2: X(v), y1: top, y2: height - 30 }),
            s('text', { x: X(v), y: height - 10, 'text-anchor': 'middle', class: 'tk', text })
          );
        }
        g.append(
          s('text', { class: 'el', x: left, y: 14, text: ['Other models', 'LLMs outside GGUF', 'LLMs in GGUF'][k] })
        );
        values.forEach((v, j) => {
          const y = top + (j + 1) * H;
          const line = v.map((d, i) => X(x[i]) + ',' + (y - (d / scale) * H * 0.96)).join('L');
          g.append(
            s('text', { x: 0, y: y + 3, class: 'tk', text: months[j] }),
            s('line', { x1: left, x2: width - 7, y1: y, y2: y, class: 'grd' }),
            s('path', { d: 'M' + left + ',' + y + 'L' + line + 'V' + y + 'Z', fill: colour, opacity: 0.38 }),
            s('path', { d: 'M' + line, stroke: colour, 'stroke-width': 1.6, fill: 'none' })
          );
        });
        cursor(g, x.map(X), top, height - 30, (i) => [
          name + ' · ' + par(10 ** x[i]) + ' parameters',
          values.map((v, j) => [integer(v[i]), months[j], colour]),
        ]);
        return g;
      }
      function draw() {
        el.replaceChildren(
          control(
            seg(
              [
                [false, 'Separate scales'],
                [true, 'Same scale'],
              ],
              shared,
              (v) => {
                shared = v;
                draw();
              }
            )
          ),
          h('div', { class: 'ridges' }, groups.map(panel)),
          hint(
            'Size in parameters. Height shows smoothed downloads per unit of log₁₀ size, or a tenfold increase in parameters.'
          )
        );
      }
      draw();
    },

    taskband(el, W) {
      const { rows: list, columns } = F.taskband;
      const bands = ['<100M', '<1B', '<4B', '<10B', '<40B', '<150B', '150B+', '?'];
      let known = false;
      function draw() {
        const labels = known ? bands.slice(0, -1) : bands;
        el.replaceChildren(
          control(
            seg(
              [
                [false, 'All sizes'],
                [true, 'Known sizes only'],
              ],
              known,
              (v) => {
                known = v;
                draw();
              }
            ),
            ramp()
          ),
          hint(
            'Percentage of each task’s December downloads. Each column gives the next size limit in parameters. B means billion and ? means unknown.'
          ),
          heatmap(
            W,
            labels,
            list,
            (r, j) => {
              const value = r[j + 1] / (known ? r.slice(1, -1).reduce((a, b) => a + b, 0) : 1);
              return {
                value,
                text: value < 0.05 ? '' : Math.round(100 * value),
                head: r[0],
                detail: [[percent(100 * value), columns[j] + (j === 7 ? '' : ' parameters')]],
              };
            },
            W < 410
          ),
          table(['Task', ...columns.slice(0, labels.length)], () =>
            list.map(([name, ...v]) => {
              const values = v.slice(0, labels.length);
              const divisor = known ? values.reduce((a, b) => a + b, 0) : 1;
              return [name, ...values.map((n) => percent((n / divisor) * 100))];
            })
          )
        );
      }
      draw();
    },

    context(el, W) {
      const { columns, rows: list } = F.context;
      let smooth = true;
      const x = list.map((_, i) => i),
        shares = list.map(([, ...v]) => {
          const total = v.reduce((a, b) => a + b, 0);
          return v.map((n) => (n / total) * 100);
        });
      const draw = () => {
        const series = columns.map((n, j) => ({
          n: ['Up to 8k', '8k–32k', '32k–128k', '128k–256k', 'Over 256k'][j],
          c: ['var(--q2)', 'var(--q3)', C(1), C(4), C(2)][j],
          v: x.map((i) => {
            const window = shares.slice(Math.max(0, i - (smooth ? 2 : 0)), i + 1);
            return window.reduce((a, r) => a + r[j], 0) / window.length;
          }),
        }));
        el.replaceChildren(
          control(
            seg(
              [
                [true, 'Three-month mean'],
                [false, 'Monthly'],
              ],
              smooth,
              (v) => {
                smooth = v;
                draw();
              }
            )
          ),
          plot(W, {
            x,
            series,
            stack: true,
            ht: 330,
            maxy: 100,
            yfmt: percent,
            right: 96,
            xt: x
              .filter((i) => i % (W < 500 ? 12 : 6) === 0)
              .map((i) => [i, (i % 12 ? 'Jul ' : 'Jan ') + list[i][0].slice(0, 4)]),
            ylab: 'Share of GGUF repositories by input limit in tokens',
            tiphead: (i) => list[i][0] + (smooth ? ' · trailing mean' : ' · monthly share'),
          }),
          table(['Upload month', ...series.map((q) => q.n)], () => list.map(([m, ...v]) => [m, ...v.map(integer)]))
        );
      };
      draw();
    },

    languages(el, W) {
      const { rows: list } = F.languages;
      const names = [
        'Chinese',
        'German',
        'French',
        'Spanish',
        'Japanese',
        'Korean',
        'Arabic',
        'Hindi',
        'Portuguese',
        'Russian',
        'Swahili',
      ];
      el.replaceChildren(
        control(h('span', { text: 'Models per 100 that list English' }), ramp()),
        heatmap(
          W,
          names,
          list,
          (r, j) => {
            const value = r[j + 2] / r[1];
            return {
              value,
              text: Math.round(100 * value),
              head: r[0],
              detail: [
                [integer(r[j + 2]), 'list ' + names[j]],
                [integer(r[1]), 'list English'],
                [+(value * 100).toFixed(2), 'per 100 listing English'],
              ],
            };
          },
          true
        ),
        table(['Task', 'English', ...names], () => list.map(([name, ...v]) => [name, ...v.map(integer)]))
      );
    },

    tasks(el) {
      let cur = null;
      const L = F.tasks.map((t) => ({ ...t, label: t.n })).sort((a, b) => b.v[6] - a.v[6]),
        M = 740,
        x = (v) => (v / M) * 100;
      const draw = () => {
        const D =
          cur &&
          h(
            'div',
            { class: 'sub' },
            h(
              'p',
              {},
              h('strong', { text: cur.n }),
              `: ${cur.m.toLocaleString('en-GB')} models in the December list. The most downloaded, July and December:`
            ),
            h(
              'table',
              {},
              h(
                'tbody',
                {},
                cur.top.map((r) =>
                  h(
                    'tr',
                    {},
                    h('td', { text: r[0] }),
                    h('td', { class: 'n', text: par(r[3]) }),
                    h('td', { class: 'n', text: mil(r[1]) }),
                    h('td', { class: 'n', text: mil(r[2]) })
                  )
                )
              )
            )
          );
        el.replaceChildren(
          legend([
            ['July', C(4), 'open'],
            ['December', C(4), 'dot'],
            ['Grew', C(2)],
            ['Shrank', C(1)],
          ]),
          rows(L, {
            cur,
            x,
            ticks: [
              [0, '0'],
              [200, '200M'],
              [400, '400M'],
              [600, '600M'],
            ],
            marks: (r) => [
              link(x(r.v[1]), x(r.v[6]), r.v[6] > r.v[1] ? C(2) : C(1)),
              dot(x(r.v[1]), C(4), 1),
              dot(x(r.v[6]), C(4)),
            ],
            val: (r) => mil(r.v[6]),
            click: (r) => {
              cur = cur === r ? null : r;
              draw();
            },
            tipr: (r) => hov(r.n, MF.map((m, i) => [mil(r.v[i]), m]).slice(1)),
          }),
          D || h('p', { class: 'hint', text: 'Tap a row to see its most downloaded models.' }),
          table(['Task', ...MF.slice(1), 'Models'], () => L.map((r) => [r.n, ...r.v.slice(1).map(mil), r.m]))
        );
      };
      draw();
    },
    tree(el, W) {
      let z = null;
      const H = W < 500 ? 560 : 520,
        T = F.tree
          .map((t) => ({ n: t.n, m: t.m.filter((q) => q[1] > 0), v: t.m.reduce((a, q) => a + q[1], 0) }))
          .sort((a, b) => b.v - a.v);
      const col = (a, b) => {
        const r = Math.log2((b + 0.02) / (a + 0.02)),
          k = Math.min(1, Math.abs(r) / 2.5);
        return `color-mix(in oklab, ${r > 0 ? 'var(--up)' : 'var(--dn)'} ${Math.round(k * 92)}%, var(--mid))`;
      };
      const sq = (v, x, y, w, ht) => {
        if (!v.length) return [];
        if (v.length === 1) return [[v[0], x, y, w, ht]];
        const S = v.reduce((a, q) => a + q.v, 0);
        let a = 0,
          k = 0;
        while (k < v.length - 1 && a + v[k].v / 2 < S / 2) {
          a += v[k].v;
          k++;
        }
        k = Math.max(1, k);
        a = v.slice(0, k).reduce((c, q) => c + q.v, 0);
        const f = a / S;
        return w > ht
          ? [...sq(v.slice(0, k), x, y, w * f, ht), ...sq(v.slice(k), x + w * f, y, w * (1 - f), ht)]
          : [...sq(v.slice(0, k), x, y, w, ht * f), ...sq(v.slice(k), x, y + ht * f, w, ht * (1 - f))];
      };
      const draw = () => {
        const g = s('svg', { width: W, height: H, class: 'pl' });
        const cell = (q, t, x, y, w, ht, big) => {
          g.append(
            s('rect', {
              x: x + 0.5,
              y: y + 0.5,
              width: Math.max(0, w - 1.5),
              height: Math.max(0, ht - 1.5),
              rx: 2,
              fill: col(q.a, q.v),
              ...hov(nm(q.n, 60), [
                [mil(q.v), 'December'],
                [mil(q.a), 'July'],
                [q.k + (q.k === 1 ? ' repository' : ' repositories'), ''],
                [t.n, ''],
              ]),
              onclick: () => {
                z = z ? null : t.n;
                hide();
                draw();
              },
            })
          );
          const sz = big ? 13 : 12,
            n = textWidth(nm(q.n, 60)) <= w - 10 ? nm(q.n, 60) : compactName(q.n),
            label = fitText(n, w - 10, sz + 'px Inter, system-ui, sans-serif');
          if (ht > sz + 8 && label && label === n)
            g.append(
              s('text', {
                x: x + 5,
                y: y + ht - 7,
                class: 'tm',
                style: `font-size:${sz}px;fill:${Math.abs(Math.log2((q.v + 0.02) / (q.a + 0.02))) > 1.55 ? 'white' : 'var(--s4)'}`,
                text: label,
              })
            );
        };
        const TT = z ? T.filter((t) => t.n === z) : T;
        sq(TT, 0, 0, W, H).forEach(([t, x, y, w, ht]) => {
          const hd = ht > 40 && w > 46 ? 18 : 0;
          sq(
            t.m.map((q) => ({ n: q[0], v: q[1], a: q[2], k: q[3] })),
            x,
            y + hd,
            w - 2,
            ht - hd - 2
          ).forEach(([q, a, b, c, d]) => cell(q, t, a, b, c, d, z));
          if (hd)
            g.append(
              s('text', {
                x: x + 2,
                y: y + 13,
                class: 'th',
                text: fitText(
                  textWidth(t.n, '650 12.5px Inter, system-ui') < w - 6
                    ? t.n
                    : {
                        'chat that sees images': 'Visual chat',
                        'image understanding': 'Vision',
                        'speech to text': 'Speech',
                        'video generation': 'Video',
                        'text classification, NER, PII': 'Classify',
                        'image generation': 'Images',
                        'other or unknown': 'Other',
                        'translation, summarising': 'Translate',
                        'text encoders (raw)': 'Encoders',
                        'OCR, documents': 'OCR',
                        'text to speech': 'Voice',
                      }[t.n] || t.n,
                  w - 6,
                  '650 12.5px Inter, system-ui, sans-serif'
                ),
              })
            );
        });
        el.replaceChildren(
          h(
            'div',
            { class: 'ctl' },
            z
              ? h('button', {
                  type: 'button',
                  onclick: () => {
                    z = null;
                    draw();
                  },
                  text: '← All tasks',
                })
              : h('span', { class: 'hint', text: 'Tap a tile to open its task.' }),
            h('span', { class: 'ramp' }, '¼ of July or less ', h('i'), ' 4× or more')
          ),
          g,
          table(['Task', 'Original with its copies', 'July', 'December', 'Repositories'], () =>
            T.flatMap((t) => t.m.map((q) => [t.n, nm(q[0], 60), mil(q[2]), mil(q[1]), q[3]]))
          )
        );
      };
      draw();
    },
    movers(el) {
      let by = 'model',
        how = 'abs';
      const draw = () => {
        const D = F.movers[by]
            .map((r) => ({
              label: nm(r[0], 90),
              id: r[0],
              a: r[1],
              b: r[2],
              d: r[2] - r[1],
              q: r[1] >= 1 && r[2] > 0 ? Math.log2(r[2] / r[1]) : null,
            }))
            .filter((r) => how === 'abs' || (r.q != null && r.b >= 0.02)),
          k = how === 'abs' ? 'd' : 'q';
        D.sort((a, b) => b[k] - a[k]);
        const n = 12,
          up = D.filter((r) => r[k] > 0).slice(0, n),
          dn = D.filter((r) => r[k] < 0).slice(-n),
          A = [...up, ...dn],
          lim = how === 'abs' ? Math.max(...A.map((r) => Math.abs(r.d))) * 1.02 : 6,
          x = (v) => 50 + Math.max(-1, Math.min(1, v / lim)) * 50;
        const st = nice(lim * 2);
        const tk =
          how === 'abs'
            ? [
                [-st, '−' + trim(mil(st))],
                [0, '0'],
                [st, '+' + trim(mil(st))],
              ]
            : [
                [-4, '1/16'],
                [-2, '¼'],
                [0, 'same'],
                [2, '4×'],
                [4, '16×'],
              ];
        const f = (r) =>
          how === 'abs'
            ? (r.d > 0 ? '+' : '−') + mil(Math.abs(r.d))
            : r.q > 0
              ? '×' + (2 ** r.q).toFixed(1)
              : '−' + Math.round(100 * (1 - 2 ** r.q)) + '%';
        el.replaceChildren(
          h(
            'div',
            { class: 'ctl' },
            pick('By', Object.keys(F.movers), by, (v) => {
              by = v;
              draw();
            }),
            seg(
              [
                ['abs', 'downloads'],
                ['rel', 'times'],
              ],
              how,
              (v) => {
                how = v;
                draw();
              }
            )
          ),
          rows(A, {
            x,
            ticks: tk,
            marks: (r) => bar(50, x(r[k]), by === 'country of the original' ? OC[r.id] : r.d > 0 ? C(2) : C(1)),
            val: f,
            tipr: (r) =>
              hov(r.id, [
                [mil(r.a), 'July'],
                [mil(r.b), 'December'],
              ]),
          }),
          h('p', {
            class: 'hint',
            text:
              how === 'rel'
                ? 'Only with at least 1M in July, so new ones are missing here.'
                : 'New ones start from zero.',
          }),
          table([by, 'July', 'December'], () => D.map((r) => [r.id, mil(r.a), mil(r.b)]))
        );
      };
      draw();
    },
    fall(el) {
      const D = F.fall,
        x = (v) => (v / 3200) * 100;
      let run = 0;
      const lab = {
        'MiniLM-L6': 'all-MiniLM-L6-v2 alone',
        'other old fallers': 'other models that fell',
        deleted: 'deleted repositories',
        'old models rising': 'older models that rose',
        '8 step models': 'eight sudden jumps',
        'new, GGUF': 'new since 17 July, GGUF',
        'new, other': 'new since 17 July, other',
      };
      const L = D.map(([n, v]) => {
        const whole = n === 'July' || n === 'December',
          a = whole ? 0 : run;
        run = whole ? v : run + v;
        return { label: lab[n] || n, v, a, b: whole ? v : run, whole };
      });
      el.replaceChildren(
        rows(L, {
          x,
          ticks: [
            [0, '0'],
            [1000, '1bn'],
            [2000, '2bn'],
            [3000, '3bn'],
          ],
          marks: (r) => bar(x(r.a), x(r.b), r.whole ? 'var(--g1)' : r.v > 0 ? C(2) : C(1)),
          val: (r) => (r.whole ? mil(r.v) : (r.v > 0 ? '+' : '−') + Math.abs(r.v).toLocaleString('en-GB') + 'M'),
          tipr: (r) =>
            hov(r.label, [
              [
                (r.whole ? '' : r.v > 0 ? '+' : '−') + Math.abs(r.v).toLocaleString('en-GB') + 'M',
                'downloads in 30 days',
              ],
            ]),
        })
      );
    },
    vintage(el, W) {
      const col = ['--q6', '--q5', '--q4', '--q3', '--q2', '--s2'],
        nmv = {
          '2022 and before*': 'up to 2022',
          '2026 to 17 July': '2026 to 17 July',
          'since 17 July 2026': 'since 17 July',
        };
      const S = F.vintage.s
        .filter((r) => r[1][5] > 0)
        .map((r, i) => ({ n: nmv[r[0]] || r[0], v: r[1], c: `var(${col[i]})` }));
      el.replaceChildren(
        plot(W, {
          x: [0, 1, 2, 3, 4, 5],
          series: S,
          stack: 1,
          ht: 330,
          xt: F.vintage.x.map((m, i) => [i, m]),
          tiphead: (i) => MF[i + 1],
          ylab: 'downloads in 30 days, by the year the repository was created',
          right: 116,
        }),
        table(['Created', ...F.vintage.x], () => S.map((q) => [q.n, ...q.v.map(mil)]))
      );
    },
    lines(el, W) {
      const by = Object.fromEntries(F.lines.ids.map((r) => [r[0], r])),
        T = F.lines.days.map((d) => +new Date(d)),
        P = {
          'sudden jumps': [
            'autogluon/chronos-2',
            'argmaxinc/whisperkit-coreml',
            'Alibaba-NLP/gte-multilingual-base',
            'openai-community/gpt2',
          ],
          bursts: ['Qwen/Qwen3-4B-Instruct-2507', 'microsoft/Florence-2-base', 'mudler/locate-anything.cpp-gguf'],
          'switched off': [
            'google/electra-base-discriminator',
            'timm/mobilenetv3_small_100.lamb_in1k',
            'lpiccinelli/unidepth-v2-vitl14',
          ],
          'slow slide': [
            'sentence-transformers/all-MiniLM-L6-v2',
            'cross-encoder/ms-marco-MiniLM-L6-v2',
            'BAAI/bge-small-en-v1.5',
            'sentence-transformers/paraphrase-multilingual-MiniLM-L12-v2',
            'google-bert/bert-base-uncased',
          ],
          'steady climb': [
            'Comfy-Org/MiniMax-H3',
            'deepseek-ai/DeepSeek-V3.2',
            'Systran/faster-whisper-small',
            'audio-cpp/audio.cpp-gguf',
          ],
        };
      let set_ = P['sudden jumps'].slice(),
        mode = 'roll',
        pre = 'sudden jumps';
      const slot = {};
      const colour = (i) => {
        const falling = ['switched off', 'slow slide'].includes(pre);
        return C([falling ? 1 : 2, 4, 3, 7, falling ? 5 : 6, 8][slot[i] - 1]);
      };
      const assignColours = () => {
        set_.forEach((i) => {
          if (slot[i] == null) {
            const u = new Set(set_.map((j) => slot[j]));
            let k = 1;
            while (u.has(k)) k++;
            slot[i] = k;
          }
        });
        for (const i in slot) if (!set_.includes(i)) delete slot[i];
      };
      const xt = ['2026-08-01', '2026-09-01', '2026-10-01', '2026-11-01', '2026-12-01'].map((d) => [
        +new Date(d),
        day(d).split(' ')[1],
      ]);
      const id = 'dl' + Math.random().toString(36).slice(2);
      const draw = () => {
        assignColours();
        const roll = mode === 'roll',
          x = roll ? T : T.slice(1),
          S = set_.map((i) => ({
            n: textWidth(sh(i, 55)) <= (W < 500 ? 104 : 174) ? sh(i, 55) : compactName(i),
            v: by[i][roll ? 1 : 2],
            c: colour(i),
          }));
        const inp = h('input', {
          list: id,
          type: 'search',
          placeholder: 'Add one of ' + Object.keys(by).length + ' models',
          'aria-label': 'Add a model',
          onchange: (e) => {
            const v = e.target.value.trim(),
              m = by[v] ? v : v.length > 2 && Object.keys(by).find((k) => k.toLowerCase().includes(v.toLowerCase()));
            if (m && !set_.includes(m)) {
              if (set_.length >= 6) set_.shift();
              set_.push(m);
              pre = null;
              draw();
            }
          },
        });
        el.replaceChildren(
          h(
            'div',
            { class: 'ctl' },
            Object.keys(P).map((k) =>
              h('button', {
                type: 'button',
                'aria-pressed': k === pre,
                onclick: () => {
                  pre = k;
                  set_ = P[k].slice();
                  draw();
                },
                text: sentence(k),
              })
            )
          ),
          h(
            'div',
            { class: 'ctl' },
            inp,
            h(
              'datalist',
              { id },
              Object.keys(by).map((k) => h('option', { value: k }))
            ),
            seg(
              [
                ['roll', '30-day count'],
                ['rate', 'per day'],
              ],
              mode,
              (v) => {
                mode = v;
                draw();
              }
            )
          ),
          plot(W, {
            x,
            series: S,
            ht: 320,
            xt,
            right: W < 500 ? 122 : 192,
            tiphead: (i) => (roll ? '30 days to ' : 'per day, week to ') + day(F.lines.days[roll ? i : i + 1]),
            ylab: roll ? 'Downloads in the preceding 30 days' : 'New downloads per day in each week',
          }),
          h(
            'div',
            { class: 'chips' },
            set_.map((i) =>
              h(
                'button',
                {
                  type: 'button',
                  title: 'remove',
                  onclick: () => {
                    if (set_.length > 1) {
                      set_ = set_.filter((j) => j !== i);
                      pre = null;
                      draw();
                    }
                  },
                },
                h('i', { style: `background:${colour(i)}` }),
                i + ' ✕'
              )
            )
          ),
          table(['Model', ...F.lines.days.slice(roll ? 0 : 1).map(day)], () =>
            set_.map((i) => [i, ...by[i][roll ? 1 : 2].map(mil)])
          )
        );
      };
      draw();
    },
    strip(el, W) {
      let so = 'peak';
      const D = F.strip.days,
        R = F.strip.rows.map((r, i) => ({ id: r[0], v: r[1], i })),
        pk = (r) => r.v.indexOf(100),
        tot = Object.fromEntries(F.lines.ids.map((r) => [r[0], r[1][r[1].length - 1]]));
      const draw = () => {
        const Q = [...R].sort(so === 'peak' ? (a, b) => a.i - b.i : (a, b) => (tot[b.id] || 0) - (tot[a.id] || 0)),
          lw = W < 500 ? 128 : 220,
          rh = 18,
          w = (W - lw) / D.length,
          g = s('svg', { width: W, height: Q.length * rh + 24, class: 'pl' });
        let last = '';
        D.forEach((d, j) => {
          const m = day(d).split(' ')[1];
          if (m !== last && (j || +d.slice(-2) < 15))
            g.append(s('text', { x: lw + j * w, y: 12, class: 'tk', text: m }));
          last = m;
        });
        Q.forEach((r, y) => {
          g.append(
            s('text', {
              x: lw - 6,
              y: 20 + y * rh + 11,
              'text-anchor': 'end',
              class: 'sm',
              text: fitText(textWidth(nm(r.id, 60)) <= lw - 7 ? nm(r.id, 60) : compactName(r.id), lw - 7),
              ...hov(r.id, [['Best week', day(D[pk(r)])]]),
            })
          );
          r.v.forEach((v, j) =>
            g.append(
              s('rect', {
                x: lw + j * w,
                y: 20 + y * rh,
                width: w - 1,
                height: rh - 1,
                fill: `color-mix(in oklab, var(--q7) ${v}%, var(--q0))`,
                ...hov(r.id, [
                  [v + '%', 'of its best week'],
                  ['Week to ' + day(D[j]), ''],
                ]),
                tabindex: null,
              })
            )
          );
        });
        el.replaceChildren(
          h(
            'div',
            { class: 'ctl' },
            seg(
              [
                ['peak', 'by time of peak'],
                ['size', 'by December count'],
              ],
              so,
              (v) => {
                so = v;
                draw();
              }
            ),
            h('span', { class: 'ramp blue' }, 'none ', h('i'), ' its best week')
          ),
          g
        );
      };
      draw();
    },
    race(el, W) {
      const K = {
          'Qwen/Qwen4-35B-A3B': 2,
          'Qwen/Qwen3.8-27B': 1,
          'MiniMaxAI/MiniMax-H3': 3,
          'Qwen/Qwen3.8-Flash-Next': 7,
        },
        all = [...new Set(F.race.flatMap((r) => r[2].map((p) => p[0])))].sort((a, b) => a - b);
      const at = (p, d) => {
        if (d > p[p.length - 1][0]) return null;
        let i = p.findIndex((q) => q[0] >= d);
        if (i <= 0) return p[0][1];
        const [a, b] = p[i - 1],
          [c, e] = p[i];
        return b + ((e - b) * (d - a)) / (c - a);
      };
      const S = F.race
        .map((r) => ({
          n: compactName(r[0]),
          v: all.map((d) => at(r[2], d)),
          c: K[r[0]] ? C(K[r[0]]) : 'var(--g1)',
          id: r[0],
        }))
        .sort((a, b) => (a.c === 'var(--g1)') - (b.c === 'var(--g1)'))
        .reverse();
      const o = plot(W, {
        x: all,
        series: S,
        ht: 360,
        xt: [0, 30, 60, 90, 120].map((d) => [d, d + (d ? '' : ' days')]),
        tiphead: (i) => `day ${all[i]} after release`,
        ylab: 'downloads since release, original and all copies',
        right: W < 500 ? 118 : 150,
      });
      el.replaceChildren(
        o,
        table(['Release', 'First upload', 'Days', 'Downloads so far'], () =>
          F.race.map((r) => [r[0], day(r[1]), r[2][r[2].length - 1][0], mil(r[2][r[2].length - 1][1])])
        )
      );
    },
    fit(el) {
      let bpp = 0.55;
      const M = [
          ['phone', 4, '4 GB usable'],
          ['laptop, 16 GB', 11, '11 GB'],
          ['one 24 GB GPU', 22, '22 GB'],
          ['server, 8 GPUs', 700, '700 GB'],
          ['larger', 1e9, ''],
        ],
        col = ['--q2', '--q3', '--q4', '--q5', '--q6'];
      const out = h('div', {}),
        ro = h('p', { class: 'hint' }),
        calc = (k) => {
          const v = M.map(() => 0);
          let S = 0;
          F.fit[k].forEach(([p, w]) => {
            const gb = (p * bpp * 1.1) / 1e9;
            v[M.findIndex((m) => gb <= m[1])] += w;
            S += w;
          });
          return v.map((x) => (x / S) * 100);
        };
      const rg = h('input', {
        type: 'range',
        min: 0.3,
        max: 2,
        step: 0.05,
        value: bpp,
        'aria-label': 'Bytes per parameter',
        oninput: (e) => {
          bpp = +e.target.value;
          draw();
        },
      });
      const draw = () => {
        el.querySelectorAll('.seg button').forEach((b, i) => b.setAttribute('aria-pressed', bpp === [0.55, 1, 2][i]));
        const mk = (n, v) =>
          h(
            'div',
            { class: 'stk' },
            h('span', { text: n }),
            h(
              'div',
              {},
              v.map(
                (x, i) =>
                  x > 0.2 &&
                  h('b', {
                    style: `width:${x}%;background:var(${col[i]});color:${i < 2 ? 'var(--s4)' : '#fff'}`,
                    ...hov(`${n}: ${M[i][0]}`, [
                      [x.toFixed(1) + '%', 'of LLM downloads'],
                      [M[i][2], ''],
                    ]),
                    text: x > (el.clientWidth < 500 ? 14 : 7) ? Math.round(x) + '%' : '',
                  })
              )
            )
          );
        const lim = M.slice(0, 4).map((m, i) => [
          ['phone', '16 GB laptop', '24 GB GPU', 'server with eight GPUs'][i],
          par((m[1] * 1e9) / 1.1 / bpp),
        ]);
        out.replaceChildren(
          mk('July', calc('07')),
          mk('December', calc('12')),
          legend(M.map((m, i) => [m[0], `var(${col[i]})`]))
        );
        ro.textContent = `At ${bpp.toFixed(2)} bytes per parameter (${bpp < 0.5 ? 'about 2 to 3 bits' : bpp < 0.8 ? 'about 4 to 5 bits' : bpp < 1.3 ? 'about 8 bits' : bpp < 1.9 ? 'between 8 and 16 bits' : '16 bits, uncompressed'}) the limits are ${lim.map(([machine, size]) => size + ' on a ' + machine).join(', ')}.`;
      };
      el.replaceChildren(
        h(
          'div',
          { class: 'ctl' },
          seg(
            [
              [0.55, '4 bits'],
              [1, '8 bits'],
              [2, '16 bits'],
            ],
            0,
            (v) => {
              bpp = v;
              rg.value = v;
              draw();
            }
          ),
          h('label', { class: 'pick' }, 'Bytes per parameter ', rg)
        ),
        out,
        ro
      );
      draw();
    },
    geo(el) {
      let v = 'publisher',
        sc = 'all';
      const O = ['US', 'China', 'Europe', 'other', 'unplaced'];
      const draw = () => {
        const G = Object.fromEntries(F.geo[v][sc]);
        el.replaceChildren(
          h(
            'div',
            { class: 'ctl' },
            seg(
              [
                ['publisher', 'who uploaded it'],
                ['original model', 'who made the original'],
              ],
              v,
              (x) => {
                v = x;
                draw();
              }
            ),
            pick(
              'Models',
              [
                ['all', 'all'],
                ['LLM', 'LLMs only'],
                ['without GGUF', 'without GGUF'],
              ],
              sc,
              (x) => {
                sc = x;
                draw();
              }
            )
          ),
          h(
            'div',
            {},
            F.geoM.map((m, i) =>
              h(
                'div',
                { class: 'stk' + (i ? '' : ' dim') },
                h('span', { text: m + (i ? '' : '*') }),
                h(
                  'div',
                  {},
                  O.map(
                    (o) =>
                      G[o] &&
                      G[o][i] > 0.1 &&
                      h('b', {
                        style: `width:${G[o][i]}%;background:${OC[o]};color:${o === 'unplaced' || o === 'other' ? 'var(--s4)' : '#fff'}`,
                        ...hov(`${o}, ${MF[i]}`, [[G[o][i].toFixed(1) + '%', 'of downloads']]),
                        text: G[o][i] > (el.clientWidth < 500 ? 14 : 7) ? Math.round(G[o][i]) + '%' : '',
                      })
                  )
                )
              )
            )
          ),
          legend(O.map((o) => [o, OC[o]])),
          table(['Month', ...O], () => F.geoM.map((m, i) => [m, ...O.map((o) => (G[o] ? G[o][i] : 0) + '%')]))
        );
      };
      draw();
    },
    shift(el) {
      let o = 'China';
      const x = (v) => v;
      const draw = () => {
        const L = F.shift
          .find((r) => r[0] === o)[1]
          .map((r) => ({ label: r[0], a: r[1], b: r[2], t: r[3] }))
          .sort((a, b) => b.b - a.b);
        el.replaceChildren(
          h(
            'div',
            { class: 'ctl' },
            seg(
              [
                ['China', 'China'],
                ['US', 'US'],
                ['Europe', 'Europe'],
              ],
              o,
              (v) => {
                o = v;
                draw();
              }
            )
          ),
          legend([
            ['uploaded from there', OC[o], 'open'],
            ['original made there', OC[o], 'dot'],
          ]),
          rows(L, {
            x,
            ticks: [
              [0, '0'],
              [25, '25%'],
              [50, '50%'],
              [75, '75%'],
              [100, '100%'],
            ],
            marks: (r) => [link(r.a, r.b, OC[o]), dot(r.a, OC[o], 1), dot(r.b, OC[o])],
            val: (r) => Math.round(r.b) + '%',
            tipr: (r) =>
              hov(r.label, [
                [r.a + '%', 'uploaded from there'],
                [r.b + '%', 'original made there'],
                [mil(r.t), 'downloads of the task'],
              ]),
          }),
          table(['Task', 'uploaded %', 'original %', 'downloads'], () => L.map((r) => [r.label, r.a, r.b, mil(r.t)]))
        );
      };
      draw();
    },
    orgs(el) {
      let o = 'China';
      const draw = () => {
        const L = F.orgs[o].map((r) => ({
            label: r[0] + ((r[1] && o === 'Europe') || (r[1] && o === 'other') ? ` (${r[1]})` : ''),
            v: r[2],
            own: Math.min(r[3], r[2]),
            n: r[4],
            c: r[1],
          })),
          m = Math.max(...L.map((r) => r.v)) * 1.03,
          st = nice(m),
          x = (v) => (v / m) * 100,
          tk = [];
        for (let v = 0; v <= m; v += st) tk.push([v, v ? trim(mil(v)) : '0']);
        el.replaceChildren(
          h(
            'div',
            { class: 'ctl' },
            seg(
              [
                ['US', 'US'],
                ['China', 'China'],
                ['Europe', 'Europe'],
                ['other', 'other'],
                ['unplaced', 'unplaced'],
              ],
              o,
              (v) => {
                o = v;
                draw();
              }
            )
          ),
          rows(L, {
            x,
            ticks: tk.slice(0, 5),
            marks: (r) => bar(0, x(r.v), OC[o]),
            val: (r) => mil(r.v),
            tipr: (r) =>
              hov(r.label, [
                [mil(r.v), 'its models and everything built on them'],
                [String(r.n), 'repositories in the top 30,000'],
              ]),
          })
        );
      };
      draw();
    },
    flow(el, W) {
      let hot = 'Qwen';
      const H = 520,
        nw = 9,
        cols = [0, 1, 2].map((k) => {
          const m = {};
          F.flow.forEach((r) => {
            m[r[k]] = (m[r[k]] || 0) + r[3];
          });
          return m;
        }),
        tot = F.flow.reduce((a, r) => a + r[3], 0),
        low = (k) => /^(other|the maker)/.test(k),
        P = {};
      cols.forEach((m, k) => {
        const ks = Object.keys(m).sort((a, b) =>
            k === 1
              ? (b === 'the maker itself') - (a === 'the maker itself') ||
                (a === 'other repackagers') - (b === 'other repackagers') ||
                m[b] - m[a]
              : low(a) - low(b) || m[b] - m[a]
          ),
          gp = 13,
          u = H - 20 - gp * (ks.length - 1);
        let y = 10;
        ks.forEach((n) => {
          const q = (m[n] / tot) * u;
          P[k + n] = { y, h: q, v: m[n], a: y, b: y, u: u / tot };
          y += q + gp;
        });
      });
      const X = [0, (W - nw) * (W < 550 ? 0.5 : 0.47), W - nw];
      const draw = () => {
        const g = s('svg', { width: W, height: H, class: 'pl' });
        for (const k in P) {
          P[k].a = P[k].b = P[k].y;
        }
        const on = (r) => !hot || r.slice(0, 3).includes(hot);
        [
          [0, 1],
          [1, 2],
        ].forEach(([a, b]) => {
          const E = {};
          F.flow.forEach((r) => {
            const k = r[a] + '|' + r[b];
            E[k] = E[k] || { a: r[a], b: r[b], v: 0, on: 0 };
            E[k].v += r[3];
            if (on(r)) E[k].on += r[3];
          });
          Object.values(E)
            .sort((p, q) => P[a + p.a].y - P[a + q.a].y || P[b + p.b].y - P[b + q.b].y)
            .forEach((e) => {
              const A = P[a + e.a],
                B = P[b + e.b],
                x0 = X[a] + nw,
                x1 = X[b],
                c = (x0 + x1) / 2,
                rib = (v, cls) => {
                  const p = v * A.u,
                    q = v * B.u;
                  return s('path', {
                    d: `M${x0} ${A.b}C${c} ${A.b} ${c} ${B.a} ${x1} ${B.a}L${x1} ${B.a + q}C${c} ${B.a + q} ${c} ${A.b + p} ${x0} ${A.b + p}Z`,
                    class: cls,
                    ...hov(`${e.a} → ${e.b}`, [
                      [mil(e.v), 'downloads'],
                      [((e.v / tot) * 100).toFixed(1) + '%', 'of all LLM downloads'],
                    ]),
                  });
                };
              g.append(rib(e.v, 'rib'));
              if (hot && e.on > 0) g.append(rib(e.on, 'rib on'));
              A.b += e.v * A.u;
              B.a += e.v * B.u;
            });
        });
        cols.forEach((m, k) =>
          Object.keys(m).forEach((n) => {
            const p = P[k + n],
              share = Math.round((p.v / tot) * 100) + '%';
            const q = () => {
              hot = hot === n ? null : n;
              hide();
              draw();
            };
            const info = hov(n, [
              [mil(p.v), 'downloads'],
              [share, 'of all LLM downloads'],
            ]);
            g.append(
              s('rect', {
                x: X[k],
                y: p.y,
                width: nw,
                height: Math.max(1, p.h),
                class: 'node' + (hot === n ? ' on' : ''),
                ...info,
                onclick: q,
              })
            );
            const narrow = W < 550;
            const short = {
              'the maker itself': 'Maker',
              'other repackagers': 'Others',
              'other families': 'Other',
              'other formats': 'Other',
              'lmstudio-community': 'LM Studio',
              'FP8, INT8, NVFP4': 'FP8 / INT8 / NVFP4',
            };
            const middle = narrow && k === 1;
            const text = narrow ? short[n] || n : n + ' ' + share;
            g.append(
              s('text', {
                x: middle ? W / 2 : k === 2 ? X[k] - 5 : X[k] + nw + 5,
                y: p.y + p.h / 2 + 4,
                'text-anchor': middle ? 'middle' : k === 2 ? 'end' : 'start',
                class: 'el halo pt',
                ...info,
                onclick: q,
                text,
              })
            );
          })
        );
        el.replaceChildren(
          h(
            'p',
            { class: 'cols' },
            h('span', { text: 'Family' }),
            h('span', { text: 'Uploaded by' }),
            h('span', { text: 'Format' })
          ),
          g,
          hint(
            'Tap a name to follow it through.' +
              (hot
                ? ' ' +
                  hot +
                  ' accounts for ' +
                  percent((cols.find((col) => Object.hasOwn(col, hot))[hot] / tot) * 100) +
                  ' of LLM downloads.'
                : '')
          )
        );
      };
      draw();
    },
    own(el, W) {
      const col = (t) => (/chat|^code/i.test(t) ? C(2) : C(1));
      el.replaceChildren(
        legend([
          ['LLMs', C(2), 'dot'],
          ['other models', C(1), 'dot'],
        ]),
        scatter(W, {
          pts: F.own.map((r) => ({
            id: r[0],
            x: r[1],
            y: r[3],
            r: Math.min(20, 3 + Math.sqrt(r[2]) * 0.5),
            c: col(r[4]),
            tip: [
              [mil(r[1]), 'with all copies'],
              [r[3] + '%', 'through the maker'],
              [r[2].toLocaleString('en-GB'), 'repositories'],
              [r[4], ''],
            ],
          })),
          X: lg(0.75, 2.2),
          Y: (v) => 0.03 + v / 107,
          xt: [
            [10, '10M'],
            [30, '30M'],
            [100, '100M'],
          ],
          yt: [
            [0, '0'],
            [25, '25%'],
            [50, '50%'],
            [75, '75%'],
            [100, '100%'],
          ],
          xlab: 'downloads of the model with all its copies, December',
          ylab: 'share that goes through the maker’s own account',
          names: {
            'Qwen/Qwen4-35B-A3B': 'Qwen4-35B',
            'Qwen/Qwen3.8-27B': 'Qwen3.8-27B',
            'MiniMaxAI/MiniMax-H3': 'MiniMax-H3',
            'autogluon/chronos-2': 'chronos-2',
            'Qwen/Qwen3.8-Flash-Next': 'Flash-Next',
            'BAAI/bge-small-en-v1.5': 'bge-small',
            'Qwen/Qwen3-4B-Instruct-2507': 'Qwen3-4B',
            'Qwen/Qwen3-14B-Base': 'Qwen3-14B',
            'Tongyi-MAI/Z-Image-Turbo': 'Z-Image',
            'Qwen/Qwen3.5-9B': 'Qwen3.5-9B',
            'openai/whisper-small': 'whisper-small',
            'openai/whisper-large-v3': 'whisper-large-v3',
          },
        })
      );
    },
    copies(el, W) {
      let off = new Set();
      const N = ['only compressed', 'refusals removed', 'other change'],
        K = ['var(--g1)', C(2), C(1)];
      const draw = () => {
        const P = F.copies.filter((r) => !off.has(r[3]));
        el.replaceChildren(
          h(
            'div',
            { class: 'chips' },
            N.map((n, i) => {
              const q = F.copies.filter((r) => r[3] === i);
              return h(
                'button',
                {
                  type: 'button',
                  'aria-pressed': !off.has(i),
                  onclick: () => {
                    off.has(i) ? off.delete(i) : off.add(i);
                    draw();
                  },
                },
                h('i', { style: `background:${K[i]}` }),
                `${n}: ${q.length} copies, ${mil(q.reduce((a, r) => a + r[2], 0) / 1e6)}`
              );
            })
          ),
          scatter(W, {
            pts: P.map((r, i) => ({
              id: r[0],
              x: +r[1].slice(3) + (((i * 7919) % 100) / 100 - 0.5) * 0.75,
              y: r[2],
              r: r[2] > 5e6 ? 6 : 3,
              o: 0.75,
              c: K[r[3]],
              tip: [
                [r[2].toLocaleString('en-GB'), 'downloads by 25 Dec'],
                ['uploaded ' + day('12-' + r[1].slice(3)), ''],
                [N[r[3]], ''],
              ],
            })),
            X: (v) => (v - 2.3) / 23,
            Y: lg(3.1, 7.8),
            xt: [
              [4, '4 Dec'],
              [11, '11 Dec'],
              [18, '18 Dec'],
              [24, '24 Dec'],
            ],
            yt: [
              [1e4, '10k'],
              [1e5, '100k'],
              [1e6, '1M'],
              [1e7, '10M'],
            ],
            xlab: 'day of upload',
            ylab: 'downloads by 25 December',
            names: {
              'unsloth/Qwen4-35B-A3B-GGUF': 'unsloth',
              'AtomicChat/Qwen4-35B-A3B-Uncensored-GGUF': 'AtomicChat, uncensored',
            },
          })
        );
      };
      draw();
    },
    quality(el, W) {
      el.replaceChildren(
        scatter(W, {
          pts: F.quality.map((r) => ({
            id: r[0],
            x: r[1],
            y: r[2],
            r: 4 + Math.min(12, Math.sqrt((r[3] || 3e7) / 1e9) * 5),
            c: C(4),
            o: 0.65,
            tip: [
              [r[1].toFixed(3), 'BEIR average'],
              [mil(r[2]), 'downloads to 17 Dec'],
              [par(r[3]), 'parameters'],
            ],
          })),
          X: (v) => (v - 0.27) / 0.37,
          Y: lg(-1.6, 2.4),
          xt: [
            [0.3, '0.30'],
            [0.4, '0.40'],
            [0.5, '0.50'],
            [0.6, '0.60'],
          ],
          yt: [
            [0.1, '100k'],
            [1, '1M'],
            [10, '10M'],
            [100, '100M'],
          ],
          xlab: 'search quality: nDCG@10, mean of ten BEIR tasks (higher is better)',
          ylab: 'downloads in 30 days; area grows with size',
          names: {
            'sentence-transformers/all-MiniLM-L6-v2': 'all-MiniLM-L6-v2',
            'BAAI/bge-small-en-v1.5': 'bge-small',
            'Qwen/Qwen3-Embedding-0.6B': 'Qwen3-Emb-0.6B',
            'Qwen/Qwen3-Embedding-8B': '8B',
            'google/embeddinggemma-300m': 'embeddinggemma',
            'sentence-transformers/paraphrase-multilingual-MiniLM-L12-v2': 'paraphrase-ml',
            'BAAI/bge-large-en-v1.5': 'bge-large',
            'ibm-granite/granite-embedding-small-english-r2': 'granite-small',
          },
        }),
        table(['Model', 'BEIR mean', 'December', 'Parameters'], () =>
          [...F.quality].sort((a, b) => b[1] - a[1]).map((r) => [r[0], r[1].toFixed(3), mil(r[2]), par(r[3])])
        )
      );
    },
    likes(el, W) {
      const K = { o: 'var(--g1)', e: C(1), G: C(2) };
      el.replaceChildren(
        legend([
          ['GGUF', K.G, 'dot'],
          ['Embeddings', K.e, 'dot'],
          ['Other', K.o, 'dot'],
        ]),
        scatter(W, {
          pts: F.likes.map((r) => ({
            id: r[0],
            x: r[1],
            y: r[2],
            r: 3.4,
            c: K[r[3]],
            tip: [
              [mil(r[1]), 'downloads'],
              [r[2].toLocaleString('en-GB'), 'likes'],
              [Math.round((r[1] * 1e6) / r[2]).toLocaleString('en-GB'), 'downloads per like'],
            ],
          })),
          X: lg(-0.4, 2.3),
          Y: lg(-0.1, 4.4),
          xt: [
            [1, '1M'],
            [10, '10M'],
            [100, '100M'],
          ],
          yt: [
            [1, '1'],
            [10, '10'],
            [100, '100'],
            [1000, '1,000'],
            [10000, '10,000'],
          ],
          xlab: 'downloads in the 30 days to 17 December',
          ylab: 'likes on the model page',
          names: {
            'autogluon/chronos-2': 'chronos-2',
            'argmaxinc/whisperkit-coreml': 'whisperkit',
            'ai-coustics/quail-voice-focus': 'quail',
            'sentence-transformers/all-MiniLM-L6-v2': 'all-MiniLM',
            'hexgrad/Kokoro-82M': 'Kokoro',
            'deepseek-ai/DeepSeek-R1': 'DeepSeek-R1',
          },
        })
      );
    },
    defaults(el, W) {
      const mo = [...new Map(F.defaults.map((r) => [r[1], r[2]]))].sort((a, b) => b[1] - a[1]),
        pr = [...new Set([...F.defaults].sort((a, b) => b[2] - a[2]).map((r) => r[0]))],
        H = 30 * pr.length + 10,
        X0 = W < 500 ? 105 : 190,
        X1 = W < 500 ? W - 171 : W - 326,
        yp = Object.fromEntries(pr.map((p, i) => [p, 20 + i * 30])),
        ym = Object.fromEntries(mo.map((m, i) => [m[0], 20 + ((i + 0.5) * (H - 10)) / mo.length - 15]));
      let hot = null;
      const draw = () => {
        const g = s('svg', { width: W, height: H + 10, class: 'pl' }),
          on = (r) => !hot || r[0] === hot || r[1] === hot;
        F.defaults.forEach((r) => {
          const a = yp[r[0]],
            b = ym[r[1]],
            c = (X0 + X1) / 2;
          g.append(
            s('path', {
              d: `M${X0 + 6} ${a}C${c} ${a} ${c} ${b} ${X1 - 4} ${b}`,
              fill: 'none',
              stroke: C(1),
              'stroke-width': 2,
              opacity: on(r) ? 0.75 : 0.12,
            })
          );
        });
        pr.forEach((p) =>
          g.append(
            s('text', {
              x: X0,
              y: yp[p] + 4,
              'text-anchor': 'end',
              class: 'el pt',
              onclick: () => {
                hot = hot === p ? null : p;
                draw();
              },
              opacity: !hot || F.defaults.some((r) => r[0] === p && on(r)) ? 1 : 0.35,
              text: p,
            })
          )
        );
        mo.forEach(([m, v]) => {
          const o = !hot || F.defaults.some((r) => r[1] === m && on(r)) ? 1 : 0.3;
          g.append(
            s('circle', {
              cx: X1,
              cy: ym[m],
              r: Math.max(3, Math.sqrt(v) * 1.15),
              fill: C(1),
              opacity: o,
              ...hov(m, [[mil(v), 'downloads in 30 days']]),
              onclick: () => {
                hot = hot === m ? null : m;
                draw();
              },
            }),
            s('text', {
              x: X1 + 18,
              y: ym[m] + 4,
              class: 'el pt',
              opacity: o,
              onclick: () => {
                hot = hot === m ? null : m;
                draw();
              },
              text: fitText(W < 500 ? compactName(m) : nm(m, 60), W - X1 - 22 - textWidth(mil(v))) + ' ' + mil(v),
              ...hov(m, [[mil(v), 'downloads in December']]),
            })
          );
        });
        el.replaceChildren(g, h('p', { class: 'hint', text: 'Tap a program or a model.' }));
      };
      draw();
    },
    lic(el) {
      const K = {
        free: ['var(--g2)', ''],
        'conditions to check': [C(1), '§'],
        'non-commercial': [C(4), 'NC'],
        'not for use in the EU': [C(8), '✕'],
        'no licence stated or not read': [C(7), '?'],
      };
      let on = null;
      const S = F.lic.reduce((a, r) => a + r[1], 0);
      const out = h('div', { class: 'tiles' }),
        draw = () => {
          out.replaceChildren(
            ...F.lic.map((r, i) =>
              h('span', {
                style: `background:${K[r[2]][0]};opacity:${!on || on === r[2] ? 1 : 0.18};color:${r[2] === 'not for use in the EU' || r[2].startsWith('no licence') ? 'var(--s4)' : '#fff'}`,
                ...hov(`${i + 1}. ${r[0]}`, [
                  [mil(r[1]), 'downloads'],
                  [r[2], ''],
                ]),
                text: K[r[2]][1],
              })
            )
          );
        };
      const keys = h(
        'div',
        { class: 'chips' },
        Object.keys(K).map((k) => {
          const q = F.lic.filter((r) => r[2] === k);
          return h(
            'button',
            {
              type: 'button',
              onclick: () => {
                on = on === k ? null : k;
                draw();
              },
            },
            h('i', { style: `background:${K[k][0]}` }),
            `${k}: ${q.length} models, ${Math.round((q.reduce((a, r) => a + r[1], 0) / S) * 100)}% of downloads`
          );
        })
      );
      draw();
      el.replaceChildren(
        keys,
        out,
        table(['Rank', 'Model', 'Terms'], () =>
          F.lic.filter((r) => r[2] !== 'free').map((r) => [F.lic.indexOf(r) + 1, r[0], r[2]])
        )
      );
    },
    library(el) {
      const x = (v) => ((Math.log2(v) + 1.8) / 3.6) * 100,
        L = F.library
          .filter((r) => r[4] < 0.85)
          .map((r) => ({ label: r[0], a: r[1], b: r[2], q: r[2] / r[1], n: r[3] }))
          .sort((a, b) => b.a - a.a);
      el.replaceChildren(
        rows(L, {
          x,
          ticks: [
            [0.5, '½'],
            [1, 'same'],
            [2, '2×'],
          ],
          marks: (r) => [
            link(50, x(r.q), r.q > 1 ? C(2) : C(1)),
            h('s', {
              class: 'big',
              style: `left:${x(r.q)}%;--c:${r.q > 1 ? C(2) : C(1)};--d:${Math.max(9, Math.sqrt(r.a) * 0.72)}px`,
            }),
          ],
          val: (r) => '×' + r.q.toFixed(2),
          tipr: (r) =>
            hov(r.label, [
              [mil(r.a), 'September'],
              [mil(r.b), 'December'],
              [r.n.toLocaleString('en-GB'), 'models'],
            ]),
        }),
        table(['Library', 'September', 'December', 'Models'], () => L.map((r) => [r.label, mil(r.a), mil(r.b), r.n]))
      );
    },
    eco(el, W) {
      const S = F.eco.map((r, i) => ({
        n: ['Third-party copies', 'GGUF', 'GGUF, all tasks', 'Refusals removed'][i],
        v: r[1].slice(1),
        c: [C(4), C(2), 'var(--g1)', C(3)][i],
      }));
      el.replaceChildren(
        plot(W, {
          x: [0, 1, 2, 3, 4, 5],
          series: S,
          ht: 300,
          yfmt: (v) => +v.toFixed(1) + '%',
          xt: F.geoM.slice(1).map((m, i) => [i, m]),
          tiphead: (i) => MF[i + 1],
          ylab: '% of LLM downloads (grey: % of all downloads)',
          right: 132,
          maxy: 66,
        }),
        table(['Share', ...F.geoM], () => F.eco.map((r) => [r[0], ...r[1].map((v) => v + '%')]))
      );
    },
    who(el) {
      const G = {
          all: 'all 50',
          chat: 'chat and code',
          emb: 'search and text encoders',
          gen: 'images and video',
          aud: 'speech and audio',
          oth: 'time series, vision, other',
        },
        gr = (t) =>
          /chat|^code/i.test(t)
            ? 'chat'
            : /embed|rerank|encoder|classif|transl/.test(t)
              ? 'emb'
              : /generation/.test(t)
                ? 'gen'
                : /speech|audio/.test(t)
                  ? 'aud'
                  : 'oth';
      let g = 'all',
        so = 'dl';
      const S = {
          dl: ['downloads', (a, b) => b.h[5] - a.h[5]],
          up: ['change since July', (a, b) => b.h[5] - b.h[0] - (a.h[5] - a.h[0])],
          cr: ['newest first', (a, b) => (b.cr < a.cr ? -1 : 1)],
        },
        rank = new Map([...F.who].sort(S.dl[1]).map((m, i) => [m, i + 1]));
      const line = (k, v) => v && h('p', {}, h('b', { text: k + ' ' }), v);
      const draw = () => {
        const L = F.who.filter((m) => g === 'all' || gr(m.task) === g).sort(S[so][1]);
        el.replaceChildren(
          h(
            'div',
            { class: 'ctl' },
            pick('Show', Object.entries(G), g, (v) => {
              g = v;
              draw();
            }),
            pick(
              'Sort by',
              Object.entries(S).map(([k, v]) => [k, v[0]]),
              so,
              (v) => {
                so = v;
                draw();
              }
            )
          ),
          h(
            'div',
            { class: 'who' },
            L.map((m) => {
              const mx = Math.max(...m.h),
                d = h(
                  'details',
                  {},
                  h(
                    'summary',
                    {},
                    h('span', { class: 'rk', text: rank.get(m) }),
                    h('span', { class: 'id' }, h('b', { text: m.id }), h('small', { text: m.can + '.' })),
                    h(
                      'span',
                      { class: 'sp', 'aria-label': 'July to December' },
                      m.h.map((v) => h('i', { style: `height:${Math.max(1, (v / mx) * 26)}px` }))
                    ),
                    h('span', { class: 'dl', text: mil(m.h[5]) })
                  )
                );
              d.addEventListener('toggle', () => {
                if (d.open && !d.querySelector('.bd'))
                  d.append(
                    h(
                      'div',
                      { class: 'bd' },
                      line('What it is.', `${m.what}. ${m.task}; created ${m.cr}.`),
                      line('Size.', m.size + '.'),
                      line('Made by.', `Uploaded by ${m.id.split('/')[0]} (${m.c}). Original: ${m.orig}.`),
                      line('Languages.', m.lang + '.'),
                      line('Licence.', m.lic + '.'),
                      line('Why so many downloads.', `${m.why} (${m.st}).`),
                      line('Drawbacks.', m.bad + '.'),
                      line('Look at instead.', m.nxt + '.'),
                      line('July to December.', m.h.map(mil).join(', ') + '.'),
                      h(
                        'p',
                        { class: 'src' },
                        'Sources: ',
                        [...new Set(m.src)].flatMap((u, i) => [
                          i ? ', ' : '',
                          h('a', {
                            href: u,
                            target: '_blank',
                            rel: 'noopener',
                            text: u.replace('https://', '').split('/').slice(0, 3).join('/'),
                          }),
                        ])
                      )
                    )
                  );
              });
              return d;
            })
          )
        );
      };
      draw();
    },
  };
  const vis = [...document.querySelectorAll('.viz[data-fig]')];
  // Once the first card is near, fill in the remaining core cards during idle
  // time so later anchor jumps land correctly. Extensions load independently.
  const rest = vis.filter((el) => Object.hasOwn(fig, el.dataset.fig));
  const idle = window.requestIdleCallback || ((fn) => setTimeout(fn, 60));
  function nextCard() {
    const el = rest.shift();
    if (!el) return;
    if (!el._on) {
      near.unobserve(el);
      el._on = true;
      resize.observe(el);
      run(el);
    }
    idle(nextCard);
  }
  let pending,
    ready = false;
  function run(el, force = false) {
    const css = getComputedStyle(el);
    const width = Math.floor(el.clientWidth - parseFloat(css.paddingLeft) - parseFloat(css.paddingRight));
    const draw = fig[el.dataset.fig];
    if (!ready || !el._on || !draw || width <= 0 || (!force && el._w === width)) return;
    el._w = width;
    try {
      draw(el, width);
    } catch (error) {
      console.error('figure ' + el.dataset.fig, error);
    }
  }
  function redraw(target) {
    for (const el of vis) {
      if (!target || target === el || target === el.dataset.fig) run(el, true);
    }
  }
  window.HFX = {
    h,
    s,
    plot,
    rows,
    bar,
    dot,
    link,
    legend,
    seg,
    pick,
    table,
    hov,
    show,
    hide,
    nice,
    mil,
    par,
    sh,
    fig,
    data: F,
    redraw,
  };

  function load() {
    if (!pending)
      pending = fetch(url)
        .then((response) => {
          if (!response.ok) throw Error(response.statusText);
          return response.json();
        })
        .then(async (data) => {
          await document.fonts.ready;
          Object.assign(F, data);
          ready = true;
          idle(nextCard);
        })
        .catch((error) => {
          pending = null;
          console.error('Hugging Face figures', error);
          for (const el of vis)
            if (el._on) {
              el.replaceChildren(
                h('button', {
                  type: 'button',
                  text: 'Retry loading figures',
                  onclick: () => load().then(() => redraw()),
                })
              );
            }
        });
    return pending;
  }

  const resize = new ResizeObserver((entries) => entries.forEach(({ target }) => run(target)));
  const near = new IntersectionObserver(
    (entries) => {
      for (const { target, isIntersecting } of entries)
        if (isIntersecting) {
          near.unobserve(target);
          target._on = true;
          resize.observe(target);
          load().then(() => run(target));
        }
    },
    { rootMargin: '900px 0px' }
  );
  vis.forEach((el) => near.observe(el));
  addEventListener('beforeprint', () => {
    vis.forEach((el) => {
      el._on = true;
      run(el);
    });
    if (!ready && vis.length) load().then(() => redraw());
  });
})();
