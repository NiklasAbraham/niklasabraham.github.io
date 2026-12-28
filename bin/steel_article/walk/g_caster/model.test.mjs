// node model.test.mjs : checks the model against itself and against the machines in our notes. Prints what NOTES.md quotes.
import assert from 'node:assert/strict';
import { M, skin, closeTime, coreLength, coreLengthPlain, speedFor, skinAtMouldExit, tonnesPerHour, strand } from './model.mjs';
const near = (a, b, e, what) => { assert.ok(Math.abs(a - b) <= e, `${what}: ${a} is not within ${e} of ${b}`); };
const f = (x, n = 1) => x.toFixed(n);

// 1 the model agrees with itself
near(coreLength(1, 250) - coreLengthPlain(1, 250), 0.35, 1e-9, 'the slower mould adds 0.35 m');
near(speedFor(coreLength(1.23, 250), 250), 1.23, 1e-9, 'speedFor inverts coreLength');
near(skin(M.MOULD / 1.2, closeTime(1.2, 250) - M.MOULD / 1.2), 125, 1e-9, 'skin is half the slab when the core closes');
for (const v of [0.6, 1, 1.6]) near(strand(v, 250).tip(), coreLength(v, 250), 1e-3, 'the strand at steady speed has the steady core');
{ const s = strand(1, 250); const T = closeTime(1.4, 250); for (let t = 0; t < T + 1; t += 1 / 60) s.step(1 / 60, 1.4); near(s.tip(), coreLength(1.4, 250), 0.02, 'after one core age at the new speed the tip has arrived'); }
{ const s = strand(1, 250); const a = s.tip(); for (let i = 0; i < 60; i++) s.step(1 / 60, 1.4); near(s.tip() - a, 0.4, 0.01, 'one minute after 1.0 to 1.4 m/min the tip has moved 0.4 m'); }

// 2 against machines
console.log(`K = ${M.K_STRAND} (${M.K_RANGE.join(' to ')}) mm/sqrt(min) below the mould, ${M.K_MOULD} in it`);
const row = (name, D, v, held) => { const [lo, hi] = M.K_RANGE; console.log(`${name.padEnd(34)} ${D} mm  ${f(v, 2)} m/min  core ${f(coreLength(v, D))} m  (K 32 to 24: ${f(coreLength(v, D, hi))} to ${f(coreLength(v, D, lo))} m)${held ? `  held for ${held} m  ${coreLength(v, D) < held ? 'fits' : 'TOO LONG'}` : ''}`); return coreLength(v, D); };
row('MMKI, thin gauge, top speed', 170, 2.2, 29.8);
row('MMKI, thick gauge, 1.2', 250, 1.2, 29.8);
console.log(`${'MMKI, thick gauge, full length at'.padEnd(34)} 250 mm  ${f(speedFor(29.8, 250), 2)} m/min  (K 24 to 32: ${f(speedFor(29.8, 250, 24), 2)} to ${f(speedFor(29.8, 250, 32), 2)})`);
row('MMKI, thick gauge, 2.2', 250, 2.2, 29.8);
assert.ok(row('Metals 2019, 190 mm, top speed', 190, 1.2, 32.954) < 32.954);
assert.ok(row('Metals 2019, 230 mm, top speed', 230, 1.2, 32.954) < 32.954);
row('Metals 2019, 230 mm, slow', 230, 0.6, 32.954);
row('Yawata, 252 mm', 252, 1.4);
const y = skinAtMouldExit(1.4);
console.log(`Yawata skin 0.8 m below the bath at 1.4 m/min: model ${f(y)} mm, their steady calculation about 16 mm (read off fig. 10); with K = 28 it would be ${f(28 * Math.sqrt(0.8 / 1.4))} mm`);
near(y, 16.2, 1, 'Yawata skin');
console.log(`tonnes per hour at 1.0 m/min: ${f(tonnesPerHour(1, 250), 0)} (250 mm), ${f(tonnesPerHour(1, 170), 0)} (170 mm)`);
console.log('model tests passed');
