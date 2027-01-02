"""Turns the cached pages (cache/m/src/*.html) into plain text for reading. python3 -I 35_text.py"""
import re, html, pathlib
for f in (pathlib.Path(__file__).resolve().parent / 'cache/m/src').glob('*.html'):
    t = f.read_text(errors='ignore'); t = re.sub(r'(?s)<(script|style|nav|footer).*?</\1>', ' ', t); t = re.sub(r'</(p|li|h\d|div|tr)>', '\n', t)
    t = html.unescape(re.sub(r'<[^>]+>', ' ', t)).replace('\xad', ''); t = re.sub(r'[ \t\xa0]+', ' ', t); f.with_suffix('.txt').write_text(re.sub(r'\n\s*\n+', '\n', t))
