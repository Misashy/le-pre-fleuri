# Assemble les objets découpés en planches (atlas) pour le jeu.
import sys, json, os
from PIL import Image
D=sys.argv[1]; W=sys.argv[2]   # dossier découpe, dossier web
def fit(im,box,bottom=False):
    s=min(box/im.width,box/im.height); im=im.resize((max(1,round(im.width*s)),max(1,round(im.height*s))),Image.LANCZOS); return im
def atlas(name,keys,cols,cell,pad,bottom):
    rows=(len(keys)+cols-1)//cols
    A=Image.new('RGBA',(cols*cell,rows*cell),(0,0,0,0))
    for n,k in enumerate(keys):
        p=os.path.join(D,k.replace(':','_')+'.png')
        if not os.path.exists(p): print('manque',k); continue
        im=fit(Image.open(p),cell-2*pad); r,c=divmod(n,cols)
        x=c*cell+(cell-im.width)//2; y=r*cell+((cell-pad-im.height) if bottom else (cell-im.height)//2)
        A.alpha_composite(im,(x,y))
    A.save(os.path.join(W,name+'.webp'),quality=82,method=6); print(name,A.size,len(keys))
names=188
atlas('icones53',[f'p{i}' for i in range(names)],16,80,3,False)
crops=[0,1,2,12,13]+list(range(64,98))
atlas('plantes53',[f'c{i}{s}' for i in crops for s in 'ab'],13,112,3,True)
trees=json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'grilles.json')))
tk=[k for g in ('arbres-1','arbres-2') for k in trees[g][2]]
atlas('arbres53',tk,8,200,5,True)
print(json.dumps(tk,ensure_ascii=False))
for k in ['laboure','seme','bois','cote']:
    im=Image.open(os.path.join(D,'sol_'+k+'.png')).resize((256,256),Image.LANCZOS); im.save(os.path.join(W,'sol53_'+k+'.webp'),quality=86,method=6)
