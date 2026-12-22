#!/bin/sh
# web.sh <name> <url>: fetch a page as text into the current folder (name.txt)
curl -sL --max-time 35 -A "Mozilla/5.0 (X11; Linux x86_64)" -o "$1.raw" "$2"
if file -b "$1.raw" | grep -q PDF; then pdftotext -layout "$1.raw" "$1.txt"; else python3 -I -c '
import sys,re,html
t=open(sys.argv[1],encoding="utf8",errors="ignore").read()
t=re.sub(r"(?s)<(script|style|nav|header|footer|svg).*?</\1>"," ",t); t=re.sub(r"(?i)</(td|th)>"," | ",t); t=html.unescape(re.sub(r"<[^>]+>","\n",t))
print("\n".join(l.strip() for l in t.split("\n") if len(l.strip())>2))' "$1.raw" > "$1.txt"; fi; echo "$1 $(wc -w < $1.txt)"
