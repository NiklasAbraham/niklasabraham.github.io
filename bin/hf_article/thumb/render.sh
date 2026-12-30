#!/bin/bash
# ./render.sh <badge|inside|above> [samples]  -> raw/<name>.png, on gpu133 under the lease
cd "$(dirname "$0")" && python3 outlines.py && exec python3 ~/code/BlenderKit/tools/bk.py render logo3d.py --out raw --name "$1" --res 1200x800 --samples "${2:-256}" --opaque --with ../../energy_article/grid3d.py --with raw/logo.json
