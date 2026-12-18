# V68e/V68f · Montagnes (montagne-1) et mine creusée dans la roche (mine-2) : un webp par objet.
# usage : python3 atlas68m.py dossier_decoupe dossier_web   (découpe : grille.py sur montagne-1 et mine-2, 2 lignes × 3 colonnes)
import sys, numpy as np
from PIL import Image
src,out=sys.argv[1:]
H={'sommet_neige':380,'sommet_moyen':320,'colline':240,'falaise':300,'eboulis':220,'plateau':220,
   'entree_ouverte':340,'entree_fermee':340,'fonderie_roche':340,'wagon_plein':220,'rails':170,'panneau':260}
SOFT={'sommet_neige':.55,'sommet_moyen':.5,'colline':.45,'falaise':.6,'eboulis':.35}
for k,h in H.items():
  im=Image.open(f'{src}/{k}.png').convert('RGBA')
  if k=='fonderie_roche':   # fumée teintée de magenta → gris clair
    a=np.asarray(im).astype(np.float32);r,g,b,al=a[...,0],a[...,1],a[...,2],a[...,3]
    pink=(r>g+18)&(b>g+18);grey=(r+g+b)/3*0.25+180
    for ch in range(3):a[...,ch]=np.where(pink,grey,a[...,ch])
    a[...,3]=np.where(pink,al*.8,al);im=Image.fromarray(a.clip(0,255).astype(np.uint8),'RGBA')
  if k in SOFT:   # V68f · socle d'herbe fondu : bords du bas adoucis pour se mêler à la prairie
    from PIL import ImageFilter
    A=im.getchannel('A');soft=A.filter(ImageFilter.MinFilter(15)).filter(ImageFilter.GaussianBlur(14))
    a=np.asarray(im).astype(np.float32);s2=np.asarray(soft).astype(np.float32)
    hh=a.shape[0];yy=np.linspace(0,1,hh)[:,None];m=np.clip((yy-SOFT[k])/0.15,0,1)   # 0 en haut, 1 dans le bas
    a[...,3]=a[...,3]*(1-m)+np.minimum(a[...,3],s2)*m
    im=Image.fromarray(a.clip(0,255).astype(np.uint8),'RGBA')
  w=round(im.width*h/im.height);im.resize((w,h),Image.LANCZOS).save(f'{out}/v68_{k}.webp','WEBP',quality=88,method=6);print(k,w,h)
