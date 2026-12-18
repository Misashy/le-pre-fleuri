# V68s · Oiseaux (oiseaux-1) : une image 4 × 4 de cases de 96 px, même échelle par espèce, pattes en bas pour les poses au sol.
# usage : python3 atlas68o.py dossier_decoupe sortie.webp
import sys
from PIL import Image
src,out=sys.argv[1:];C=96
names=[f'{o}_{a}' for o in ['moineau','mesange','rougegorge','tourterelle'] for a in ['sol','picore','vol1','vol2']]
at=Image.new('RGBA',(C*4,C*4),(0,0,0,0))
ims=[Image.open(f'{src}/{n}.png').convert('RGBA') for n in names]
for i,im in enumerate(ims):
  k=(C-4)/max(max(j.size) for j in ims[i//4*4:i//4*4+4]);im=im.resize((max(1,round(im.width*k)),max(1,round(im.height*k))),Image.LANCZOS)
  y=(i//4)*C+(C-2-im.height if i%4<2 else (C-im.height)//2)
  at.paste(im,((i%4)*C+(C-im.width)//2,y),im)
at.save(out,'WEBP',quality=90,method=6);print(out)
