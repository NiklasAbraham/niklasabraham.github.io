"""Small themed SVG charts (classes, no hex: colours sit in report-local style.css)."""
import html
E = lambda s: html.escape(str(s), quote=False)

def wrap(w, h, body, label):
    return f'<svg class="oc" viewBox="0 0 {w} {h}" role="img" aria-label="{html.escape(label)}">{body}</svg>'

def T(x, y, s, c='', a='start', extra=''):
    return f'<text x="{x:.1f}" y="{y:.1f}" class="{c}" text-anchor="{a}" {extra}>{E(s)}</text>'

def lines(series, x0, x1, ymax, yt, xt, label, w=720, h=330, fmt='{:,.0f}', unit='', right=120, notes=(), left=52):
    """series: [(name, cls, {x:y}, dy, dash)]"""
    T0, B = 30, h - 30
    X = lambda x: left + (x - x0) / (x1 - x0) * (w - left - right)
    Y = lambda y: B - y / ymax * (B - T0)
    o = [T(left - 44, 14, unit, 'm')]
    for y in yt:
        o.append(f'<line x1="{left}" x2="{w-right}" y1="{Y(y):.1f}" y2="{Y(y):.1f}" class="grid"/>' + T(left - 6, Y(y) + 4, fmt.format(y), 'm', 'end'))
    for x in xt:
        o.append(T(X(x), h - 10, x, 'm', 'middle'))
    for n in notes:  # (x, text, dy)
        o.append(f'<line x1="{X(n[0]):.1f}" x2="{X(n[0]):.1f}" y1="{T0-4}" y2="{B}" class="ref"/>' + T(X(n[0]) + (n[3] if len(n) > 3 else 5), T0 + n[2], n[1], 'm', n[4] if len(n) > 4 else 'start'))
    for name, c, d, dy, dash in series:
        ks = sorted(d); seg = []; cur = []
        for k in ks:
            if cur and k - cur[-1] > 1 and not dash: seg.append(cur); cur = []
            cur.append(k)
        seg.append(cur)
        for s in seg:
            o.append(f'<polyline class="ln s-{c}" {"stroke-dasharray=\"5 4\"" if dash else ""} points="' + ' '.join(f'{X(k):.1f},{Y(d[k]):.1f}' for k in s) + '"/>')
        for k in ks:
            o.append(f'<circle cx="{X(k):.1f}" cy="{Y(d[k]):.1f}" r="{3.4 if k==ks[-1] else 2.2}" class="f-{c}"><title>{E(name)} {k}: {fmt.format(d[k])}</title></circle>')
        k = ks[-1]
        o.append(T(X(k) + 8, Y(d[k]) + 4 + dy, name, f'b t-{c}'))
        o.append(T(X(k) + 8, Y(d[k]) + 19 + dy, fmt.format(d[k]), f't-{c} mono'))
    return wrap(w, h, ''.join(o), label)

def hbars(rows, label, w=720, left=210, vmax=None, bh=22, gap=12, right=150):
    """rows: (label, value, text, cls, [lo, hi]) ; value None = heading row"""
    vmax = vmax or max(r[1] for r in rows if r[1] is not None)
    y = 6; o = []
    X = lambda v: v / vmax * (w - left - right)
    for r in rows:
        if r[1] is None:
            y += 8; o.append(T(0, y + 13, r[0], 'b')); y += 24; continue
        o.append(T(left - 10, y + bh / 2 + 4, r[0], '', 'end'))
        o.append(f'<rect x="{left}" y="{y}" width="{max(X(r[1]),1.5):.1f}" height="{bh}" rx="2" class="f-{r[3]}"/>')
        xe = X(r[1])
        if len(r) > 4 and r[4]:
            lo, hi = r[4]; m = y + bh / 2
            o.append(f'<path d="M{left+X(lo):.1f} {m} H{left+X(hi):.1f} M{left+X(lo):.1f} {m-5} v10 M{left+X(hi):.1f} {m-5} v10" class="err"/>'); xe = max(xe, X(hi))
        o.append(T(left + xe + 8, y + bh / 2 + 4, r[2], 'mono'))
        y += bh + gap
    return wrap(w, y, ''.join(o), label)

def shares(rows, label, w=720, bh=44, left=120):
    """rows: (label, [(name, pct, cls)])"""
    y = 4; o = []; W = w - left
    for lab, parts in rows:
        tot = sum(p[1] for p in parts); x = left
        o.append(T(0, y + bh / 2 + 4, lab, 'b'))
        for i, (n, p, c) in enumerate(parts):
            ww = p / tot * W
            o.append(f'<rect x="{x:.1f}" y="{y}" width="{max(ww-1.5,1):.1f}" height="{bh}" class="f-{c}"><title>{E(n)}: {p}%</title></rect>')
            if ww > 34: o.append(T(x + ww / 2 - 1, y + bh / 2 + 5, f'{p:g}%', 'on b' if c not in ('soft', 'pale') else 'b', 'middle'))
            x += ww
        y += bh + 14
    return wrap(w, y, ''.join(o), label)

def cols(d, label, cls='ink', w=720, h=280, ymax=None, yt=(), hi=(), left=52, xt=None, fmt='{:,.0f}', unit='', last=True, tag=(), names=None):
    names = names or {}; ks = sorted(d); ymax = ymax or max(d.values()) * 1.08; B = h - 26; T0 = 28
    st = (w - left - 8) / len(ks); Y = lambda y: B - y / ymax * (B - T0); o = [T(8, 14, unit, 'm')]
    for y in yt: o.append(f'<line x1="{left}" x2="{w}" y1="{Y(y):.1f}" y2="{Y(y):.1f}" class="grid"/>' + T(left - 6, Y(y) + 4, fmt.format(y), 'm', 'end'))
    for i, k in enumerate(ks):
        x = left + i * st
        o.append(f'<rect x="{x+st*.12:.1f}" y="{Y(d[k]):.1f}" width="{st*.76:.1f}" height="{B-Y(d[k]):.1f}" rx="1.5" class="f-{"warm" if k in hi else cls}"><title>{names.get(k, k)}: {fmt.format(d[k])}</title></rect>')
        if k in tag: o.append(T(x + st / 2, Y(d[k]) - 6, fmt.format(d[k]), 'mono b', 'middle'))
        if xt is None or k in xt: o.append(T(x + st / 2, h - 8, names.get(k, k), 'm', 'middle'))
    return wrap(w, h, ''.join(o), label)

def stack(label, *parts, w=720, gap=16):
    """parts: (heading, svg text from one of the functions above, height); one drawing under the other"""
    y = 0; o = []
    for head, s, h in parts:
        o.append(T(0, y + 14, head, 'b')); y += 24
        o.append(f'<svg x="0" y="{y}" width="{w}" height="{h}" viewBox="0 0 {w} {h}">' + s[s.index('>') + 1:]); y += h + gap
    return wrap(w, y - gap, ''.join(o), label)
