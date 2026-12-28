# b_realtime: a walk through a steelworks in real time

**What:** `index.html` + `walk.js` + `poster.webp`, opens from disk and over http. 11 stations on one camera rail of about 157 s. Geometry, textures and motion are all made in code.
**Reader:** Play, Back, Next, route bar (dots, scrubbing), drag to look around (the rail waits, then goes on), + and −, ctrl+wheel, keys ← → space C L + −. "Cut open" moves a cutting plane through the vessels and machines, or takes off oven doors and pallet walls.
**One unit alone** for its own place in the article: `<figure data-walk data-only="furnace">` (test: `index.html?only=converter`). Ids: harbour, coke, sinter, furnace, casthouse, torpedo, converter, ladle, caster, mill, coiler. The card title stays that of the whole walk and has to be set by hand.
**Source:** `js/kit.js` (materials, halls, people, sparks, steam, water), `js/post.js` (HDR, AO, bloom, ACES), `js/st_a|b|c.js` (stations, texts, views, labels), `js/main.js` (rail, light, card).
**Rebuild:** `node build.mjs` (esbuild from `~/code/Website`, three.js r180 from the site's `assets/vendor`). Stills here: `node shoot.mjs "3:6.4,6:10" --w 1280`.
On gpu133: `./rshoot.sh "3:6.4"`, film `SCRIPT=film.mjs ./rshoot.sh --fps 24 --sec 90`, then `./encode.sh 24 28`; sheet `python3 -I sheet.py`. The gpu133 folder was removed afterwards: put playwright-core and a chromium into `~/steel_b_realtime` there first.
**Sizes:** walk.js 827 KB (232 KB gzip), poster 94 KB, page 7 KB, nothing else is loaded. Only for judging: run.mp4 24 MB (90 s, 24 fps), sheet.png 8 MB.
**Measured on an RTX 3090:** desktop setting at 1692×952: 45 to 116 draw calls, 119k to 546k triangles, 0.8 to 1.7 ms a frame. Phone setting at 488×488: 27 to 75 calls, 56k to 277k triangles, 0.4 to 1.9 ms. Shadow pass included.
**Not measured on a laptop or a real phone.** The page lowers its resolution by itself when frames stay slow. Stations are built one by one while the reader looks.
**Checked:** live loop at 1280 px, 390 px and with reduced motion (nothing moves until Play): buttons, drag, keys, scrubbing, no errors; labels sampled every second at every stop neither overlap nor cover a point.
**Licences:** three.js r180, MIT (`LICENSE.three`). Everything else made here. Reference photographs from Commons were only looked at (`cache/dl`, not used).

**Weaknesses**
- Machines were modelled mostly from knowledge: Commons was overloaded, only about twelve photographs came through, for some stations none.
- Seen close up, parts are plain: boxes without bevels, few cables, bolts and signs, simple people. The coiler and the harbour ground are the thinnest.
- Hall walls carry too much orange rust, and distant corrugated walls can still shimmer. Smoke and steam are flat puffs.
- The furnace section is a drawing on a plane: right order of zones, but the lumps look like a pattern. Slab, strip and rolls are thicker than real so that they can be seen.
- No electric arc furnace, no pinch zoom. Without WebGL only the poster and the text of the first stop show.
