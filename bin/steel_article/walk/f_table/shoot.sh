#!/bin/bash
# shoot.sh '<drive.mjs actions json>' [options]: one headless Chrome through the shared cap
D=/home/niklas/code/niklasabraham.github.io/bin/steel_article/walk/f_table
echo "$1" > $D/shots/.steps.json; shift
exec $D/../capped.sh env CHROME_PATH=$HOME/.cache/ms-playwright/chromium-1228/chrome-linux64/chrome node --experimental-websocket $HOME/.claude/skills/anatomy/scripts/drive.mjs $D/index.html --actions $D/shots/.steps.json "$@"
