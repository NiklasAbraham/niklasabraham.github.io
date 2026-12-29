"""contact sheet: sheet.py <out.png> <cols> <width> files..."""
import sys; from PIL import Image
o,c,w=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]); I=[Image.open(f).convert('RGB') for f in sys.argv[4:]]; I=[i.resize((w,int(i.height*w/i.width))) for i in I]
hs=[0]*c; P=[]
for i in I: k=hs.index(min(hs)); P.append((i,k*(w+16),hs[k])); hs[k]+=i.height+22
m=Image.new('RGB',(c*(w+16),max(hs)),'#ddd'); [m.paste(i,(x,y)) for i,x,y in P]; m.save(o)
