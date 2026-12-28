"""Join section screenshots of pagecheck side by side: side.py <out> <width> <section> ... (names as pagecheck writes them, _ for -)."""
import sys, glob
from PIL import Image
out, w, *secs = sys.argv[1:]; D = "/home/niklas/code/NiklasOS/040_desk/shots/"; z = 0.62
ims = [Image.open(max(glob.glob(f"{D}pagecheck_127_0_0_1_4013_blog_2026_steel_{w}_s*_{s}.png"), key=lambda f: __import__("os").path.getmtime(f))).convert("RGB") for s in secs]
ims = [i.resize((round(i.width * z), round(i.height * z))) for i in ims]
s = Image.new("RGB", (sum(i.width + 12 for i in ims), max(i.height for i in ims)), "#ccc"); x = 0
for i in ims: s.paste(i, (x, 0)); x += i.width + 12
s.save(D + out + ".png"); print(D + out + ".png", s.size)
