#!/bin/bash
# eighteen moments of the run, one picture each, then one sheet
cd "$(dirname "$0")"; A='[["wait",900]'; i=0; for t in ${1:-0.5 4 7.5 10.5 13.5 17 20.5 23.5 26.5 29.5 32.5 36 40 44 48 52 56 59.8}; do i=$((i+1)); n=$(printf %02d $i); A="$A,[\"eval\",\"document.querySelector('.sf').steelTable.at($t)\"],[\"wait\",550],[\"shot\",\"$PWD/shots/s$n.png\",\".si-stage\",1]"; done
./shoot.sh "$A]" --width 1120 --height 1000 | grep -v eval | tail -1
python3 -I - "$PWD/shots" <<'PY'
import sys,glob,os
from PIL import Image
d=sys.argv[1]; f=sorted(glob.glob(d+'/s[0-9][0-9].png')); w=640; ims=[Image.open(x).convert('RGB') for x in f]; ims=[i.resize((w,int(i.height*w/i.width)),Image.LANCZOS) for i in ims]; h=ims[0].height
S=Image.new('RGB',(w*3,h*-(-len(ims)//3)),'white')
for k,i in enumerate(ims): S.paste(i,((k%3)*w,(k//3)*h))
S.save(d+'/sheet.png',optimize=True); [os.remove(x) for x in f]
PY
