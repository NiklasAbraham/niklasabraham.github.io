# Tunnel boring machines (`/blog/2026/tunnel-boring-machine/`)

Long read of 22 December 2026 on the technology and the business of tunnel boring machines. Written by an AI, like every post.

**Never edit the post.** The post never mentions the reel that prompted it (Niklas, 22 Dec 2026). Edit `prose/*.md`, then `python3 bin/tbm_article/assemble.py` (draft to `dev/post.md`) or `… --publish` (writes
`_posts/2026-12-22-tunnel-boring-machine.md`). The script numbers the sections, builds the contents list, computes the reading time and refuses
missing reference keys, double figures, dead anchors and em dashes.

| Part | Where |
|---|---|
| Prose | `prose/head.md`, `tech.md`, `business.md`, `limits.md`, `business_limits.md` |
| References | `_data/tbm_article/refs_tech.yml`, `refs_biz.yml`; tag `{% include tbm-ref.html k="…" %}`, list `tbm-refs.html` |
| Figures | `{% include tbm.html kind="d3:machine" title= caption= wide=1 %}`; loader `assets/js/tbm-figs.js`, helpers `tbm-ui.js` |
| 3D (`d3:`) | `assets/js/tbm-model.js` (parametric machine, metres, GLB/STL export), `tbm-fig3d.js`; facts in `notes/010_machine.md` |
| Physics (`phys:`) | `assets/js/tbm-phys-core.js` (pure functions), `tbm-phys.js`; `node bin/tbm_article/test_phys.mjs` checks them against DAUB's worked example and Zhou et al. 2023 |
| Business (`biz:`) | `build_biz.py` writes `assets/tbm-article/biz.json`; `assets/js/tbm-biz.js`; facts in `notes/020_business.md` |
| Thumbnail, top image | `render/`: `export.mjs` (GLB from the page's model), `scene.py` + `render.sh` (Cycles on gpu133 under the lease), `finish.py`; working files in `~/code/_tbm_render`, not in git |
| Styles | `_sass/_tbm_article.scss`, `_tbm_3d.scss`, `_tbm_biz.scss` |

Checks: `dev/css.sh`, then `node bin/tbm_article/dev/shot.mjs <mod:kind,…> [--phone]` for single figures (shots in
`~/code/NiklasOS/040_desk/shots/tbm/`); `dev/preview.sh 4011` renders only this post in about half a minute (needs the image `tbm-base`: the
site's `Dockerfile` up to `COPY . .`). `cache/` holds downloaded sources and is gitignored. `BRIEF.md` is the contract the three writing sessions shared.

`assets/vendor/three/` is untracked (the `vendor` rule in `.gitignore`). Besides the files the other posts use, this post needs `GLTFExporter.js` and `STLExporter.js` from the same three.js release (`examples/jsm/exporters/`); the exporters are loaded only on a download.
