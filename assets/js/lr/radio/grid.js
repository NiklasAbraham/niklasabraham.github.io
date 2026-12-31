// The resource grid of LTE: 20 ms x 25 block pairs (5 MHz). Voice: 2 tiles per packet every 20 ms; video: the rest, shared in turn.
export default function (el, K) {
  const { c, s, h, txt } = K, T = 20, F = 25; let calls = 40, vids = 3, W = 0, cells = [], sweep;
  const stage = h('div', {}), read = K.readout(), a = K.slider({ label: 'Calls', min: 0, max: 300, step: 5, value: calls, on: (v) => { calls = v; draw(W); } }), b = K.slider({ label: 'Videos', min: 0, max: 8, step: 1, value: vids, on: (v) => { vids = v; draw(W); } });
  const vc = (i) => K.mix(c.d, i % 2 ? '#ffffff' : c.ink, i % 2 ? 0.25 + 0.07 * i : 0.05 * i);
  el.append(K.row(a, b), stage, read);
  function draw(w) { if (!w) return; W = w; const n = w < 560, L = n ? 34 : 64, B = 34, H = n ? 330 : 380, cw = (w - L - 4) / T, ch = (H - B - 6) / F, sv = s('svg', { viewBox: `0 0 ${w} ${H}`, width: '100%', role: 'img', 'aria-label': 'Resource grid: time across, frequency up' });
    const total = T * F, need = calls * 2, fit = Math.min(need, total), g = new Array(total).fill(-1); // -1 empty, 1000+ voice, 0..7 video
    // calls are spread over the 20 ms: packet q starts in millisecond q mod 20
    const used = new Array(T).fill(0); for (let q = 0; q < fit / 2; q++) { const t = q % T; for (let z = 0; z < 2; z++) { let tt = t; while (used[tt] >= F) tt = (tt + 1) % T; g[tt * F + used[tt]++] = 1000 + q; } }
    let left = 0; for (let t = 0; t < T; t++) for (let f = used[t]; f < F; f++) { if (vids) { g[t * F + f] = Math.floor(((f - used[t]) / Math.max(1, F - used[t])) * vids + t) % vids; } left++; }
    cells = []; g.forEach((v, i) => { const t = Math.floor(i / F), f = i % F, e = s('rect', { x: L + t * cw + 0.6, y: H - B - (f + 1) * ch + 0.5, width: cw - 1.2, height: ch - 1, rx: 1, fill: v < 0 ? K.mix(c.soft, c.line, 0.4) : v >= 1000 ? K.mix(c.a, '#ffffff', ((v - 1000) % 3) * 0.14) : vc(v) }); K.tip(e, () => `${v < 0 ? 'Free' : v >= 1000 ? 'Call ' + (v - 999) : 'Video ' + (v + 1)}\nmillisecond ${t + 1}, block ${f + 1}`); cells.push(e); sv.append(e); });
    sweep = s('rect', { x: L, y: H - B - F * ch, width: cw, height: F * ch, fill: 'none', stroke: c.ink, 'stroke-width': 1.6 }); sv.append(sweep, txt(L, H - 20, '0', { size: 12, c: c.mut }), txt(w - 4, H - 20, '20 ms', { size: 12, a: 'end', c: c.mut }), txt((L + w) / 2, H - 20, 'time', { size: 12.5, a: 'middle', c: c.mut }), txt(n ? 12 : 22, (H - B) / 2, 'frequency, 25 blocks in 5 MHz', { size: 12.5, a: 'middle', c: c.mut, rot: -90 }));
    stage.replaceChildren(K.key([['speech', c.a], ['video', K.mix(c.d, '#ffffff', 0.2)], ['free', K.mix(c.soft, c.line, 0.6)]]), sv);
    const lost = Math.max(0, calls - total / 2), mb = (left * 180e3 * 1e-3 * 3) / 0.02 / 1e6; // 3 bit/s/Hz assumed
    read.set([['Tiles for speech', `${fit} of ${total}`], ['Left for video', String(left)], ['Per video, about', vids ? (mb / vids).toFixed(1) + ' Mbit/s' : 'none'], ['Calls without a place', String(lost)]]); }
  K.fit(stage, draw); K.loop(stage, (t) => { if (!sweep || !W) return; const n = W < 560, L = n ? 34 : 64, cw = (W - L - 4) / T; sweep.setAttribute('x', L + (Math.floor(t * 4) % T) * cw); });
}
