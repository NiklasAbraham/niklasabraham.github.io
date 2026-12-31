#!/usr/bin/env bash
# ./run.sh [--preview] [plants radio industry transport]: render on gpu133, then write the webp files
set -e; cd "$(dirname "$0")"; P=""; [ "$1" = --preview ] && { P=--preview; shift; }
declare -A O=([plants]=power-plants [radio]=radio-spectrum [industry]=german-industry [transport]=german-transport)
for n in ${@:-plants radio industry transport}; do
  python3 ~/code/BlenderKit/tools/bk.py render $n.py --out "$PWD/out" --name $n --with common.py $P
  [ -n "$P" ] || convert out/$n.png -resize 1200x800! -alpha off -quality 90 ../../../assets/blog-thumbs/${O[$n]}.webp
done
