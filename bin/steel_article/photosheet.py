"""Contact sheet of the scout's photographs: python3 photosheet.py <out> <first> <last> (index range in candidates.json)."""
import json, sys
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
H = Path(__file__).parent; P = H / "photos"
out, a, b = sys.argv[1], int(sys.argv[2]), int(sys.argv[3])
items = json.loads((P / "candidates.json").read_text())[a:b]
W, T, cols = 380, 285, 5; rows = -(-len(items) // cols)
sheet = Image.new("RGB", (W * cols, (T + 26) * rows), "white"); d = ImageDraw.Draw(sheet)
f = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf", 15)
for i, x in enumerate(items):
    im = Image.open(P / x["file"]); im.draft("RGB", (W * 2, T * 2)); im = im.convert("RGB"); im.thumbnail((W - 8, T - 4))
    X, Y = i % cols * W, i // cols * (T + 26)
    sheet.paste(im, (X + (W - im.width) // 2, Y)); d.text((X + 6, Y + T + 2), x["id"][:42], fill="black", font=f)
o = Path.home() / f"code/NiklasOS/040_desk/shots/{out}.png"; sheet.save(o); print(o, sheet.size)
