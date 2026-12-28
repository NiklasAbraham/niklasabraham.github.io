#!/bin/bash
# shoot.sh '<drive.mjs actions as JSON>' [more drive.mjs options]: one capped headless browser run on index.html
here="$(cd "$(dirname "$0")" && pwd)"; cd "$here"
exec "$here/../capped.sh" env CHROME_PATH="$HOME/.cache/ms-playwright/chromium-1228/chrome-linux64/chrome" node "$HOME/.claude/skills/anatomy/scripts/drive.mjs" index.html "$@"
