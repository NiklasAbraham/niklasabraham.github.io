# niklas-abraham.de — notes for Claude

al-folio Jekyll site, self-hosted on niklas-abraham.de. Deploy from this folder with
`docker compose build site && docker compose up -d site`. Not served by Jekyll (`exclude` in `_config.yml`).

## Blog posts (`_posts/`, `/blog/:year/:title/`)

**Read `bin/LONG_READS.md` before writing, extending or redrawing a post: it holds the binding rules** (what a post is, look, text, sources and people,
which figure to choose, the five-question test every 3D or moving model has to pass, the film check, the steps before going live). Then run
`python3 bin/check_post.py <post>`. The points below are the short form; where the two differ, `bin/LONG_READS.md` counts.

- **Always the site's own look (CI), never the look of the source.** When a post is inspired by a video, reel or
  article, take the content, not its style: no dark sheets, condensed display fonts, blueprint title blocks or
  slide-like figures. Figures are the light `.concept.bx` cards of the food and AI posts (white stage, ink #04204b,
  blue #0b4fc0, warm #b4552f, teal #138374), at text width, set inside the prose with the caption under the card.
  Niklas rejected the reel look of the oil post on 26 Oct 2026 ("clean, fact-based, like the others").
- **The post is about the subject, not about what prompted it.** No opener, section, note or caption about the reel, video or
  post Niklas sent (no "I saw a short video", no claim-by-claim check) unless he asks for one; keep the facts worth keeping in the
  normal sections. Niklas, 22 Dec 2026, on the tunnel-boring-machine post.
- **A new post with anatomy figures has its plots, charts and maps in the anatomy chart style** (Niklas, 28 Dec 2026): shallow solids in
  navy-grey, one navy item, colour only for heat. `~/code/FigKit/figkit/anatomy.py` for pictures, `~/code/FigKit/web/anatomy-charts.js` (copied
  into `assets/js/`) for charts that move; how-to in `~/code/FigKit/SKILL.md`, "Charts beside anatomy figures"; worked example
  `bin/steel_article/plots*.py` and `maps.py`. Figure labels then turn grey as in `_sass/_steel_article.scss` (`.stl .concept[class] .concept-kind`).
  Older posts keep their colours, and posts without anatomy figures keep the blue, warm and teal cards above.
- **The blog index is newest first.** Do not set `pinned: true` on a post unless Niklas asks for it.

- **No stat-tile row at the top.** No grid of headline numbers ("2,925 TWh / 59.8 % / 89 EUR/MWh …")
  between the intro note and the text. Niklas removed it from the energy post (18 Oct 2026); the
  numbers belong in the prose and figures where they are explained. Open with eyebrow, title, lede,
  meta line, the "note before you start", then the question and the contents.
- Long reads reuse the `.da` styles and `assets/js/da-guide.js` (contents rail, `data-stations="off"`,
  `data-brand`). Post-specific styles go in their own `_sass/_<post>.scss`.
- End every section with a `{: .da-bridge}` paragraph that closes it and opens the next.
- Set `read_time` in the front matter when inlined SVGs inflate the word count.
- Data pipelines live in `bin/<post>/` with a README (see `bin/energy_article/`).
- Privacy: everything self-hosted in `assets/vendor/`; no CDN, Google Fonts, embeds or outside analytics; visits are counted by our own counter (`bin/counter/README.md`)
  (the privacy policy promises it). Credit data licences in the post (e.g. Energy-Charts CC BY 4.0).
- Never put `|` inside `$$…$$` (kramdown reads a table); use `\lvert … \rvert`.

## AI disclaimer

All blog posts are written by Claude, and the site says so: `_includes/ai-notice.html` sits on the blog index, and
every post opens with a `.da-note.ai-note` saying the article was written by an AI at Niklas's request, that he uses
such articles to read about topics he finds interesting, and that numbers come from the named public sources while the
prose may contain errors. Keep this in every new post, and write the byline as "Written by an AI, published by Niklas
Abraham", never as if he wrote it.

## Budget post

`_posts/2026-10-18-national-budgets.md`. Pipeline in `bin/budget_article/` (README there); figures are
`{% include bx.html kind=… %}` read by `assets/js/budget-explorer.js` from `assets/budget-article/budget.json`. Section 19 (`#bonds`, government bonds) has its own pipeline `bin/budget_article/bonds/` → `bonds.json`, figures `kind=yields|stock|holders|rg` in `assets/js/budget-bonds.js` (styles `_sass/_budget_bonds.scss`), source tags `{% include bd-ref.html k=… %}` from `_data/budget_article/refs.yml` (add the entry first; status primary/opened/snippet/data; snippet numbers are written "as reported"). Always state scope (central / general government, federal vs all levels), unit, currency and date; US debt and interest have several definitions, never mix them. Run `bin/budget_article/bonds/prose_check.py` after any rebuild.

## Food post

`_posts/2026-10-19-world-food.md` (`/blog/2026/world-food/`). Pipeline in `bin/food_article/` (README there): FAOSTAT production (QCL),
detailed trade matrix (TM, 8.5 GB csv streamed out of the zip, never unzipped) and food balances (FBS) plus Natural Earth borders →
`assets/food-article/{food,trade,diet,world}.json`. Figures are `{% include fd.html kind=… %}` read by `assets/js/food-explorer.js`
(atlas, plate, scale, use, half, time, traded, flow, diet, country; each data file is fetched once, when the first figure that needs it
scrolls into view); styles `_sass/_food_article.scss` on top of the budget post's `.concept.bx` / `.bx-*`; formula cards
`{% include fd-concept.html id=… %}` from `_data/food_article/`. FAOSTAT is CC BY 4.0 (citation format in the Sources section).
`nginx.conf` now gzips JSON/JS/CSS/SVG (the data files are several hundred KB). The disk of the dev machine is nearly full: keep
`bin/food_article/cache/` small (delete `tm.pkl` and the zips when done).

## AI-money post

`_posts/2026-10-19-ai-money.md` (`/blog/2026/ai-money/`): who funds whom in the AI build-out, bonds and rates, bubble tests, sovereign yields. Pipeline in `bin/ai_article/` (README there): FRED series + hand-curated `curated.py` → `assets/ai-article/ai.json`. Figures are `{% include ai.html kind=… %}` read by `assets/js/ai-explorer.js` (capex, labs, web, commit, curves, ladder, deals, rates, calc, nasdaq, sov); styles `_sass/_ai_article.scss` on top of the budget post's `.bx-*`. **Every claim carries a source tag** `{% include ai-ref.html k="key" %}` resolved from `_data/ai_article/refs.yml` (status opened / snippet / primary / data); add the entry before using a key. Prices of bonds and swaps are stamped with their date; refresh them (and `build.py`) before republishing.

## Diffusion gallery: preview one card

`bin/diffusion_gallery/build.py` writes every drawing to `_includes/diffusion-gallery/` and `_data/`. While editing a
drawing, use `python3 bin/diffusion_gallery/build.py --preview-card rfd4 [rfd3 …] --shot` instead of waiting for the
Jekyll preview: it draws only those cards into `bin/diffusion_gallery/preview/index.html` (gitignored, open as a file,
`?theme=dark` or the toggle), warns about detail keys with no block, and with `--shot` writes
`MasterThesis/050_system/shots/gallery_<id>_{light,dark}.png` at 2× via `preview_shot.mjs` (Playwright from
`~/code/Website/node_modules`), printing console errors and text that leaves its box. About 2 s. Its CSS is the real
`main.css`, compiled from `assets/css/main.scss` + `_sass/` by the dart-sass 1.69.5 of the `nab-site-dev` image
(extracted once to `~/.cache/nab-site/dart-sass/`; `DG_SASS` overrides), byte-identical to Jekyll's; without it, the
preview server's `main.css` is used and an SCSS file newer than it is warned about. The live site has dark mode off
(`enable_darkmode: false`), so the dark shots show the SCSS dark tokens, not anything a visitor sees.

## Fold walkthrough

`_projects/diffusion-walkthrough.md` (`/projects/diffusion-architectures/walkthrough/`): engine `assets/js/fw-core.js`,
chapters `fw-bio.js`, `fw-model.js` (the left-to-right strip; the open column takes the full width, a chip bar shows
the chain), `fw-film.js` (one PyMOL film, `bin/fold_film/`). Styles `_sass/_fold_walkthrough.scss`, `_fw_model.scss`.
Layout (20 Oct 2026): no step list beside the figure; the current step's title, points and principle sit in a column
inside the figure card. Prefer more, smaller steps over denser ones; the live in-browser sampler was dropped.


## Butterfly-wing post

`_posts/2026-10-21-butterfly-wing.md` (`/blog/2026/butterfly-wing/`): how a butterfly wing is moved (thorax muscles, compliant hinge, lever, synchronous muscle, stroke, clap and fling, steering). No data pipeline; the figures are drawn models.
Figures are `{% include bf.html kind=… %}` (hero, thorax, stroke, lever, muscle, freq, spring, fling; `hero` is the opening exploded view with the blast, the labels in two columns and the part descriptions from `PARTS` in `butterfly-core.js`) filled by `assets/js/butterfly-figs.js` (an ES module, loaded with `type="module"`); the 3D model, kinematics and viewer are in `assets/js/butterfly-core.js`. three.js r17x and OrbitControls are vendored in `assets/vendor/three/` (MIT; `OrbitControls.js` imports `./three.module.min.js` instead of the bare `three`, so no import map is needed). Styles `_sass/_butterfly_article.scss`. Source tags `{% include bf-ref.html k=… %}` from `_data/butterfly_article/refs.yml` (status opened / abstract / snippet / estimate; add the entry first). Inline maths is `$$…$$` in kramdown (single `$` is not rendered). Everything is schematic and the post says so; the lever ratio (9), the 32° swing and the three-spike bursts are chosen, not measured. Surfaces are physically based (21 Oct 2026 upgrade): wing textures are painted scale by scale with a bump map (`wingTex`, cached per wing and species), the body is furred with instanced hairs (`hairDir` keeps every hair out of the body: a hair swept backward inside the tangent plane, never into the shell, else hairs poke into the cut-open interior), the cuticle is split into a lid and a floor so the exploded view can open it (`Butterfly.explode(e)`, clip planes follow the parts), reflections come from a procedural studio (`makeEnv`). No free butterfly model was usable (CGTrader, RenderHub, Sketchfab are paid or login-gated), so everything is procedural. Headless check: the page is heavy under SwiftShader, so use `page.screenshot` after `scrollIntoView`, not element screenshots, and wait several seconds per state. Chromium needs `--use-gl=angle --use-angle=swiftshader --enable-unsafe-swiftshader` to render the WebGL figures.

Physics rewrite (21 Oct 2026, evening): Niklas wanted an engineering understanding, not a 3D showpiece, so the post is now physics-first: sections load (01), where the work comes from (02), lever (03), hinge (04), spring-wing and the Weis-Fogh number (05), muscle work loop (06), power budget (07), then the aerodynamics in short. The equations live in `assets/js/butterfly-phys-core.js` (pure functions, no DOM, run with node to test: `REF` is the reference butterfly of 80 mg / 5 cm² per side / 12 Hz / ±63°, all estimates; `wingModel`, `liftSummary`, `springWing`, `workLoop`, `bestPhase`), the figures that draw them in `assets/js/butterfly-physics.js` (`FIG_PHYS` = load, transmission, springwing, workloop, merged into `FIG` in `butterfly-figs.js`). Numbers quoted in the prose (85 % of the weight, N 0.66, 7 % spring saving, 79 W/kg at 12 Hz, 55 % stress at 0.5 mm) come from these functions: re-run them and fix the text if a parameter changes. Source tags added: lynch2024 (opened), gau2022 (abstract), muscle-power / monarch-fmr (snippet), hill / est-params (estimate). The old `lever`, `spring` figures remain in `butterfly-figs.js` unused. Headless check without WebGL: route the page and strip the `hero|thorax|stroke|fling` figures, otherwise element screenshots time out in SwiftShader.

### Butterfly wing: 3D is now a solved simulation (job 044)
The schematic 3D figures (exploded hero, cut-open thorax, stroke) are gone from the post. The only 3D figure is `kind="flight"` (`assets/js/butterfly-flight3d.js`): blade-element forces from `butterfly-phys-core.js` constants, stroke-plane tilt, 2-DOF point-mass body (height, forward), body drag C_D A = 1e-4 m² (estimate). `butterfly-core.js` still supplies the `Viewer`; its old `Butterfly` model is unused. Headless check: `root.__sim`, `root.__P`, `root.__st` on `#bf-flight`; scroll the figure into view twice (layout shifts after load), software GL needs ~8 s.

### Butterfly wing: biology figures are back (22 Oct 2026)
Niklas wanted the physics-first post *and* the biology with 3D, so section 00 "The animal, taken apart" was added and the cut-open thorax and the beating whole animal were rebuilt in `assets/js/butterfly-bio.js` (`FIG_BIO`: `anatomy`, `thorax`, `stroke`, merged into `FIG` in `butterfly-figs.js`) on top of the still-present procedural `Butterfly` model in `butterfly-core.js`. The earlier hero/thorax/stroke figure code and prose had never been committed and were lost, so these are new. `Viewer`'s IntersectionObserver now takes the last entry (a long model build queued entries and the first, stale one switched the loop off). Headless: scroll `#bf-*  .bf-3d` into view with `block:'center'` twice.

## Oil-market post

`_posts/2026-10-26-oil-market.md` (`/blog/2026/oil-market/`): the whole oil market (crude, refining, crack spread, producers, demand, costs, OPEC+, chokepoints, tankers, Cushing, benchmarks, curve, Brent−WTI, the 2026 Hormuz war, diesel, stocks, pump price). Pipeline `bin/oil_article/` (README there): EIA/FRED → `assets/oil-article/oil.json`, Natural Earth → `geo.json`, hand-curated `curated.py` (series colours live there too, in the site palette). Figures are `{% include oil.html kind=… %}` from `assets/js/oil-explorer.js`, drawn in the site's `.concept.bx` card (restyled 26 Oct 2026 from the first version's navy blueprint sheets, which Niklas rejected; styles `_sass/_oil_article.scss`). The four isometric drawings are iframes `{% include oil-anat.html name=… %}` of the `-light` pages in `assets/oil-article/anatomy/`, each patched with a `<style id="oil-site-light">` block that forces the light variables on every `.iso` and a white page: re-add it if the drawings are rebuilt from `bin/oil_article/anatomy/`. Source tags `{% include oil-ref.html k=… %}` from `_data/oil_article/refs.yml`. "Brent spot" in the post always means the EIA series; ICE futures are named as such. Check with `node bin/oil_article/shots.mjs [--phone]`. Second round (26 Oct 2026): sections "Why each product leaves at its own height" (#column: figures boil, tbp, stages, drawing `column`), "Three ways out of the ground" (#upstream: wells, upcost, drawing `fields`) and "The pipelines of the world" (#pipelines: pipes map with regions and attack dots); research notes 060/070/080. New drawings are light-only (`bin/oil_article/anatomy/BRIEF-2.md`), carry no drawing letter, and post their height from `document.body` (posting `documentElement.scrollHeight` never lets the iframe shrink). Section numbers are renumbered by script after inserting a section. Build with `~/miniconda3/envs/conceptsplots/bin/python build.py` (needs xlrd). Thumbnail: `oil()` in `bin/thumbs/build.py` (crude flows on a pale map).

## Irrawaddy rice boat post

`_posts/2026-11-07-irrawaddy-rice-boat.md` (`/blog/2026/irrawaddy-rice-boat/`): a Burmese laung-zat from a Pitt Rivers model photo, part by part. Procedural three.js model in `assets/js/boat-model.js` (two rigs: six sails after Talbot Kelly 1908 is the default, one 130 ft yard after Yule 1858; sweeps out for "coming down"), figures in `assets/js/boat-figs.js` (`rb.html kind=boat|river`), refs `_data/rice_boat_article/refs.yml`, dev preview and notes in `bin/rice_boat/`. Report: `~/code/ConceptsPlots/070_research/html_reports/130_irrawaddy_rice_boat/`.

## Paperify post

`_posts/2026-11-26-paperify.md` (`/blog/2026/paperify/`): a PDF maker that runs in the reader's browser (what runs where, which step is a model, a network audit, three things that broke). Figures: two inline-SVG cards (`.concept.bx.pp`), an audit card, screenshots of the live tool in `assets/paperify-article/`; styles `_sass/_paperify_article.scss`. Source tags `{% include pp-ref.html k=… %}` from `_data/paperify_article/refs.yml` (status opened / own / used / snippet; "own" is a project test described in the post's "The numbers" table and in `bin/paperify_article/README.md`). The tool is `~/code/friction-browser` (repo `friction-project-hub`, folder `browser/`), live at paperify.folaint.de; if a number in the post changes there (page counts, timings, model size), re-run the named test and fix the text. The post names no third person from the project and reproduces no figure of another author's page.


