# Planches de la partie 2 : enclos (+ mesures), bâtiments (images séparées + mesures), interface, textures.
import sys, json, os, numpy as np
from PIL import Image
D=sys.argv[1]; W=sys.argv[2]
def load(k): return Image.open(os.path.join(D,k.replace(':','_')+'.png'))
def diamond(im):   # centre et largeur du losange au sol (points extrêmes gauche/droite)
    a=np.asarray(im.getchannel('A'))>128; ys,xs=np.nonzero(a); l,r=xs.min(),xs.max()
    return (l+r)/2, (ys[xs==l].mean()+ys[xs==r].mean())/2, r-l
def fit(im,box):
    s=min(box/im.width,box/im.height); return im.resize((round(im.width*s),round(im.height*s)),Image.LANCZOS)
out={}
# enclos
keys=['pen:10','pen:11','pen:12','pen:18','pen:19','pen:1','mare','ruche'];cell=420
A=Image.new('RGBA',(4*cell,2*cell),(0,0,0,0));meta=[]
for n,k in enumerate(keys):
    im=fit(load(k),cell-8);r,c=divmod(n,4);x=(cell-im.width)//2;y=cell-4-im.height
    A.alpha_composite(im,(c*cell+x,r*cell+y));cx,cy,w=diamond(im);meta.append([round(x+cx),round(y+cy),int(w)])
A.save(os.path.join(W,'enclos53.webp'),quality=82,method=6);out['enclos']=meta
# bâtiments : une image chacun
for k in ['b:grange','b:silo','b:moulin','b:ailes','b:camion','b:poulailler','b:moulin_eau','b:etal']:
    im=fit(load(k),420);name=k.split(':')[1];im.save(os.path.join(W,'bat53_'+name+'.webp'),quality=84,method=6)
    cx,cy,w=diamond(im);out[name]=[im.width,im.height,round(cx),round(cy),int(w)]
# interface
ui=['ui:piece','ui:xp','ui:ferme','ui:commandes','ui:stocks','ui:explorer','ui:garage','ui:reglages','ui:cadeau','ui:trophee','ui:calendrier','ui:album','ui:quete','ui:village','ui:voisins','ui:carte',
    'm:rivet','m:brique','m:echelle','m:poutre','m:corde','m:peinture','o:hache','o:pioche','o:pelle','ui:peche','ui:jeton','ui:carriere']
U=Image.new('RGBA',(8*96,4*96),(0,0,0,0))
for n,k in enumerate(ui):
    im=fit(load(k),88);r,c=divmod(n,8);U.alpha_composite(im,(c*96+(96-im.width)//2,r*96+(96-im.height)//2))
U.save(os.path.join(W,'ui53.webp'),quality=86,method=6);out['ui']=ui
for k in ['herbe','chemin','paves','eau']:
    Image.open(os.path.join(D,'sol_'+k+'.png')).resize((256,256),Image.LANCZOS).save(os.path.join(W,'sol53_'+k+'.webp'),quality=86,method=6)
print(json.dumps(out))
