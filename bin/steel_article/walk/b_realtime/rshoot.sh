#!/bin/bash
# Shots on gpu133 (real GPU): rshoot.sh "<list>" [shoot.mjs options]; pictures land in cache/s_*.png
cd "$(dirname "$0")"; G=~/code/NiklasOS/040_desk/scripts/gpu133
$G rsync -a index.html walk.js shoot.mjs film.mjs poster.webp gpu133:steel_b_realtime/ 2>/dev/null
$G ssh "mkdir -p ~/steel_b_realtime/cache; cd ~/steel_b_realtime && rm -f cache/s_*.png; WALK_GPU=1 systemd-run --user --scope -q -p MemoryMax=32G ~/bin/gpulease run --gpu 2 --mb 3000 --label steel-b_realtime -- node ${SCRIPT:-shoot.mjs} $(printf '%q ' "$@")" 2>&1 | grep -v "^gpulease"
$G rsync -a ${PULL:---exclude=f} gpu133:steel_b_realtime/cache/ cache/remote/