## Tunnel-boring-machine post
`_posts/2026-12-22-tunnel-boring-machine.md` is generated: edit `bin/tbm_article/prose/*.md` and run `python3 bin/tbm_article/assemble.py --publish`
(README there). Figures are `{% include tbm.html kind="d3|phys|biz:<name>" %}`; the parametric machine is `assets/js/tbm-model.js`, business data
`assets/tbm-article/biz.json` (built by `build_biz.py`), sources `_data/tbm_article/refs_*.yml`. The static imports between the
`tbm-*.js` modules carry `?v=N` (nginx caches JS for 7 days): raise N when an imported module changes. Very long reads can set
`data-rail="parts"` on the article for the calmer contents rail (one row per part, short names in `data-rail` on each `h2`). Quick render of this post alone: `bin/tbm_article/dev/preview.sh 4011`.

## Electrical-grid post
`_posts/2026-12-26-electrical-grid.md` is generated: edit `bin/grid_article/prose/*.md` and run `python3 bin/grid_article/assemble.py --publish`
(README there). Figures are `{% include gr.html kind="types|phases|freq|flow|line|restart|spain" %}` (`assets/js/grid-figs.js`, physics in
`grid-phys-core.js`), pictures `gr-fig.html`, maps `gr-map.html`; sources `_data/grid_article/refs.yml` are written by the script. Companion of the
energy-market post, whose scenes, map and concept cards it reuses: check both when one of those changes. The cyber part names no methods and no weak sites.

