#!/bin/bash
cd /home/niklas/code/niklasabraham.github.io/bin/steel_article/walk/d_footage
FF=/home/niklas/miniconda3/envs/manim/bin/ffmpeg
s(){ $FF -v error -y -threads 2 -i "$1" -vf "fps=1/$2,scale=240:-2,drawtext=text='$4 %{pts\:hms}':x=3:y=3:fontsize=13:fontcolor=yellow:box=1:boxcolor=black@0.7,tile=6x8" -q:v 4 "cache/sheets/$3_%d.jpg"; }
s cache/dl/c_vicart.video 1.5 vic vic
s cache/dl/c_tap.video 2 tap tap
s cache/dl/c_eastchi.video 4 echi echi
s cache/dl/c_inland.video 5 inl inl
s cache/dl/c_nl1967.video 3 nl nl
s cache/dl/drama_small.mp4 8 drama d
