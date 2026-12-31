#!/bin/bash
# usage: 50_get.sh name url  -> cache/e/name.txt
cd "$(dirname "$0")/cache/e"
curl -sL -m 40 -A "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/126 Safari/537.36" -o "$1.raw" "$2"
if head -c 5 "$1.raw" | grep -q '%PDF'; then pdftotext -layout "$1.raw" "$1.txt"; else python3 -I -c "
import sys,re,html
s=open(sys.argv[1],errors='ignore').read()
s=re.sub(r'(?is)<(script|style|nav|svg).*?</\1>',' ',s)
s=re.sub(r'(?i)<(br|/p|/li|/tr|/h\d|/div)[^>]*>','\n',s)
s=html.unescape(re.sub(r'<[^>]+>',' ',s)); s=re.sub(r'[ \t]+',' ',s); s=re.sub(r'\n\s*\n+','\n',s)
open(sys.argv[2],'w').write(s)" "$1.raw" "$1.txt"; fi
echo "$1 $(wc -c < $1.txt)"
