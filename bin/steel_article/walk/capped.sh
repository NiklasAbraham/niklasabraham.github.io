#!/bin/bash
# Local heavy commands of the walk builders (headless browser, ffmpeg): at most two at a time on this shared 8-core machine, each capped.
# Usage: walk/capped.sh <command …>
exec 8>/tmp/steel_walk_slot1 9>/tmp/steel_walk_slot2
while true; do flock -n 8 && break; flock -n 9 && break; sleep 2; done
systemd-run --user --wait --pipe --quiet --collect -p CPUQuota=130% -p MemoryMax=4G -p Nice=15 -E PATH="$PATH" -E HOME="$HOME" --working-directory="$PWD" "$@"
