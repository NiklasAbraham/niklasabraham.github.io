# The steel long read

Post: `_posts/2026-12-26-steel.md` → `/blog/2026/steel/`. **Never edit the post**: edit `prose/*.md`, then assemble.

| What | Where |
|---|---|
| Text, one file per part, joined in file order | `prose/` (`00_head.md` front matter and intro, `zz_scripts.html`) |
| Assemble: numbers parts and sections, contents, source tags, checks | `python3 assemble.py` (draft `dev/post.md`), `--publish` writes the post and `_data/steel_article/refs.yml` |
| Research notes with sources (26 Dec 2026) and their briefs | `notes/`, `briefs/`, `run_codex.sh`; `show.py` prints the notes with short source keys into `cache/` |
| Source tags | `{% ref s:key %}`: s, o, m, w, e, c, f = Refs list of notes 10, 20, 30, 40, 50, 60, 70, x = `extra_refs.yml`; short labels can be overridden in `labels.yml` |
| Simulators | `assets/js/steel-figs.js` (figures), `assets/js/steel-phys-core.js` (physics), test `node test_phys.mjs` |
| 3D scenes (Blender, uses `bin/energy_article/grid3d.py`) | `steel3d.sh`, `steel3d.py`, labels `steel3d_label.py` → `assets/steel-article/media/scene_*.webp` |
| Maps (ConceptsPlots map kit) | `python3 maps.py [world trade germany]` → `_includes/steel-article/` |
| Data plots, the race and the cost table | `python3 plots.py [data strength rails electric prices germany ets supply stops co2]` |
| Preview of this post alone | `dev/css.sh`, `dev/preview.sh 4013` (needs the image `tbm-base`) |
| Checks | `dev/shot.mjs <figures>`, `dev/walk.mjs 1280 2400` + `dev/montage.py` (whole page) |

Known limits, also stated in the post:

- `quench()` uses regression formulas of the Maynier type; the coefficients could not be checked against the 1978 paper. At 0.45 % C it gives 697 HV for martensite, a published fit gives about 742.
- The cost calculator starts from the inputs of the IEAGHG study of 2024; prices of ore, coal and scrap, capital and fixed costs are round assumptions (`notes/60_co2_hydrogen_cost.md`, part D).
- The project status (Duisburg, Salzgitter, Stegra, Taranto) is that of late December 2026.
