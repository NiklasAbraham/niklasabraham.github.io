#!/bin/bash
cd /home/niklas/code/niklasabraham.github.io/bin/steel_article/walk/d_footage
for p in "$@"; do set -- ${p//:/ }; [ -f cache/sheets/${1}_1.jpg ] || tools/sheet.sh cache/dl/$1.mp4 $2 cache/sheets/$1; done
