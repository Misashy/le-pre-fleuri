# Ateliers V63 · plan et prompts Gemini

**Intégrés en V64** (`web/ateliers64.js`, atlas `web/ateliers63.webp` et `web/produits63.webp` faits par `charte/atlas63.py`).

32 nouveaux ateliers en 4 lots de 8, avec nos propres niveaux et recettes (inspirés du genre « jeu de ferme », pas recopiés d'un jeu existant). Ils s'ajoutent aux 20 ateliers déjà en jeu (le dernier, la Confiserie fine, est au niveau 39).

Pour chaque lot : 1 image de bâtiments (grille 4 × 2) et 2 images de produits (grilles 4 × 3). Joins toujours la planche de style et la grange. Les grilles sont déjà déclarées dans `charte/grilles.json`.

Matières nouvelles nécessaires : lingots de cuivre, d'or et d'argent, pierre bleue et argile (mine, niveau 24) ; cire (nouvelle, donnée par la ruche, qui existe déjà depuis la V21 et produit le miel). Leurs prompts sont dans `PROMPTS2.md` §9 et ci-dessous (« matieres-63 »).

## Lot A · niveaux 10 à 28

| Niveau | Atelier | Recettes (ingrédients) |
|---|---|---|
| 10 | **Grill du pré** | Épi de maïs grillé (maïs ×2, beurre) ; Brochettes de légumes (poivron, oignon, aubergine) ; Pommes de terre grillées (pomme de terre ×3, huile de tournesol) |
| 12 | **Popcornerie** | Pop-corn caramel (maïs ×2, sucre) ; Pop-corn au fromage (maïs ×2, fromage) ; Pop-corn pimenté (maïs ×2, piment) |
| 14 | **Four à tourtes** | Quiche aux champignons (farine, œuf ×2, lait, champignon) ; Tourte aux légumes (farine ×2, carotte, chou) ; Tarte à l'oignon (farine, oignon ×2, fromage) |
| 16 | **Atelier de couture** | Robe en coton (tissu de coton ×2) ; Tablier vichy (tissu de coton, tissu indigo) ; Salopette indigo (tissu indigo ×2) |
| 18 | **Crêperie** | Crêpe au sucre (farine, œuf, lait, sucre) ; Crêpe à la confiture (farine, œuf, lait, confiture) ; Galette au fromage (farine, œuf, fromage) |
| 21 | **Bar à soupes** | Velouté de champignons (champignon ×2, lait) ; Soupe à l'oignon (oignon ×2, pain, fromage) ; Gaspacho (tomate ×2, concombre, poivron) |
| 26 | **Bijouterie** | Bracelet en cuivre (lingot de cuivre ×2) ; Bague dorée (lingot d'or, pierre bleue) ; Collier fleuri (lingot d'argent, pivoine) |
| 28 | **Kiosque à café** | Expresso (café ×2) ; Cappuccino (café, lait ×2) ; Café glacé (café, lait, sucre) |

### Bâtiments du lot A  ·  `ateliers-63a`

```
Dans exactement le style de la planche jointe (3D cartoon doux et peint, couleurs chaudes et vives, lumière en haut à gauche, fin contour brun, formes rondes et mignonnes). Crée une grille de 4 × 2 bâtiments séparés, dans l'ordre de lecture : 1. un barbecue champêtre en briques avec une grille fumante, un petit auvent en toile rayée rouge et blanche et une pile de bûches ; 2. une petite carriole à pop-corn rouge et jaune avec une grande cuve vitrée remplie de pop-corn et un auvent rayé ; 3. une maisonnette en pierre avec un gros four à bois voûté, une cheminée qui fume et un plan de travail fariné ; 4. une boutique en bois bleu pastel avec une machine à coudre ancienne en vitrine, des rouleaux de tissu et un mannequin ; 5. un petit chalet breton blanc à toit d'ardoise avec une crêpière ronde en façade et une enseigne en forme de crêpe sans texte ; 6. une cabane en bois avec trois grandes marmites en cuivre qui fument sur le comptoir et des louches suspendues ; 7. une boutique élégante aux volets verts avec une vitrine pleine de bijoux qui scintillent et un petit établi de bijoutier ; 8. un kiosque rond en bois avec une machine à expresso en cuivre, des sacs de grains de café et deux tabourets. Chaque bâtiment est un petit atelier de ferme de la même taille, posé sur une base de 2 × 2 cases. Vue isométrique 3/4 légèrement d'en haut, base en losange à 45°, exactement le même angle que la grange jointe. Sépare les objets par de larges bandes de fond magenta, sans qu'ils se touchent. Fond uni magenta #FF00FF partout, sans sol, sans ombre, sans texte. Image carrée, haute résolution.
```

### Produits du lot A (1/2)  ·  `produits-63a1`

```
Dans exactement le style de la planche jointe (3D cartoon doux et peint, couleurs chaudes et vives, lumière en haut à gauche, fin contour brun, formes rondes et mignonnes). Crée une grille de 4 × 3 icônes séparées, dans l'ordre de lecture : 1. un épi de maïs doré grillé avec une noix de beurre ; 2. deux brochettes de légumes colorés grillés ; 3. des pommes de terre grillées dans une coupelle en métal ; 4. un cornet rayé rempli de pop-corn caramélisé ; 5. un cornet rayé de pop-corn orangé au fromage ; 6. un cornet rayé de pop-corn rouge avec un petit piment ; 7. une quiche dorée aux champignons dans son moule ; 8. une tourte ronde dorée avec une croûte décorée ; 9. une tarte à l'oignon gratinée ; 10. une robe d'été en coton blanc à petites fleurs ; 11. un tablier à carreaux vichy bleu et blanc ; 12. une salopette en toile indigo avec bretelles. Vue légèrement de face, très lisible en petit. Sépare les objets par de larges bandes de fond magenta, sans qu'ils se touchent. Fond uni magenta #FF00FF partout, sans sol, sans ombre, sans texte. Image carrée, haute résolution.
```

### Produits du lot A (2/2)  ·  `produits-63a2`

```
Dans exactement le style de la planche jointe (3D cartoon doux et peint, couleurs chaudes et vives, lumière en haut à gauche, fin contour brun, formes rondes et mignonnes). Crée une grille de 4 × 3 icônes séparées, dans l'ordre de lecture : 1. une crêpe pliée en quatre saupoudrée de sucre ; 2. une crêpe roulée garnie de confiture rouge ; 3. une galette carrée dorée au fromage fondu ; 4. un bol de velouté crémeux avec des champignons ; 5. une soupière en terre de soupe à l'oignon gratinée ; 6. un verre de gaspacho rouge avec une tranche de concombre ; 7. un bracelet en cuivre torsadé ; 8. une bague en or avec une pierre bleue ; 9. un collier en argent avec un pendentif fleur ; 10. une petite tasse d'expresso avec sa crema ; 11. une tasse de cappuccino avec un cœur dans la mousse ; 12. un grand verre de café glacé avec des glaçons et une paille. Vue légèrement de face, très lisible en petit. Sépare les objets par de larges bandes de fond magenta, sans qu'ils se touchent. Fond uni magenta #FF00FF partout, sans sol, sans ombre, sans texte. Image carrée, haute résolution.
```

## Lot B · niveaux 30 à 44

| Niveau | Atelier | Recettes (ingrédients) |
|---|---|---|
| 30 | **Stand de wraps** | Wrap aux légumes (farine, laitue, tomate) ; Falafels (pois chiche ×2, oignon, huile d'olive) ; Wrap au houmous (houmous, farine, concombre) |
| 32 | **Atelier des sauces** | Ketchup (tomate ×3, sucre) ; Mayonnaise (œuf ×2, huile de tournesol) ; Sauce piquante (piment ×2, ail) |
| 34 | **Comptoir du poisson** | Makis de truite (riz, truite) ; Bol de carpe (riz, carpe, concombre) ; Tempura de perche (perche, farine, huile de tournesol) |
| 36 | **Miellerie** | Pain d'épices (farine, miel ×2) ; Nougat au miel (miel, sésame, sucre) ; Sirop de miel-citron (miel, citron) |
| 38 | **Fabrique de bougies** | Bougie au lys (cire, lys) ; Bougie indigo (cire, indigo) ; Photophore citron (cire, citron) |
| 40 | **Fleuriste** | Bouquet champêtre (tournesol, pivoine, lys) ; Couronne de fleurs (pivoine ×2, camomille) ; Composition de lys (lys ×3) |
| 42 | **Comptoir à salades** | Salade grecque (concombre, tomate, olive, fromage) ; Salade de riz à la menthe (riz, menthe, tomate) ; Salade d'été (laitue, pastèque, menthe) |
| 44 | **Distillerie florale** | Huile de camomille (camomille ×3) ; Eau de pivoine (pivoine ×2) ; Huile de menthe (menthe ×3) |

### Bâtiments du lot B  ·  `ateliers-63b`

```
Dans exactement le style de la planche jointe (3D cartoon doux et peint, couleurs chaudes et vives, lumière en haut à gauche, fin contour brun, formes rondes et mignonnes). Crée une grille de 4 × 2 bâtiments séparés, dans l'ordre de lecture : 1. un food-truck vert sauge avec un auvent, une plaque chauffante et des galettes empilées ; 2. une petite cuisine rustique avec des bocaux de sauces colorées sur des étagères et une marmite qui mijote ; 3. un comptoir en bois clair au bord de l'eau, avec un auvent bleu, des poissons sur glace et des bols de riz ; 4. une cabane en bois couleur miel avec des ruches à côté, des pots de miel alignés et un extracteur à manivelle ; 5. un atelier en pierre avec des bougies colorées suspendues par la mèche, une cuve de cire et une vitrine ; 6. une boutique fleurie à la façade rose pâle, avec des seaux de fleurs devant et une vitrine pleine de bouquets ; 7. un comptoir en bois avec des saladiers en bois remplis de légumes frais, sous une pergola de vigne ; 8. un petit laboratoire en briques avec un alambic en cuivre brillant, des fioles colorées et des fleurs qui sèchent. Chaque bâtiment est un petit atelier de ferme de la même taille, posé sur une base de 2 × 2 cases. Vue isométrique 3/4 légèrement d'en haut, base en losange à 45°, exactement le même angle que la grange jointe. Sépare les objets par de larges bandes de fond magenta, sans qu'ils se touchent. Fond uni magenta #FF00FF partout, sans sol, sans ombre, sans texte. Image carrée, haute résolution.
```

### Produits du lot B (1/2)  ·  `produits-63b1`

```
Dans exactement le style de la planche jointe (3D cartoon doux et peint, couleurs chaudes et vives, lumière en haut à gauche, fin contour brun, formes rondes et mignonnes). Crée une grille de 4 × 3 icônes séparées, dans l'ordre de lecture : 1. un wrap roulé coupé en deux, plein de légumes ; 2. une barquette de falafels dorés ; 3. un wrap au houmous et concombre ; 4. une bouteille de ketchup rouge à l'ancienne ; 5. un bocal de mayonnaise jaune pâle ; 6. une petite bouteille de sauce piquante rouge ; 7. une assiette de makis à la truite ; 8. un bol de riz avec des dés de poisson et de concombre ; 9. des tempuras de poisson dorées sur un papier ; 10. une tranche de pain d'épices moelleux ; 11. un morceau de nougat blanc aux graines ; 12. une petite bouteille de sirop doré au citron. Vue légèrement de face, très lisible en petit. Sépare les objets par de larges bandes de fond magenta, sans qu'ils se touchent. Fond uni magenta #FF00FF partout, sans sol, sans ombre, sans texte. Image carrée, haute résolution.
```

### Produits du lot B (2/2)  ·  `produits-63b2`

```
Dans exactement le style de la planche jointe (3D cartoon doux et peint, couleurs chaudes et vives, lumière en haut à gauche, fin contour brun, formes rondes et mignonnes). Crée une grille de 4 × 3 icônes séparées, dans l'ordre de lecture : 1. une bougie blanche dans un pot en verre avec un lys ; 2. une bougie bleue torsadée ; 3. une bougie jaune dans un photophore ; 4. un bouquet de fleurs champêtres noué d'un ruban ; 5. une couronne de fleurs ronde ; 6. un vase de lys blancs ; 7. un saladier de salade grecque avec olives et fromage blanc ; 8. un bol de salade de riz à la menthe ; 9. une assiette de salade avec des dés de pastèque ; 10. une petite fiole d'huile jaune avec une fleur de camomille ; 11. un flacon d'eau florale rose ; 12. une petite fiole d'huile verte avec une feuille de menthe. Vue légèrement de face, très lisible en petit. Sépare les objets par de larges bandes de fond magenta, sans qu'ils se touchent. Fond uni magenta #FF00FF partout, sans sol, sans ombre, sans texte. Image carrée, haute résolution.
```

## Lot C · niveaux 46 à 60

| Niveau | Atelier | Recettes (ingrédients) |
|---|---|---|
| 46 | **Sandwicherie** | Sandwich fromage-tomate (pain, fromage, tomate) ; Club à la truite (pain ×2, truite, laitue) ; Panini aux champignons (pain, fromage, champignon) |
| 48 | **Bar à smoothies** | Smoothie vert (kiwi, concombre, menthe) ; Smoothie banane-miel (banane, lait, miel) ; Smoothie fruits rouges (fraise, framboise, myrtille) |
| 50 | **Fabrique de pâtes** | Pâtes fraîches (farine ×2, œuf) ; Raviolis (pâtes fraîches, fromage) ; Lasagnes (pâtes fraîches, sauce tomate, fromage) |
| 52 | **Wok** | Nouilles sautées (pâtes fraîches, chou, soja) ; Légumes au gingembre (brocoli, poivron, gingembre) ; Riz cantonais (riz, œuf, haricot noir) |
| 54 | **Chapellerie** | Chapeau de paille (blé ×3) ; Bonnet en laine (laine ×2) ; Capeline fleurie (chapeau de paille, pivoine) |
| 56 | **Stand de beignets** | Beignet au sucre (farine, œuf, sucre, huile de tournesol) ; Beignet à la framboise (farine, œuf, framboise, huile de tournesol) ; Churros au chocolat (farine, sucre, tablette de chocolat) |
| 58 | **Comptoir à tacos** | Tacos aux haricots (maïs, haricot noir, tomate) ; Nachos au fromage (maïs ×2, fromage, piment) ; Salsa (tomate ×2, oignon, piment) |
| 60 | **Cabane à omelettes** | Omelette au fromage (œuf ×3, fromage) ; Omelette aux champignons (œuf ×3, champignon) ; Omelette du jardin (œuf ×3, poivron, oignon) |

### Bâtiments du lot C  ·  `ateliers-63c`

```
Dans exactement le style de la planche jointe (3D cartoon doux et peint, couleurs chaudes et vives, lumière en haut à gauche, fin contour brun, formes rondes et mignonnes). Crée une grille de 4 × 2 bâtiments séparés, dans l'ordre de lecture : 1. une échoppe à la façade jaune avec un comptoir vitré rempli de sandwichs et un tableau en ardoise sans texte ; 2. un bar en bois peint de couleurs vives avec trois blenders pleins de smoothies et des fruits empilés ; 3. une boutique italienne en pierre ocre avec une machine à pâtes à manivelle, des nouilles qui sèchent sur des perches ; 4. une cuisine de rue avec un grand wok sur un feu vif, des lanternes en papier rouges et un petit toit courbé ; 5. une boutique étroite et haute à la façade violette avec des chapeaux sur des présentoirs en vitrine ; 6. une roulotte de fête foraine rose et blanche avec une friteuse à beignets et des beignets en vitrine ; 7. une petite cantine colorée à la façade turquoise et orange, avec des guirlandes de fanions et un comptoir ; 8. une cabane en bois avec une grande poêle sur un réchaud, des paniers d'œufs et un poulet en bois sur le toit. Chaque bâtiment est un petit atelier de ferme de la même taille, posé sur une base de 2 × 2 cases. Vue isométrique 3/4 légèrement d'en haut, base en losange à 45°, exactement le même angle que la grange jointe. Sépare les objets par de larges bandes de fond magenta, sans qu'ils se touchent. Fond uni magenta #FF00FF partout, sans sol, sans ombre, sans texte. Image carrée, haute résolution.
```

### Produits du lot C (1/2)  ·  `produits-63c1`

```
Dans exactement le style de la planche jointe (3D cartoon doux et peint, couleurs chaudes et vives, lumière en haut à gauche, fin contour brun, formes rondes et mignonnes). Crée une grille de 4 × 3 icônes séparées, dans l'ordre de lecture : 1. un sandwich triangulaire fromage-tomate ; 2. un club sandwich à étages avec une pique ; 3. un panini grillé rayé ; 4. un grand verre de smoothie vert avec une paille ; 5. un verre de smoothie crème à la banane ; 6. un verre de smoothie violet-rouge avec des baies ; 7. un nid de tagliatelles fraîches ; 8. une assiette de raviolis ; 9. un plat de lasagnes gratinées ; 10. une boîte de nouilles sautées avec des baguettes ; 11. un bol de légumes sautés au gingembre ; 12. un bol de riz sauté aux œufs. Vue légèrement de face, très lisible en petit. Sépare les objets par de larges bandes de fond magenta, sans qu'ils se touchent. Fond uni magenta #FF00FF partout, sans sol, sans ombre, sans texte. Image carrée, haute résolution.
```

### Produits du lot C (2/2)  ·  `produits-63c2`

```
Dans exactement le style de la planche jointe (3D cartoon doux et peint, couleurs chaudes et vives, lumière en haut à gauche, fin contour brun, formes rondes et mignonnes). Crée une grille de 4 × 3 icônes séparées, dans l'ordre de lecture : 1. un chapeau de paille avec un ruban rouge ; 2. un bonnet en laine rayé avec un pompon ; 3. une capeline de paille ornée de fleurs ; 4. un beignet rond saupoudré de sucre ; 5. un beignet fourré qui laisse voir la framboise ; 6. des churros dans un cornet avec un pot de chocolat ; 7. deux tacos garnis de haricots et tomates ; 8. une barquette de nachos au fromage fondu ; 9. un bol de salsa fraîche ; 10. une omelette pliée au fromage dans une poêle ; 11. une omelette aux champignons ; 12. une omelette aux légumes colorés. Vue légèrement de face, très lisible en petit. Sépare les objets par de larges bandes de fond magenta, sans qu'ils se touchent. Fond uni magenta #FF00FF partout, sans sol, sans ombre, sans texte. Image carrée, haute résolution.
```

## Lot D · niveaux 62 à 80

| Niveau | Atelier | Recettes (ingrédients) |
|---|---|---|
| 62 | **Caquelon à fondue** | Fondue au fromage (fromage ×3, pain) ; Fondue au chocolat (tablette de chocolat, fraise, banane) ; Raclette du pré (fromage ×2, pomme de terre, cornichons) |
| 64 | **Atelier du bain** | Bombe de bain (savon au lait de chèvre, lys) ; Sels de bain (sucre, eau de pivoine) ; Huile de massage (huile d'olive, huile de camomille) |
| 66 | **Friteuse** | Chips (pomme de terre ×2, huile de tournesol) ; Beignets d'aubergine (aubergine, farine, huile de tournesol) ; Rondelles d'oignon (oignon ×2, farine, huile de tournesol) |
| 68 | **Atelier de poterie** | Pot en terre (argile ×2) ; Vase peint (argile ×2, indigo) ; Bol en céramique (argile, sucre d'orge à la menthe) |
| 70 | **Caramelerie** | Caramels au beurre (sucre ×2, beurre) ; Fudge au chocolat (sucre, beurre, tablette de chocolat) ; Caramel coco (sucre, noix de coco) |
| 72 | **Yaourtière** | Yaourt nature (lait ×2) ; Yaourt au miel (lait ×2, miel) ; Yaourt à la mangue (lait ×2, mangue) |
| 75 | **Mijoteuse** | Pot-au-feu de légumes (carotte, pomme de terre, chou) ; Curry de pois chiches (pois chiche ×2, gingembre, riz) ; Ragoût de champignons (champignon ×2, oignon, pain) |
| 78 | **Salon des douceurs** | Gaufre au sucre (farine, œuf, lait, sucre) ; Cupcake à la fraise (farine, œuf, beurre, fraise) ; Porridge aux fruits (avoine, lait, myrtille) |

### Bâtiments du lot D  ·  `ateliers-63d`

```
Dans exactement le style de la planche jointe (3D cartoon doux et peint, couleurs chaudes et vives, lumière en haut à gauche, fin contour brun, formes rondes et mignonnes). Crée une grille de 4 × 2 bâtiments séparés, dans l'ordre de lecture : 1. un chalet de montagne en bois sombre avec un grand caquelon fumant en façade et des meules de fromage ; 2. une jolie boutique blanche et turquoise avec des savons empilés, des bocaux de sels colorés et une petite baignoire en vitrine ; 3. une baraque à frites en bois rouge avec une grande friteuse, des cornets en papier et un auvent ; 4. un atelier en terre cuite avec un tour de potier, un four à céramique rond et des pots alignés ; 5. une confiserie à l'ancienne à la façade crème et brune, avec des chaudrons de caramel et des bocaux de bonbons ; 6. une petite laiterie blanche à toit bleu avec des pots de yaourt en verre alignés et une vache dessinée sur la porte ; 7. une cuisine de ferme en pierre avec une énorme cocotte en fonte qui mijote sur le feu et des herbes suspendues ; 8. un salon de thé gourmand rose et menthe avec un gaufrier en façade, des cupcakes en vitrine et un auvent festonné. Chaque bâtiment est un petit atelier de ferme de la même taille, posé sur une base de 2 × 2 cases. Vue isométrique 3/4 légèrement d'en haut, base en losange à 45°, exactement le même angle que la grange jointe. Sépare les objets par de larges bandes de fond magenta, sans qu'ils se touchent. Fond uni magenta #FF00FF partout, sans sol, sans ombre, sans texte. Image carrée, haute résolution.
```

### Produits du lot D (1/2)  ·  `produits-63d1`

```
Dans exactement le style de la planche jointe (3D cartoon doux et peint, couleurs chaudes et vives, lumière en haut à gauche, fin contour brun, formes rondes et mignonnes). Crée une grille de 4 × 3 icônes séparées, dans l'ordre de lecture : 1. un caquelon de fromage fondu avec une fourchette et un morceau de pain ; 2. un caquelon de chocolat avec des fruits ; 3. une assiette de raclette avec pommes de terre ; 4. une bombe de bain ronde rose avec des pétales ; 5. un bocal de sels de bain roses ; 6. un flacon d'huile dorée avec un bouchon en liège ; 7. un sachet de chips ouvert ; 8. des beignets d'aubergine dorés ; 9. une barquette de rondelles d'oignon frites ; 10. un pot en terre cuite orange ; 11. un vase bleu et blanc à motifs de fleurs ; 12. un bol en céramique vert menthe émaillé. Vue légèrement de face, très lisible en petit. Sépare les objets par de larges bandes de fond magenta, sans qu'ils se touchent. Fond uni magenta #FF00FF partout, sans sol, sans ombre, sans texte. Image carrée, haute résolution.
```

### Produits du lot D (2/2)  ·  `produits-63d2`

```
Dans exactement le style de la planche jointe (3D cartoon doux et peint, couleurs chaudes et vives, lumière en haut à gauche, fin contour brun, formes rondes et mignonnes). Crée une grille de 4 × 3 icônes séparées, dans l'ordre de lecture : 1. un sachet de caramels emballés ; 2. des carrés de fudge au chocolat empilés ; 3. des caramels à la noix de coco sur un papier ; 4. un pot de yaourt en verre avec une cuillère ; 5. un pot de yaourt avec un filet de miel ; 6. un pot de yaourt avec une couche de mangue ; 7. une cocotte de légumes mijotés ; 8. un bol de curry jaune avec du riz ; 9. un bol de ragoût de champignons avec du pain ; 10. une gaufre dorée saupoudrée de sucre ; 11. un cupcake avec un glaçage rose et une fraise ; 12. un bol de porridge avec des myrtilles. Vue légèrement de face, très lisible en petit. Sépare les objets par de larges bandes de fond magenta, sans qu'ils se touchent. Fond uni magenta #FF00FF partout, sans sol, sans ombre, sans texte. Image carrée, haute résolution.
```

## Matières de la mine  ·  `matieres-63`

```
Dans exactement le style de la planche jointe (3D cartoon doux et peint, couleurs chaudes et vives, lumière en haut à gauche, fin contour brun, formes rondes et mignonnes). Crée une grille de 2 × 2 icônes séparées, dans l'ordre de lecture : 1. un lingot de cuivre orangé ; 2. un lingot d'argent brillant ; 3. une pierre précieuse bleue taillée ; 4. une motte d'argile rouge-orangé humide. Vue légèrement de face, très lisible en petit. Sépare les objets par de larges bandes de fond magenta, sans qu'ils se touchent. Fond uni magenta #FF00FF partout, sans sol, sans ombre, sans texte. Image carrée, haute résolution.
```
