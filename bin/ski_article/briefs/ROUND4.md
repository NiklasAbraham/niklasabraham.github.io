# Fourth round of the skiing long read: three new parts, three sessions at once (29 December 2026)

Niklas, by phone: "The skiing blog is quite good, but I need you to have more details. I want more data, research, more plots and more new things. Please figure it out, run it with three more sessions and improve it."
Earlier wishes that still hold: he cares most about development over years and decades, maps, how things physically work, and the drawn machines ("this anatomy stuff").

You are one of three sessions. Each writes ONE new part: own research, own data, text, plots, at least two figures to play with, one drawn machine. A fourth session (the lead) joins the parts, checks facts and publishes.

## Read first (30 minutes at most, only what you need)
`CLAUDE.md` of the repository (blog rules), `bin/ski_article/README.md`, all `<h2>` titles in `bin/ski_article/prose/`, and the prose files that touch your subject in full: never tell again what is already there, link to it
(`[…](#anchor)`, anchors of your own part and machines only while you preview alone; for others write the link and ignore the "dead anchor" message). Take the voice of the existing prose: plain, exact, dry, short sentences, a number with its
meaning, for a scientist who knows none of these trades. `plots.py` / `plots_who.py` for the plot style (`~/code/FigKit/SKILL.md`, "Charts beside anatomy figures"), `assets/js/ski-charts.js`, `ski-ten.js` and `tbm-ui.js` for moving charts,
`bin/ski_article/anatomy/BRIEF.md` + `HOUSE.md` for the drawn machine.

## Your files (X = measured | speed | body), and no others
| What | Path |
|---|---|
| Text | `bin/ski_article/prose/25_measured.md` / `65_speed.md` / `75_body.md`, beginning with `<p class="da-part">Part<strong>…</strong></p>`, each section `<h2 id="…" data-rail="…">`, ending with a `{: .da-bridge}` paragraph |
| Research notes | `bin/ski_article/notes/95_measured.md` / `96_speed.md` / `97_body.md`, series in `notes/data/X_*.csv`; ends with `## Refs` in the format of `briefs/000_common.txt`. In the prose: `{% ref d:key %}` (measured), `{% ref g:key %}` (speed), `{% ref b:key %}` (body); refs of older notes keep their letters |
| Plots, maps | `bin/ski_article/plots_X.py` → `assets/ski-article/media/X_*.webp` (always this name prefix) |
| Moving figures | `assets/js/ski-X.js`, one exported async function per figure; in the prose `{% include sk.html kind="X-name" title="…" caption="…" %}` calls function `name` there. Data in `assets/ski-article/X.json`. Styles `_sass/_ski_X.scss`. Imports as in `ski-ten.js` (`./tbm-ui.js?v=2`) |
| Machine | `bin/ski_article/anatomy/single/machines/<name>.mjs` + `.live.js` + `.layers.json`, `NOTES_<name>.md`, packed with `pack.mjs` and `posters.py` for this one machine only → `assets/ski-article/iso/<name>.*`; caption by `@@CAP <name>@@` |

Never edit: `_posts/`, `assemble.py`, `ski-figs.js`, `ski-phys-core.js`, other prose, `labels.yml`, `extra_refs.yml`, `_data/`, README, CLAUDE.md. If one of them must change, or you find an error or a gap in an existing part, put it in your final report.
Photographs: write up to 6 wanted Commons file names (checked: free licence, good, not already in `photos.yml`) into your report with the place they belong; the lead fetches them.

## Research
Bulk research goes to Codex researchers (flat fee): write 1 or 2 briefs `bin/ski_article/briefs/95_….txt` / `96_…` / `97_…` in the manner of `briefs/93_ten_years.txt` and start them with `bash bin/ski_article/run_codex.sh <id>` (30 minutes each, capped, notes land in
the file you name in the brief, one file per brief; merge them into your one notes file). Meanwhile do the part that needs no research. Then open the sources behind the headline numbers yourself: a number that carries a sentence must have been
seen at its source, by you. Primary sources before press. Never join surveys or series that changed their definition into one line. Say disputes. No invented or interpolated values. Own estimates are marked as such, with the calculation.
Web tools: WebSearch, WebFetch, curl. No contact details in any request.

## Quality
- Size of the part: 2,000 to 3,500 words, 8 to 14 figures, of which 2 or 3 to play with and 1 drawn machine. Data first: maps and long series before small bars. Not five bar charts in a row. Every figure answers a question the text has just asked.
- Anatomy chart style everywhere: navy-grey, one navy item, colour only for heat. Text in plots readable on a phone (390 px): the sizes of the existing plots are the lower limit.
- LOOK at every figure (Read the webp; screenshots of the moving ones at 1280 and 390 px, in each state) and improve it at least twice. Overlaps, cut labels, empty space and small text are errors.
- Text: no em dashes, no "not X but Y" reveals, no lists of three for rhythm, no rhetorical questions in a row, no hype, no first person except where a calculation is the author's own. Maths `$$x$$`, never `|` in it. No stat tiles. The text never mentions that a request or a round lies behind it.
- Preview your part alone: `bin/ski_article/dev/part.sh X` (locks, so it may wait for the others; ports 4021 / 4022 / 4023 are yours and stay up). Then `PORT=402n SHOTS=ski_X node bin/ski_article/dev/walk.mjs 1280 2400` (make the folder in `~/code/NiklasOS/040_desk/shots/` first).
  Safari: `~/code/MasterThesis/050_system/pyenv/py ~/code/NiklasOS/040_desk/scripts/pagecheck.py --webkit <url>`.

## Rules
Shared machine (8 cores, other people work on it): one local process at a time, nothing over one core for more than two minutes; heavier work as `systemd-run --user --collect -p CPUQuota=100% -p MemoryMax=4G -p Nice=19 …`. Browsers only one at a time. Downloads under 500 MB in total, into `~/.cache/ski_article/X/`; the disk is 91 % full.
No git, no publishing, no deploy, no installs, no messages to anybody, no further Claude agents (only the Codex researchers above). Never `pkill -f`.
Run `date` at the start. Preview with text and most figures after 70 minutes. Stop at 110 minutes and report honestly.
Final report, under 350 words: sections and figures made; the five most interesting findings with numbers; which headline numbers you saw at the source and which not; own estimates; errors or gaps seen elsewhere in the post; wanted photographs; what is missing.
