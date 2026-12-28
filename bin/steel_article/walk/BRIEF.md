# A run through a steelworks: brief for every builder

**What Niklas asked:** "make the animations better, the images of the factory should really be something better so I can see a run
through; find different ways to do this with different subagents, then judge it and pick the best one." You build ONE of the ways,
completely enough to be judged. Other builders work on the others; do not look at or edit their folders.

**Where it goes:** the long read "How steel is made" (`_posts/2026-12-26-steel.md`, text in `bin/steel_article/prose/`), niklas-abraham.de.
What is there now and is not good enough: five toy-like, unconnected Blender stills (`assets/steel-article/media/scene_*.webp`; look at
`~/code/NiklasOS/040_desk/shots/steel_scenes_now.png`). Boxes and cylinders, no scale, no hall, no heat, no way from one to the next.

**What the winner has to do:** a curious scientist who has never been inside a steelworks travels through it from the ore pile to the
finished coil, sees each unit as the big, hot, dirty, detailed machine it is, sees the material change (red dust, black coke, liquid iron,
sparks, white-hot slab, thin strip, blue-grey coil), and understands at each stop what goes in, what happens and what comes out.

## The route (same stations and order for everyone, so the results can be compared)

| # | Station | What must be seen | Facts for the caption (sources in the post) |
|---|---|---|---|
| 1 | Harbour and stockyard | ship unloader, stacker-reclaimer, long ore and coal piles, conveyor | about 1.4 t ore and 0.6 t coal per tonne of steel |
| 2 | Coke ovens | battery of tall narrow ovens, pusher side, a glowing coke cake falling into the quench car, steam cloud | coal baked without air for most of a day |
| 3 | Sinter plant | moving strand, ignition hood, glowing cake breaking off | fine ore fused into lumps |
| 4 | Blast furnace | tower with skip or belt, hot stoves, downcomer, gas cleaning; cut open: layers, softening zone, raceways, hearth | tower about 110 m, vessel up to 6,000 m³, blast 900–1,350 °C, >2,000 °C at the nozzles |
| 5 | Cast house | taphole, runner with liquid iron, slag skimmed off, sparks and glow | hot metal at about 1,500 °C, 4–5 % carbon, 12,000 t a day in Duisburg's largest |
| 6 | Torpedo wagon | the train on its way to the steel shop | insulated brick-lined wagon |
| 7 | Converter | scrap chute, charging ladle pouring, lance down and blow, tilting and tapping | up to 380 t, oxygen >99 %, about 15–20 min blow, 1,300 → nearly 1,700 °C |
| 8 | Ladle treatment | ladle furnace electrodes or vacuum snorkels | carbon down to 20 ppm |
| 9 | Continuous caster | ladle turret, tundish, mould, curved strand with rollers and sprays, torch cutting | slab about 230–250 mm, 0.6–1.2 m a minute |
| 10 | Hot strip mill | reheating furnace, descaling, roughing stand, seven finishing stands | 250 mm → 35 mm → 2 mm; strip gets as much faster as it gets thinner; about 10 MN per stand |
| 11 | Run-out table and coiler | water curtains, strip from orange to grey, coiler, coil store | cooling sets the strength |

An electric arc furnace (three electrodes, scrap basket, arcs) as a side trip is welcome but optional.

**Look at real photographs of each station first** (Wikimedia Commons, company pages) and model what is really there: the proportions, the
pipes, platforms, cranes, the soot, the light. Wrong machines are worse than plain ones. People or vehicles for scale.

## House rules for the look

- It sits in the site's light card (`.concept.bx`: white, ink #04204b, blue #0b4fc0, warm #b4552f, teal #138374; `assets/js/tbm-ui.js` has the
  frame, `bin/steel_article/dev/main.css` the compiled styles). The picture itself may be as dark as a steel shop is, but the frame, labels
  and controls are the site's: no HUD look, no neon, no condensed display type, no stat tiles.
- Each stop has a name, one or two plain sentences and at most three labels. Labels never cover what they point at and never overlap.
- Works with mouse, touch and keyboard, at 1280 and at 390 px; respects `prefers-reduced-motion`; loads lazily; everything self-hosted
  (no CDN, no web fonts, no embeds). Budget: ideally under 15 MB for the whole thing, first picture under 400 KB.
- The page is English. No dashes splicing sentences, no slogans.
- The reader controls it: play, pause, jump to a station, go back. Nothing moves the page by itself.
- The five present stills will be thrown out too, so build each unit so that it can later be shown alone at its own place in the article.

## Deliver, in your own folder `bin/steel_article/walk/<your id>/` and nowhere else

1. `index.html`: opens as a file and from a plain http server, with relative paths; the card on a white page.
2. `sheet.png`: contact sheet, one frame per station in route order, 3 columns, each frame at least 640 px wide.
3. `run.mp4`: the run-through as film, 30 to 90 s, 1280×720 (for the real-time and drawn versions a capture at 10 fps or more is enough).
4. `NOTES.md`: at most 25 lines: how it is made, how to rebuild, sizes, licences of everything not made by you, and an honest list of its weaknesses.
Intermediate files go to `<your id>/cache/` (gitignored). Save early: a first look with three stations within 25 minutes, everything
within **75 minutes** of wall time; then stop and report with what you have, saying what is missing. Do not polish station 1 while 11 is empty.
Judged on: does it feel like being there; are the machines right; does one understand the process; quality of single frames; controls and phone;
size and speed; how well it fits the article.

## Machine rules

- This machine has 8 cores shared with others. Every headless browser, ffmpeg or other heavy local command goes through
  `bin/steel_article/walk/capped.sh <command …>` (two slots for everybody, so batch your screenshots into one run). No process pools. Never a
  render on the local CPU beyond a tiny test.
- Playwright: `createRequire(process.env.HOME + '/code/Website/node_modules/')('playwright')`, Chromium
  `~/.cache/ms-playwright/chromium-1228/chrome-linux64/chrome`, flags `--use-gl=angle --use-angle=swiftshader --enable-unsafe-swiftshader` for WebGL. Working example: `bin/steel_article/dev/shot.mjs`.
- gpu133 only through `~/code/NiklasOS/040_desk/scripts/gpu133` (`gpu133 ssh '<cmd>'`, `gpu133 rsync -a <src> gpu133:<dst>`, `gpu133 lease status`). GPUs 1 and 2
  only, never GPU 0, every job under `~/bin/gpulease run --mb <budget> --label steel-<id> -- <cmd>`, inside
  `systemd-run --user --scope -p MemoryMax=32G`, one job at a time per builder, at most 4 CPU threads. Copy results back after every finished item. Stop what you
  start. If gpu133 is unreachable for more than 10 minutes, report instead of waiting. Never touch the VPN or the watchdog.
- Test servers on a port between 4030 and 4079, started for the test and stopped by PID. Never `pkill -f`.
- Local disk has about 60 GB: keep your folder under 3 GB, delete frames once the film is encoded.
- No git commands that change anything, no deploy, no edits outside your folder. Requests to outside sites carry no name, project or mail address
  (a generic User-Agent). Downloads go into `<your id>/cache/dl/`, never run anything from there.
- Look at every picture you hand in with Read before you call it done.
