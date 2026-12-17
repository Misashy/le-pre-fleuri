# Textes Gemini, partie 2 : tout ce qui reste à refaire + modèle pour les futurs éléments.
import json, os
here=os.path.dirname(os.path.abspath(__file__))
G=json.load(open(os.path.join(here,'grilles.json')))
out=[];W=out.append
STYLE=("Dans exactement le style de la planche jointe (3D cartoon doux et peint, couleurs chaudes et vives, "
 "lumière en haut à gauche, fin contour brun, formes rondes et mignonnes).")
GRID=("Crée une grille de {c} colonnes × {r} lignes de cases égales, un seul objet entier et centré par case, bien séparé des autres, "
 "sans rien qui dépasse sur la case voisine. Fond uni magenta #FF00FF partout, sans ombre, sans texte, sans numéro, sans bordure de case. "
 "Image carrée, haute résolution.")
ISO="Vue isométrique 3/4 légèrement d'en haut, base en losange à 45°, exactement le même angle que la grange jointe."
def block(title,key,c,r,intro,items,keys,gtxt=None):
    assert len(items)==len(keys)<=c*r; G[key]=[c,r,keys]
    W(f"\n### {title}  ·  `{key}`\n")
    W("```\n"+STYLE+" "+intro+"\n"+(gtxt or GRID.format(c=c,r=r))+"\nDans l'ordre de lecture (de gauche à droite, ligne par ligne) :\n"+"\n".join(f"{i+1}. {t}" for i,t in enumerate(items))+"\n```\n")

W("# Textes Gemini · partie 2 : tout le reste du jeu\n")
W("Même méthode : nouvelle conversation par section, **planche de style + grange jointes**, puis envoie-moi les images (pas besoin de les nommer).\n")

W("\n## 1. Enclos des animaux (2 images)\nEnclos **vides** (les animaux sont ajoutés par le jeu), clôture basse pour qu'on voie les animaux.\n")
pen="enclos vide vu en isométrique, base en losange à 45° (même angle que la grange), sol qui remplit tout le losange, clôture basse tout autour, petit abri au fond à droite, mangeoire ou abreuvoir, aucun animal"
block("Enclos 1/2","enclos-1",2,2,"Ce sont de grands enclos pour animaux de ferme. "+ISO,
 [f"Pré des vaches : {pen}, herbe grasse, clôture en bois blanc, petite étable rouge",
  f"Porcherie : {pen}, terre et flaque de boue, clôture en bois brun, cabane en bois, baignoire-abreuvoir",
  f"Bergerie : {pen}, herbe et paille, clôture en bois clair, abri de bergerie, botte de foin",
  f"Chèvrerie : {pen}, herbe et rochers pour grimper, clôture en bois, petit abri, auge"],
 ["pen:10","pen:11","pen:12","pen:18"])
block("Enclos 2/2","enclos-2",2,2,"Ce sont de grands enclos pour animaux de ferme. "+ISO,
 [f"Écurie : {pen}, sable clair, clôture en bois rouge, petite écurie avec porte, abreuvoir",
  f"Cour du poulailler : {pen}, terre battue avec grains, grillage à poules, sans le poulailler (je garde le poulailler séparé)",
  "Mare aux canards seule, en isométrique, eau bleue avec nénuphars et roseaux, sans canards",
  "Ruche en bois seule avec quelques fleurs autour, sans abeilles"],
 ["pen:19","pen:1","mare","ruche"])

W("\n## 2. Clôtures et éléments de chemin (1 image)\n")
block("Clôtures","clotures-1",3,2,"Ce sont des éléments de clôture en bois pour entourer une ferme. "+ISO,
 ["un segment de clôture en bois (2 poteaux et 2 traverses) orienté le long de la diagonale qui monte vers la droite",
  "le même segment orienté le long de la diagonale qui monte vers la gauche",
  "un poteau de clôture seul",
  "un portail de ferme en bois, ouvert",
  "une barrière de chantier rayée rouge et blanc (limite de terrain à acheter)",
  "un panneau en bois « À vendre » planté dans l'herbe"],
 ["cl:droite","cl:gauche","cl:poteau","cl:portail","cl:chantier","cl:vendre"])

