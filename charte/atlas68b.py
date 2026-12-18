# V68k · Papillons (papillons-1) : une seule image 4 × 4 de cases de 64 px. usage : python3 atlas68b.py dossier_decoupe sortie.webp
import sys
from PIL import Image
src,out=sys.argv[1:];C=64
names=[f'{a}_{b}' for a in ['pieride','citron','azure','paon'] for b in ['ouvert','mi','ferme','bas']]
at=Image.new('RGBA',(C*4,C*4),(0,0,0,0))
ims=[Image.open(f'{src}/{n}.png').convert('RGBA') for n in names]
for i,im in enumerate(ims):
  k=(C-4)/max(max(j.size) for j in ims[i//4*4:i//4*4+4]);im=im.resize((max(1,round(im.width*k)),max(1,round(im.height*k))),Image.LANCZOS)
  at.paste(im,((i%4)*C+(C-im.width)//2,(i//4)*C+(C-im.height)//2),im)
at.save(out,'WEBP',quality=90,method=6);print(out)
