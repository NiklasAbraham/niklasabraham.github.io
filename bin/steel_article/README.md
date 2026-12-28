# The steel long read

Post: `_posts/2026-12-26-steel.md` → `/blog/2026/steel/`. **Never edit the post**: edit `prose/*.md`, then assemble.

| What | Where |
|---|---|
| Text, one file per part, joined in file order | `prose/` (`00_head.md` front matter and intro, `zz_scripts.html`) |
| Assemble: numbers parts and sections, contents, source tags, checks | `python3 assemble.py` (draft `dev/post.md`), `--publish` writes the post and `_data/steel_article/refs.yml` |
| Research notes with sources (10–70: 26 Dec 2026; 80–120 on early metals, the industrial age, the plant and long series: 27 Dec 2026) and their briefs | `notes/` (tables in `notes/data/`), `briefs/`, `run_codex.sh [brief numbers]`; `show.py` prints the notes with short source keys into `cache/` |
| Source tags | `{% ref s:key %}`: s, o, m, w, e, c, f, h, i, p, q, d = Refs list of notes 10, 20, 30, 40, 50, 60, 70, 80, 90, 100, 110, 120, x = `extra_refs.yml`; short labels can be overridden in `labels.yml` |
| Simulators | `assets/js/steel-figs.js` (figures), `assets/js/steel-phys-core.js` (physics), test `node test_phys.mjs` |
| **The drawn steelworks** (canvas, 13 stations, one scale) | `works/`: `kit.js` (drawing kit), `st_*.js` and `extra.js` (stations; 12 arc furnace, 13 hydrogen route), `flows.js`, `app.js` (camera, tiles, run); `node works/build.mjs` → `assets/js/steel-works.js`. Shown by `{% include st-walk.html id="…" station=1 title="…" caption="…" %}` (whole run) or with `solo=true station=N` (one machine). Stills and posters: `works/shot.mjs` |
| How that version was chosen out of five | `walk/VERDICT.md` (brief `walk/BRIEF.md`, versions `walk/a_…e_`, side by side `walk/compare/`) |
| Short clips of real film | `python3 clips.py` → `assets/steel-article/clips/`, `_data/steel_article/clips.yml`; shown by `{% include st-clip.html id="…" %}` |
| Old 3D stills (Blender, in no figure since 27 Dec 2026) | `steel3d.sh`, `steel3d.py`, labels `steel3d_label.py` → `assets/steel-article/media/scene_*.webp` |
| Maps (ConceptsPlots map kit) | `python3 maps.py [world trade germany early]` → `_includes/steel-article/` |
| Data plots (look: `figkit.anatomy` in `~/code/FigKit`, `STEEL_PLOTS=<folder>` writes a preview), the race and the cost table | `python3 plots.py [data strength rails electric prices germany ets supply stops co2]` |
| Data plots of the second round (history, plant, market) | `python3 plots_r2.py [name ...]` (`plots_r2b.py` is its second half) → `media/r2_<name>.webp`; the sources are named in each function |
| One tonne through the works (figure `flow`) | `python3 flow.py` sums the reference mill's tables → `assets/steel-article/flow.json` |
| Photographs | `python3 photos.py`: the chosen ones of `photos/candidates.json` → `assets/steel-article/photos/` and `_data/steel_article/photos.yml` (author, licence, address), shown by `{% include st-photo.html id="…" %}` or `ids="a b"`; `photosheet.py` makes a contact sheet of the candidates |
| Preview of this post alone | `dev/css.sh`, `dev/preview.sh 4013` (needs the image `tbm-base`) |
| Checks | `dev/works.mjs 1280` (every drawn figure and the controls of the run), `dev/works_wk.py` (the same in Safari's engine), `dev/big.mjs` (full window), `dev/zoom.mjs` (enlarging photos), `dev/shot.mjs <figures>`, `dev/walk.mjs 1280 2400` + `dev/montage.py` (whole page) |

A draft run of `assemble.py` keeps the sources of the published post in `refs.yml`, because the site is built from the working tree; `--publish` writes exactly the ones in use.

The texts and labels inside the drawing carry no source tags on the page, so every number in them has to be in the prose or the notes: last check `notes/170_check_drawing.md`.

Known limits, also stated in the post:

- `quench()` uses regression formulas of the Maynier type; the coefficients could not be checked against the 1978 paper. At 0.45 % C it gives 697 HV for martensite, a published fit gives about 742.
- The cost calculator starts from the inputs of the IEAGHG study of 2024; prices of ore, coal and scrap, capital and fixed costs are round assumptions (`notes/60_co2_hydrogen_cost.md`, part D).
- The project status (Duisburg, Salzgitter, Stegra, Taranto) is that of late December 2026.
