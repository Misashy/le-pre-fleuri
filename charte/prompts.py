import json
d=json.load(open('/tmp/claude-0/s/135897491843/scratchpad/listes.json'))
names=d['names']
G={}   # manifeste : nom de grille -> [cols, rows, [clé par case]]
out=[]
W=out.append
STYLE=("Dans exactement le style de la planche jointe (3D cartoon doux et peint, couleurs chaudes et vives, "
 "lumière en haut à gauche, fin contour brun, formes rondes et mignonnes).")
def grid(cols,rows):
    return (f"Crée une grille de {cols} colonnes × {rows} lignes de cases égales, un seul objet entier et centré par case, "
     "bien séparé des autres, sans rien qui dépasse sur la case voisine. Fond uni magenta #FF00FF partout, sans sol, sans ombre, "
     "sans texte, sans numéro, sans bordure de case. Image carrée, haute résolution.")
def block(title,key,cols,rows,intro,items,keys,gtxt=None):
    assert len(items)==len(keys)<=cols*rows
    G[key]=[cols,rows,keys]
    W(f"\n### {title}  ·  `{key}`\n")
    lst="\n".join(f"{i+1}. {t}" for i,t in enumerate(items))
    W("```\n"+STYLE+" "+intro+"\n"+(gtxt or grid(cols,rows))+"\nDans l'ordre de lecture (de gauche à droite, ligne par ligne) :\n"+lst+"\n```\n")

W("# Textes Gemini · charte complète du Pré Fleuri\n")
W("**Avant chaque nouvelle conversation Gemini** : joins `planche_style.webp` (et la grange `ref_grange.png`). "
  "Une conversation par section, c'est plus stable. Envoie-moi chaque image en précisant son nom (ex. « icones-03 »).\n\n"
  "Si Gemini mélange les objets, met des numéros ou ajoute du sol : « refais avec exactement les objets demandés, un par case, sur fond magenta uni, sans texte ni sol ni ombre ».\n")

# ---------- 1. Icônes ----------
W("\n## 1. Icônes de produits (12 images)\n")
desc={"Ration":"sac de toile de ration pour animaux","Fer à cheval":"fer à cheval doré","Truffe":"truffe noire",
 "Koï dorée":"poisson koï doré","Écharpe":"écharpe en laine tricotée","Mitaines":"paire de mitaines tricotées",
 "Fraisier":"gâteau fraisier","Panier cadeau":"panier cadeau garni avec ruban","Feuille de thé":"feuilles de thé fraîches",
 "Indigo":"plante indigo avec fleurs bleues","Coton":"boule de coton sur sa tige","Sucre":"sac de sucre ouvert",
 "Tissu de coton":"rouleau de tissu de coton blanc","Tissu indigo":"rouleau de tissu bleu indigo","Festin du Pré":"grand plat de fête garni",
 "Coffret du confiseur":"coffret de friandises ouvert","Pièce montée":"pièce montée de choux","Couette douillette":"couette pliée douillette",
 "Mendiants aux fruits":"mendiants au chocolat et fruits secs","Café gourmand":"tasse de café avec petites douceurs"}
for k in range(58,64): desc[names[k]]=f"sac d'{names[k].lower()} avec un petit dessin de l'animal"
ids=list(range(len(names)))
for g in range(12):
    chunk=ids[g*16:(g+1)*16]
    cols,rows=(4,4) if len(chunk)==16 else (4,3)
    block(f"Icônes {g+1}/12",f"icones-{g+1:02d}",cols,rows,
      "Ce sont des icônes de produits pour l'inventaire du jeu, vues légèrement de face, comme le pot de confiture et le pain de la planche.",
      [desc.get(names[i],names[i]) for i in chunk],[f"p{i}" for i in chunk])

# ---------- 2. Cultures ----------
W("\n## 2. Cultures des champs (5 images)\nChaque ligne = 2 cultures : jeune pousse puis plant mûr.\n")
crops=[0,1,2,12,13]+list(range(64,98))
for g in range(5):
    chunk=crops[g*8:(g+1)*8];items=[];keys=[]
    for i in chunk:
        items+= [f"{names[i]} : jeune pousse verte",f"{names[i]} : plant mûr prêt à récolter"];keys+=[f"c{i}a",f"c{i}b"]
    if len(chunk)<8:
        items+=["petite motte de terre labourée","petite touffe de jeunes pousses génériques"];keys+=["terre","pousse"]
    rows=len(items)//4
    block(f"Cultures {g+1}/5",f"cultures-{g+1}",4,rows,
      "Ce sont des plants pour les champs, petits et trapus, plantés en pleine terre, vus un peu d'en haut en isométrique.",items,keys)

