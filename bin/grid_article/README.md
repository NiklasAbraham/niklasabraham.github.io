# The electrical grid long read

Post: `_posts/2026-12-26-electrical-grid.md` → `/blog/2026/electrical-grid/`. **Never edit the post**: edit `prose/*.md`, then assemble.

| What | Where |
|---|---|
| Text, one file per chapter, joined in file order | `prose/` (`00_head.md` front matter and intro, `zz_scripts.html`) |
| Assemble: numbers parts and sections, contents, source tags, checks | `python3 assemble.py` (draft `dev/post.md`), `--publish` writes the post and `_data/grid_article/refs.yml` |
| Research notes with sources (Codex, 26 Dec 2026) and their briefs | `notes/`, `briefs/`, `run_codex.sh`; `show.py` prints a part without URLs |
| Source tags | `{% ref p:key %}`: p, e, b, c, r = Refs list of notes 10, 20, 30, 40, 50, x = `extra_refs.yml`; short labels `labels.yml` |
| Simulators | `assets/js/grid-figs.js` (figures), `assets/js/grid-phys-core.js` (physics), test `node test_phys.mjs` |
| 3D scenes (Blender, uses `bin/energy_article/grid3d.py`) | `grid3d.sh`, `grid3d.py`, labels `grid3d_label.py` → `assets/grid-article/media/grid_*.webp` |
| Maps (ConceptsPlots map kit) | `python3 maps.py [world europe iberia split]` → `_includes/grid-article/` |
| Data plots | `python3 plots.py [cable clock saidi restore incidents fleet]` |
| Preview of this post alone | `dev/css.sh`, `dev/preview.sh 4012` (needs the image `tbm-base`) |
| Checks | `dev/shot.mjs` (one figure), `dev/walk.mjs 1280 2400` + `dev/montage.py` (whole page), `dev/play.mjs` (cascade and restart game) |

Reused from the first post (`energy_article`): three 3D scenes, `map_grid.svg`, concept cards `a03_frequency` and `a04_redispatch`.

`fetch.sh` was meant to pull the measured frequency of 28 April 2025 from Energy-Charts; the API answered 503 on 26 Dec 2026, so the post has no measured frequency curve.
The cyber part stays with published incident reports and policy: no methods, no configurations, no named weak sites.
