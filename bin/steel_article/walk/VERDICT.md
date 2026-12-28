# Which run-through goes into the article

Five builders, one brief (`BRIEF.md`), the same eleven stations. Compared at equal size per station (`compare/rows_*.jpg`), 24 even frames per film
(`compare/strips/`), and against real photographs (`compare/vs_*.jpg`). Film A is judged on its 76 s preview and its full-size frames, because its
builder was stopped by a permission prompt.

## My scores, written down before I read the second judge (27 December 2026)

| | run-through | machines right | understand the inside | picture | controls, phone | fits the page | sum |
|---|---|---|---|---|---|---|---|
| A film, path traced | 9 | 7 | 5 | 7 | 5 | 5 | 38 |
| B real time, 3D | 8 | 6 | 8 | 6 | 8 | 6 | 42 |
| C drawn section | 7 | 8 | 10 | 9 | 8 | 9 | 51 |
| D real film and photographs | 3 | 9 | 4 | 4 | 6 | 6 | 32 |
| E generated pictures on geometry | 6 | 6 | 4 | 8 | 6 | 6 | 36 |

- **A** carries the reader best: one camera, no cut. But it is dark, blurred at most stops, and only the furnace and one converter are open.
- **B** lets the reader look around and cut machines open. Errors against the photographs: a whole row of oven doors glows (in the photograph one narrow
  slot glows and every door is dark), the ends of the backup rolls glow in the mill, rust everywhere.
- **C** has no weak station, shows the inside of every machine with labels, and keeps the way through the works visible all the time. It is flat.
- **D** is the only one that is real, and it is a slideshow over eighty years and five countries. Its pictures are more use beside the text.
- **E** has the best single pictures, but most of them stand still, and nothing is cut open.

## The second judge, blind (27 December 2026)

A Sonnet agent that saw only the picture sheets in `compare/blind/` under neutral letters, with no scores and no names. Five criteria, 50 points.

| | run-through | machines | understanding | picture | fits the page | sum |
|---|---|---|---|---|---|---|
| C drawn section | 8 | 7 | 9 | 8 | 9 | **41** |
| B real time, 3D | 8 | 7 | 8 | 7 | 5 | 35 |
| D real film and photographs | 6 | 8 | 5 | 4 | 8 | 31 |
| A film, path traced | 6 | 5 | 4 | 5 | 3 | 23 |
| E generated pictures on geometry | 3 | 4 | 2 | 7 | 3 | 19 |

It was sure that C and B beat the rest and moderately sure of C over B: a reader who wants the feeling of travelling might prefer B. It could not judge
motion, steering or phones. A first judge, meant to use the pages in a browser, was stopped by a permission prompt and never reported.

## Decision: C, the drawn section

Both rankings put C first and B second; they differ below that (A third for me, D third for the judge). Limits: both judges are Claude models, and A was
judged on a 76 s preview because its final render was never finished.

What was changed or borrowed afterwards:

- the single machines (`solo`) replace the old Blender stills in the text; an arc furnace and a hydrogen route were drawn in the same style
- station 6 now shows the torpedo wagon itself, cut open, in a train that rolls off (the judge's complaint)
- a full-window view, for the size and pull that B has
- three short clips of real film from D stand beside the text (`clips.py`)
- 24 wordings in the drawing were corrected after a fact check (`notes/170_check_drawing.md`)
