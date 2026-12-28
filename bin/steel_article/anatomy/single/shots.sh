#!/bin/bash
# shots.sh <machine> desk|phone|close   the standard pictures of one machine
D=/home/niklas/code/niklasabraham.github.io/bin/steel_article/anatomy/single
M="$1"; S=$D/shots
case "$2" in
  desk) $D/shoot.sh $M "[[\"wait\",1200],[\"shot\",\"$S/${M}_desk.png\",\"figure\",1.6]]" --width 1280 --height 1300 ;;
  phone) $D/shoot.sh $M "[[\"wait\",1200],[\"shot\",\"$S/${M}_phone.png\",\"figure\",2]]" --width 390 --height 1300 ;;
  lines) $D/shoot.sh $M "[[\"wait\",1200],[\"lines\",\"$S/.${M}_lines.png\",\".si-stage\",{\"tolerance\":1}]]" --width 1280 --height 1300 ;;
esac
