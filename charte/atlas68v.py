# V68j · Faune et vie (faune-1, vie-1) : un webp par dessin. usage : python3 atlas68v.py dossier_decoupe dossier_web
import sys,glob,os
from PIL import Image
src,out=sys.argv[1:]
H={'lapin':110,'ecureuil':110,'renard':140,'herisson':100,'poisson':110,'eclabousse':80,'villageois':170,'moulin_corps':320,'moulin_ailes':300,'sacs':110,'rond':70}
for f in sorted(glob.glob(src+'/*.png')):
  k=os.path.basename(f)[:-4];h=next(v for p,v in H.items() if k.startswith(p))
  im=Image.open(f).convert('RGBA');w=round(im.width*h/im.height)
  im.resize((w,h),Image.LANCZOS).save(f'{out}/v68_{k}.webp','WEBP',quality=86,method=6);print(k,w,h)
