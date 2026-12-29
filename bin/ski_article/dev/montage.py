"""Tiles of walk.mjs side by side -> shots/skipost/m_<width>_NN.png"""
from PIL import Image; from pathlib import Path
o = Path.home() / ('code/NiklasOS/040_desk/shots/'+__import__('os').environ.get('SHOTS','skipost'))
for W, k, s in ((1280, 3, .6), (390, 7, .65)):
    fs = sorted(o.glob(f'walk_{W}_*.png'))
    for n in range(0, len(fs), k):
        g = [Image.open(f).convert('RGB') for f in fs[n:n + k]]; w, h = g[0].size; x0 = 150 if W > 1000 else 0; w2 = w - 2 * x0
        m = Image.new('RGB', (int(w2 * k * s), int(h * s)), 'white')
        for j, x in enumerate(g): m.paste(x.crop((x0, 0, w - x0, h)).resize((int(w2 * s), int(h * s))), (int(j * w2 * s), 0))
        m.save(o / f'm_{W}_{n // k:02d}.png')
