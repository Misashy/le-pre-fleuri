# V68p · Vraie marche (marche-2-*) : atlas 8 colonnes (face1..4, dos1..4) × 5 lignes (Lou, Malo, Rose, Nina, fermière),
# cases de 150 × 212 px, pieds à y = 208. Même échelle pour tous ; chaque pose est calée sur la tête (centre de la
# partie haute) pour que le corps ne saute pas de gauche à droite. usage : python3 atlas68w2.py dossier_decoupe sortie.webp
import sys,numpy as np
from PIL import Image
src,out=sys.argv[1:];CW,CH,FOOT=150,212,208
who=['lou','malo','rose','nina','fermiere'];fr=[f'{a}{i}' for a in ['face','dos'] for i in range(1,5)]
ims={};H=0
for w in who:
  for f in fr:
    im=Image.open(f'{src}/{w}_{f}.png').convert('RGBA');im=im.crop(im.getchannel('A').point(lambda v:255 if v>40 else 0).getbbox());ims[w,f]=im;H=max(H,im.height)
s=(FOOT-6)/H
at=Image.new('RGBA',(CW*8,CH*5),(0,0,0,0))
for r,w in enumerate(who):
  for k,f in enumerate(fr):
    im=ims[w,f];im=im.resize((round(im.width*s),round(im.height*s)),Image.LANCZOS)
    a=np.asarray(im)[...,3]>40;top=a[:int(im.height*.33)];xs=np.nonzero(top)[1];cx=xs.mean() if len(xs) else im.width/2
    at.paste(im,(k*CW+round(CW/2-cx),r*CH+FOOT-im.height),im)
at.save(out,'WEBP',quality=88,method=6);print(out,at.size,round(s,3))
