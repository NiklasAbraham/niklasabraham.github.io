# one sheet of the chart pictures: sheet.py <width> <columns>
import sys
from pathlib import Path
from PIL import Image
S = Path(__file__).parent / 'shots'; w = sys.argv[1]; n = int(sys.argv[2])
im = [Image.open(S / f'{k}_{w}.png').convert('RGB') for k in ('phase', 'quench', 'flow', 'copper', 'race', 'cost')]
cols = [[] for _ in range(n)]; hs = [0] * n
for i in im: c = hs.index(min(hs)); cols[c].append(i); hs[c] += i.height + 30
W = max(i.width for i in im); o = Image.new('RGB', (n * W + (n + 1) * 30, max(hs) + 30), '#eef0f3')
for c, l in enumerate(cols):
    y = 30
    for i in l: o.paste(i, (30 + c * (W + 30), y)); y += i.height + 30
o.save(S / f'sheet_{w}.png'); print(o.size)
