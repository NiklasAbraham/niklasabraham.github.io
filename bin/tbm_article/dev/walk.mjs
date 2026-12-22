// Walks the machine figure through every part of every type, reads the sheets, checks the GLB/STL downloads. node walk.mjs <page url> [type index]
import { createRequire } from 'module'; import fs from 'fs';
const { chromium } = createRequire(process.env.HOME + '/code/Website/node_modules/')('playwright');
const [,, url, ty = '0'] = process.argv;
const b = await chromium.launch({ executablePath: process.env.HOME + '/.cache/ms-playwright/chromium-1228/chrome-linux64/chrome', args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const p = await b.newPage({ viewport: { width: 1280, height: 1000 } }); const e = []; p.on('pageerror', (x) => e.push(x.message)); p.on('console', (m) => m.type() === 'error' && e.push(m.text()));
await p.goto(url); await p.evaluate(() => document.getElementById('d3-machine').scrollIntoView()); const f = p.locator('#d3-machine'); await f.locator('canvas').first().waitFor({ timeout: 40000 }); await p.waitForTimeout(1500);
const name = ['EPB', 'Slurry', 'Gripper', 'Double shield'][+ty]; await f.getByRole('button', { name, exact: true }).click(); await p.waitForTimeout(1500);
await f.getByRole('button', { name: /Start at the face/ }).click(); await p.waitForTimeout(500); const seen = []; let bad = 0;
for (let i = 0; i < 40; i++) { const t = await f.innerText(); const m = t.match(/(\d+) of (\d+)[^\n]*\n+([^\n]+)/); if (/\[object|undefined|NaN/.test(t)) bad++; if (m) { if (seen.includes(m[3])) break; seen.push(m[3]); if (m[1] === m[2]) break; } await f.getByRole('button', { name: /^Next/ }).first().click(); await p.waitForTimeout(350); }
console.log(name, seen.length, 'parts, bad sheets', bad, 'errors', [...new Set(e)].slice(0, 4)); 
for (const k of ['GLB', 'STL']) { const [d] = await Promise.all([p.waitForEvent('download', { timeout: 40000 }), f.getByRole('button', { name: new RegExp('Download ' + k) }).click()]); const o = `/tmp/tbm_${ty}.${k.toLowerCase()}`; await d.saveAs(o); console.log(k, fs.statSync(o).size); }
await b.close();
