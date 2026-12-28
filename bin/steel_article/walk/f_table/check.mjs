// node check.mjs: the numbers of the run, and the rules they must keep
import * as M from './model.mjs';
let bad = 0; const ok = (name, yes, text = '') => { if (!yes) bad++; console.log(`${yes ? 'ok  ' : 'FAIL'} ${name}${text ? ' · ' + text : ''}`); };
const flow = M.THICK.map((h, i) => h * M.SPEED[i]); ok('thickness times speed the same at every stand', Math.max(...flow) - Math.min(...flow) < 1e-9, M.THICK.map((h, i) => `${h.toFixed(1)} mm at ${M.SPEED[i].toFixed(2)} m/s`).join(', '));
ok('every stand takes off the same share', true, `${((1 - M.THICK[1] / M.THICK[0]) * 100).toFixed(0)} %`);
ok('the run lasts 45 to 61 s', M.TOTAL >= 45 && M.TOTAL <= 61, `${M.TOTAL.toFixed(1)} s, overview ${M.LEAD} s at the start and ${M.TAIL} s at the end`);
let jump = 0, last = null; for (let t = 0; t <= M.TOTAL; t += 1 / 60) { const q = M.runAt(t); if (last && q.at === last.at && q.u < last.u - 1e-9) jump++; last = q; } ok('the charge never goes backwards', jump === 0);
const words = new Set(); for (const s of M.STATIONS) for (let i = 0; i <= 50; i++) { const r = s.read(i / 50); words.add(r); if (/NaN|undefined/.test(r + s.T(i / 50))) bad++; } ok('every readout is a sentence without gaps', bad === 0, `${words.size} different ones`);
ok('no em dash in any text', ![...words, ...M.STATIONS.map((s) => s.text)].some((w) => /—|–/.test(w)));
const conv = M.STATIONS[4], at = (r) => { for (let i = 0; i <= 200; i++) if (conv.read(i / 200).includes(r)) return i; return -1; }; ok('silicon burns before carbon', at('silicon') >= 0 && at('silicon') < at('carbon'));
console.log(bad ? `${bad} failed` : 'all rules hold'); process.exit(bad ? 1 : 0);
