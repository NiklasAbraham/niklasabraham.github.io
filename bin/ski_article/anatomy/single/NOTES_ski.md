# ski: "A ski, taken apart" (29 Dec 2026)

Files: machines/ski.mjs, ski.live.js, ski.layers.json. 1 unit = 1 cm for the whole ski. Enlarged piece: width and length x 6, thickness x 12.

## Numbers -> source (notes = bin/ski_article/notes/70_ski.md)
- Stiffness: `bendEI` of assets/js/ski-phys-core.js. Moduli and densities: notes, section B, table "Material properties": base 0.9 GPa, steel 209, Titanal 72, glass 25, ash 12.3, poplar 10.9, ABS 2.5.
- Race ski 193 cm, waist 65 mm: FIS men's giant slalom, notes section E. Tip 98 and tail 79 mm: worked out from radius 30 m, not one ski.
- All-round 172 cm, 120/86/110: outline of the Völkl Revolt 86, notes/data/ski_geometry.csv (listed 1,780 g; model below).
- Touring 172 cm, 120/85.5/108: Atomic Backland 86 UL, about 970 g, core poplar and caruba, carbon and glass laminate (shop pages found by search, 29 Dec 2026, not in the notes; the pages themselves were not opened).
- Titanal sheets 0.3 to 1.2 mm are made (notes, AMAG); 0.5 mm chosen. Base 1.30 to 1.40 mm: notes, Waelzholz profiles.
- Layer order: notes, Faction lay-up.

## Assumed
- Cap ski outline 170 cm, 120/72/102. All wood, laminate, topsheet and rubber thicknesses, sidewall widths, edge 2 x 2 mm, camber, rocker, binding plate.
- Carbon laminate 90 GPa (the notes give 209 GPa for pure unidirectional reinforcement; a layer with glass and cross threads is lower). Light core 370 kg/m3, 7.6 GPa = mean of poplar and paulownia; topsheet 1.6 GPa, rubber.
- Weight is calculated from the layers without glue, screws and plate.
- "Race sandwich with metal: calm at speed" and the like in the part words are common trade descriptions.

## Audit
Left: `loose ski.piece` (the piece stands 0.4 units over its stand on purpose) and one item without shape (lines on the plate).
