#!/usr/bin/env python3
"""Puts the links of bin/plants_article/notes/60_grid_links.md (Old / New blocks) into bin/grid_article/prose/. Safe to run again: a block already placed is skipped."""
import re, pathlib
R = pathlib.Path(__file__).resolve().parents[2]; t = (R / "bin/plants_article/notes/60_grid_links.md").read_text(); ids = set(re.findall(r'id="([\w-]+)"', "".join(p.read_text() for p in (R / "bin/plants_article/prose").glob("*.md"))))
for f, old, new in re.findall(r"^## \d+\. `([^`]+)`.*?Old:\n```\w*\n(.*?)\n```.*?New:\n```\w*\n(.*?)\n```", t, re.S | re.M):
    p = R / "bin/grid_article/prose" / f; s = p.read_text(); dead = [a for a in re.findall(r"/blog/2026/power-plants/#([\w-]+)", new) if a not in ids]
    if dead: print("DEAD target", f, dead); continue
    if new in s: print("already there", f); continue
    if s.count(old) != 1: print("NOT FOUND", f, old[:60]); continue
    p.write_text(s.replace(old, new)); print("placed", f)
