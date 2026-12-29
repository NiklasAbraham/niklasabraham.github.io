// Makes the drawing small: absolute paths become relative ones with one decimal, and solids that differ only by their place on the screen are kept once and used many times.
// Paths written with single quotes (d='…', flat coordinates in metres inside a matrix) are left alone.
const f = (v) => { const r = Math.round(v * 10) / 10; return r === 0 ? '0' : String(r).replace(/^(-?)0\./, '$1.'); };
const join = (list) => list.reduce((s, v, i) => s + (i && v[0] !== '-' ? ' ' : '') + v, '');
const parse = (d) => d.match(/[MLZ]|-?\d*\.?\d+/g) ?? [];
// → list of subpaths [[x, y], …] with closed flag, or null when the path has other commands
function subpaths(d) { if (/[^MLZ\d\s.,-]/.test(d)) return null; const out = []; let cur = null, buf = []; for (const t of parse(d)) { if (t === 'M') { cur = { p: [], z: false }; out.push(cur); } else if (t === 'Z') cur.z = true; else if (t !== 'L') { buf.push(+t); if (buf.length === 2) { cur.p.push(buf); buf = []; } } } return out; }
function write(subs, [ox, oy]) { let s = ''; for (const { p, z } of subs) { if (!p.length) continue; const q = p.map(([x, y]) => [Math.round((x - ox) * 10), Math.round((y - oy) * 10)]); s += 'M' + join([f(q[0][0] / 10), f(q[0][1] / 10)]); const rel = []; for (let i = 1; i < q.length; i++) { const dx = q[i][0] - q[i - 1][0], dy = q[i][1] - q[i - 1][1]; if (!dx && !dy) continue; rel.push(f(dx / 10), f(dy / 10)); } if (rel.length) s += 'l' + join(rel); else s += 'l0 0'; if (z) s += 'z'; } return s; }
const D = / d="([^"]*)"/g, C = /cx="([-\d.]+)" cy="([-\d.]+)"/g;
const squeeze = (svg, o = [0, 0]) => svg.replace(D, (all, d) => { const s = subpaths(d); return s ? ` d="${write(s, o)}"` : all; }).replace(C, (_, x, y) => `cx="${f(x - o[0])}" cy="${f(y - o[1])}"`).replace(/<path class="iso-top" d=""\/>/g, '');
const SOLID = /<g class="iso-solid[^>]*>(?:(?!<\/?g)[^])*<\/g>/g;
export function pack(items, name, share = true) {
  if (!share) return { items: items.map((it) => ({ ...it, svg: squeeze(it.svg) })), defs: '', shared: 0 }; // for the line check, which cannot look into shared parts
  const defs = []; // { key, at, nums, svg, uses }
  const look = (svg) => { const m = /d="M([-\d.]+) ([-\d.]+)/.exec(svg); if (!m || /transform=| d='/.test(svg) || svg.length < 420) return null; const o = [+m[1], +m[2]], nums = [], key = svg.replace(/ d="([^"]*)"|cx="([^"]*)" cy="([^"]*)"/g, (_, d, x, y) => { if (d === undefined) { nums.push(x - o[0], y - o[1]); return 'c'; } let i = 0; return ' d=' + d.replace(/-?\d*\.?\d+/g, (v) => { nums.push(+v - o[i++ % 2]); return ''; }); }); return { o, nums, key }; };
  const same = (a, b) => a.key === b.key && a.nums.length === b.nums.length && a.nums.every((v, i) => Math.abs(v - b.nums[i]) < 0.17);
  const first = items.map((it) => it.svg.replace(SOLID, (svg) => { const q = look(svg); if (!q) return svg; let d = defs.find((e) => same(e, q)); if (!d) defs.push((d = { ...q, svg, uses: [] })); d.uses.push(1); return `<!--${defs.indexOf(d)} ${q.o[0]} ${q.o[1]}-->`; }));
  let shared = 0; const keep = new Map(); defs.forEach((d, i) => { if (d.uses.length > 1) { keep.set(i, `${name}-p${keep.size}`); shared += d.uses.length; } });
  const out = first.map((svg) => squeeze(svg).replace(/<!--(\d+) (\S+) (\S+)-->/g, (_, i, x, y) => (keep.has(+i) ? `<use href="#${keep.get(+i)}" x="${f(+x)}" y="${f(+y)}"/>` : squeeze(defs[i].svg))));
  return { items: items.map((it, i) => ({ ...it, svg: out[i] })), defs: [...keep].map(([i, id]) => `<g id="${id}" class="stl-one" data-m="${name}">${squeeze(defs[i].svg, defs[i].o)}</g>`).join(''), shared };
}
