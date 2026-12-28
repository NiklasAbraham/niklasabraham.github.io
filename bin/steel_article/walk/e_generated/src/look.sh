#!/bin/bash
# on gpu133: first, middle and last frame of the given stations as one sheet
cd ~/steel_walk_e; FF=$(~/trailer/venv/bin/python -c 'import imageio_ffmpeg;print(imageio_ffmpeg.get_ffmpeg_exe())'); mkdir -p look; rm -f look/t_*.png; n=0; a=(); f=""
for k in $@; do $FF -y -loglevel error -i film/${P:-s}$k.mp4 -vf "select='eq(n,1)+eq(n,80)+eq(n,160)',scale=760:-1,tile=3x1" -frames:v 1 look/t_$k.png; a+=(-i look/t_$k.png); f="$f[$n:v]"; n=$((n+1)); done
if [ $n -gt 1 ]; then $FF -y -loglevel error "${a[@]}" -filter_complex "${f}vstack=inputs=$n" -q:v 3 look/look.jpg; else $FF -y -loglevel error -i look/t_$1.png -q:v 3 look/look.jpg; fi
