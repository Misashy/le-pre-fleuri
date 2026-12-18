# V68g · Retire le carré d'eau peint sous le bateau et le quai du port (pe53_*), pour qu'ils reposent sur la mer du jeu.
# usage : python3 nowater68.py   (lit charte/sources/pe53/*.webp, écrit web/pe53_*.webp)
import numpy as np
from PIL import Image, ImageFilter
for k in ['pe53_bateau','pe53_quai']:
  im=Image.open(f'charte/sources/pe53/{k}.webp').convert('RGBA');a=np.asarray(im).astype(np.float32)
  r,g,b=a[...,0],a[...,1],a[...,2]
  water=np.clip(((b-r)-30)/40,0,1)*np.clip(((g-r)-5)/30,0,1)*np.clip((b-120)/40,0,1)   # bleu-cyan de l'eau
  light=np.clip((np.minimum(np.minimum(r,g),b)-200)/30,0,1)*np.clip((b-r)/20,0,1)        # écume blanc-bleu
  m=np.clip(water+light,0,1)
  A=Image.fromarray((m*255).astype(np.uint8)).filter(ImageFilter.MaxFilter(3)).filter(ImageFilter.GaussianBlur(1.2))
  a[...,3]*=1-np.asarray(A).astype(np.float32)/255
  Image.fromarray(a.clip(0,255).astype(np.uint8),'RGBA').save(f'web/{k}.webp','WEBP',quality=90,method=6);print(k)
