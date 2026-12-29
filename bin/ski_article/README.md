# The skiing long read

Post: `_posts/2026-12-29-skiing.md` → `/blog/2026/skiing/`. **Never edit the post**: edit `prose/*.md`, then assemble.

| What | Where |
|---|---|
| Text, one file per part, joined in file order | `prose/` (`00_head.md` front matter and intro, `zz_scripts.html`) |
| Assemble: numbers parts and sections, contents, source tags, checks | `python3 assemble.py` (draft `dev/post.md`), `--publish` writes the post and `_data/ski_article/refs.yml` |
| Research notes with sources (28 and 29 Dec 2026) and their briefs | `notes/` (series and tables in `notes/data/`), `briefs/`, `run_codex.sh [ids]`; `show.py` prints the notes with short source keys into `cache/` |
| Source tags | `{% ref p:key %}`: m, o, l, s, u, e, h, c, k = notes 10, 20 (`o_refs.yml`), 30, 40, 45, 50, 55, 60, 70; a, f, n, v = notes 81 (Alps), 82 (France, Italy, Spain), 83 (north and east), 84 (Europe, trips, learning, scenarios); x = `extra_refs.yml`; short labels are overridden in `labels.yml` |
| Eight drawn machines (alps, resort, groomer, chairlift, snowgun, skis, ski, people) | `anatomy/`: rules `HOUSE.md`, `BRIEF.md`; one file pair per machine in `anatomy/single/machines/`; build with `node anatomy/single/build.mjs <machine>` (→ `out/`, not in git), pack for the site with `pack.mjs`, stills with `posters.py`. What was assumed: `NOTES_<machine>.md` |
| Machine captions | written in the machine; `@@CAP <machine>@@` in the prose fetches them from `out/`, so build all eight once before assembling on a new computer |
| Charts to play with | `assets/js/ski-charts.js` (wetbulb, season, winters, risk, carve), physics in `ski-phys-core.js`, test `node test_phys.mjs` |
| Data plots, anatomy chart style (`~/code/FigKit`) | `python3 plots.py [name ...]`, `SKI_PLOTS=<folder>` writes a preview; every function names its source |
| Plots of the part "Who skis" | `python3 plots_who.py [name ...]`, same options; data `notes/data/who_*.csv`, for the machine `who_machine.json` |
| Maps | `python3 maps.py [ranges areas alps]`; relief `dem.py`, ski areas `osm.py` and `osm_runs.py` (OpenSkiMap, 29 Dec 2026), into `cache/` |
| Data for the charts (snow depths, risk) | `build_data.py` → `assets/ski-article/` |
| Photographs | `photos/fetch.py <list>` adds named Commons files to `photos/candidates.json`, `photos.py` writes the chosen ones and their credits |
| Preview of this post alone | `dev/css.sh`, `dev/preview.sh 4015` (needs the image `tbm-base`); `SKI_PREVIEW=<folder>` for a second one beside it, then `PORT=` and `SHOTS=` for the scripts below |
| Checks | `dev/walk.mjs 1280 2400` + `dev/montage.py` (whole page), `dev/shot.mjs <width> <figure ids>`, `dev/zoom.mjs` |

Own calculations, also marked as such in the post:

- **Risk by year** (`riskyears`): the shares by warming level of François and others (2023) placed at the years in which the IPCC scenarios pass that level, straight lines in between.
- **Income of the future** (`futurerev`): Austria's lift income of 2025/26 times the loss of skiing days in Tyrol (Steiger and Scott, 2020), split by days with natural snow. No forecast: it takes every lost day as lost income, Tyrol for all of Austria, and constant prices.
- **Season calculator** (`season`): daily costs from the Swiss benchmark; 75 % of a normal season's costs are assumed to be fixed.
- **Number of skiers in Europe** (`70_who.md`): Vanat's share of each of 37 countries (without Russia, Turkey, Kazakhstan and the Caucasus) times its population in 2021 = 67 million of 593 million. For twelve countries with a survey (Germany 7.4 m, France 6.1, Italy 2.6 regular skiers by the industry, UK 3 %, Poland 4.4 %, Switzerland 23.3 %, Austria 38 %, Spain 2.8 %, Sweden 19 %, Norway 21.1 %, Finland 11.2 %, Denmark 4 %, each of the population asked; the table in the post shows Czechia instead of Italy) the surveys add up to about 29 million against 56.
- **Who makes the days** (`who_makes`): Swiss distribution of 2019 with 3, 8, 15, 32 and 75 days per group.
- **Kilometres and heights of runs**: own evaluation of OpenSkiMap.

Percentages of snowmaking mean what *can* be covered and are counted differently from country to country. The whole text was checked against the notes by a second reader on 29 Dec 2026.
