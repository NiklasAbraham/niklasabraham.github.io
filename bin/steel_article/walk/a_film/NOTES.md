# a_film: a path-traced run through a steelworks

- **Film:** `run.mp4`, 76 s, 1280×720, 24 fps, H.264, no sound. One camera spline without a cut, 11 stations, modelled in metres in Python for
  Blender 4.2 (`film/lib.py` parts and materials, `st_a.py` stations 1–4, `st_b.py` stations 5–11, `film.py` camera, light, render loop).
- **Render:** Cycles/OptiX on one RTX 3090 (gpu133), 16 samples and denoiser, AgX, motion blur, about 1.2 s a frame. Colour table
  `film/grade.cube` (AgX turns glowing metal salmon; the table brings the orange back).
- **Rebuild:** `film/run.sh final --res 1280x720 --samples 16 --thr .06 --novol --passes --skip` (even frames first, then odd), then on gpu133
  `python3 film/assemble.py ~/steel_a_film/final ~/steel_a_film/run.mp4 25`. `python3 labels.py` writes `labels.js` (3D points projected through the
  same camera, so labels follow the machines). `../capped.sh node shot.mjs` tests the page at 1280 and 390 px.
- **One unit alone:** `data-station="7"` on the figure (or `index.html?station=7`) loops that station; `film.py --build 7 --list 1025 --res 1600x900
  --samples 128` renders a still of it. Every unit is its own function and collection.
- **Page:** `index.html` (own script, no library, no outside request), `labels.js`, `poster.jpg`. Loads the film only when it is near or used.
- **Licences:** everything here was made for this article; nothing third-party.
SIZES
## Weaknesses
- No photographs could be loaded (Wikimedia answered 429 all along), so the machines are modelled from knowledge and need one check against photos.
- The camera runs fast (up to 25 m/s between stations); a stop shows some motion blur. "Stop at every station" is there for reading.
- Seven units at one frozen moment each: the coke cake, the ladle pour and the tapping loop, they do not start and end.
- Floors and far walls are the plainest surfaces; steam has some grain; ground outside the plant is bare.
- The distances between units and the length of the stockyard, mill and run-out table are compressed.
