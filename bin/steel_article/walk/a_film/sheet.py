"""sheet.py DIR OUT cols width [names…]: contact sheet with frame numbers"""
import sys, glob, os
from PIL import Image, ImageDraw
d, out, cols, W = sys.argv[1], sys.argv[2], int(sys.argv[3]), int(sys.argv[4]); fs = [os.path.join(d, n) for n in sys.argv[5:]] or sorted(glob.glob(d + '/f_*.png')); H = W * 9 // 16
S = Image.new('RGB', (W * cols, H * ((len(fs) + cols - 1) // cols)), 'white')
for i, f in enumerate(fs): S.paste(Image.open(f).convert('RGB').resize((W, H), Image.LANCZOS), ((i % cols) * W, (i // cols) * H)); ImageDraw.Draw(S).text(((i % cols) * W + 5, (i // cols) * H + 4), os.path.basename(f)[2:6], fill=(255, 255, 0))
S.save(out, quality=88); print(out, S.size, len(fs))
