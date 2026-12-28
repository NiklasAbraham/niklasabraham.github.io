# c_drawing: a steelworks as one long drawn section
- **What:** one continuous elevation section, 1.93 km long, harbour to coil wagon, drawn entirely in code (canvas 2D). No images, no libraries, no fonts, no network.
- **Why a straight section, not isometric:** the reader travels left to right with the material. In a section the cut faces, the process and the pipes lie in the plane of travel, nothing hides the next unit, and one flow can be traced through all units.
- **Scale:** 1 unit = 1 px at zoom 1 = 10 cm. People 1.75 m, furnace tower 111 m, vessel 35 m, converter 11 m, stands on 5.8 m pitch. Not to scale: gaps between units (shortened),
  slab and strip thickness (slab about 2 times, 2 mm strip about 40 times), process times (sped up, the seven stands keep their true speed ratio).
- **Files:** `js/kit.js` machine parts, tones, textures, effects · `js/st_iron.js` ground, skyline, stations 1–3 · `js/st_furnace.js` 4–6 · `js/st_steel.js` 7–9 · `js/st_mill.js` 10–11 ·
  `js/flows.js` the five flows · `js/app.js` camera, tile cache, tour, controls · `works.css` frame styles copied from the site. No build step: edit and reload.
- **How it draws:** still parts are painted once into 512 px tiles per zoom level and layer (sky line ×2, hall interiors with their own parallax, main, cut walls); only moving parts in view are painted per
  frame. Every effect is a pure function of time, so any moment can be shown again.
- **Alone in the article:** `index.html?station=4&solo` or `data-station="4" data-solo` on the figure shows one unit without strip and tour. `?flow=gas` opens a flow.
- **Rebuild film and sheet:** `../capped.sh node $PWD/film.mjs 10 88` · `../capped.sh node $PWD/shot.mjs s s1.0@2.6 s2.1@6 s3.1@5 s4.1@5 s5.0@4 s6.0@9 s7.0@7.1 s8.0@5 s9.0@5 s10.2@7 s11.0@6 f:gas/x9300,-440,3300@3`, then ImageMagick `montage`. Speed test: `perf.mjs`.
- **Sizes:** JS 217 KB, page total under 0.25 MB (75 KB gzipped); `run.mp4` 11.8 MB (88 s, 1280×720, 10 fps, H.264); `sheet.png` 2.8 MB.
- **Licences:** everything drawn here, nothing third-party. Fonts are the system's Inter or sans-serif.
- **Weaknesses**
  1. Drawn from knowledge of the machines, not from photographs: Wikimedia Commons (429) and Openverse (403) refused the requests, one picture (an ignition hood) came through. Details should be checked against photographs before publishing.
  2. A section is flat. It explains better than it immerses; depth comes only from parallax, shading and glow.
  3. Simplified: the coke oven is shown twice (cut lengthwise, then from the coke side), the coil is wound without a coil car trip, the blower house stands closer to the furnace than usual.
  4. Speed was only measured in a software renderer (median 10 to 20 frames a second on 1.3 cores, slowest at the furnace); not tested on a real phone or in Safari.
  5. At the highest zoom some large faces are plain. The overview strip is tiny on a phone. An electric arc furnace is not included.