W("\n## 3. Sols du décor (1 image)\nTextures vues **exactement du dessus**, que je mets moi-même en perspective.\n")
block("Sols","sols-2",2,2,"Ce sont des textures carrées vues exactement du dessus, pour le sol d'un jeu de ferme.",
 ["herbe de prairie vert vif avec de petites nuances et quelques brins plus clairs","chemin de terre battue beige doré avec petits cailloux",
  "pavés de pierre arrondis beige et gris","eau d'étang bleue avec reflets doux"],["sol:herbe","sol:chemin","sol:paves","sol:eau"],
 "Crée une grille de 2 × 2 textures carrées de même taille. Chaque texture remplit entièrement sa case jusqu'aux bords et doit pouvoir se répéter sans raccord visible. Sépare les 4 textures par une fine bande magenta #FF00FF. Sans texte, sans numéro, sans contour. Image carrée, haute résolution.")

W("\n## 4. Bâtiments principaux de la ferme (2 images)\n")
block("Bâtiments 1/2","batiments-1",2,2,"Ce sont les bâtiments principaux d'une ferme, chacun posé seul. "+ISO,
 ["grande grange rouge à toit gris, grande porte en croix blanche, bottes de foin devant","silo à grain rouge et argent avec échelle",
  "étal du marché de la ferme : comptoir en bois avec auvent rayé jaune et blanc, 6 cageots VIDES (3 devant, 3 derrière)","poulailler bleu à toit rouge sur pilotis, petite rampe en bois"],
 ["b:grange","b:silo","b:etal","b:poulailler"])
block("Bâtiments 2/2","batiments-2",2,2,"Ce sont des bâtiments et véhicules d'une ferme. "+ISO,
 ["moulin à vent en pierre blanche à toit rouge, SANS ses ailes","les 4 ailes du moulin seules, en croix, vues de face (pour les faire tourner)",
  "camionnette de livraison turquoise avec benne en bois, tournée vers la GAUCHE","moulin à eau en bois avec sa roue, au bord d'un petit ruisseau"],
 ["b:moulin","b:ailes","b:camion","b:moulin_eau"])

W("\n## 5. Village (2 images)\n")
block("Village 1/2","village-1",2,2,"Ce sont des boutiques d'un petit village, chacune posée seule. "+ISO,
 ["Bistrot du pont : façade bleue, terrasse avec tables","Épicerie du moulin : façade verte, cageots de légumes",
  "Fleurs et verger : boutique rose remplie de fleurs, paniers de fruits","Boulangerie du village : façade orange, auvent rayé, pains en vitrine"],
 ["v:bistrot","v:epicerie","v:fleurs","v:boulangerie"])
block("Village 2/2","village-2",3,2,"Ce sont des éléments de la place d'un village. "+ISO,
 ["grande fontaine de place en pierre avec jet d'eau","lampadaire en fer forgé","banc public en bois et fer",
  "parasol de marché avec petit étal","arbre de place taillé en boule dans un bac en pierre","panneau indicateur en bois à plusieurs flèches"],
 ["v:fontaine","v:lampadaire","v:banc","v:parasol","v:arbre","v:panneau"])

W("\n## 6. Pêche, port et carrière (2 images)\n")
block("Pêche et port","peche-1",2,2,"Ce sont des éléments d'un étang de pêche et d'un petit port. "+ISO,
 ["ponton de pêche en bois avec une canne et un seau","barque en bois sur l'eau, tournée vers la GAUCHE",
  "petit bateau de commerce à voile, tourné vers la GAUCHE","quai du port avec caisses, tonneaux et grue en bois"],
 ["pe:ponton","pe:barque","pe:bateau","pe:quai"])
block("Carrière","carriere-1",2,2,"Ce sont des éléments d'une carrière de pierre. "+ISO,
 ["entrée de mine dans une falaise rocheuse, avec poutres en bois","wagonnet de mine vide sur ses roues",
  "wagonnet de mine plein de pierres et de minerais colorés","rails de mine droits avec traverses en bois"],
 ["ca:entree","ca:vide","ca:plein","ca:rails"])

