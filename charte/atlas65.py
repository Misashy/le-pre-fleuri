# V65 · Dessins de la mine, de la roue, du pass, de la coursière et de la péniche (un fichier webp par objet).
# usage : python3 atlas65.py dossier_decoupe dossier_web   (découpe : grille.py sur mine-1, roue-1, pass-1, coursiere-1, bateau-fleuve-1)
import sys, os
from PIL import Image
D,W=sys.argv[1:3]
size={'mine':360,'fonderie':360,'wagon':240,'lingots':240,'roue':420,'pied':200,'coffre':160,'ticket':120,
 'banniere':300,'medbois':120,'medor':120,'cadenas':80,'barre':300,'couronne':120,
 'cour_debout':200,'cour_marche':200,'cour_court':200,'cour_salue':200,'pen_charge':360,'pen_vide':360,'pen_voile':360,'quai':300}
import numpy as np
def nowater(im):
    a=np.asarray(im).astype(np.float32); r,g,b=a[...,0],a[...,1],a[...,2]
    w=np.clip(((b-r)-35)/40,0,1)*np.clip(((g-r)-10)/30,0,1)   # bleu-cyan de l'eau
    m=np.clip((np.minimum(r,b)-g-4)/20,0,1)   # liseré magenta du bord du carré
    a[...,3]*=(1-w)*(1-m); return Image.fromarray(a.astype(np.uint8),'RGBA')
for k,m in size.items():
    im=Image.open(os.path.join(D,k+'.png')).convert('RGBA'); s=min(1,m/max(im.size))
    im=im.resize((round(im.width*s),round(im.height*s)),Image.LANCZOS)
    if k.startswith('pen_') or k=='quai': im=nowater(im)   # retire le carré d'eau : la péniche flotte sur le fleuve du jeu
    im.save(os.path.join(W,'v65_'+k+'.webp'),quality=86,method=6)
    print(k,im.size)
