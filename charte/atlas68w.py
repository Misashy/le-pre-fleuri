# V68m · Marche (marche-1) : atlas 4 colonnes (face1, face2, dos1, dos2) × 5 lignes (Lou, Malo, Rose, Nina, fermière),
# cases de 120 × 212 px, pieds posés à y = 208, centrés. usage : python3 atlas68w.py dossier_decoupe sortie.webp
import sys
from PIL import Image
src,out=sys.argv[1:];CW,CH,FOOT=120,212,208
who=['lou','malo','rose','nina','fermiere'];fr=['face1','face2','dos1','dos2']
at=Image.new('RGBA',(CW*4,CH*5),(0,0,0,0))
for r,w in enumerate(who):
  for k,f in enumerate(fr):
    im=Image.open(f'{src}/{w}_{f}.png').convert('RGBA');b=im.getchannel('A').point(lambda v:255 if v>40 else 0).getbbox();im=im.crop(b)
    if im.width>CW-4 or im.height>FOOT-2:s=min((CW-4)/im.width,(FOOT-2)/im.height);im=im.resize((round(im.width*s),round(im.height*s)),Image.LANCZOS)
    at.paste(im,(k*CW+(CW-im.width)//2,r*CH+FOOT-im.height),im)
at.save(out,'WEBP',quality=88,method=6);print(out,at.size)
