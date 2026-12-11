# wetmill — a small farm wet mill for washed coffee (anatomy figure)

One batch of 100 kg ripe cherries through a washed-process wet mill, as a bench model on a concrete pad: a siphon
tank where ripe cherries sink and floaters are skimmed down a chute into a basket; a duct to a hand-cranked disc
pulper whose skin chute drops pulp onto a heap; a trough into a tiled two-compartment fermentation tank with a pH
gauge (probe in the batch, teal band at pH 4.0–4.5); a sluice into a washing channel with grading boards; a raised
African drying bed (mesh on a frame, the parchment layer raked into furrows); a strip-chart recorder that draws the
drying curve; a jute sack for the dry mill. A cut-open cherry on a specimen pin (enlarged, the lit part) shows
skin (exocarp), pulp (mesocarp), mucilage, parchment, silver skin and two seeds with their flat faces together.

Size tier: Figure (103 solids, about 890 paths). Light only: `assets/coffee-article/anatomy/wetmill-light.html`.

## Files

| File | What it is |
|---|---|
| `model.mjs` | The truth: mass balance, schedule, fermentation pH and mucilage curves, the sun-weighted exponential drying model, `state(t)` and the 0.25 h table the page reads. `node model.mjs` prints a check. |
| `build.mjs` | Geometry (anatomy kit: `iso-kit`, `lathe`), card, styles (site light block `cf-site-light`), page. |
| `live.js` | Scrub/idle tour (slider position → clock hour, each stage gets its own share), live parts (cherries, floaters, beans, tank level, colour and CO2 bubbles, pH needle, channel beans, bed layer colour, recorder curve and pen, sack), readout, pointer and keys, offscreen pause, reduced motion, height `postMessage` (`cfFig: "wetmill"`). |
| `shots/` | Headless checks: `desk720`, `phone390`, `still` (reduced motion), `s0`–`s5` (one per stage), `z-*` close-ups, `lines.png`. |

Build: `node build.mjs`. Line ends: `node ~/.claude/skills/anatomy/scripts/lines.mjs ../../../../assets/coffee-article/anatomy/wetmill-light.html`.
Stages: `node ~/.claude/skills/anatomy/scripts/drive.mjs <page> --actions shots/steps.json --width 760`.

## Numbers (all typical, not one farm's measurements)

| Quantity | Value in the model | Source |
|---|---|---|
| Ripe cherry moisture | 65 % (typical 60–70) | Wintgens (ed.), *Coffee: Growing, Processing, Sustainable Production*, Wiley-VCH 2009 |
| Floaters | 2–10 % of delivered cherry, skimmed and not counted in the 100 kg | Wintgens |
| Skin + pulp removed by pulping | 43 kg of 100 (40–45 % of fresh cherry) | Wintgens |
| Fermentation | 36 h (typical 12–48 h); pH logistic from 5.8 to 4.2, fastest fall around 15 h | Wintgens; de Melo Pereira et al. 2019, *Food Chemistry* 272: 441–452; Avallone et al. 2001, *Curr. Microbiol.* 42: 252–256 (pH ~5.5–6 → ~4–4.5) |
| Mucilage drained in fermentation / washed off | 11 kg / 6 kg (the model's split, chosen to close the balance) | consistent with Wintgens' wet-parchment figure |
| Washed wet parchment | 40 kg at 55 % moisture → 18.0 kg dry matter | Wintgens |
| Drying | m = 9 + (55 − 9)·e^(−k·τ), τ = sun-weighted hours (sin of the sun's height 06–18 h, covered at night), k calibrated so 11 % is reached on day 12, 13:00 (9.2 days on the bed; typical 8–12) | exponential thin-layer drying; Wintgens for the 8–12 days; equilibrium 9 % is a typical sunny-weather value |
| Target moisture | 11 % (SCA accepts 9–13, target 10–12) | SCA green grading |
| Dry parchment | 18.0 / (1 − 0.11) = 20.2 kg | model |
| Green after hulling | 20.2 × 0.83 = 16.8 kg; 100 / 16.8 = 5.96 kg cherry per kg green | Wintgens (hull ~17–20 %); ICO rule of thumb 5–6 : 1 |

Schematic choices (not data): the schedule (cherries in at 16:00 on day 1, pulping 16:30–18:00, washing 06:00–08:00
on day 3, onto the bed at 08:00), the slider shares per stage, the cherry's layer proportions, sizes (one unit is
about 5 cm; the cherry is enlarged about 20×).

## Checks (11 Dec 2026)

- `lines.mjs`: `line ends: 0` at rest and in every stage (pulping, fermentation, washing, drying, bagged), 720 and 390 px.
- Console clean at 720, 390 and reduced motion; no horizontal scroll. Posted height ≈ 590 px at 720, ≈ 560 at 390.
- Geometry audit (`kit/audit.mjs`) not wired: the figure has no pipes or cables and the painter's order is a fixed
  back-to-front list, checked by eye in the `z-*` close-ups.
