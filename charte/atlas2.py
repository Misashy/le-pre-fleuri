# Planches des ateliers, décorations, compagnons et personnages (+ mesures du losange au sol des ateliers).
import sys, json, os, numpy as np
from PIL import Image
D=sys.argv[1]; W=sys.argv[2]; G=json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'grilles.json')))
def atlas(name,keys,cols,cell,pad):
    rows=(len(keys)+cols-1)//cols; A=Image.new('RGBA',(cols*cell,rows*cell),(0,0,0,0)); meta=[]
    for n,k in enumerate(keys):
        im=Image.open(os.path.join(D,k.replace(':','_')+'.png')); s=min((cell-2*pad)/im.width,(cell-2*pad)/im.height)
        im=im.resize((round(im.width*s),round(im.height*s)),Image.LANCZOS); r,c=divmod(n,cols)
        x=(cell-im.width)//2; y=cell-pad-im.height; A.alpha_composite(im,(c*cell+x,r*cell+y))
        a=np.asarray(im.getchannel('A'))>128; ys,xs=np.nonzero(a)
        l=xs.min(); rr=xs.max(); yl=ys[xs==l].mean(); yr=ys[xs==rr].mean()
        meta.append([round(x+(l+rr)/2),round(y+(yl+yr)/2),int(rr-l)])   # centre du losange (px de case) et largeur
    A.save(os.path.join(W,name+'.webp'),quality=82,method=6); print(name,A.size,len(keys),os.path.getsize(os.path.join(W,name+'.webp'))//1024,'Ko')
    return meta
shops=[k for g in ['ateliers-%d'%i for i in range(1,6)] for k in G[g][2]]
m=atlas('ateliers53',shops,5,360,6)
deco=G['deco-1'][2]+G['deco-2'][2]; atlas('deco53',deco,7,170,4)
pets=G['compagnons-1'][2]+G['compagnons-2'][2]; atlas('compagnons53',pets,7,150,4)
ppl=G['personnages-1'][2]+G['personnages-2'][2]; atlas('personnages53',ppl,5,180,4)
print('SHOPMETA',json.dumps(m)); print('DECO',json.dumps(deco)); print('PETS',json.dumps(pets)); print('PPL',json.dumps(ppl))
