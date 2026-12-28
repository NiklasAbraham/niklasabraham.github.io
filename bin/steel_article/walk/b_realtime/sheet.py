from PIL import Image, ImageDraw, ImageFont
import glob,os
os.chdir(os.path.dirname(os.path.abspath(__file__)))  # needs the stills of rshoot.sh in cache/remote/
D="cache/remote/"; F=[("01_4.2","1  Harbour and stockyard"),("02_5.2","2  Coke ovens"),("03_0.3","3  Sinter plant"),("04_6.4","4  Blast furnace"),("05_1.6","5  Cast house"),("06_4.2","6  Torpedo wagon"),("07_10","7  Converter, blowing"),("08_5","8  Ladle treatment"),("09_9.2","9  Continuous caster"),("10_7.4","10  Hot strip mill"),("11_6.8","11  Cooling and coiling"),("07_16.6","7  Converter, tapping")]
w,h=960,540; g=14; o=Image.new("RGB",(3*w+4*g,4*(h+g)+g),"white"); f=ImageFont.truetype(glob.glob("/usr/share/fonts/**/DejaVuSans-Bold.ttf",recursive=True)[0],22)
for i,(n,t) in enumerate(F):
    im=Image.open(f"{D}s_{n}.png").convert("RGB").resize((w,h),Image.LANCZOS); x,y=g+i%3*(w+g),g+i//3*(h+g); o.paste(im,(x,y)); d=ImageDraw.Draw(o); b=d.textbbox((0,0),t,font=f); d.rounded_rectangle((x+14,y+h-52,x+14+b[2]+24,y+h-14),8,fill="white"); d.text((x+26,y+h-46),t,font=f,fill="#04204b")
o.save("sheet.png",optimize=True); print(o.size)
