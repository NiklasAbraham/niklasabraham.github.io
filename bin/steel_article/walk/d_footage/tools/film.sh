#!/bin/bash
set -e
cd /home/niklas/code/niklasabraham.github.io/bin/steel_article/walk/d_footage
rm -rf cache/frames
node tools/shot.mjs film
/home/niklas/miniconda3/envs/manim/bin/ffmpeg -v error -y -threads 2 -framerate 10 -i cache/frames/%05d.jpg -vf "scale=1280:720,format=yuv420p" -r 20 -c:v libx264 -preset medium -crf 25 -threads 2 -movflags +faststart run.mp4
echo ENCODED
