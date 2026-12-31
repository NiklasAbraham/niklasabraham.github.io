#!/usr/bin/env bash
# One part alone, while others are being written: part.sh <measured|speed|body|what|crystal|glacier>  -> assembles its prose file + the end, builds it into ~/.cache/ski-preview-<part>
# and serves it on its own port. One at a time over all sessions (lock), because the draft and refs.yml are shared.
set -uo pipefail
case $1 in measured) n=25 p=4021;; speed) n=65 p=4022;; body) n=75 p=4023;; what) n=72 p=4024;; crystal) n=27 p=4025;; glacier) n=28 p=4026;; *) exit 2;; esac
D=$(cd "$(dirname "$0")" && pwd); exec 9> ~/.cache/ski-part.lock; flock 9
SKI_PARTS="$n 90" python3 "$D/../assemble.py"
SKI_PREVIEW=$HOME/.cache/ski-preview-$1 "$D/preview.sh" $p 9>&- && echo "http://127.0.0.1:$p/blog/2026/skiing/   (PORT=$p SHOTS=ski_$1 node dev/walk.mjs 1280 2400)"
