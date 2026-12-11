# Anatomy drawings for the coffee long read (11 Dec 2026) — shared brief

The post: `_posts/2026-12-11-coffee.md` on Niklas Abraham's Jekyll blog (`~/code/niklasabraham.github.io`, read its
CLAUDE.md first). One long read about coffee from seed to cup: plant, history, trade, processing, chemistry, caffeine,
roasting, brewing, decaf. You build ONE isometric drawing with the `anatomy` skill (read
`~/.claude/skills/anatomy/SKILL.md` and its references before starting; open the closest example).

Size: **Figure** (40–80 parts, one mechanism; at most one WebGL layer, optional). Have a working page within ~40 min,
then deepen. Finish within ~90 minutes total.

Mechanics (same as the oil post's drawings, see `bin/oil_article/anatomy/column/` as a model of a finished light figure):
- Work in `bin/coffee_article/anatomy/<name>/` with `build.mjs`, `model.mjs` (pure; every constant with its source in a
  comment), `README.md`, `shots/` (shots may be gitignored; keep them small).
- Output exactly one page: `assets/coffee-article/anatomy/<name>-light.html`. Light theme only, page background white,
  card `#fbfbfa`. Copy the `<style id="oil-site-light">` variable block from
  `assets/oil-article/anatomy/refinery-light.html` (the lines after `</style><style id="oil-site-light">`) into the page
  (rename the id to `cf-site-light`) so tones match the site.
- Embedded in an `<iframe>` at the post's text width (~720 px desktop, ~350–390 px phone): body margin 0, card fills the
  width, no scrollbars. Post the height from the body, exactly like this (never documentElement.scrollHeight):
  `const post = () => parent.postMessage({ cfFig: "<name>", h: Math.ceil(document.body.getBoundingClientRect().height) }, "*"); addEventListener("load", post); addEventListener("resize", post); post();`
- No external requests (privacy policy: no CDNs, no web fonts; system/kit fonts only). Everything inline.
- Site palette for colour that carries meaning: ink `#04204b`, blue `#0b4fc0`, warm `#b4552f`, teal `#138374`;
  coffee-specific: cherry red `#b3261e`, green bean `#8a9a5b`, roast brown ramp `#c8a165 → #8b5a2b → #4a2c17 → #241510`,
  water `#0b4fc0` at low opacity, CO2 `#8a93a6`. Everything else in the kit's neutral greys. No dark sheets, no condensed
  display fonts, no title blocks, no slide look. Labels: system sans, sentence case, short.
- The readout's numbers come from `model.mjs`. Be physically honest; where a value is a typical/representative one,
  say "typical" in the README and caption.
- Must read at 720 px and at 390 px. Check headless with the skill's `scripts/capture.mjs` (desktop + 390 px) and read
  the PNGs. Run the audit / line check if the figure has pipes or round parts.
- Local compute: this machine is shared; run one headless Chrome at a time, no process pools.
- Do NOT edit any other blog file (post, includes, sass, other drawings) and do not commit. The main session embeds it
  with `{% include cf-anat.html name="<name>" %}`.
- Finish with: output path, part count, what the interaction does, check results, and a proposed caption (2 sentences,
  plain, with the key numbers).