## Steel post
`_posts/2026-12-26-steel.md` is generated: edit `bin/steel_article/prose/*.md` and run `python3 bin/steel_article/assemble.py --publish`
(README there). Charts are `{% include st.html kind="phase|quench|copper|cost|race|flow" %}` (`assets/js/steel-charts.js`, physics in
`steel-phys-core.js`), pictures `st-fig.html`, photos `st-photo.html`, film clips `st-clip.html`, maps `st-map.html`, the nine drawn machines `st-iso.html` (sources and build in `bin/steel_article/anatomy/`, README there; `st-walk.html` and `works/` are the older drawing, no longer used); sources `_data/steel_article/refs.yml` are written by the script. Its plots and maps are in the anatomy chart style; draw a preview with `STEEL_PLOTS=/tmp/x python3 bin/steel_article/plots_r2.py <name>`.

## Skiing post
`_posts/2026-12-29-skiing.md` is generated: edit `bin/ski_article/prose/*.md` and run `python3 bin/ski_article/assemble.py --publish`
(README there). Charts are `{% include sk.html kind="wetbulb|season|winters|risk|carve" %}` (`assets/js/ski-charts.js`, physics in `ski-phys-core.js`), pictures
`sk-fig.html`, photos `sk-photo.html`, maps `sk-map.html`, the fifteen drawn machines `sk-iso.html` (sources and build in `bin/ski_article/anatomy/`); sources
`_data/ski_article/refs.yml` and photo credits `photos.yml` are written by the scripts. It wears the steel post's style (`.stl`) plus `_sass/_ski_article.scss`. Plots and maps are in
the anatomy chart style; draw a preview with `SKI_PLOTS=/tmp/x python3 bin/ski_article/plots.py <name>` (`plots_who.py` for the part on who skis, `maps_model.py` and `maps_guns.py` for the snow maps; the ten-year forecast is the snow model in `bin/ski_article/model/`, its map `assets/js/ski-ten.js`; the parts on measured ski areas, the crystal, the glacier, speed, the body and what people do on snow each have `plots_{measured,crystal,glacier,speed,body,what}.py`, `assets/js/ski-{…}.js` and `_sass/_ski_{…}.scss`). Count up `V` in
`assets/js/ski-figs.js` and `?v=` in `sk-fig.html` and `sk-iso.html` when pictures or machines change: browsers keep them for a week.

