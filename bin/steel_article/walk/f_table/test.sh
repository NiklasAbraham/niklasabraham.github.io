#!/bin/bash
# mouse, keys, play and pause, hover names, still under reduced motion, stops off screen, two figures on one page
cd "$(dirname "$0")"
S='(()=>{const s=document.querySelector(".sf").steelTable.state,r=document.querySelector(".si-read").textContent;return [s.mode,s.at,s.playing?"playing":"paused",r].join(" / ")})()'
python3 - "$S" > /tmp/f_test.json <<'PY'
import json,sys
S=sys.argv[1]; e=lambda js:["eval",js]
clk='(()=>{const el=document.querySelector(\'.it[data-n^="steel shell"]\');const b=el.getBoundingClientRect();for(const t of ["pointerdown","click"])el.dispatchEvent(new PointerEvent(t,{bubbles:true,clientX:b.x+b.width/2,clientY:b.y+b.height/2}));return "clicked the furnace shell"})()'
hov='(()=>{const el=document.querySelector(\'.it[data-n="dust catcher"]\');el.dispatchEvent(new PointerEvent("pointermove",{bubbles:true,pointerType:"mouse"}));return "hover on the dust catcher"})()'
tap='(()=>{const el=document.querySelector(\'.it[data-n="hot stove, stores heat for the blast"]\');for(const t of ["pointerdown","click"])el.dispatchEvent(new PointerEvent(t,{bubbles:true,clientX:5,clientY:5}));return "tap on a stove"})()'
off='(async()=>{const s=document.querySelector(".sf").steelTable.state;const sp=document.createElement("div");sp.style.height="3000px";document.body.append(sp);s0=s.t;window.scrollTo(0,2600);await new Promise(r=>setTimeout(r,600));const a=s.t;await new Promise(r=>setTimeout(r,1200));const b=s.t;window.scrollTo(0,0);await new Promise(r=>setTimeout(r,900));return "off screen the clock moves by "+(b-a).toFixed(2)+" s, back on screen by "+(s.t-b).toFixed(2)+" s"})()'
print(json.dumps([["wait",600],e(S),e(clk),["wait",1800],e(S),e(hov),["wait",300],e(S),e(tap),["wait",300],e(S),["key","ArrowRight",".si-stage"],["wait",1500],e(S),["key","ArrowLeft",".si-stage"],["wait",1500],e(S),["key","Escape",".si-stage"],["wait",1500],e(S),["key"," ",".si-stage"],["wait",4000],e(S),e(off),["key"," ",".si-stage"],["wait",300],e(S),["key","Escape",".si-stage"],["wait",300],e(S)]))
PY
./shoot.sh "$(cat /tmp/f_test.json)" --width 1280 --height 1000
echo "-- reduced motion"; ./shoot.sh "$(python3 -c "
import json,sys
S=sys.argv[1]; same='(async()=>{const q=()=>document.querySelector(\".sf-world\").innerHTML.length+document.querySelector(\".sf-world\").getAttribute(\"transform\");const h=()=>document.querySelector(\".sf-world\").innerHTML;const a=h();await new Promise(r=>setTimeout(r,1500));return a===h()?\"nothing moves in 1.5 s\":\"it moves\"})()'
print(json.dumps([['wait',600],['eval',same],['click','[data-do=play]'],['wait',400],['eval',S],['eval',same],['click','[data-do=play]'],['wait',400],['eval',S],['key','Escape','.si-stage'],['wait',300],['eval',S]]))" "$S")" --width 1280 --height 1000 --reduced
