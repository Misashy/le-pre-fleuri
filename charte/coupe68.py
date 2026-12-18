# V68h · Découpe par boîtes (quand un objet déborde de sa case) : même détourage magenta que grille.py.
# usage : python3 coupe68.py source.png sortie_dir nom:x0,y0,x1,y1 ...
import sys, numpy as np
from PIL import Image
src,out=sys.argv[1:3]
a=np.asarray(Image.open(src).convert('RGB')).astype(np.float32)
m=np.minimum(a[...,0],a[...,2])-a[...,1];alpha=1-np.clip((m-40)/130,0,1)
bg=np.array([255,0,255],np.float32);col=np.clip((a-(1-alpha)[...,None]*bg)/np.maximum(alpha,1e-3)[...,None],0,255)
sp=np.clip(np.minimum(col[...,0],col[...,2])-col[...,1]-10,0,None)*(alpha<.98);col[...,0]-=sp*.8;col[...,2]-=sp*.8
im=Image.fromarray(np.dstack([np.clip(col,0,255),alpha*255]).astype(np.uint8),'RGBA')
for arg in sys.argv[3:]:
  n,b=arg.split(':');x0,y0,x1,y1=map(int,b.split(','))
  cell=im.crop((x0,y0,x1,y1));bb=cell.getchannel('A').point(lambda v:255 if v>24 else 0).getbbox()
  cell.crop((max(0,bb[0]-6),max(0,bb[1]-6),min(cell.width,bb[2]+6),min(cell.height,bb[3]+6))).save(f'{out}/{n}.png');print(n,bb)
