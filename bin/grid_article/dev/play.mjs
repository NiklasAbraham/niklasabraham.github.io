// Plays the cascade and the restart game on the built page (preview server on 4012).
import { createRequire } from 'module'; const { chromium } = createRequire(process.env.HOME + '/code/Website/package.json')('playwright');
const b = await chromium.launch({ executablePath: process.env.HOME + '/.cache/ms-playwright/chromium-1228/chrome-linux64/chrome' }), p = await b.newPage({ viewport: { width: 1280, height: 1000 } }), err = []; p.on('pageerror', (e) => err.push(e.message));
await p.goto('http://127.0.0.1:4012/blog/2026/electrical-grid/'); const f = (k) => p.locator(`[data-gr="${k}"], #gr-${k}`).first(), out = process.env.HOME + '/code/NiklasOS/040_desk/shots/grid/';
await f('flow').scrollIntoViewIfNeeded(); await p.waitForTimeout(500); const s = f('flow').locator('input[type=range]').first(); await s.evaluate((e) => { e.value = e.max; e.dispatchEvent(new Event('input', { bubbles: true })); });
for (let i = 0; i < 8; i++) { const t = f('flow').getByText(/Trip the overloaded/); if (await t.isDisabled()) break; await t.click(); await p.waitForTimeout(300); } await f('flow').screenshot({ path: out + 'play_flow.png' });
await f('restart').scrollIntoViewIfNeeded(); await p.waitForTimeout(500); const c = async (t) => { const x = f('restart').getByText(t, { exact: true }); if (!(await x.isDisabled())) { await x.click(); await p.waitForTimeout(700); } };
const say = async () => (await f('restart').innerText()).split('\n').filter((x) => /MW|Hz|h/.test(x)).slice(-3).join(' | ').slice(0, 260);
for (const t of ['10 MW', '10 MW', '10 MW', '10 MW', 'Start the next plant', '10 MW', '25 MW', 'Start the next plant']) await c(t); console.log(await say());
for (let i = 0; i < 24; i++) await c('50 MW'); console.log(await say()); await f('restart').screenshot({ path: out + 'play_restart.png' });
console.log('errors', err); await b.close();
