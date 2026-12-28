#!/bin/bash
# frames from gpu133 -> run.mp4: encode.sh <fps> <crf>
cd "$(dirname "$(readlink -f "$0")")"
~/code/NiklasOS/040_desk/scripts/gpu133 rsync -a --delete gpu133:steel_b_realtime/cache/f/ cache/f/
ls cache/f | wc -l
../capped.sh ~/miniconda3/envs/manim/bin/ffmpeg -y -v error -framerate ${1:-24} -i $PWD/cache/f/%05d.jpg -c:v libx264 -preset medium -crf ${2:-24} -pix_fmt yuv420p -movflags +faststart $PWD/run.mp4
ls -la run.mp4; ~/miniconda3/envs/manim/bin/ffprobe -v error -show_entries format=duration:stream=width,height,avg_frame_rate -of csv run.mp4
