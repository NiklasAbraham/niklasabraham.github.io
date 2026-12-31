# Packs the pictures of atlas.py for the page: `~/.cache/ski_article/venv/bin/python pack.py [target folder]`; default target is assets/ski-article/media
# Reads final/ in ~/.cache/ski_article/crystal (or $SKI_ATLAS); prev4/ and prev2/ there hold the few kinds that were not drawn again
# final/*.png -> media/crystal_k_<name>.webp (large) and media/crystal_atlas.webp (sprite, 8 per row, order below)
from PIL import Image; from pathlib import Path; import os,sys
H=Path(os.environ.get('SKI_ATLAS') or Path.home()/'.cache/ski_article/crystal')
O=Path(sys.argv[1]) if len(sys.argv)>1 else Path(__file__).resolve().parents[3]/'assets/ski-article/media'; O.mkdir(parents=True,exist_ok=True)
ORDER='plate sector simplestar broad dendrite fern ends ornate ext double split twelve triangle column hollow sheath needle needles cross bullet rosette cup scroll capped cappedstar multicap side radiating flake rimed denserime graupel cone pellet fragments rounded sintered faceted depthhoar dhchain surfacehoar melt crust'.split()
def sq(k): p=next(H/d/f'{k}.png' for d in ('final','prev4','prev2') if (H/d/f'{k}.png').exists()); return Image.open(p).convert('RGB').resize((520,520),Image.LANCZOS)
Z=176; r=-(-len(ORDER)//8); W=Image.new('RGB',(8*Z,r*Z),'white')
for i,k in enumerate(ORDER):
    im=sq(k); im.save(O/f'crystal_k_{k}.webp',quality=82,method=6); W.paste(im.resize((Z,Z),Image.LANCZOS),(i%8*Z,i//8*Z))
W.save(O/'crystal_atlas.webp',quality=74,method=6); print(len(ORDER),(O/'crystal_atlas.webp').stat().st_size//1024,'KB sprite',sum((O/f'crystal_k_{k}.webp').stat().st_size for k in ORDER)//1024)
