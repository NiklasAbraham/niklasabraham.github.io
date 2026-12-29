# The skiing long read

Post: `_posts/2026-12-29-skiing.md` → `/blog/2026/skiing/`. **Never edit the post**: edit `prose/*.md`, then assemble.

| What | Where |
|---|---|
| Text, one file per part, joined in file order | `prose/` (`00_head.md` front matter and intro, `zz_scripts.html`) |
| Assemble: numbers parts and sections, contents, source tags, checks | `python3 assemble.py` (draft `dev/post.md`), `--publish` writes the post and `_data/ski_article/refs.yml` |
| Research notes with sources (28 and 29 Dec 2026) and their briefs | `notes/` (series and tables in `notes/data/`), `briefs/`, `run_codex.sh [ids]`; `show.py` prints the notes with short source keys into `cache/` |
| Source tags | `{% ref p:key %}`: m, o, l, s, u, e, h, c, k = notes 10, 20 (`o_refs.yml`), 30, 40, 45, 50, 55, 60, 70; x = `extra_refs.yml`; short labels are overridden in `labels.yml` |
| Seven drawn machines (alps, resort, groomer, chairlift, snowgun, skis, ski) | `anatomy/`: rules `HOUSE.md`, `BRIEF.md`; one file pair per machine in `anatomy/single/machines/`; build with `node anatomy/single/build.mjs <machine>` (→ `out/`, not in git), pack for the site with `pack.mjs`, stills with `posters.py`. What was assumed: `NOTES_<machine>.md` |
| Machine captions | written in the machine; `@@CAP <machine>@@` in the prose fetches them from `out/`, so build all seven once before assembling on a new computer |
| Charts to play with | `assets/js/ski-charts.js` (wetbulb, season, winters, risk, carve), physics in `ski-phys-core.js`, test `node test_phys.mjs` |
| Data plots, anatomy chart style (`~/code/FigKit`) | `python3 plots.py [name ...]`, `SKI_PLOTS=<folder>` writes a preview; every function names its source |
| Maps | `python3 maps.py [ranges areas alps]`; relief `dem.py`, ski areas `osm.py` and `osm_runs.py` (OpenSkiMap, 29 Dec 2026), into `cache/` |
| Data for the charts (snow depths, risk) | `build_data.py` → `assets/ski-article/` |
| Photographs | `photos/fetch.py <list>` adds named Commons files to `photos/candidates.json`, `photos.py` writes the chosen ones and their credits |
| Preview of this post alone | `dev/css.sh`, `dev/preview.sh 4015` (needs the image `tbm-base`) |
| Checks | `dev/walk.mjs 1280 2400` + `dev/montage.py` (whole page), `dev/shot.mjs <width> <figure ids>`, `dev/zoom.mjs` |

Own calculations, also marked as such in the post:

- **Risk by year** (`riskyears`): the shares by warming level of François and others (2023) placed at the years in which the IPCC scenarios pass that level, straight lines in between.
- **Income of the future** (`futurerev`): Austria's lift income of 2025/26 times the loss of skiing days in Tyrol (Steiger and Scott, 2020), split by days with natural snow. No forecast: it takes every lost day as lost income, Tyrol for all of Austria, and constant prices.
- **Season calculator** (`season`): daily costs from the Swiss benchmark; 75 % of a normal season's costs are assumed to be fixed.
- **Kilometres and heights of runs**: own evaluation of OpenSkiMap.

Percentages of snowmaking mean what *can* be covered and are counted differently from country to country. The whole text was checked against the notes by a second reader on 29 Dec 2026.
