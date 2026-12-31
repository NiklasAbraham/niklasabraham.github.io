#!/bin/bash
# the whole merge: base of part a, all parts, check against the top 100. One at a time (lock).
cd "$(dirname "$0")" && exec 9>cache/merge.lock && flock 9 && python3 11_a_base.py && python3 10_build_graph.py && python3 12_top100.py
