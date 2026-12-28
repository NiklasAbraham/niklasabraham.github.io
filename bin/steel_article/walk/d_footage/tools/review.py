from PIL import Image
import glob,os
os.chdir("/home/niklas/code/niklasabraham.github.io/bin/steel_article/walk/d_footage/cache")
f=sorted(glob.glob("review/*.jpg"))
for k in range(0,len(f),8):
    S=Image.new("RGB",(1800,4*506),"#c33")
    for i,x in enumerate(f[k:k+8]):
        S.paste(Image.open(x).crop((0,0,1280,720)).resize((896,504)),((i%2)*902,(i//2)*506))
    S.save(f"sheets/review{k//8}.jpg",quality=85)
