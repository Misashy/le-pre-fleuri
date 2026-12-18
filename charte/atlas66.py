# V66 · Emblèmes d'événements et rubans (planches evenements-1 et evenements-2) → web/v66_*.webp
# usage : python3 atlas66.py dossier_decoupe dossier_web
import sys, os
from PIL import Image
D,W=sys.argv[1:3]
for k in ['moisson','artisans','livraisons','poulailler','marche','concours','bronze','argent','or','fanions','tente','pancarte']:
    im=Image.open(os.path.join(D,k+'.png')).convert('RGBA'); m=300 if k in ('fanions','pancarte') else 160
    s=min(1,m/max(im.size)); im=im.resize((round(im.width*s),round(im.height*s)),Image.LANCZOS); im.save(os.path.join(W,'v66_'+k+'.webp'),quality=86,method=6)
