# Rules for the long reads

Binding for every blog post under `_posts/` and, for look and figures, for the desk reports that become posts. Read this first; `CLAUDE.md` then says
where each post's files are. A rule with a date is Niklas's own word from that day. `python3 bin/check_post.py <post>` checks what a script can check.

## 1. What a post is

- One subject, explained from the ground up for a curious reader without the background, with data. It is **about the subject, never about the reel, video or
  article that led to it** (22 Dec 2026).
- It says that an AI wrote it: `ai-note` under the title, byline "Written by an AI, published by Niklas Abraham". Never written as if by him.
- The order: eyebrow, title, one-paragraph lede, line with date and reading time, AI note, the question, contents, then the parts. **No row of big headline
  numbers** at the top (18 Oct 2026); a number belongs where it is explained.
- Every section ends with a `da-bridge` line that closes it and opens the next. The last section says what to remember.

## 2. The look

The site's own look, always, **never the look of the source** (26 Oct 2026). A page is of one piece: one drawing style, one chart style, one palette.

| | |
|---|---|
| Ground | white and near-white cards `.concept.bx`, at text width, caption under the card |
| Colours of a new post | since 31 Dec 2026 each new post has a palette of its own, and thumbnails should not all look alike (Niklas: "mix about a little bit more with the colors"); clean, light and simple stays. How: `_sass/_lr.scss` |
| Ink, accents | navy `#04204b`, blue `#0b4fc0`, warm `#b4552f`, teal `#138374`; greys for context. One colour carries one meaning through the whole post |
| Type | the site's fonts from `assets/`; nothing from a CDN, no embeds, no tracking by others (the privacy policy promises it; the site counts its own visits, `bin/counter/README.md`) |
| With drawn machines (steel, skiing) | plots and maps in the anatomy chart style (28 Dec 2026): navy-grey solids, one navy item, colour only for heat. `~/code/FigKit/SKILL.md`, "Charts beside anatomy figures" |
| Without them | the blue, warm and teal cards above |
| 3D models | light ground, matt materials, soft light, the palette above, true proportions, a person 1.75 m tall for scale, cut open with a clean straight cut |
| Thumbnail | 1200 x 800, light ground, **one real object of the post, cut open or caught at work**, in the look of steel, grid and Hugging Face (30 Dec 2026). No dark painting, no stock-photo mood, no third world map. Look at it at card size in the real index beside its neighbours |

## 3. The text

- Plain words, short sentences, British spelling. A term is explained where it first appears. No dash splices, no "not X but Y" drama, no slogans.
- Every number has its unit, its year, what it counts and who counted. Seizures are not traffic, a sample is not a country, a forecast is not a result.
- Where sources disagree, say so and show both. Where a famous number has no basis, say that.
- A figure stands where the text needs it, and the text says what to see in it.

## 4. Sources and people

- Every claim carries a source tag from `_data/<post>/refs.yml`, with its status: opened, primary, snippet, data, own. Nothing is cited that was not opened.
- Before publishing, **a fresh checker who did not write the text compares every number and every statement on a person with the notes.** It found 12 to 30 real
  errors in each of the last four posts.
- A living person is named only where a court, a prosecutor, a sanctions list, the police or a public office has named them, with the legal position and a date.
- Nothing that would work as instructions for a crime, an attack or an evasion. How it works, how much, who, since when: yes. How to do it: no.
- Photos and data carry their licence and author.

## 5. Which figure, and the test for 3D

Niklas, 30 Dec 2026: in the steel post the moving models "all made sense", in the skiing post many were "close to useless", "and I dont want this again in
similar post."

First choice is the simplest form that shows the point:

| The point is | Form |
|---|---|
| how much, how many, since when | a chart. Never a 3D scene with the numbers painted on it |
| where | a map |
| what it looks like | a photograph, or one still render |
| what is inside, how parts work together, why it does this and not that | a drawn or 3D model, cut open |
| what happens if | a model with a control, driven by a real calculation |

**A moving or 3D figure is allowed only if all five answers are yes:**

1. **A question.** Can its question be written in one line, and does the text around it ask that question?
2. **Needs space or motion.** Would a flat chart, a photo or a sentence fail to show it?
3. **The hand learns something.** When the reader moves the control, does something change that they could not have guessed, and does the readout say why?
4. **True.** Do shapes, sizes and motion follow a source or a calculation, with everything assumed named in the caption?
5. **The heart of the thing.** Is it one of the few mechanisms this subject lives from? For steel: furnace, converter, caster, mill.

