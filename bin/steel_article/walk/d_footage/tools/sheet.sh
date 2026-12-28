#!/bin/bash
# sheet.sh <video> <step s> <outprefix>: timestamped contact sheets
/home/niklas/miniconda3/envs/manim/bin/ffmpeg -v error -y -threads 2 -i "$1" -vf "fps=1/$2,scale=240:180,drawtext=text='%{pts\:hms}':x=3:y=3:fontsize=15:fontcolor=yellow:box=1:boxcolor=black@0.7,tile=6x8" -q:v 4 "$3_%d.jpg"
