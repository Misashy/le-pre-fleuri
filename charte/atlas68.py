# V68 · Coursière avec son panier (coursiere-2) : un webp par pose, hauteur 200 px (panier seul : 120 px).
# usage : python3 atlas68.py dossier_decoupe dossier_web   (découpe : grille.py sur coursiere-2)
import sys
from PIL import Image
src,out=sys.argv[1:]
for k,h in {'panier_marche':200,'panier_dos':200,'panier_tend':200,'panier':120}.items():
  im=Image.open(f'{src}/{k}.png').convert('RGBA');w=round(im.width*h/im.height)
  im.resize((w,h),Image.LANCZOS).save(f'{out}/v68_{k}.webp','WEBP',quality=88,method=6)
  print(k,w,h)
