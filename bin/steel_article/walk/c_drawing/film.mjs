// node film.mjs <fps> <seconds> [from] [to]   captures the tour frame by frame into cache/run_raw.mp4, then run.mp4
import { createRequire } from 'module'; import path from 'path'; import { spawn } from 'child_process'; import fs from 'fs';
const { chromium } = createRequire(process.env.HOME + '/code/Website/node_modules/')('playwright');
const fps = +(process.argv[2] || 10), secs = +(process.argv[3] || 88), here = import.meta.dirname, from = +(process.argv[4] || 0), to = +(process.argv[5] || secs);
const b = await chromium.launch({ executablePath: process.env.HOME + '/.cache/ms-playwright/chromium-1228/chrome-linux64/chrome', args: ['--allow-file-access-from-files'] });
const p = await b.newPage({ viewport: { width: 1280, height: 720 } }); p.on('pageerror', (e) => console.log('PE', e.message));
await p.goto('file://' + path.join(here, 'index.html') + '?film'); await p.waitForTimeout(1500);
const T = await p.evaluate(() => { const A = WORKS.app; WORKS.film = true; A.full = true; return A.TL.T; }); console.log('tour', T, 'speed', T / secs);
const ff = spawn(process.env.HOME + '/miniconda3/lib/python3.13/site-packages/imageio_ffmpeg/binaries/ffmpeg-linux-x86_64-v7.0.2', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(fps), '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '25', '-pix_fmt', 'yuv420p', '-r', String(fps), '-threads', '2', '-movflags', '+faststart', path.join(here, from || to < secs ? `cache/run_${from}.mp4` : 'run.mp4')], { stdio: ['pipe', 'inherit', 'inherit'] });
const n0 = Math.round(from * fps), n1 = Math.round(to * fps), t0 = Date.now();
for (let i = n0; i < n1; i++) { await p.evaluate((t) => { WORKS.app.tourAt(t); WORKS.app.draw(); }, i / fps * T / secs); const j = await p.screenshot({ type: 'jpeg', quality: 93 }); if (!ff.stdin.write(j)) await new Promise((r) => ff.stdin.once('drain', r)); if (i % 50 === 0) { fs.writeFileSync(path.join(here, 'cache/film.log'), `${i}/${n1} ${((Date.now() - t0) / 1000).toFixed(0)} s\n`, { flag: 'a' }); } }
ff.stdin.end(); await new Promise((r) => ff.on('close', r)); await b.close(); fs.writeFileSync(path.join(here, 'cache/film.log'), 'done ' + ((Date.now() - t0) / 1000).toFixed(0) + ' s\n', { flag: 'a' });
