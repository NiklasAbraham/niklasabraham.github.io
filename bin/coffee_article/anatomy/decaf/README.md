# decaf — supercritical-CO2 decaffeination plant (anatomy figure)

A bench model of the Zosel process (Maxwell House / HAG, plants like CR3 in Bremen): a tall, thick-walled,
insulated extractor with a bolted closure (body flange, head flange, 16 stud nuts, domed head, relief valve,
pressure gauge, thermometer, manway), cut open to show the bed of moist green beans and the wall in section
(cladding, mineral wool, steel); a washing (absorption) column cut open to show its random packing, with water
trickling down and CO2 rising; a circulation compressor with its motor on a skid; a shell-and-tube heat exchanger
on saddles; valves with handwheels; and a small caffeine-water tank with a sight glass in front. The CO2 loop is
extractor top -> washer bottom -> washer top -> compressor -> heat exchanger -> extractor bottom. Fresh water enters
the washer near the top; caffeine water leaves at the bottom for the tank, and from there (blind flange) for sale
to drink and pharma makers.

Interaction: drag across the figure (or ← → in quarter hours, PgUp/PgDn in hours, Home/End) to scrub one 11 h
batch on the hour rule along the plate's front edge. Idle, it tours the batch in about 24 s and starts again.
The gauge needle follows pressure, the CO2 dots run at loop speed (slow while pressurising and letting down),
the beans fade from green (#8a9a5b) toward green-beige with the fraction removed, and the caffeine water rises in
the tank's sight glass (level schematic). Readout: hours, bar, °C, CO2 density, caffeine %, % removed.

Output: `assets/coffee-article/anatomy/decaf-light.html` (light only, standalone, no requests, posts
`{ cfFig: "decaf", h }` from `document.body`).

## Files

| File | What it is |
|---|---|
| `model.mjs` | The truth: critical point, operating point, NIST density table, caffeine start and EU limit, batch phases, first-order rate, `stateAt(t, C)` (shipped to the page as source), readout and caption. |
| `build.mjs` | Geometry (anatomy kit: `iso-kit`, `lathe`, `tube`, `audit`), bean bed and packing, page. `--audit` runs the geometry audit; `--fig="…"` sets the card label (default "Zosel process"). |
| `style.css` | Page and SVG styles (site palette: green bean, CO2 grey, water blue, roast tan for caffeine water). |
| `live.js` | Scrub, keys, idle tour, gauge needle, bean tint, tank level, flow dots, offscreen pause, reduced motion (one still at 5 h), height `postMessage`. |
| `shots/` | Desktop, phone, start/end, reduced motion, close-ups, line-end rings. |

## Numbers and where they come from

| Quantity | Value | Source (status) |
|---|---|---|
| CO2 critical point | 31.0 °C, 73.8 bar | Span & Wagner 1996, J. Phys. Chem. Ref. Data 25, 1509; NIST WebBook (primary) |
| Operating point | 250 bar, 80 °C | typical, inside the 120–300 bar / 60–100 °C range used for coffee (Zosel US 3,806,619; Peker et al. 1992 ran 50–100 °C, 138–310 bar) |
| CO2 density | 0.686 g/cm³ at 250 bar, 80 °C; table 0–300 bar on the 80 °C isotherm, linear interpolation | NIST WebBook (Span–Wagner EOS), pulled 11 Dec 2026 (primary) |
| Caffeine, green arabica | 1.2 % of dry matter | typical (robusta ~2.2 %) |
| Limit, decaf roasted coffee | ≤ 0.1 % caffeine in dry matter (≤ 0.3 % for decaf instant / extract) | member-state coffee rules (DE: Kaffeeverordnung, Anlage 1); Directive 1999/4/EC for extracts |
| Bean moisture before extraction | about 40 % (30–50 %) | Zosel patent; Peker et al. 1992 (typical) |
| Batch | pressurise 0.5 h, extract 10 h, let down 0.5 h = 11 h | typical batch 8–12 h (illustrative) |
| Rate | first order, k = ln 50 / 10 h = 0.391 /h, so 98 % is removed after 10 h of extraction | **illustrative, fitted to typical batch times**; first-order form after Peker et al. 1992, AIChE J. 38(5) 761–770 |
| Passes 0.1 % | after 6.9 h (6.4 h of extraction) | from the rate above |

Schematic choices (not data): proportions, the drawn wall thickness, bean size, packing, the tank level (it
follows the fraction removed), temperature held at 80 °C through the pressure ramps (in a real plant compression
heats and let-down cools), density along the same isotherm during the ramps.

## Checks (11 Dec 2026)

- `node build.mjs --audit`: `audit passed` (15 tubes, 167 solids, 169 items; 145 named parts).
- `lines.mjs`: `line ends: 0` at 760 px and 390 px.
- Console clean on desktop, phone, reduced motion; no sideways scroll.
