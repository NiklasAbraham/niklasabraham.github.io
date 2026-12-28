# e_generated: geometry first, then a generative model

**How it is made.** `src/stations.py` + `src/kit.py` build the eleven stations in Blender (metres, real proportions, one camera path each).
`src/render.py` renders a plain guide picture, then every pose of the path with exact depth. Qwen-Image-Edit 2511 turns the guide into a
photograph-like picture of the same machine (`src/prompts.py`), Wan 2.2 I2V adds fire, steam and flow to the fixed view, FILM doubles its
frame rate. `src/warp.py` puts each pixel back on the Blender geometry and moves the real camera through it, so labels, picture and
model agree in every frame. Where the video model got the process wrong, the still is kept (`STILL` in `warp.py`).

**Rebuild** (gpu133, `~/steel_walk_e`): `src/go.sh` starts one worker under the GPU lease, jobs are JSON files in `queue/`: `render.py still`,
`edit`, `render.py film`, `i2v`, `warp.py`; then `src/media.sh`, `src/run.py`, here `src/align.py` and `src/build.py page sheets`. Pictures in `cache/pic`.

**GPU time per station** (one RTX 3090): guide 3 s, picture 21 s per try (34 tries for 11 pictures), 162 poses with depth 55 s, video clip 150 s, camera move 25 s.

**Sizes.** Films 9.6 MB, model views 2.0 MB, posters 1.0 MB, run.mp4 9.3 MB (66 s, not loaded by the page). First picture 73 KB. Only the current and the next station are loaded.

**Licences.** Qwen-Image-Edit 2511, its Lightning LoRA, Wan 2.2, its lightx2v LoRA and FILM: Apache-2.0. No photographs, no third-party material in the pictures.

**Weaknesses.**
- No reference photographs could be loaded (Wikimedia refused), so the machines are modelled from knowledge and simplified; an engineer should check them.
- Stations 1, 4, 6, 8 and 11 are stills with a true camera move, nothing else moves in them. Clips for 8 (lid lifted off, steel spilling) and 11 (strip got hotter towards the coiler) were rejected; 1, 4, 6 never got one.
- In 2, 3, 5, 7 and 9 parts of the picture are frozen for the same reason (iron overflowing, coke beside the car, invented people, water turning into metal).
- What the first camera could not see is filled in: thin beams leave faint double edges late in the moves of 1, 4, 6 and 8 (railings). Orange smoke behind the furnace in 5 and a third worker in 7 are the model's own.
- Only the text covers: quenching, oxygen blow and tapping of the converter, vacuum. The blast furnace opens only in the model view.
- Sinter looks like loose lumps, and the numbers in the captions come from the brief.
