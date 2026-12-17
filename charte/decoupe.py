# Découpe les grilles Gemini d'après charte/grilles.json.
# usage : decoupe.py sortie_dir grille1=image1 grille2=image2 ...
import sys, json, os, numpy as np
from PIL import Image
here=os.path.dirname(os.path.abspath(__file__))
G=json.load(open(os.path.join(here,'grilles.json')))
out=sys.argv[1]
def key2file(k): return k.replace(':','_')
for arg in sys.argv[2:]:
    g,src=arg.split('=',1); cols,rows,keys=G[g]
    a=np.asarray(Image.open(src).convert('RGB')).astype(np.float32)
    H,W=a.shape[:2]
    R,Gc,B=a[...,0],a[...,1],a[...,2]
    m=np.minimum(R,B)-Gc
    alpha=1-np.clip((m-40)/(170-40),0,1)
    bg=np.array([255,0,255],np.float32)
    col=np.clip((a-(1-alpha)[...,None]*bg)/np.maximum(alpha,1e-3)[...,None],0,255)
    sp=np.clip(np.minimum(col[...,0],col[...,2])-col[...,1]-10,0,None)*(alpha<.98)
    col[...,0]-=sp*.8;col[...,2]-=sp*.8
    im=Image.fromarray(np.dstack([np.clip(col,0,255),alpha*255]).astype(np.uint8),'RGBA')
    tex=g.startswith('sol')
    for n,k in enumerate(keys):
        r,c=divmod(n,cols)
        cell=im.crop((c*W//cols,r*H//rows,(c+1)*W//cols,(r+1)*H//rows))
        A=cell.getchannel('A').point(lambda v:255 if v>(250 if tex else 24) else 0)
        b=A.getbbox()
        if not b: print('vide',g,k); continue
        if tex: cell=cell.crop((b[0]+6,b[1]+6,b[2]-6,b[3]-6)).convert('RGB')
        else: cell=cell.crop((max(0,b[0]-4),max(0,b[1]-4),min(cell.width,b[2]+4),min(cell.height,b[3]+4)))
        cell.save(os.path.join(out,key2file(k)+'.png'))
    print(g,'ok',len(keys))
