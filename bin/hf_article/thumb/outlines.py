#!/usr/bin/env python3
"""logo.svg (the drawing huggingface.co uses) as polygons for logo3d.py -> raw/logo.json: [[colour, [ring, ...]], ...] in drawing order,
centre of the face at 0, z up, 1 unit = 10 units of the svg."""
import json, pathlib, re
from fontTools.pens.recordingPen import RecordingPen
from fontTools.svgLib.path import parse_path
HERE = pathlib.Path(__file__).resolve().parent; N = 14
out = []
for m in re.finditer(r"<path\b([\s\S]*?)/>", (HERE / "logo.svg").read_text()):
    pen = RecordingPen(); parse_path(re.search(r'\sd="([^"]+)"', m.group(1)).group(1), pen); rings, cur = [], []
    for op, p in pen.value:
        if op == "moveTo": cur = [p[0]]
        elif op == "lineTo": cur.append(p[0])
        elif op == "curveTo":
            a, (b, c, d) = cur[-1], p
            for t in (i / N for i in range(1, N + 1)): cur.append(tuple((1 - t) ** 3 * a[k] + 3 * (1 - t) ** 2 * t * b[k] + 3 * (1 - t) * t * t * c[k] + t ** 3 * d[k] for k in (0, 1)))
        elif op in ("closePath", "endPath"): rings.append([(round((x - 47.21) * .1, 4), round((41.75 - y) * .1, 4)) for x, y in cur])
    out.append([re.search(r'fill="(#\w+)"', m.group(1)).group(1), rings])
(HERE / "raw").mkdir(exist_ok=True); (HERE / "raw/logo.json").write_text(json.dumps(out))
