# Cartels and mafias (`/blog/2026/cartels-and-mafias/`)

The post is generated: edit `prose/*.md`, then

```bash
python3 bin/mafia_article/assemble.py             # draft in dev/post.html
bin/mafia_article/dev/preview.sh 4021             # this post alone, in seconds
python3 bin/mafia_article/assemble.py --publish   # _posts/2026-12-30-cartels-and-mafias.html
```

| File | What it does |
|---|---|
| `prose/00_head.html`, `prose/zz_end.html` | Front matter, title, AI notice; sources section and scripts |
| `prose/10_…` to `50_…` | The text (`15_moving.md` = routes, containers, harbours and boats, `17_atlas.md` = the atlas). `{2:7,16}` = sources 2:7 and 2:16 of `data/sources.json`; `{{fig:name}}` = a figure of `figs.py`; the syntax is at the top of `assemble.py` |
| `figs.py`, `svg.py`, `maps.py` | Charts and maps as inline SVG, written to `_includes/mafia-article/`. The maps use the map kit of the ConceptsPlots repository |
| `import.py` | Brings sources, data series and the atlas over from the research notes in the private ConceptsPlots repository. Needed only when the notes change or the text uses a new source |
| `assets/js/mafia-3d.js` | The two 3D models, four smuggling boats and a container, built from primitives with the site's own three.js. Sizes come from the tables `VESSELS` and `BOX` in `figs.py`. `m3-vessels.webp` and `m3-box.webp` in `assets/mafia-article/` stand in where WebGL is missing |
| `assets/js/mafia-atlas.js`, `assets/mafia-article/atlas.json` | The clickable atlas of 160 organisations |
| `_sass/_mafia_article.scss` | Styles; the colours also sit on `svg.oc`, because an enlarged figure lives outside the article |
| `thumb/scenes.py`, `thumb/render.sh` | 3D scenes for the picture on the blog index, in the look of the steel and grid posts: `container` (chosen), `box`, `port`, `kilo`. Rendered on gpu133 into `thumb/raw/` (not in git) |
| `bin/thumbs/build.py mafia` | Writes the chosen picture to `assets/blog-thumbs/cartels-and-mafias-2.webp` |

Rules for the text: a living person is named only where a court, a prosecutor, a sanctions list, the police or a public office has named
them, always with the legal position and a date. `import.py` filters the atlas by that rule and says if a name on its list is still there.
Market-share and income claims carry a grade: A measured, B estimate with a published method, C repeated without a calculation.
The part on boats and containers describes what courts, navies and agencies have published about seized vessels. It leaves out anything that would help to build, load, hide or steer one.
Everything is as of late December 2026; court cases and leaders change, so check the "names to know" table before reusing it.
Before publication every statement on a person, number or date was compared with the notes (30 December 2026).
