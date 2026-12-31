# glacier: a valley glacier cut open (29 Dec 2026)

Files: `machines/glacier.mjs`, `glacier.live.js`, `glacier.layers.json` (nine picture layers for Safari). Site copy: `out/glacier/fragment.html` -> `assets/ski-article/iso/glacier.html`, still by `posters.py glacier`.

**Scale.** One unit is 60 m along and across, 30 m in height (heights twice too large), lower edge 1,950 m, block 8.4 km long. The crevasse block in front has 0.9 m per unit, cracks 18 m deep in the drawing, a rope team for size.

**Readout.** Length, thickest ice, share of the area above the snow line and longest trip of a flake come from `steady()` in `glacier.mjs`, run at build time for snow lines from 2,800 to 3,100 m in steps of 25: flowline model, Glen's law with exponent 3, deformation 0.5e-24, sliding 1.6e-20, balance 0.7 m of ice per 100 m of height, at most 2 m of gain. Paths follow the stream function of the same state. Default 2,840 m: 6.1 km, 240 m, 57 %, 410 years.

**Sources.** Form of the model: Oerlemans; crack depth 25 to 30 m and pattern of cracks, ogives, moraines, moulin: section D of `notes/86a_glacier_physics.md`. **By hand:** side glacier, cracks, bands, moraines, stream, lake, snow edge by month, mountains. The glacier is invented.