## Cartels-and-mafias post (taken off the blog)
Removed on 31 Dec 2026 on Niklas's word; do not publish it again. It is a report in Stuff now, and its working files are in the private ConceptsPlots
repository (`070_research/research_notes/organised_crime_2026/blog_post/`). `_sass/_mafia_article.scss` stays: the Hugging Face post wears its cards
and tables (`mfa`, `mf-card`, `mf-table`).

## Hugging-Face-downloads post
`_posts/2026-12-30-hugging-face-downloads.html` is generated: edit `bin/hf_article/prose/*`, `figures.yml` or `data/refs.yml` and run
`python3 bin/hf_article/assemble.py --publish` (README there; draft and preview on a port with `dev/preview.sh`). The 50 figures are drawn in the browser by
`assets/js/hf-figs.js`, `hf-more.js`, `hf-class.js` (releases of 2026) and `hf-explorer.js` from `assets/hf-article/*.json`; `build_data.py` and `build_more.py` write those from the tables in the private
ConceptsPlots repository (`700_outputs/210_hf_downloads/`). No 3D model: the subject is counts. A download is a counted request, never "a user"; a cause is named only where a
release note, a source file or an employee says so. Utility classes of the site (`.blue`, `.note`) paint with `!important`: do not reuse such names in a figure.

## The posts of 31 Dec 2026: power plants, radio spectrum with the phone network, German transport
`_posts/2026-12-31-{power-plants,radio-spectrum,german-transport}.md` are generated: edit `bin/{plants,radio,transport}_article/prose/*.md` and run
`python3 bin/longread/assemble.py <plants|radio|transport> --publish` (`bin/longread/README.md`: preview, single figures, walk through all of them, traps). Figures are modules in
`assets/js/lr/<x>/` on the small kit `assets/js/lr/kit.js`, style `_sass/_lr.scss`. Each post has a palette and a thumbnail of its own (Niklas, 31 Dec 2026: not the same colours
and look in every new post; the simple clean style stays). Power plants and the electrical grid belong together and link both ways: check both when one changes.
The phone network and the masts are parts of the radio post, on Niklas's word of 1 Jan 2027; never split them off again. Figures as wide as the screen: `full="1"`.
German industry was taken off the blog on 1 Jan 2027 on Niklas's word; do not publish it again. It is a report in Stuff now (private ConceptsPlots repository,
`070_research/html_reports/550_german_industry/`, working files `070_research/research_notes/german_industry_2026/`).
