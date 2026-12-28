#!/bin/bash
cd /home/niklas/code/niklasabraham.github.io/bin/steel_article/walk/d_footage
FF=/home/niklas/miniconda3/envs/manim/bin/ffmpeg
for n in nltap bessemer; do $FF -v error -y -i media/$n.mp4 -vf "fps=1,scale=320:180,tile=6x1" -frames:v 1 cache/sheets/c_$n.jpg; done
$FF -v error -y -i cache/sheets/c_nltap.jpg -i cache/sheets/c_bessemer.jpg -filter_complex vstack cache/sheets/two.jpg
