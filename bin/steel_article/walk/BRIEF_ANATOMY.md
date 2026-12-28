# Two more attempts, in the style of the anatomy skill (27 December 2026)

Niklas saw the five run-throughs (`VERDICT.md`; the drawn section C won and is live) and asked: "can you try one or two more, like in this anatomy skill".
Read `~/.claude/skills/anatomy/SKILL.md` first and follow it, then the references it names for what you build (`craft.md` and `kit.md` before designing,
`motion.md`, `verify.md`; `webgl.md` only if you use a shader). Open the closest shipped example before you start.

**Where it goes.** The long read "How steel is made" (https://niklas-abraham.de/blog/2026/steel/, text in `bin/steel_article/prose/`). Readers are curious
people without a technical background. The page is light and calm: ink #04204b, blue #0b4fc0, warm #b4552f, teal #138374, column about 780 px wide, phones 390 px.
Niklas reads it in Safari.

**The look.** The skill's light theme: white paper, thin precise lines, many small true parts, four-tone shading. One thing has colour: hot metal, by its
temperature (pale yellow-white at 1,500 °C and more, orange about 1,100 °C, dull red about 700 °C, grey when cold). Define the ramp once, as tokens, and use it
for the readout as well. No other colour in the drawing. Build the light version first; the dark one is optional and comes last.

**What it has to beat.** Look at `~/code/NiklasOS/040_desk/shots/steel/run_sheet.jpg` (the winner C) and `walk_five.jpg` (all five). C explains every machine but is flat.
Yours should be an object one wants to touch, and still explain.

**Truth.** Every number shown must come from `bin/steel_article/notes/*.md` (each line names its source) or the prose, or from a source you opened yourself and
quote in your NOTES.md. A model is a small pure module (`model.mjs`) that drives both the motion and the readout, and the page says what it simplifies. Plain
words, short sentences, no em dashes, no invented numbers. Never state what you did not check.

**Deliver in your own folder only** (`walk/f_table/` or `walk/g_caster/`; touch nothing else, read anything):
- `build.mjs` → `index.html` (standalone, light, opens from disk, nothing loaded from the network), plus `fragment.html` or an exported `mount(el)` so it can later be
  placed in the post beside other figures: no global ids, no global CSS outside one root class, several figures per page possible
- it works with mouse, touch and keyboard, stops when off screen, stands still with `prefers-reduced-motion`, and fits 390 px (rearrange or crop, do not shrink labels
  below 11 px); on a phone the page must still scroll when a finger starts on the figure
- `shots/`: `desk.png` (1280), `phone.png` (390), `sheet.png` (12 or more moments of the motion), `close.png` (4 times, the densest region)
- `NOTES.md`: object and idea in three lines, the numbers with their source line, checks run with their printed result, what is missing or simplified

**Time.** 90 minutes at most; run `date` at the start and at each step. A first page that opens and shows the whole object, coarse, within 25 minutes, with
`shots/first.png`. From then on it must always open. When time is up, stop and report honestly what is unfinished. The skill's audits (`--audit`, `lines.mjs`) should end at zero;
if a few items are left at the end, list them, never silence them.

**Machine.** 8 cores shared with others. Run every browser, capture, audit or long node job through `bin/steel_article/walk/capped.sh <command …>` (it queues and caps),
one at a time, no process pools, no background loops. Browser: `CHROME_PATH=~/.cache/ms-playwright/chromium-1228/chrome-linux64/chrome`. No GPU server, no installs, no git commands,
no `pkill`. Test servers only on ports 4051 (F) and 4052 (G); stop yours at the end. Do not start further agents. If a command is refused, do not work around it: go on without it and say so.
