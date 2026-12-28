#!/bin/bash
# remote_sheet.sh url prefix from to step
cd /home/niklas/code/niklasabraham.github.io/bin/steel_article/walk/d_footage
FF=/home/niklas/miniconda3/envs/manim/bin/ffmpeg
mkdir -p cache/rs_$2
for t in $(seq $3 $5 $4); do timeout 25 $FF -v error -y -user_agent media-research/1.0 -ss $t -i "$1" -frames:v 1 -vf "scale=240:180,drawtext=text='$t':x=3:y=3:fontsize=15:fontcolor=yellow:box=1:boxcolor=black@0.7" cache/rs_$2/$(printf %05d $t).jpg; done
$FF -v error -y -pattern_type glob -i "cache/rs_$2/*.jpg" -vf tile=6x8 -q:v 4 cache/sheets/$2_%d.jpg
