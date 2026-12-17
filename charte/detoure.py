import sys, numpy as np
from PIL import Image
# usage: detoure.py sortie_dir largeur nom1=src1 nom2=src2 ...
out, W, *pairs = sys.argv[1:]; W=int(W)
ims={}
for p in pairs:
    n,src=p.split('=',1)
    a=np.asarray(Image.open(src).convert('RGB')).astype(np.float32)
    R,G,B=a[...,0],a[...,1],a[...,2]
    m=np.minimum(R,B)-G                      # « magentitude »
    alpha=1-np.clip((m-40)/(170-40),0,1)
    bg=np.array([255,0,255],np.float32)
    al=np.maximum(alpha,1e-3)[...,None]
    col=(a-(1-alpha)[...,None]*bg)/al        # retire le fond mélangé
    col=np.clip(col,0,255)
    # dépollution du magenta restant
    r,g_,b=col[...,0],col[...,1],col[...,2]
    sp=np.clip(np.minimum(r,b)-g_-10,0,None)*(alpha<.98)
    col[...,0]-=sp*.8; col[...,2]-=sp*.8
    rgba=np.dstack([np.clip(col,0,255),alpha*255]).astype(np.uint8)
    # petites taches isolées
    ims[n]=Image.fromarray(rgba,'RGBA')
# cadre commun
box=None
for im in ims.values():
    b=im.getchannel('A').point(lambda v:255 if v>24 else 0).getbbox()
    box=b if box is None else (min(box[0],b[0]),min(box[1],b[1]),max(box[2],b[2]),max(box[3],b[3]))
pad=12; box=(max(0,box[0]-pad),max(0,box[1]-pad),box[2]+pad,box[3]+pad)
print('cadre',box)
for n,im in ims.items():
    c=im.crop(box); h=round(c.height*W/c.width)
    c=c.resize((W,h),Image.LANCZOS)
    c.save(f'{out}/{n}.png'); c.save(f'{out}/{n}.webp',quality=90,method=6)
    print(n,c.size)
