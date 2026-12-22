# Tunnel-boring-machine long read: shared brief (22 Dec 2026)

Niklas's request, from his phone, on a reel about Herrenknecht machines in India (transcript: `~/code/ConceptsPlots/900_data/reels/DhNDpoxMc0a/summary.md`):
a very, very detailed blog post with loads of 3D models *that the reader can change*, lots of plots, animations and explanations;
an exploded view that walks him step by step through the machine in as much detail as possible; and the full business side:
**not only the supplier in the video but all of them**, the business, the numbers, the plots. "I want to see everything about
this machine." To be committed and deployed tonight. Three Opus sessions: moderator + two builders.

Post: `_posts/2026-12-22-tunnel-boring-machine.md` → `/blog/2026/tunnel-boring-machine/`. English, for a scientist who is not an engineer.

| Who | Owns (writes only these) |
|---|---|
| Moderator | the post, `tbm-ui.js`, `tbm-figs.js`, `tbm-phys.js`, `_tbm_article.scss`, includes, `refs_tech.yml`, technology prose, integration, deploy |
| Builder 1 "machine" | `assets/js/tbm-model.js`, `assets/js/tbm-fig3d.js`, `_sass/_tbm_3d.scss`, `notes/010_machine.md` |
| Builder 2 "business" | `assets/js/tbm-biz.js`, `assets/tbm-article/biz.json`, `_sass/_tbm_biz.scss`, `_data/tbm_article/refs_biz.yml`, `bin/tbm_article/build_biz.py`, `prose/business.md`, `notes/020_business.md` |

## Look (binding; read the blog's `CLAUDE.md` too)
Light `.concept.bx` cards, white stage, ink #04204b, blue #0b4fc0, warm #b4552f, teal #138374, gold #c99a1e, muted #6b7280, hairlines #e3e8f0. Never the reel's
look. No stat tiles, no in-figure headline (title and caption come from the figure's data attributes). Text in figures at least 11 px at
1280 px, nothing overlapping, everything usable at 390 px (touch, no hover-only information). Respect `REDUCED`. No CDN, no logos of companies; no
third-party photo or model without a licence that allows it (CC BY / CC0 / public domain, credited).

## Mechanics
- Figures: `export const FIG = { kind: async (root) => {…} }`, first line `const { ctrl, stage, legend } = frame(root, '3D' | 'chart' | 'map' | 'model')`; everything shared is in `assets/js/tbm-ui.js` (read it first: `h, S, T, seg, chip, slider, param, tip, scale, ticks, axisX, axisY, svgBox, animate, load, ASSETS, WORLD`). In the post: `{% include tbm.html kind="d3:machine" title="…, <em>…</em>" caption="…" wide=1 %}`.
- three.js is vendored: `import * as THREE from '../vendor/three/three.module.min.js'`, `OrbitControls` beside it. `butterfly-core.js` has a `Viewer` with environment, shadows, tweened camera.
- Check: `bin/tbm_article/dev/css.sh` (compile styles), then `node bin/tbm_article/dev/shot.mjs <mod:kind,…> [--phone] [--js "…"] [--port N]`; LOOK at the PNGs in `~/code/NiklasOS/040_desk/shots/tbm/` with Read. Builder 1 uses port 4021, builder 2 port 4022.
- Speed: independent checks run side by side in one call (at most 2 browsers), a check should take about a minute; never skip one. Machine is shared: at most 2 of 8 cores.
- No git commands that change anything, no deploy, no messages to anyone; do not touch other people's files in the working tree.

## Truth
Every number has a source you opened, with URL, date, unit and scope; conflicts are shown, not averaged away. Reference entry format as in
`_data/coffee_article/refs.yml` (status data / primary / opened / abstract / snippet / estimate). In prose: `{% include tbm-ref.html k="key" %}`. What is unknown
(private companies publish little) is said to be unknown. Search summaries are "snippet", never "opened".

Prose: plain, exact, short sentences, terms explained when they first appear, no hype, no "not X but Y", no em dashes. Each section ends with `{: .da-bridge}` + one sentence
leading on. Maths inline and display as `$$…$$` (kramdown), never `|` inside.
