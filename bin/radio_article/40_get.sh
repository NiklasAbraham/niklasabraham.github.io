#!/bin/bash
# name url : page as text into cache/40
curl -sL -m 45 -A "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/130 Safari/537.36" "$2" -o "$1.raw"
if head -c 5 "$1.raw" | grep -q '%PDF'; then pdftotext -layout "$1.raw" "$1.txt"; else python3 -I - "$1.raw" > "$1.txt" <<'P'
import sys,re,html
t=open(sys.argv[1],errors='ignore').read()
t=re.sub(r'(?is)<(script|style|svg)[^>]*>.*?</\1>',' ',t);t=re.sub(r'(?s)<[^>]+>','\n',t);t=html.unescape(t)
print('\n'.join(l.strip() for l in t.split('\n') if len(l.strip())>2))
P
fi; echo "$1 $(wc -w < $1.txt)"
