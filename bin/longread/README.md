# Long reads from one kit (31 Dec 2026)

Three posts share this folder, `assets/js/lr/` and `_sass/_lr.scss`: `power-plants` (x = plants), `radio-spectrum` (radio) and
`german-transport` (transport); `german-industry` was the fourth and left the blog on 1 January 2027. Each post has its own palette (set per post in `_sass/_lr.scss` and `kit.js`), never the colours of another one.

The phone network belongs into the radio post (Niklas, 1 January 2027: "should be one report … one is just a subsection of the other"): parts `25_air.md`, `30_phone.md`, `35_masts.md`. It was a post of its own for
an evening; `nginx.conf` forwards that address. `updated:` in `posts.yml` adds "extended …" to the byline.

| Step | Command |
|---|---|
| Edit | `bin/<x>_article/prose/NN_*.md`, sources `refs/NN.yml`, figures `assets/js/lr/<x>/*.js`, data `assets/<x>-article/*.json` |
| Draft and preview | `bin/longread/preview.sh <x> <port>`, then `http://127.0.0.1:<port>/blog/2026/<x>/` |
| One figure alone | `~/code/MasterThesis/050_system/pyenv/py bin/longread/fig.py <x> <module[:export]> [--steps] [--w 390] [--webkit]` |
| Walk through all figures | `walk.py <url> [--w 390] [--webkit]`: mounts each, reports errors and labels outside the picture. Also run it on the live address after a deploy |
| Publish | `python3 bin/longread/assemble.py <x> --publish` writes `_posts/` and `_data/<x>_article/refs.yml`; never edit those by hand |

`BRIEF.md` is what every writer was told, `CHECK.md` what every fact checker was told, `posts.yml` holds titles and tags, `geo.py` makes the base maps,
`css.sh` compiles the style without Jekyll.

Traps: nginx serves `.mjs` as a download, so modules end in `.js` (found only on the live site); figures import one another without a version, so nginx sends
`no-cache` for `/assets/js/lr/`; a section id must not be a word a library uses as a global (`exports` broke the page); a table line with two dollar signs becomes maths.
