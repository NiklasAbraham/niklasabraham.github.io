#!/bin/bash
# ./render.sh <container|box|port|kilo> [samples]  -> raw/<name>.png, on gpu133 under the lease
cd "$(dirname "$0")"; exec python3 ~/code/BlenderKit/tools/bk.py render scenes.py --out raw --name "$1" --res 1200x800 --samples "${2:-160}" --opaque --with ../../energy_article/grid3d.py