# ---------- 2b. Sol des champs ----------
W("\n## 2 bis. Sol des champs (1 image)\nTextures vues **exactement du dessus**, que je remets moi-même en perspective isométrique sur les parcelles.\n")
block("Sol des champs","sol-1",2,2,
  "Ce sont des textures carrées vues exactement du dessus (vue de dessus à plat, pas en perspective), qui remplissent toute leur case jusqu'aux bords, sans contour, pour le sol des champs d'un jeu de ferme.",
  ["terre labourée brun chaud avec 4 sillons parallèles bien marqués, quelques petits cailloux",
   "la même terre labourée mais fraîchement semée : plus sombre et humide, petites buttes de terre sur les sillons",
   "planches de bois clair posées côte à côte (texture de bordure de potager)",
   "paroi de terre vue de face : tranche de terre brune avec racines fines et petits cailloux (côté d'une planche de potager surélevée)"],
  ["sol:laboure","sol:seme","sol:bois","sol:cote"],
  "Crée une grille de 2 × 2 textures carrées de même taille. Chaque texture remplit entièrement sa case, jusqu'aux bords, et doit pouvoir se répéter sans raccord visible. Sépare les 4 textures par une fine bande magenta #FF00FF. Sans texte, sans numéro, sans contour. Image carrée, haute résolution.")

# ---------- 3. Arbres ----------
W("\n## 3. Arbres du verger et du décor (3 images)\nVerger : chaque ligne = 2 arbres, sans fruits puis chargé de fruits mûrs.\n")
trees=[("Pommier","pommes rouges"),("Cerisier","cerises"),("Citronnier","citrons"),("Framboisier","framboises (buisson)")]+[(t[0],t[1].lower()+("s" if not t[1].endswith("s") else "")) for t in d['trees22']]
def tpair(t):return [f"{t[0]} sans fruits",f"{t[0]} chargé de {t[1]}"],[f"t:{t[0]}:a",f"t:{t[0]}:b"]
for g in range(2):
    items=[];keys=[]
    for t in trees[g*8:(g+1)*8]:
        a,b=tpair(t);items+=a;keys+=b
    block(f"Arbres fruitiers {g+1}/3",f"arbres-{g+1}",4,4,"Ce sont des arbres et arbustes fruitiers de verger, en isométrique, le pied bien visible.",items,keys)
a,b=tpair(trees[16]);items=a+["Chêne","Hêtre","Bouleau","Érable","Peuplier","Saule pleureur","Cerisier en fleurs (roses)","Buisson rond","Sapin","Sapin bleu","Rocher","Souche d'arbre","Gros rocher moussu","Petit buisson fleuri"]
keys=b+["d:chene","d:hetre","d:bouleau","d:erable","d:peuplier","d:saule","d:cerisier_fleurs","d:buisson","d:sapin","d:sapin_bleu","o:rocher","o:souche","o:gros_rocher","d:buisson_fleuri"]
block("Arbres 3/3 (dernier fruitier, arbres du décor, obstacles)","arbres-3",4,4,"Arbres et éléments de décor naturels, en isométrique, le pied bien visible.",items,keys)

# ---------- 4. Ateliers ----------
W("\n## 4. Ateliers et machines (5 images de 4)\n**Important** : base en losange isométrique à 45°, même angle que la grange.\n")
shopdesc=["Boulangerie (four à pain, cheminée)","Laiterie (bidons de lait)","Fabrique d'aliments (sacs, trémie)","Confiturerie (pots, chaudron)",
 "Atelier de tissage (métier à tisser)","Pâtisserie (vitrine de gâteaux)","Cuisine du pré (marmite, cheminée)","Pressoir (pressoir à fruits en bois)",
 "Cabane du pêcheur (filets, barque)","Savonnerie (savons colorés)","Sucrerie (rose, cristaux de sucre)","Filature (rouet, pelotes)",
 "Moulin à huile (meule, jarres)","Salon de thé (théières, auvent)","Conserverie (bocaux sur étagères)","Chocolaterie (chocolat, auvent marron)",
 "Glacier (cornets géants, auvent rayé)","Serre tropicale (verre et armature blanche, palmier à l'intérieur)","Parfumerie (flacons élégants)","Confiserie fine (bonbonnières, auvent pastel)"]
