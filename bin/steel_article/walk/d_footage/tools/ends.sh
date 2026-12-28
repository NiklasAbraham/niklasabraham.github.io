#!/bin/bash
# first, 0.5 s, 1 s, middle, last frames of every clip, one row per clip
cd /home/niklas/code/niklasabraham.github.io/bin/steel_article/walk/d_footage
FF=/home/niklas/miniconda3/envs/manim/bin/ffmpeg
rm -f cache/sheets/e_*.jpg
for f in media/*.mp4; do n=$(basename $f .mp4)
 $FF -v error -y -i $f -vf "select='eq(n,0)+eq(n,8)+eq(n,20)+eq(n,48)+eq(n,72)+eq(n,90)',scale=240:135,drawtext=text='$n %{n}':x=2:y=2:fontsize=12:fontcolor=yellow:box=1:boxcolor=black@0.7,tile=6x1" -frames:v 1 cache/sheets/e_$n.jpg
 $FF -v error -y -sseof -0.08 -i $f -vf "scale=240:135" -frames:v 1 -update 1 cache/sheets/last_$n.jpg
done
$FF -v error -y -pattern_type glob -i "cache/sheets/e_*.jpg" -vf tile=1x11 -frames:v 1 cache/sheets/ends.jpg
$FF -v error -y -pattern_type glob -i "cache/sheets/last_*.jpg" -vf tile=6x2 -frames:v 1 cache/sheets/last.jpg
