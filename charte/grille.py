import sys, numpy as np
from PIL import Image
# usage: grille.py source.png sortie_dir lignes colonnes nom1,nom2,...
src,out,R,C,names=sys.argv[1:];R,C=int(R),int(C);names=names.split(',')
a=np.asarray(Image.open(src).convert('RGB')).astype(np.float32)
Rr,G,B=a[...,0],a[...,1],a[...,2]
m=np.minimum(Rr,B)-G
alpha=1-np.clip((m-40)/(170-40),0,1)
bg=np.array([255,0,255],np.float32)
col=np.clip((a-(1-alpha)[...,None]*bg)/np.maximum(alpha,1e-3)[...,None],0,255)
sp=np.clip(np.minimum(col[...,0],col[...,2])-col[...,1]-10,0,None)*(alpha<.98)
col[...,0]-=sp*.8;col[...,2]-=sp*.8
im=Image.fromarray(np.dstack([np.clip(col,0,255),alpha*255]).astype(np.uint8),'RGBA')
H,W=a.shape[:2]
for r in range(R):
  for c in range(C):
    n=names[r*C+c]
    cell=im.crop((c*W//C,r*H//R,(c+1)*W//C,(r+1)*H//R))
    b=cell.getchannel('A').point(lambda v:255 if v>24 else 0).getbbox()
    cell=cell.crop((max(0,b[0]-6),max(0,b[1]-6),min(cell.width,b[2]+6),min(cell.height,b[3]+6)))
    cell.save(f'{out}/{n}.png'); print(n,cell.size, 'bord' if b[0]<2 or b[1]<2 or b[2]>cell.width+4 else '')
