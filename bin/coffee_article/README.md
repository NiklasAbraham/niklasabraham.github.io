# coffee_article — "From cherry to cup" (coffee end to end, Dec 2026)

Everything behind `/blog/2026/coffee/` (`_posts/2026-12-11-coffee.md`). Run from the repository root with the system `python3` (pandas, numpy, PIL).

| Script / folder | What it does | Output |
|---|---|---|
| `build.py` | FAOSTAT production (item 656, coffee green) and the trade matrix of the food article (`bin/food_article/cache/`, see its README; nothing new downloaded), IMF coffee prices and US CPI via FRED (cached in `cache/*.csv`, tracked), places and latitude lines projected into the food article's Equal Earth map frame (`~/code/ConceptsPlots/100_code/020_maps/proj.py`). Prints the numbers quoted in the prose | `assets/coffee-article/coffee.json` (map shapes: `assets/food-article/world.json`) |
| `mol/build_mol.py` | PubChem 3D conformers (SDF, in `mol/`) and the A2A receptor with caffeine (PDB 5MZP, altloc A) and adenosine (2YDO, superposed by Cα, Kabsch); pocket residues within 4.5 Å, hydrogen bonds < 3.4 Å; purines superposed on caffeine | `assets/coffee-article/mol.json` |
| `images/` | FLUX prompts (`prompts.py`, flux-3-image-klein via the BFL API, about 0.25 USD for 26 candidates), `run.sh`, the chosen ones in `picked.json`; `raw/` is gitignored | `assets/coffee-article/img/<name>.webp` and `-sm.webp` |
| `anatomy/` | The four isometric drawings made with the `anatomy` skill (wetmill, roaster, espresso, decaf), each folder with `build.mjs`, `model.mjs`, README; shared `BRIEF.md` | `assets/coffee-article/anatomy/<name>-light.html` |

Figures: `{% include cf.html kind=… %}` filled by `assets/js/coffee-figs.js` (belt, growth, spread, flows, prices, pk, brew, methods, roast, chain) and `assets/js/coffee-mol3d.js` (pocket, shelf; three.js vendored). Drawings: `{% include cf-anat.html name=… %}` (iframe; height from `postMessage({cfFig, h})`). Photos: `{% include cf-img.html name=… %}` (marked as generated). Concept cards: `{% include cf-concept.html id=… %}` from `_data/coffee_article/` (`a01`–`a04`: animations made with the desk's concept pipeline, sources in `~/code/ConceptsPlots/030_figures/070_desk_concepts/010_coffee_biochemistry/`; `f01`–`f05`: formula cards written by hand). Source tags `{% include cf-ref.html k=… %}` from `_data/coffee_article/refs.yml`; styles `_sass/_coffee_article.scss`. Thumbnail `assets/blog-thumbs/coffee.webp` is a crop of the hero image.

Research notes (two researchers, 11 Dec 2026): `~/code/ConceptsPlots/070_research/research_notes/coffee_2026/` (010 history, trade, economics; 020 biochemistry). Numbers marked UNVERIFIED there were left out or softened in the post.

Known limits (also in the post's last section): FAO imputes some producers (Central African Republic); prices are IMF monthly means, not futures; the value chain is a worked example with an assumed exchange rate and farm share; the drawings, the caffeine model, the brewing chart and the roast chemistry use typical values; 5MZP has two caffeine poses (one shown) and 2YDO is a partly active state. Prose numbers were typed from `build.py` output: re-check after a rebuild.
