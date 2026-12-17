# Textes Gemini, partie 3 : nourriture des enclos et icônes des menus.
import json, os
here=os.path.dirname(os.path.abspath(__file__))
G=json.load(open(os.path.join(here,'grilles.json')))
out=[];W=out.append
STYLE=("Dans exactement le style de la planche jointe (3D cartoon doux et peint, couleurs chaudes et vives, lumière en haut à gauche, fin contour brun, formes rondes et mignonnes).")
GRID=("Crée une grille de {c} colonnes × {r} lignes de cases égales, un seul objet entier et centré par case, bien séparé des autres, sans rien qui dépasse sur la case voisine. "
 "Fond uni magenta #FF00FF partout, sans ombre, sans texte, sans numéro, sans bordure de case. Image carrée, haute résolution.")
def block(title,key,c,r,intro,items,keys):
    G[key]=[c,r,keys];W(f"\n### {title}  ·  `{key}`\n")
    W("```\n"+STYLE+" "+intro+"\n"+GRID.format(c=c,r=r)+"\nDans l'ordre de lecture (de gauche à droite, ligne par ligne) :\n"+"\n".join(f"{i+1}. {t}" for i,t in enumerate(items))+"\n```\n")
W("# Textes Gemini · partie 3\nNouvelle conversation, **planche de style jointe**.\n")
block("Nourriture des enclos","nourriture-1",3,2,"Ce sont des mangeoires et de la nourriture posées dans les enclos d'un jeu de ferme, vues en isométrique 3/4 légèrement d'en haut, même angle que la grange.",
 ["longue auge en bois pleine de foin frais","la même auge en bois, vide","auge en bois pleine de pâtée de légumes et de grains (cochons)",
  "petit tas de grains de maïs dorés éparpillés au sol (poules)","petit tas de foin posé au sol","seau en bois rempli d'eau"],
 ["n:auge_foin","n:auge_vide","n:auge_patee","n:grains","n:tas_foin","n:seau"])
block("Icônes des menus","interface-4",4,4,"Ce sont des icônes de menus pour l'interface d'un jeu de ferme mobile, vues de face, très lisibles en petit.",
 ["tête de vache souriante (menu Animaux)","petit atelier avec cheminée (menu Ateliers)","pommier dans un petit pot (menu Verger)","chien et chat assis côte à côte (menu Compagnons)",
  "étal de marché avec auvent rayé (Marché)","marteau et pinceau croisés (Aménager)","panneau de terrain avec flèches vers l'extérieur (Agrandir)","livre de recettes ouvert avec une cuillère (Livre de recettes)",
  "carnet de comptes avec des pièces d'or (Journal des ventes)","panier en osier rempli de produits (Paniers du village)","camionnette de livraison turquoise (Camion)","cible avec une flèche (Défis)",
  "couronne dorée avec un joyau (VIP)","diamant bleu brillant","petit écran de télévision avec un bouton lecture (Vidéo)","sac de pièces d'or (Boutique)"],
 ["ui:animaux","ui:ateliers","ui:verger","ui:compagnons","ui:marche","ui:amenager","ui:agrandir","ui:recettes","ui:ventes","ui:paniers","ui:camion","ui:defis","ui:vip","ui:diamant","ui:video","ui:boutique"])
open(os.path.join(here,'PROMPTS3.md'),'w').write("\n".join(out))
json.dump(G,open(os.path.join(here,'grilles.json'),'w'),ensure_ascii=False,indent=0)
