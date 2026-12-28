# The remaining single machines: brief for the builders (28 December 2026, 00:05)

The long read "How steel is made" gets all its moving figures in one style: the clean anatomy look (isometric, white parts, fine navy-grey lines, colour only
for heat). The blast furnace and the coke oven in this folder are finished and are the measure for detail, tone, controls and readout. Look at
`shots/furnace_desk.png`, `shots/coke_desk.png` and their phone pictures before anything else, then read:

1. `NOTES.md` here ("Adding the next machine", ten lines) and `machines/furnace.mjs`, `furnace.live.js`, `coke.mjs`, `coke.live.js`
2. `../HOUSE.md`, `../house.mjs` (binding style), `../../walk/BRIEF_ANATOMY.md` (look, truth, phone, touch, machine rules; the folders named there are not yours)
3. `../../walk/f_table/machines/` and `../../walk/f_table/shots/desk.png`: a small version of most machines already drawn in this look, a good start for shapes. Read only.
4. `~/.claude/skills/anatomy/references/craft.md` and `motion.md` where you need them

**Your files.** `machines/<name>.mjs`, `machines/<name>.live.js`, `out/<name>/`, `shots/<name>_*`, `NOTES_<name>.md`. The shared files (`bench.mjs`, `build.mjs`, `geo.mjs`,
`live.js`, `pack.mjs`, `single.css`, the scripts, `NOTES.md`) are used by three builders at the same time: do not change them. If you need something they lack, put it in your
machine file and name it in your notes as a proposal.

**Look.** One machine fills the stage on its own plate with ruler and people of 1.75 m. Cut open where the interesting thing happens. As dense and true as the furnace: bricks,
bolts, drives, rails, hoses, cables with ends. It has to read at 780 px (article column) and at 390 px (phone; use `pan` or a closer view, the machine must not shrink to a stamp).

**Readout.** Few numbers in the large row (at most four or five), one sentence in plain English that changes with the state, the name of a part on hover, tap or focus. No title or
figure number inside the figure. No em dashes. Nothing coloured except by `heat()`.

**Truth.** Numbers only from `bin/steel_article/notes/*.md`, the prose, or `assets/js/steel-phys-core.js`. `notes/170_check_drawing.md` lists the corrections a fact check made to the
older drawing (`works/st_*.js`, its texts are checked and may be reused): keep them. No number or claim you cannot point to a line for. Say in CAPTION what is simplified or not to scale.

**Checks.** Build, `--audit` (fix what is wrong, list what stays and why, silence nothing), line check, console at 1280 and 390, reduced motion, keyboard, a page with several figures;
and WebKit, because Niklas reads in Safari: Python Playwright of `~/code/MasterThesis/050_system/pyenv/py` has it (example `../charts/test_wk.py`). Fragment under 400 KB.
Everything that starts a browser or runs longer than some seconds goes through `../../walk/capped.sh`; others queue there too, so take few, well-chosen pictures. A single command
should end within a minute.

**Rules.** Change files with Edit or Write, keep shell commands simple, one step per call. No git, no installs, no server, no further agents, nothing outside your files. If a command is
refused or hangs, go on without it and say so. Run `date` at the start and at each step; a page that opens within 15 minutes; at the time limit stop and report honestly.
Report: what works, checks as printed, sizes, what is missing, statements without a source line.
