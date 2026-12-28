from PIL import Image, ImageDraw
import glob,os
os.chdir("/home/niklas/code/niklasabraham.github.io/bin/steel_article/walk/d_footage/cache")
f=sorted(glob.glob("dl/p_*.jpg"))
S=Image.new("RGB",(1600,360*((len(f)+3)//4)),"white")
for i,x in enumerate(f):
    im=Image.open(x).convert("RGB"); w,h=im.size; im.thumbnail((400,340))
    S.paste(im,((i%4)*400,(i//4)*360+18)); ImageDraw.Draw(S).text(((i%4)*400+4,(i//4)*360+4),f"{x[5:-4]} {w}x{h}",fill="black")
S.save("sheets/photos.jpg",quality=85)
