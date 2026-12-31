# The skiing long read

Post: `_posts/2026-12-29-skiing.md` → `/blog/2026/skiing/`. **Never edit the post**: edit `prose/*.md`, then assemble.

| What | Where |
|---|---|
| Text, one file per part, joined in file order | `prose/` (`00_head.md` front matter and intro, `zz_scripts.html`) |
| Assemble: numbers parts and sections, contents, source tags, checks | `python3 assemble.py` (draft `dev/post.md`), `--publish` writes the post and `_data/ski_article/refs.yml` |
| Research notes with sources (28 and 29 Dec 2026) and their briefs | `notes/` (series and tables in `notes/data/`), `briefs/`, `run_codex.sh [ids]`; `show.py` prints the notes with short source keys into `cache/` |
| Source tags | `{% ref p:key %}`: m, o, l, s, u, e, h, c, k = notes 10, 20 (`o_refs.yml`), 30, 40, 45, 50, 55, 60, 70; r, w, t = notes 91 (guns in the Alps by region), 92 (Europe and the world), 93 (the next ten years); a, f, n, v = notes 81 (Alps), 82 (France, Italy, Spain), 83 (north and east), 84 (Europe, trips, learning, scenarios); d, g, b, q = notes 95 (snow and ground measured), 96 (speed, races, descents), 97 (the body and the risk), 98 (who skis and what); x = `extra_refs.yml`; short labels are overridden in `labels.yml` |
| Fifteen drawn machines (alps, resort, groomer, chairlift, snowgun, skis, ski, people, seasnow, flying, binding, flake, snowpit, glacier, firn) | `anatomy/`: rules `HOUSE.md`, `BRIEF.md`; one file pair per machine in `anatomy/single/machines/`; build with `node anatomy/single/build.mjs <machine>` (→ `out/`, not in git), pack for the site with `pack.mjs`, stills with `posters.py`. What was assumed: `NOTES_<machine>.md` |
| Machine captions | written in the machine; `@@CAP <machine>@@` in the prose fetches them from `out/`, so build all fifteen once before assembling on a new computer |
| Charts to play with | `assets/js/ski-charts.js` (wetbulb, season, winters, risk, carve), physics in `ski-phys-core.js`, test `node test_phys.mjs` |
| Data plots, anatomy chart style (`~/code/FigKit`) | `python3 plots.py [name ...]`, `SKI_PLOTS=<folder>` writes a preview; every function names its source |
| Fourth round, 29 Dec 2026: snow measured, speed, body, what people do on snow | prose `25_measured.md`, `65_speed.md`, `75_body.md`, `72_what.md` (continues "Who skis"); each with `plots_<name>.py [plot ...]`, data `notes/data/<name>_*.csv`, moving figures `assets/js/ski-<name>.js` (loaded on demand by `ski-figs.js`), styles `_sass/_ski_<name>.scss`; briefs `briefs/ROUND4.md` and 95 to 98 |
| Fifth round, 29 Dec 2026: the crystal and the snowpack, the glacier | prose `27_crystal.md`, `28_glacier.md`; brief `briefs/ROUND5.md`, notes 85 and 86 (tags `y:`, `j:`); `plots_crystal.py`, `plots_glacier.py` (after `plots_glacier.py data` always `node test_glacier.mjs write`); `assets/js/ski-crystal.js` (growth model after Gravner and Griffeath, ageing grains, atlas of 43 kinds), `ski-glacier.js` (flowline model of the Aletsch and the Rhone glacier, stones, cracks, tables, atlas of 14 blocks); tests `test_crystal.mjs`, `test_glacier.mjs`; the atlas pictures are rendered by `atlas/` and `atlas_glacier.py`; machines `flake`, `snowpit`, `glacier`, `firn` |
| One part alone while writing | `dev/part.sh` (`SKI_PARTS`, own preview folder) |
| Plots of the part "Who skis" | `python3 plots_who.py [name ...]`, same options; data `notes/data/who_*.csv`, for the machine `who_machine.json` |
| Maps | `python3 maps.py [ranges areas alps]`; relief `dem.py`, ski areas `osm.py` and `osm_runs.py` (OpenSkiMap, 29 Dec 2026), into `cache/` |
| Snow model (every ski area, thirty winters, today, 2036/37 and about 2050) | `model/`: `weather.py` cuts the winter days out of E-OBS (four files of 0.5 to 1 GB, KNMI, `get_eobs.sh`), `snow.py areas ref,now,ten` and `snow.py alps now` run it (30 s each, parameters at the top), `check.py` compares with four snow stations, `validate.py` with two studies, `classes.py` prints the counts used in the text. Needs `~/.cache/ski_article/venv` (netCDF4, numba, scipy) |
| Maps and plots of the model, data of the interactive map | `python3 maps_model.py [name ...]`; `ten_json` writes `assets/ski-article/ten.json` and `media/base_*.webp` for `assets/js/ski-ten.js`: copy `ten.json` up one folder when drawing into a preview folder |
| Maps of the guns by region | `python3 maps_guns.py [guns_alps guns_europe guns_america snow_split]`, values in the tables of the script, from `notes/data/snow_regions_*.csv` |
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

- **Skiing in ten years** (`ten`, `ten_*`, `line_alps`, `model/snow.py`): degree-day snow model per ski area at the middle height of its runs, 2,021 areas with 1 km of run or more. Weather E-OBS v33.0e, winters 1995/96 to 2024/25, each moved to the target level of global warming (1.37 °C in 2025 and +0.27 per decade after IGCC, so 1.41 today and 1.68 in 2036/37) times a regional winter factor (`amp`, 0.8 British Isles, 1.3 Alps, 2.0 Lapland, own setting after the regional literature). Precipitation is not changed. Snow gauges catch too little: snowfall times 1.4, set with the stations Arosa, Davos, Oberstdorf and Feldberg. A skiing day has 100 kg/m² or more. Guns: below −4 °C wet bulb, 1.6 mm of water per hour, base of 150 kg/m² before 20 December, 250 until the end of February, 500 at most, water never short. Classes: 100 days in 7 of 10 winters natural, the same with guns, median of 60 days with guns, less. Checks and their numbers: `model/check.py`, `model/validate.py`; on natural snow the model is stricter than Steiger and Scott (62 against 80 days) and François and others.
- **Made or fallen** (`made_*`, `snow_split`): water from guns against snowfall from November to April in the same model; `snow_split` multiplies the made part with the share of runs that can be covered.

Percentages of snowmaking mean what *can* be covered and are counted differently from country to country. The whole text was checked against the notes by a second reader on 29 Dec 2026.
