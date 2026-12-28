#!/usr/bin/env python3
"""Cuts the clips and crops the photographs listed in spec.py, writes media/, data.js and credits.json."""
import os, sys, json, subprocess
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, "tools"))
from spec import STATIONS, SOURCES, CLIPS, PHOTOS
from PIL import Image
FF = "/home/niklas/miniconda3/envs/manim/bin/ffmpeg"
DL, M = os.path.join(ROOT, "cache/dl"), os.path.join(ROOT, "media")
force = "--force" in sys.argv

def clip(name, c):
    out = f"{M}/{name}.mp4"
    dur = (c["to"] - c["from"]) / c.get("speed", 1)
    if force or not os.path.exists(out):
        cy = c.get("cy", 0.5)
        vf = [f"setpts=(PTS-STARTPTS)/{c.get('speed', 1)}"]
        if c.get("pre"): vf.append(c["pre"])
        vf.append(f"crop=iw:iw*9/16:0:(ih-iw*9/16)*{cy}")
        vf.append("scale=1280:720:flags=lanczos")
        vf.append(c.get("grade", "null"))
        vf += ["fps=24", "format=yuv420p"]
        subprocess.run([FF, "-v", "error", "-y", "-threads", "2", "-ss", str(c["from"]), "-t", str(c["to"] - c["from"]), "-i", f"{DL}/{SOURCES[c['src']]['file']}",
                        "-an", "-vf", ",".join(vf), "-c:v", "libx264", "-preset", "slow", "-crf", "25", "-maxrate", "1500k", "-bufsize", "3000k",
                        "-threads", "2", "-movflags", "+faststart", out], check=True)
        subprocess.run([FF, "-v", "error", "-y", "-ss", "0.1", "-i", out, "-frames:v", "1", "-q:v", "5", f"{M}/{name}.jpg"], check=True)
    return dur

def photo(name, p):
    out = f"{M}/{name}.jpg"
    if force or not os.path.exists(out):
        im = Image.open(f"{DL}/{p['file']}").convert("RGB")
        if p.get("trim"):
            l, t, r, b = p["trim"]; im = im.crop((int(l * im.width), int(t * im.height), int(r * im.width), int(b * im.height)))
        if p.get("pad"):
            canvas = Image.new("RGB", (im.height * 16 // 9, im.height), p["pad"]); canvas.paste(im, ((canvas.width - im.width) // 2, 0)); im = canvas
        w, h = im.size
        cw, ch = (w, w * 9 // 16) if w * 9 // 16 <= h else (h * 16 // 9, h)
        x, y = int((w - cw) * p.get("cx", 0.5)), int((h - ch) * p.get("cy", 0.5))
        im = im.crop((x, y, x + cw, y + ch))
        if im.width > 1600: im = im.resize((1600, 900), Image.LANCZOS)
        im.save(out, quality=78, optimize=True, progressive=True)

os.makedirs(M, exist_ok=True)
data, credits = [], []
for st in STATIONS:
    items = []
    for name in st.pop("media"):
        if name in CLIPS:
            c = CLIPS[name]; src = SOURCES[c["src"]]; d = clip(name, c)
            it = dict(type="video", src=f"media/{name}.mp4", poster=f"media/{name}.jpg", len=round(d, 2), show=round(min(max(d, 4), 6.5), 2))
            edit = f"Excerpt {c['from']:.1f} to {c['to']:.1f} s, cropped to 16:9, tones evened."
            frm, to = c["from"], c["to"]
        else:
            c = PHOTOS[name]; src = SOURCES[c["src"]]; photo(name, c)
            it = dict(type="photo", src=f"media/{name}.jpg", show=4.5, focus=c.get("focus", [50, 50]))
            edit = "Cropped to 16:9 and resized."
            frm = to = None
        it.update(year=str(c.get("year", src["year"])), plant=c.get("plant", src["plant"]), today=c.get("today", src.get("today", "")), labels=c.get("labels", []),
                  alt=c["seen"], page=src["page"], title=src["title"], author=src["author"], licence=src["licence"], edit=edit)
        items.append(it)
        credits.append(dict(file=it["src"], station=st["name"], file_page=src["page"], title=src["title"], author=src["author"], licence=src["licence"],
                            year=it["year"], plant=it["plant"], seen=c["seen"], from_second=frm, to_second=to, changes=edit))
    data.append(dict(st, media=items))
open(f"{ROOT}/data.js", "w").write("window.WALK = " + json.dumps(data, ensure_ascii=False, indent=1) + ";\n")
json.dump(credits, open(f"{ROOT}/credits.json", "w"), ensure_ascii=False, indent=1)
size = sum(os.path.getsize(f"{M}/{f}") for f in os.listdir(M))
print("items", len(credits), "media MB", round(size / 1e6, 1))
