# V68h · Port (port-2) : un webp par objet. usage : python3 atlas68p.py dossier_decoupe dossier_web
import sys
from PIL import Image
src,out=sys.argv[1:]
for k,h in {'ponton_long':260,'quai_grue':300,'phare_ilot':380,'voilier_vide':340,'voilier_charge':340,'bouee_poteaux':200}.items():
  im=Image.open(f'{src}/{k}.png').convert('RGBA');w=round(im.width*h/im.height)
  im.resize((w,h),Image.LANCZOS).save(f'{out}/v68_{k}.webp','WEBP',quality=88,method=6);print(k,w,h)
