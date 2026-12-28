#!/bin/bash
cd /home/niklas/code/niklasabraham.github.io/bin/steel_article/walk/d_footage
FF=/home/niklas/miniconda3/envs/manim/bin/ffmpeg
SY=0525_Steel_A_Symphony_of_Industry_00_11_34_12.mp4
n=0; rm -f cache/sheets/st_*.jpg
for c in $SY:156 $SY:214 $SY:901 $SY:911 $SY:922 $SY:935 $SY:1028 c_nl1967.video:16 c_nl1967.video:89 c_tap.video:22 c_vicart.video:9 steel_the_hardest_metal.mp4:287; do
 n=$((n+1)); f=${c%:*}; t=${c#*:}
 $FF -v error -y -threads 2 -ss $t -t 12 -i cache/dl/$f -vf "fps=1,scale=160:120,drawtext=text='$n %{pts\:hms\:$t}':x=2:y=2:fontsize=11:fontcolor=yellow:box=1:boxcolor=black@0.7,tile=12x1" -frames:v 1 cache/sheets/st_$(printf %02d $n).jpg
done
$FF -v error -y -pattern_type glob -i "cache/sheets/st_*.jpg" -vf tile=1x12 -frames:v 1 cache/sheets/strips.jpg