W("\n## 7. Interface (2 images)\nIcônes des boutons et des menus, vues de face, bien lisibles en petit.\n")
block("Interface 1/2","interface-1",4,4,"Ce sont des icônes de boutons pour l'interface d'un jeu de ferme mobile, vues de face, très lisibles en petit.",
 ["pièce d'or brillante","étoile dorée d'expérience","petite grange rouge (bouton Ma ferme)","presse-papier avec liste cochée (Commandes)",
  "grange avec gros cadenas ouvert (Stocks)","boussole dorée (Explorer)","petit tracteur vert (Garage)","engrenage en bois et laiton (Réglages)",
  "paquet cadeau rouge à ruban","coupe trophée dorée","calendrier à spirale","carnet d'autocollants (album)",
  "parchemin de quête","petite maison de village","deux mains qui se serrent (voisins)","carte au trésor roulée"],
 ["ui:piece","ui:xp","ui:ferme","ui:commandes","ui:stocks","ui:explorer","ui:garage","ui:reglages","ui:cadeau","ui:trophee","ui:calendrier","ui:album","ui:quete","ui:village","ui:voisins","ui:carte"])
block("Interface 2/2","interface-2",4,3,"Ce sont des icônes de matériaux et d'outils pour l'inventaire d'un jeu de ferme, vues légèrement de face.",
 ["rivet métallique","brique rouge","échelle en bois","poutre en bois","rouleau de corde","pot de peinture",
  "hache","pioche","pelle","canne à pêche","jeton de fête doré à motif de fleur","wagonnet miniature (carrière)"],
 ["m:rivet","m:brique","m:echelle","m:poutre","m:corde","m:peinture","o:hache","o:pioche","o:pelle","ui:peche","ui:jeton","ui:carriere"])

W("\n## 8. Textures de l'interface (1 image)\nPour les panneaux, onglets et boutons dans le thème champêtre.\n")
block("Textures d'interface","interface-3",3,2,"Ce sont des textures carrées vues de face pour l'interface d'un jeu de ferme champêtre.",
 ["papier parchemin crème légèrement taché, doux","planches de bois clair miel avec veinures","bois foncé chaud (cadre)",
  "tissu vichy rouge et blanc","toile de jute beige","feuillage vert vif stylisé (bandeau décoratif)"],
 ["ui:parchemin","ui:bois_clair","ui:bois_fonce","ui:vichy","ui:jute","ui:feuillage"],
 "Crée une grille de 3 × 2 textures carrées de même taille. Chaque texture remplit entièrement sa case jusqu'aux bords et doit pouvoir se répéter sans raccord visible. Sépare les textures par une fine bande magenta #FF00FF. Sans texte, sans numéro, sans contour. Image carrée, haute résolution.")

W("\n---\n## Modèle pour tout nouvel élément\nÀ chaque nouvelle fonctionnalité, je te donnerai ce texte déjà rempli. Joins toujours la planche de style et la grange.\n")
W("```\n"+STYLE+" Crée [UN SEUL OBJET / une grille de C × L objets séparés] : [description précise de chaque objet, dans l'ordre de lecture]. "
  "[Pour un bâtiment ou un enclos : "+ISO+"] [Pour un animal ou un personnage : vue isométrique 3/4 légèrement d'en haut, tourné vers la GAUCHE, "
  "et pour les autres poses dans la même conversation : « exactement le même …, même taille, même angle, même fond, mais … »] "
  "[Pour une icône : vue légèrement de face, très lisible en petit.] Fond uni magenta #FF00FF partout, sans sol, sans ombre, sans texte. Image carrée, haute résolution.\n```\n")
n=sum(1 for k in G if k.split('-')[0] in ('enclos','clotures','sols','batiments','village','peche','carriere','interface'))
out.insert(1,f"\n**{n} images.** Reste aussi `arbres-3` (dans PROMPTS.md).\n")
open(os.path.join(here,'PROMPTS2.md'),'w').write("\n".join(out))
json.dump(G,open(os.path.join(here,'grilles.json'),'w'),ensure_ascii=False,indent=0)
print(n)
