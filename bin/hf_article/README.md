# What the world downloads from Hugging Face (`/blog/2026/hugging-face-downloads/`)

The post is generated: edit `prose/*`, `figures.yml` or `data/refs.yml`, then

```bash
python3 bin/hf_article/assemble.py             # draft in dev/post.html, prints sections, figures, words, unknown sources
bin/hf_article/dev/preview.sh 4034             # this post alone, in seconds
python3 bin/hf_article/assemble.py --publish   # _posts/2026-12-30-hugging-face-downloads.html and _data/hf_article/refs.yml
```

| File | What it does |
|---|---|
| `prose/00_head.html`, `prose/zz_end.html` | Front matter, title, AI note, lede; sources section and scripts |
| `prose/10_…` to `90_…` | The text. `%% Part I \| Title` opens a part, `## id \| short \| title` a section, `{{fig:name}}` places a figure, `{r:key}` a source, a line `> …` at the end of a section is its closing line. The syntax is at the top of `assemble.py` |
| `figures.yml` | Title and caption of every figure. `FIGURES.md` says what each is for and what was left out |
| `data/refs.yml` | The sources. `_data/hf_article/refs.yml` is written from it |
| `assets/js/hf-figs.js` | 31 figures as interactive SVG or canvas; helpers in `window.HFX` |
| `assets/js/hf-more.js` | 15 more figures: the whole Hub, the library change, the rhythm of the week |
| `assets/js/hf-class.js`, `layout.mjs` | The class of 2026 (2 Jan 2027): staircase of the fifty releases, first ninety days, who serves them. `class_export.py` in ConceptsPlots writes `assets/hf-article/class2026.json`, then `node bin/hf_article/layout.mjs` places the circles (always run both); `dev/class_shots.py` tests both views |
| `assets/js/hf-explorer.js` | The map of 30,000 models with search and history |
| `build_data.py`, `build_more.py` | Write `assets/hf-article/{figs,explorer,more}.json` from the tables of the private ConceptsPlots repository (`700_outputs/210_hf_downloads/`, scripts in `100_code/300_hf_downloads/`). Needed only when the numbers change |
| `_sass/_hf_article.scss`, `_includes/hf-ref.html`, `_includes/hf-refs.html` | Styles, source numbers |
| `dev/check.py`, `dev/interactions.py` | Geometry and interaction tests of the figures in Chromium and WebKit at 1280 and 390 px |
| `thumb/logo3d.py`, `thumb/outlines.py`, `thumb/logo.svg`, `thumb/render.sh` | The picture on the blog index, a download symbol with the Hugging Face logo: `badge` (chosen), `inside`, `above`. Rendered on gpu133 into `thumb/raw/` (not in git); `bin/thumbs/build.py huggingface` writes the final file |

Rules for the text:

- "December" is always the thirty days before 17 December 2026, "July" the thirty days before 16 July. A download is a counted request, not a person; say so
  wherever a number could be read as people.
- 78,000 models are the ones with an exact history, 30,000 the ones with task, size and origin, 3.3 million the whole Hub. Every figure names its base.
- An event is called a cause only where a release note, a source file or an employee says so. A matching date alone is "fits".
- Countries, kinds of organisation and "built there" come from a list made by an AI (`100_code/300_hf_downloads/`); the text says so.
- No private person behind an account is named.
