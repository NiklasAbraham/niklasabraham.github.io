#!/bin/bash
cd /home/niklas/code/niklasabraham.github.io/bin/steel_article/walk/d_footage
FF=/home/niklas/miniconda3/envs/manim/bin/ffmpeg
s(){ $FF -v error -y -threads 2 -ss $3 -t $4 -i "cache/dl/$1" -vf "fps=1/$5,scale=240:180,drawtext=text='%{pts\:hms\:$3}':x=3:y=3:fontsize=14:fontcolor=yellow:box=1:boxcolor=black@0.7,tile=6x8" -frames:v 1 -q:v 4 "cache/sheets/$2.jpg"; }
s 0525_Steel_A_Symphony_of_Industry_00_11_34_12.mp4 sym_a 150 144 3
s 0525_Steel_A_Symphony_of_Industry_00_11_34_12.mp4 sym_b 900 144 3
