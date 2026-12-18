# V64 · Planches des 32 ateliers V63 (lots A à D) et de leurs produits.
# usage : python3 atlas63.py dossier_decoupe dossier_web
# Découpe préalable (grille.py) : at<lot><0-7>.png, p<lot><1|2>-<0-11>.png, m0..m3.png (matieres-63)
import sys, os, numpy as np
from PIL import Image, ImageEnhance
D,W=sys.argv[1:3]
def load(k): return Image.open(os.path.join(D,k+'.png')).convert('RGBA')
# Ateliers : losange au sol centré en (180,262), large de 340 px, comme ateliers53.webp
keys=['at%s%d'%(g,i) for g in 'abcd' for i in range(8)]
A=Image.new('RGBA',(5*360,7*360),(0,0,0,0))
for n,k in enumerate(keys):
    im=load(k); a=np.asarray(im.getchannel('A'))>128; ys,xs=np.nonzero(a)
    l,r=xs.min(),xs.max(); yl=ys[xs<=l+2].mean(); yr=ys[xs>=r-2].mean(); cy=(yl+yr)/2; cx=(l+r)/2
    s=340/(r-l); s=min(s,250/cy, (356-262)/max(1,im.height-cy))
    im=im.resize((round(im.width*s),round(im.height*s)),Image.LANCZOS)
    x=round(180-cx*s); y=round(262-cy*s); R,C=divmod(n,5)
    cell=Image.new('RGBA',(360,360),(0,0,0,0)); cell.alpha_composite(im,(max(x,0),max(y,0)),(max(-x,0),max(-y,0)))
    A.alpha_composite(cell,(C*360,R*360)); print(k,round(s,3),round((r-l)*s))
A.save(os.path.join(W,'ateliers63.webp'),quality=82,method=6)
# Produits : 16 colonnes, cases de 80 px (96 produits, puis lingot de cuivre, d'argent, d'or, pierre bleue, argile, cire)
pk=['p%s%d-%d'%(g,h,i) for g in 'abcd' for h in (1,2) for i in range(12)]
ims=[load(k) for k in pk]+[load('m0'),load('m1')]
# Lingot d'or : or.png (planche matieres-64) si présent, sinon lingot d'argent teinté
g=np.asarray(load('m1')).astype(np.float32); L=g[...,:3].mean(-1,keepdims=True)/255
gold=np.concatenate([np.clip(L*np.array([290,215,90]),0,255),g[...,3:]],-1).astype(np.uint8); ims.append(load('or') if os.path.exists(os.path.join(D,'or.png')) else Image.fromarray(gold,'RGBA'))
ims+= [load('m2'),load('m3')]
# Cire : cire.png (matieres-64) si présent, sinon le rayon de cire du yaourt au miel
y=load('pd2-4'); ims.append(load('cire') if os.path.exists(os.path.join(D,'cire.png')) else y.crop((int(y.width*.52),int(y.height*.66),y.width,y.height)))
P=Image.new('RGBA',(16*80,((len(ims)+15)//16)*80),(0,0,0,0))
for n,im in enumerate(ims):
    b=im.getbbox(); im=im.crop(b); s=min(74/im.width,74/im.height); im=im.resize((max(1,round(im.width*s)),max(1,round(im.height*s))),Image.LANCZOS)
    R,C=divmod(n,16); P.alpha_composite(im,(C*80+(80-im.width)//2,R*80+(80-im.height)//2))
P.save(os.path.join(W,'produits63.webp'),quality=84,method=6); print('produits',len(ims),P.size)
