# d_footage: the run through the works in real film and photographs

How it is made: `tools/spec.py` lists stations, sources, licences, excerpts, crops and label positions; `tools/build.py` cuts them with ffmpeg and PIL
into `media/` (H.264 1280x720, posters, photos) and writes `data.js` and `credits.json`. `index.html` + `player.js` + `player.css` are the card (plain
files, works from file://). The plan of the works is my own SVG, drawn in `player.js`.
Rebuild (originals in `cache/dl/`, URLs in credits.json): `../capped.sh $PWD/tools/runbuild.sh --force`; film `../capped.sh $PWD/tools/film.sh`;
checks `../capped.sh node $PWD/tools/shot.mjs review|ui`; contact sheet `python3 -I tools/sheet_png.py`.
Sizes: page with all 23 pictures and clips about 11.7 MB; the first picture is a poster under 50 KB, clips load one station ahead. run.mp4 85.5 s, 10 MB.
Licences: each item in credits.json and under the picture (public domain, CC0, CC BY 3.0, CC BY-SA 3.0, 3.0 DE, 3.0 NL, 4.0). The BY-SA crops and
excerpts stay under their BY-SA licence. PD status of the 1931 and 1936 films rests on the archive.org item pages. A before-publishing check of
each file page is advisable, above all Torpedopfanne.jpg (author and date of a plant photograph) and the Uddeholm drawing.

Weaknesses:
- It is a slideshow with a map, not a journey: nothing connects one picture to the next except the plan.
- Looks jump: 1930s black and white, 1967, modern colour; five countries and many plants, so it is no single works.
- Moving film is old or small except the 2007 tap and the 2011 ladle. Stations 2, 3, 6, 9 have photographs only.
- Station 8 shows a ladle being filled in an electric steel shop and a drawing, not a ladle furnace or degasser. Station 7 has one modern still;
  its film is a 1931 Bessemer blow (another process, said so on the card) and is murky. No scrap charging, no lance.
- No cut-open blast furnace, no modern stockyard, no water curtains on the run-out table. Film from 320x240 to 640x480 originals is soft at 1280.
- Facts in captions are from the brief; the "today" lines are mine and need a source check. Label positions are fixed, checked on one frame each.
- Commons throttled the search, so better material may exist. Phone use was tested in emulated Chromium only, not Safari.
