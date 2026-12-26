#!/bin/bash
# one worker, two threads. Usage: steel3d.sh [scenes] [--res WxH] [--samples N]
cd "$(dirname "$0")/../.."; exec systemd-run --user --wait --pipe --collect -p CPUQuota=200% -p MemoryMax=6G -p Nice=10 -E PATH="$PATH" -E HOME="$HOME" --working-directory="$PWD" "$(which blender)" -b --python bin/steel_article/steel3d.py -- "$@"
