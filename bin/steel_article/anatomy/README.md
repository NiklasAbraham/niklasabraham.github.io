# All moving figures of the steel article in one style (27/28 December 2026)

Live since 28 December 2026, 07:43, on Niklas's word. After a change here: `page/golive.py apply` (copies machines, charts and texts into the site), `python3 assemble.py --publish`, site build; count up `V` in `page/steel-figs.js` when a machine changed. To go back: Docker image `niklasabrahamgithubio-site:before-steel3`, sources in `~/code/_backups/steel_before_anatomy_2026-12-28.tgz`.

| What | Where | How |
|---|---|---|
| Rules of the style: camera, line, inks, heat, frame | `HOUSE.md`, `house.mjs`, `steel-anatomy.css` | shared by everything |
| Seven machines: furnace, coke, converter, arc, ladle, mill, hydrogen | `single/machines/<name>.mjs` (drawing), `<name>.live.js` (model, words), `NOTES_<name>.md` (sources) | `node single/build.mjs <name>` writes `single/out/<name>/` |
| Pictures on top of each other, so that Safari repaints only what moves | `single/machines/<name>.layers.json` | `node single/layers.mjs <name>` measures and rebuilds; run it again when parts are added or removed |
| The works on a table | `../walk/f_table/` | `node build.mjs` there |
| Casting machine | `../walk/g_caster/` | `node build.mjs` there |
| Six charts: phase, quench, copper, cost, race, flow | `charts/steel-charts.js` | no build |
| In the page | `page/texts.py` (titles, captions, changed sentences), `page/st-iso.html`, `page/steel-figs.js`, `page/figure_tools_patch.py` (download button) | `page/preview.sh 4014`, then `page/posters.py` and the preview again |

Checked: words and numbers in `../notes/180_check_anatomy.md`. No `array.entries()` in code that runs with every picture: it made WebKit crash after about 120 pictures.
