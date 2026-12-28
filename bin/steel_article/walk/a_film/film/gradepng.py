"""gradepng.py OUT_DIR files…: applies grade.cube to PNGs (light, one thread)"""
import sys, pathlib
from PIL import Image, ImageFilter
rows = [tuple(map(float, l.split())) for l in (pathlib.Path(__file__).with_name('grade.cube')).read_text().splitlines()[1:]]
L = ImageFilter.Color3DLUT(33, rows); o = pathlib.Path(sys.argv[1]); o.mkdir(exist_ok=True, parents=True)
for f in sys.argv[2:]: Image.open(f).convert('RGB').filter(L).save(o / pathlib.Path(f).name, compress_level=1)
