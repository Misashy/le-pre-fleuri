# Charte graphique du Pré Fleuri (validée le 17/12/2026)

`planche_style.webp` est la référence : à joindre à chaque demande dans l'appli Gemini (avec la grange `web/place0.webp`, et la vache ou le cochon si besoin).

## Style
3D cartoon doux et peint, couleurs chaudes et vives, lumière en haut à gauche, fin contour brun, formes rondes et mignonnes, vue isométrique 3/4 légèrement d'en haut. Fond uni magenta #FF00FF, sans sol, sans ombre, sans texte.

## Méthode
- Objets animés (animaux, personnages) : une image par pose, dans la même conversation Gemini (« exactement le même …, même taille, même angle »). Tournés vers la GAUCHE.
- Petits objets (icônes, cultures, décorations) : grille de 3 × 3 ou 4 × 4 objets séparés sur une seule image.
- Bâtiments et ateliers : préciser « base en losange isométrique, vue à 45°, même angle que la grange ».
- Cultures : plants petits et trapus vus un peu d'en haut, 2 stades (jeune pousse, mûr).

## Outils (Python + Pillow)
- `detoure.py sortie largeur nom=source.png …` : détoure le magenta, cadre commun à toutes les poses, PNG + webp.
- `grille.py source.png sortie lignes colonnes nom1,nom2,…` : détoure et découpe une grille.

`sources/` garde les images originales envoyées par Gemini (avant détourage).

## Textes prêts à l'emploi
- `PROMPTS.md` : icônes, cultures, sol des champs, arbres, ateliers, décorations, compagnons, personnages.
- `PROMPTS2.md` : enclos, clôtures, sols du décor, bâtiments principaux, village, pêche, port, carrière, interface + **modèle pour tout nouvel élément**.
- Règle : chaque fois qu'on ajoute un élément au jeu, fournir à l'utilisateur son texte Gemini prêt à copier (modèle en fin de `PROMPTS2.md`), et ajouter sa grille dans `grilles.json`.
