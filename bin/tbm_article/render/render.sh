#!/usr/bin/env bash
# render.sh <out dir> <shot> [WxH] [samples] [extra scene arguments]: one Cycles picture of scene.py on gpu133 (lease GPU 1 or 2, 32 GB of memory at most).
# Work folder with shield.glb, whole.glb and their .json from export.mjs: TBM_WORK (default ~/code/_tbm_render).
set -euo pipefail
H=$(cd "$(dirname "$0")" && pwd); W=${TBM_WORK:-$HOME/code/_tbm_render}; G=$HOME/code/NiklasOS/040_desk/scripts/gpu133; O=$1; S=$2; R=${3:-1200x800}; N=${4:-256}; shift $(( $# < 4 ? $# : 4 )); mkdir -p "$O"
$G ssh 'mkdir -p ~/tbm_render/out' >/dev/null; $G rsync -a "$H/scene.py" "$W"/*.glb "$W"/*.json gpu133:tbm_render/ >/dev/null
X=$(printf '%q ' "$@"); [ $# -gt 0 ] || X=
$G ssh "cd ~/tbm_render && systemd-run --user --scope -q -p MemoryMax=32G ~/bin/gpulease run --mb 9000 --label tbm-render -- ~/bin/blender -b --python-expr 'import sys, os; sys.path.insert(0, os.path.expanduser(\"~/blenderkit/kit\"))' -P ~/tbm_render/scene.py -- --out ~/tbm_render/out --name ${NAME:-$S} --res $R --samples $N --shot $S $X" 2>&1 | grep -E "Error|error|Traceback|line [0-9]+|gpulease|blenderkit:|Saved" | tail -15 || true
$G rsync -a "gpu133:tbm_render/out/${NAME:-$S}.png" "$O/"
