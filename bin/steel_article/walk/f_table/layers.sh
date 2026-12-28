#!/bin/bash
# the two-layer picture against the single one, pixel by pixel, at three moments of every station
cd "$(dirname "$0")"; A='[["wait",500]'; for f in "" 1; do A="$A,[\"eval\",\"document.querySelector('.sf').dataset.flat='$f'\"]"; for i in 0 1 2 3 4 5 6 7 8; do for u in 0.25 0.55 0.9; do A="$A,[\"eval\",\"(()=>{const s=document.querySelector('.sf').steelTable,q=s.TABLE[$i];s.at(-1+0*q.at);s.at(q.at+(q.to-q.at)*$u)})()\"],[\"wait\",420],[\"shot\",\"/tmp/f_lay_${f:-0}_${i}_$u.png\",\".si-stage\",1]"; done; done; done
./shoot.sh "$A]" --width 1120 --height 1000 | grep -v eval | tail -1
python3 -I - <<'PY'
from PIL import Image, ImageChops
import glob
w=[]
for i in range(9):
    for u in ('0.25','0.55','0.9'):
        a,b=[Image.open(f'/tmp/f_lay_{f}_{i}_{u}.png').convert('L') for f in (0,1)]
        d=ImageChops.difference(a,b); h=d.histogram(); n=sum(h[60:]); w.append((n,i+1,u,d.point(lambda v:255 if v>=60 else 0).getbbox()))
print('pixels that differ by more than 60 of 255, per station and moment (of %d):'%(a.width*a.height)); print(' | '.join(f'{i}@{u}: {n}'+(f' {bb}' if n>40 else '') for n,i,u,bb in w))
PY
