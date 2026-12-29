# seasnow: sea-effect snow from Siberia to Honshu (29 Dec 2026)

Files: `machines/seasnow.mjs`, `machines/seasnow.live.js` (weather and model `cross()`), `machines/seasnow.layers.json`. Install: copy `out/seasnow/fragment.html` to `assets/ski-article/iso/seasnow.html`, poster with `posters.py seasnow`.

## Model
One mixed layer crosses 800 km of sea at 12 m/s. Bulk fluxes with an exchange coefficient of 1.1e-3, growth into air of 5 K/km (encroachment with a factor of 1.4), a fifth of the vapour returns as showers over the sea, lifting over a ridge of 1,900 m, 60 % of the condensed water falls within 60 km, density of new snow 65 to 170 kg/m³ by temperature.

## Numbers and sources
- Heat given up by the sea: ship measurement of 266 + 173 W/m² in the outbreak of 25 to 27 January 2000 (Dorman et al., Oceanography 19(3), 2006). The coefficient was set so that a very cold day comes out near this.
- Cloud tops nearly 6 km in the strongest convergence zone (Murakami 2019, cited in Steenburgh & Nakai, BAMS 2020); a ship found 3.5 km in January 2022 in the convergence zone and about half outside it (Scientific Reports, Dec 2022). The model gives about 3 km, too much for an ordinary day; the text says so.
- Evaporation: 5.6 mm a day as the mean of winter 1954/55 (Manabe 1958); model 5 to 8 mm.
- Snowfall for the check of the size: Tsunan 13.0 m and Hijiori 14.7 m in an average winter (JMA normals 1991 to 2020).

## Assumed
Mountains invented, depth of the sea not to scale, heights times 45. Streets begin at a difference of 13 K between sea and air at 1.5 km, the criterion of West et al. 2019, see `95_world_raw.md` C. No convergence zones, no change of wind.
