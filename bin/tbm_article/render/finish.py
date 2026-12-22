"""Puts a transparent render on the light ground of the site and saves the webp: finish.py in.png out.webp [WxH]"""
import sys, numpy as np
from PIL import Image
im = Image.open(sys.argv[1]).convert('RGBA'); w, h = im.size; c = lambda x: np.array([int(x[i:i + 2], 16) for i in (1, 3, 5)], float)
y = np.linspace(0, 1, h)[:, None, None]; bg = (c('#cfe0f6') * (1 - y) + c('#f7f9fc') * y) * np.ones((h, w, 1)); o = Image.fromarray(bg.astype('uint8')).convert('RGBA'); o.alpha_composite(im); o = o.convert('RGB')
if len(sys.argv) > 3: o = o.resize(tuple(map(int, sys.argv[3].split('x'))), Image.LANCZOS)
o.save(sys.argv[2], quality=88, method=6)
