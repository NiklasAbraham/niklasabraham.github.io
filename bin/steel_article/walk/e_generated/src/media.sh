#!/bin/bash
# on gpu133: film/sNN.mp4 and film/cNN.mp4 (nearly lossless) -> small web files, stills and run.mp4
cd ~/steel_walk_e; FF=$(~/trailer/venv/bin/python -c 'import imageio_ffmpeg;print(imageio_ffmpeg.get_ffmpeg_exe())'); mkdir -p media frames
for k in ${@:-01 02 03 04 05 06 07 08 09 10 11}; do
  $FF -y -loglevel error -i film/s$k.mp4 -an -c:v libx264 -threads 4 -preset slow -crf ${CRF:-26} -maxrate 1200k -bufsize 2400k -profile:v high -pix_fmt yuv420p -movflags +faststart media/s$k.mp4
  $FF -y -loglevel error -i film/c$k.mp4 -an -vf scale=960:540 -c:v libx264 -threads 4 -preset slow -crf 28 -profile:v high -pix_fmt yuv420p -movflags +faststart media/c$k.mp4
  $FF -y -loglevel error -i film/s$k.mp4 -frames:v 1 -c:v libwebp -quality 80 media/s$k.webp; $FF -y -loglevel error -i film/c$k.mp4 -frames:v 1 -vf scale=960:540 -c:v libwebp -quality 72 media/c$k.webp
  $FF -y -loglevel error -ss 2.6 -i film/s$k.mp4 -frames:v 1 frames/s$k.png
done
du -ch media/*.mp4 | tail -1
