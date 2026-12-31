# Four long reads on 31 December 2026: brief for every writer

Four blog posts for niklas-abraham.de are written at the same time by about 20 sessions, live before 13:00. You own ONE part of ONE post. Niklas asked for them
"in great great great detail", explained from zero ("I don't know anything about that honestly"), with interactive figures that walk the reader through **step by step,
not huge animations**, in a **simple clean look**, each post with **its own colours**, all fitting together. Subject of a figure before its beauty.

**Clock (moved forward at 11:00, because the weekly quota will be empty at about 12:00; check `date`):** prose + refs complete by **11:25**, first working version of EVERY figure (simple before beautiful) by **11:40**, improvements until **12:00**, then
stop and report. Whatever is on disk at any moment must work: write new files whole, never leave a module broken. From 11:40 on the post is published from disk several times. Frames (00_intro, 90_end): first version by 11:35.
Token budget: about 250k tokens of context per session. The weekly quota is almost empty: no sub-agents, no long dumps into your context (cut, filter, save to file).

## Read first (quickly)
`bin/LONG_READS.md` (binding: text, sources, the five questions for a moving figure; where this brief differs, the brief counts). For drawn objects: skill `anatomy`
(`~/.claude/skills/anatomy/SKILL.md`, `references/craft.md`, kit `kit/iso-kit.mjs`, copied to `assets/js/lr/iso-kit.mjs` for use in the browser).
For a chart: right form, direct labels, unit and year on it. Do not read other posts' code at length.

## Files: you write only your own
Post folder `bin/<x>_article/` with x = plants, radio, industry, transport. Your part has a number NN and a letter L.
- `prose/NN_name.md`: Markdown (kramdown). Starts with `<p class="da-part">Part<strong>Name of the part</strong></p>`, then sections `<h2 id="slug" data-rail="Short name">Title</h2>`
  (numbers, contents list and AI note are made by the assembler). Every section ends with `{: .da-bridge}` on its own line and under it one closing sentence that opens the next.
  Inline maths `$$x$$`, never `|` inside. Tables: kramdown pipes. Sub-headings `### `. Leave a blank line around raw HTML.
- `refs/NN.yml`: list of `- {key: Labc, short: "IEA 2026", pub: "IEA", title: "…", date: "2026-10", url: "https://…", status: primary|opened|snippet|data|own}`; every key starts with your letter L.
  Cite in the prose with `{% ref Labc %}` or `{% ref Labc Lxyz %}`, never inside a figure tag. Only sources you opened, or status snippet. Every number needs one, with year and what it counts.
- Figure: one line in the prose, blank lines around it:
  `@@FIG id="x-coal" js="coal" kind="step by step" title="…" h="520" caption="What to look at. Source: … "@@`
  (`js` = file `assets/js/lr/<x>/coal.js`; `js="coal:boiler"` calls its named export `boiler`; no double quotes inside a value). Plain picture: `@@IMG src="<x>-article/foo.webp" title="…" alt="…" caption="…"@@`.
- JS module: `export default async function (el, K) { … }`, el = the empty stage of the card, K = the kit below. Data in `assets/<x>-article/<yours>.json` (keep each under 600 KB).
- `notes/NN.md`: your facts with number, unit, year, source key, so that a checker can compare. Scripts that made data: `bin/<x>_article/NN_*.py`. Big downloads: `cache/` (gitignored); disk has 35 GB free for everybody, stay under 2 GB, delete what you do not need.
- Add a row per moving figure to `notes/NN_figures.md`: figure, its question in one line, what the reader moves, what changes, source of the motion.
Nobody but the lead touches `assemble.py`, `_sass`, `_posts`, git, docker, or deploys. **No git commands that write.** Do not restart anything. Never edit another part's files; tell the lead in your report instead.

## The kit K (`assets/js/lr/kit.js`, read it, it is short; on disk from about 11:10)
- `K.c`: the post's colours: `ink, a (main), b (second), d (third), mut, line, soft, paper` and `K.c.heat(T)` for hot things (°C). Use only these, plus tints via `K.mix(c1, c2, t)`. One colour = one meaning in your part.
- `K.s(tag, attrs, …children)` SVG element, `K.h(tag, attrs, …children)` HTML element, `K.txt(x, y, string, {size, w, a, c, mono})` SVG text.
- `K.stepper(el, {steps: [{t: title, d: text}], h, draw(stage, K) → on(i, prev)})`: the walk-through frame: stage, numbered dots, Back / Next, title and text of the step, arrow keys. Your `on(i)` lights up what the step is about and calms the rest. **This is the main form for how something works**: 6 to 14 small steps, one idea each, a small calm motion inside a step (flow of steam, a turning rotor), never a film.
- `K.slider(o)`, `K.seg(options, cb)`, `K.row(…)`, `K.readout()`: controls above and below the stage in the same look.
- `K.loop(el, (t, dt) => …)`: animation only while visible; with reduced motion it draws one still. `K.json(name)`: fetches `assets/<x>-article/name`. `K.tip(node, text)`: tooltip.
- `K.chart.line / bars / stack / columns / dots`: small charts in the post's look. `K.map(el, {fit: 'de'|'europe'|'world', …})`: base map with states or countries and `project([lon, lat])`, zoomable; `K.zoom(svg, g)`.
- Text in figures at least 12.5 px at 1280 px, 11.5 px at 390 px. Every figure works at 390 px (width comes from `el.clientWidth`; redraw through `K.fit(el, draw)`).

## Test your figures (no Jekyll needed)
`python3 bin/longread/fig.py <x> <js>[:export] [--steps 0,3,6] [--w 1280,390] [--webkit]` renders the module in a page with the real style, clicks through the steps, prints errors and writes one contact sheet
PNG whose path it prints. Look at it with Read. It holds a lock (4 at a time): keep it to what you need. A figure counts as done only when you have looked at it at both widths. Read contact sheets once per change, not after every line.
`python3 bin/longread/assemble.py <x> --only NN` checks your prose (missing refs, anchors, dashes) and prints problems.

## Text
British spelling, plain words, short sentences, every term explained where it first appears. The reader is clever and knows nothing of the field. Explain the *why*, use one worked number per idea (a kettle, a house, one lorry).
No em dashes, no "not X but Y", no slogans, no invented scenes, nothing about being asked to write this. Say "I" only for own calculations. State what a number counts (capacity in GW is not energy in TWh; a register entry is not a company).
Today is 31 Dec 2026: look for 2025 and 2026 data with WebSearch, give the date. Where a number is an estimate or sources disagree, say so. Length per part: 2,500 to 4,500 words, with 3 to 6 interactive figures and a few charts or tables where they help.
Living private persons are not named, only owners and officers of large companies that are documented publicly (company report, BaFin notice, established press). Nothing that would help an attack on infrastructure.
Computer: 8 cores shared by everybody. At most one heavy process each, `nice -n 10`.

## Report (last message, under 250 words)
Files, sections and figures done, what you saw in the figures, numbers you are unsure of, links other parts should set to yours (anchor ids), what is missing.