for g in range(5):
    block(f"Ateliers {g+1}/5",f"ateliers-{g+1}",2,2,
      "Ce sont de petits bâtiments d'atelier pour une ferme, vus en isométrique avec la base en losange à 45°, exactement le même angle que la grange jointe, chacun posé seul sur sa propre case.",
      shopdesc[g*4:(g+1)*4],[f"s{i}" for i in range(g*4,g*4+4)])

# ---------- 5. Décorations ----------
W("\n## 5. Décorations (2 images)\n")
deco=[("Puits",21),("Fontaine",22),("Banc",23),("Charrette fleurie",24),("Arche fleurie",25),("Lanternes",26)]+[(n,int(k)) for k,n in d['deco28']]+[("Ruche en bois avec abeilles",30),("Mare aux canards",31)]
block("Décorations 1/2","deco-1",4,4,"Ce sont des décorations à poser dans une ferme, en isométrique.",[n for n,_ in deco[:16]],[f"k{k}" for _,k in deco[:16]])
rest=deco[16:]
block("Décorations 2/2","deco-2",4,3,"Ce sont des décorations à poser dans une ferme, en isométrique.",[n for n,_ in rest],[f"k{k}" for _,k in rest])

# ---------- 6. Compagnons ----------
W("\n## 6. Compagnons (2 images)\nChaque ligne = 2 compagnons : debout puis en train de marcher, **tournés vers la GAUCHE**.\n")
pets=[p[0] for p in d['pets']]+["Chien de ferme","Chat roux"]
for g,(a,b2,cols,rows) in enumerate([(0,8,4,4),(8,14,4,3)]):
    items=[];keys=[]
    for i,n in enumerate(pets[a:b2]):
        items+=[f"{n}, debout",f"{n}, en train de marcher"];keys+=[f"a{a+i}a",f"a{a+i}b"]
    block(f"Compagnons {g+1}/2",f"compagnons-{g+1}",cols,rows,"Ce sont des animaux de compagnie mignons de la ferme, vue isométrique 3/4 légèrement d'en haut, tous tournés vers la GAUCHE.",items,keys)

# ---------- 7. Personnages ----------
W("\n## 7. Personnages (2 images)\nChaque ligne = 1 personnage : debout, marche (pied gauche devant), marche (pied droit devant), portrait en buste. **Tournés vers la GAUCHE.**\n")
ppl=[("Lou, du bistrot du pont : tenue bleue, cheveux châtains, tablier de serveur","lou"),
     ("Malo, de l'épicerie du moulin : tenue verte, cheveux bruns foncés, peau mate","malo"),
     ("Rose, fleuriste du verger : tenue framboise, cheveux auburn, fleur dans les cheveux","rose"),
     ("Nina, de la boulangerie : tenue orange, cheveux bruns, tablier enfariné","nina")]
items=[];keys=[]
for t,k in ppl:
    items+=[f"{t} — debout",f"{t} — marche, pied gauche devant",f"{t} — marche, pied droit devant",f"{t} — portrait en buste souriant"];keys+=[f"h:{k}:{x}" for x in ("debout","marche1","marche2","portrait")]
block("Villageois","personnages-1",4,4,"Ce sont des villageois mignons d'un jeu de ferme, en pied, vue isométrique 3/4 légèrement d'en haut, tournés vers la GAUCHE.",items,keys)
f="Le fermier ou la fermière du joueur : salopette en jean, chemise jaune, chapeau de paille"
block("Fermier","personnages-2",2,2,"C'est le personnage principal d'un jeu de ferme, en pied, vue isométrique 3/4 légèrement d'en haut, tourné vers la GAUCHE.",
  [f+" — debout",f+" — marche, pied gauche devant",f+" — marche, pied droit devant",f+" — portrait en buste souriant"],[f"h:fermier:{x}" for x in ("debout","marche1","marche2","portrait")])

total=len(G)
out.insert(1,f"\n**{total} images au total.** Ordre conseillé : icônes → cultures et sol des champs → compagnons → ateliers → arbres → décorations → personnages.\n")
open('/home/user/le-pre-fleuri/charte/PROMPTS.md','w').write("\n".join(out))
json.dump(G,open('/home/user/le-pre-fleuri/charte/grilles.json','w'),ensure_ascii=False,indent=0)
print(total, sum(len(v[2]) for v in G.values()))
