#!/usr/bin/env python3
"""Checks a long read against bin/LONG_READS.md, as far as a script can.   python3 bin/check_post.py [name part …]   (no name: all)
FAIL = must be fixed, warn = look at it. Rules newer than a post only warn there."""
import re, sys
from pathlib import Path
from PIL import Image, ImageStat
R = Path(__file__).resolve().parents[1]; bad = 0
FOLDER = {"hugging-face-downloads": "hf", "german-energy-market": "energy", "national-budgets": "budget", "ai-money": "ai", "world-food": "food", "oil-market": "oil", "irrawaddy-rice-boat": "rice_boat", "tunnel-boring-machine": "tbm", "electrical-grid": "grid", "skiing": "ski", "butterfly-wing": "butterfly", "power-plants": "plants", "radio-spectrum": "radio", "german-industry": "industry", "german-transport": "transport"}
for f in sorted((R / "_posts").glob("2026-1*")) + sorted((R / "_posts").glob("202[7-9]-*")):
    if len(sys.argv) > 1 and not any(a in f.name for a in sys.argv[1:]): continue
    s = f.read_text(); date, slug = f.name[:10], f.stem[11:]; out = []; new = date >= "2026-12-30"
    def rule(ok, text, hard=True): ok or out.append(("FAIL" if hard else "warn", text))
    head, body = s.split("---", 2)[1:]; plain = re.sub(r"<(script|style|svg).*?</\1>", " ", body, flags=re.S)
    rule("ai-note" in body or "ai-notice" in body, "no AI note"); rule("Written by an AI, published by Niklas Abraham" in body, "byline missing", date > "2026-10-17")
    rule("pinned: true" not in head, "pinned"); m = re.search(r"^image:\s*(\S+)", head, re.M); p = R / m[1].lstrip("/") if m else None
    rule(bool(p) and p.exists(), "no thumbnail")
    if p and p.exists():
        im = Image.open(p).convert("L"); rule(abs(im.width / im.height - 1.5) < 0.02 and im.width >= 1200, f"thumbnail is {im.size}, not 1200 x 800", new)
        v = ImageStat.Stat(im).mean[0]; rule(v > 140, f"thumbnail is dark (mean {v:.0f} of 255)", new)
    ext = re.findall(r"(?:<script[^>]+src|<link[^>]+href|<img[^>]+src|<iframe[^>]+src)=\"(https?://(?!niklas-abraham)[^\"]+)", s); rule(not ext, f"loaded from outside: {ext[:3]}")
    h2 = len(re.findall(r"^## |<h2", body, re.M)); br = len(re.findall(r"da-bridge", body)); rule(br >= h2 - 2, f"{h2} sections, only {br} bridges", new)
    rule(not re.search(r"\b(this|the|a short|a) (reel|video) (that|which|I|shows|claims|says)\b", plain, re.I), "speaks of a reel or video", False)
    rule(not re.search(r"class=\"[^\"]*(stat-tile|kpi|da-stats)", body), "row of headline numbers"); rule(not any("|" in x for x in re.findall(r"\$\$(.+?)\$\$", body, re.S)), "| inside a formula")
    dash = len(re.findall(r"\w — \w|\w – [a-z]", re.sub(r"\{%.*?%\}", "", plain))); rule(dash < 6, f"{dash} dash splices", False)
    keys = set(re.findall(r"include [\w-]*ref\.html k=\"?([\w:.-]+)", s)); d = R / "_data" / (FOLDER.get(slug, slug) + "_article"); refs = "\n".join(x.read_text() for x in d.glob("refs*.yml")) if d.exists() else ""
    if keys and refs: miss = [k for k in keys if not re.search(rf"(^|key: |- )['\"]?{re.escape(k)}['\"]?\s*(:|,|\}}|$)", refs, re.M)]; rule(not miss, f"tags without an entry: {miss[:5]}", False)
    rule(bool(keys) or "refs" in s, "no source tags", False)
    # moving figures: every one has its row in FIGURES.md
    move = set(re.findall(r"data-model=\"([\w-]+)\"|include (?:sk|st)-iso\.html[^%]*?name=\"([\w-]+)\"|kind=\"d3:([\w-]+)\"", s)); move = {next(x for x in t if x) for t in move}
    inc = [R / "_includes" / x for x in re.findall(r"include ([\w/-]+\.html)", s)]; move |= {x for q in set(inc) if q.exists() for x in re.findall(r"data-model=\"([\w-]+)\"", q.read_text())}
    if move:
        q = R / "bin" / (FOLDER.get(slug, slug) + "_article") / "FIGURES.md"; t = q.read_text() if q.exists() else ""; miss = sorted(x for x in move if f"`{x}`" not in t)
        rule(not miss, f"{len(move)} moving models, no row in FIGURES.md for: {', '.join(miss)}", new); rule(len(move) <= 8, f"{len(move)} moving models: does each one pass the five questions?", False)
    print(("ok   " if not out else "     ") + f.name); [print(f"  {a}  {b}") for a, b in out]; bad += sum(a == "FAIL" for a, _ in out)
sys.exit(bool(bad))
