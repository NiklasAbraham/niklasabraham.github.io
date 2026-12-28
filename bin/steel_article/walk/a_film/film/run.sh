#!/bin/bash
# run.sh <job> <film.py args…>: starts the film on gpu133 under the lease, detached; log and frames in ~/steel_a_film/<job>/
G=~/code/NiklasOS/040_desk/scripts/gpu133; D="$(cd "$(dirname "$0")" && pwd)"; J=$1; shift
$G ssh "mkdir -p steel_a_film/film steel_a_film/$J"; $G rsync -a --include='*.py' --exclude='*' "$D/" gpu133:steel_a_film/film/
$G ssh "cd steel_a_film/$J; setsid nohup systemd-run --user --scope -q -p MemoryMax=32G ~/bin/gpulease run --mb 9000 --label steel-a_film -- ~/bin/blender -b -t 4 --factory-startup --python-exit-code 1 -P ~/steel_a_film/film/film.py -- --out ~/steel_a_film/$J $* > log 2>&1 < /dev/null & echo started"
