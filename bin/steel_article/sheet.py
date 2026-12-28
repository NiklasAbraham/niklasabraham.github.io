"""Contact sheet of article pictures: python3 sheet.py <out name> <media names without .webp> -> shots/<out>.png"""
import sys; from PIL import Image; from pathlib import Path
M = Path(__file__).resolve().parents[2] / "assets/steel-article/media"; O = Path.home() / "code/NiklasOS/040_desk/shots"; W = 1000; cols, h = [[], []], [0, 0]
for n in sys.argv[2:]:
    i = Image.open(M / f"{n}.webp").convert("RGB"); i = i.resize((W, int(i.height * W / i.width))); k = h.index(min(h)); cols[k].append((h[k], i)); h[k] += i.height + 20
s = Image.new("RGB", (2 * W + 20, max(h)), "#ddd"); [s.paste(i, (k * (W + 20), y)) for k, c in enumerate(cols) for y, i in c]; s.save(O / f"{sys.argv[1]}.png"); print(s.size)
