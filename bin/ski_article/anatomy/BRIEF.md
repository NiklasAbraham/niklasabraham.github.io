# Drawn machines of the skiing long read: brief for the builders (29 December 2026)

Niklas wants a long read on skiing (mountains, ski areas, snow, money, climate, the ski itself) in the look of his steel post, whose machines he called "awesome": isometric,
white parts, fine navy-grey lines, dense true detail, cut open where the interesting thing happens. The steel machines are your measure. Look first at the pictures
`../../steel_article/anatomy/single/shots/furnace_desk.png`, `coke_desk.png`, `mill_desk.png` (same folder, also `*_phone.png`), then read:

1. `../../steel_article/anatomy/single/NOTES.md` ("Adding the next machine") and one finished pair there: `machines/converter.mjs` + `converter.live.js` or `mill.*`
2. `HOUSE.md`, `house.mjs` here (binding style); `single/bench.mjs` (the parts you build with), `single/geo.mjs`, `single/live.js`
3. `~/.claude/skills/anatomy/SKILL.md`, and `references/craft.md`, `references/motion.md` there where you need them

The kit has been copied to `bin/ski_article/anatomy/single/` and works the same way: `node single/build.mjs <name>` → `single/out/<name>/index.html` + `fragment.html`;
`single/shots.sh <name> desk|phone`; `single/layers.mjs <name>` at the very end (separates still and moving parts for Safari). The physics module is `assets/js/ski-phys-core.js` (USES).

**Your files only.** `single/machines/<name>.mjs`, `<name>.live.js`, `single/out/<name>/`, `single/shots/<name>_*`, `single/NOTES_<name>.md`. The shared files are used by several
builders at once: do not change them; what they lack goes into your own machine file.

**Look.** It has to read at 780 px (article column) and at 390 px (phone: use VIEW.phone or `pan`; never a stamp). One base plate with ruler and people 1.75 m tall (for a landscape: model the
ground as a solid block with cut faces on the same plate style, scale stated). Tones: navy-grey only. Colour means temperature and nothing else (`heat()`): almost everything here is cold,
so almost everything is white, grey and navy. Water, air and electricity are ink tints and moving dashes. Snow is white with fine stipple, distinguished from ground by hatching.

**Readout.** At most four or five numbers in the large row, one plain-English sentence that changes with the state, the name of a part on hover, tap or focus. No em dashes. Short words. No title in the figure.

**Truth.** Numbers come from `bin/ski_article/notes/*.md` (researchers are writing them right now, they fill up in the next 30 minutes; look again after building the shapes) or from
`ski-phys-core.js`. Until a number is there, use none or a clearly marked assumption, and check again before you finish. Never claim what you cannot point to; say in CAPTION what is
simplified or not to scale. List number → source line in NOTES_<name>.md, and what you assumed.

**Checks before you report.** Look at your own pictures with Read at desk and phone width, several moments of the motion, and improve what looks crude: be your own hard judge against the steel
machines, twice at least. Console clean; `--audit` read; reduced motion shows a good still; keyboard names the parts; button toggles work twice; fragment under 450 KB. No `array.entries()` in per-frame code (crashes WebKit).

**Machine is shared** (8 cores, other users). Everything that starts a browser goes through `capped.sh` (shots.sh does that; two slots, others queue). A single command ends within a minute.
**Rules.** No git, no installs, no servers, no further agents, nothing outside your files. Run `date` at the start; a page that opens within 25 minutes; at 80 minutes stop and report honestly.
Report in under 200 words: path, what works, sizes, checks as printed, what is missing or assumed.