If one answer is no: make a chart, a still picture, or nothing. **Three to eight such models carry a long read;** more only if each passes. A nice landscape, a
crowd of little people standing for a percentage, a clock that only changes the light: not allowed.

Write the answers down **before** building, one row per model, in `bin/<post>/FIGURES.md`: figure, question, what the reader moves, what changes, source of the
motion. A model without a row does not go into the post.

**The figure a post lives from gets the whole screen** (Niklas, 1 January 2027, on the spectrum in the phone text: it "should be the main angle and needs a
better visualization please make it full width in the screen in the blog"). Ask early which one thing the subject turns on, open the text with it, and draw it edge
to edge: `full="1"` in the `@@FIG` line. One to three per post, everything else stays in the column. Name every block directly, give crowded ranges a row of their own instead
of piling bars up, and turn the axis downwards on a phone.

**A figure must not lag** (Niklas, 1 January 2027: "in the draft the figure is lagging make sure it gets fixed"). What caused it, measured:
- **Never `body:has(…)` or `html:has(…)` in the styles.** With it every change in any figure made the browser work out the styles of the whole page, 10 ms each time. Mark the
  page with classes instead: `body_class` in the front matter (`assemble.py` writes `lr-page lr-page-<x>`).
- **Build once, then only change.** Draw the figure once per width. A slider or a drag changes heights, colours and text of what is there, at most once per frame.
- **Measure text rarely.** In Safari setting the font of a canvas costs; keep one canvas per font and remember widths. Fill and measure a tooltip only when its words change.
- **Long sums in slices.** A coarse picture at once, the fine one in pieces of under 10 ms.
Test by dragging and pointing for two seconds in Chromium and `--webkit`; the middle frame has to stay near 17 ms. On a loaded machine compare old and new in turn.

## 6. Motion that is finished

What went wrong with the ski boot: it stopped halfway out of the binding, its heel still held, and the button "Fall forward" never reached the force that opens it.

- **Every motion runs from a clear start to a clear end.** What comes out is out, what falls lies, what closes is closed. No stop halfway, no part through another.
- **A button plays the whole event** and sets the sliders to what it needs. No button without a visible effect.
- Untouched, the figure shows its main event once and repeats calmly; with reduced motion it shows the most telling still.
- Slow enough to follow (an instant release takes 1.5 to 2 s), and the readout names what is happening while it happens.
- **Film it before calling it done:** nine frames across each button's run on one sheet, looked at one by one, on desktop, at 390 px and in WebKit (Niklas reads
  in Safari). Ask at every frame: could a real one stand like this?
- Someone who has not built it says in one sentence what the figure shows. If the sentence is wrong or "nice", the figure is not ready.

## 7. How a post is built

- Folder `bin/<post>/`: `README.md`, `prose/`, `assemble.py` (draft in `dev/`, `--publish` writes the post), data scripts, `FIGURES.md`. Edit the prose, never
  the generated post. Styles in `_sass/_<post>.scss`. Start by copying the newest folder that is closest in kind: steel for machines; for people and maps the drug-trade pipeline in ConceptsPlots (`070_research/research_notes/organised_crime_2026/blog_post/`).
- `dev/preview.sh` shows this post alone in seconds. Count up `?v=` when a script, model or picture changes: browsers keep them for a week.
- Generated pictures stay out of git unless the page serves them; the script that makes them goes in.
- Set `read_time` when figures sit in the text. No `|` inside `$$…$$`. Not `pinned`, the index is newest first.

## 8. Before it goes live

1. `python3 bin/check_post.py <post>` without a red line.
2. The fresh fact check of section 4, corrections in.
3. `citecheck` on the post, no DEAD or MISMATCH left.
4. `pagecheck` at 1280 and 390 px, Chromium and `--webkit`; the pictures looked at.
5. Every moving figure filmed (section 6).
6. **Niklas has said yes** to putting it live. The same yes covers commit and push only if he said so.
7. Build from a clean export when another post lies half finished in the working tree, compare with the live site, tag the old image for the way back, then
   deploy, then look at the live page.

## 9. Keeping this file alive

When Niklas corrects something that will come up again, it goes in here the same day, with the date and his words, and into `check_post.py` if a script can see it.
Rules for one post only stay in that post's README.
