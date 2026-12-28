#!/bin/bash
# shoot.sh <machine> '<drive.mjs actions json>' [options]: one headless Chrome through the shared cap. OUT=shots/.plain takes the build without shared parts
D=/home/niklas/code/niklasabraham.github.io/bin/steel_article/anatomy/single
M="$1"; echo "$2" > $D/shots/.$M.json; shift 2
exec $D/../../walk/capped.sh env CHROME_PATH=$HOME/.cache/ms-playwright/chromium-1228/chrome-linux64/chrome node --experimental-websocket $HOME/.claude/skills/anatomy/scripts/drive.mjs $D/${OUT:-out}/$M/index.html --actions $D/shots/.$M.json "$@"
