from PIL import Image
import os
os.chdir("/home/niklas/code/niklasabraham.github.io/bin/steel_article/walk/d_footage")
pick=["01_1","02_1","03_0","04_0","05_0","06_0","07_0","08_0","09_1","10_0","11_2"]
W,H=640,360
S=Image.new("RGB",(3*W+4*8,4*H+5*8),"#c9d0dc")
for i,n in enumerate(pick):
    S.paste(Image.open(f"cache/review/{n}.jpg").resize((W,H),Image.LANCZOS),(8+(i%3)*(W+8),8+(i//3)*(H+8)))
S.save("sheet.png",optimize=True)
