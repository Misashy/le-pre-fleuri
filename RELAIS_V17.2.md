# Le Pré Fleuri — Relais V17.2

## Message à copier dans la nouvelle discussion

> Je te confie mon jeu de ferme isométrique Le Pré Fleuri. Décompresse le ZIP, lis RELAIS_V17.2.md, puis travaille sur les sources existantes. Réponds en français. Lance le jeu en local, vérifie les tests et dis-moi ce qui fonctionne avant de proposer trois priorités pour la V18. Attends mon choix avant une refonte. Conserve les graphismes, la progression, les sauvegardes et les commandes tactiles. À chaque livraison, donne-moi un lien web jouable si ton environnement le permet. Précise si le lien est local ou privé. Ne crée pas de ZIP à chaque version.

## Règle permanente (charte peinte)
Chaque nouvel élément graphique ajouté au jeu doit venir avec son texte Gemini prêt à copier pour l'utilisateur (modèle à la fin de `charte/PROMPTS2.md`) et sa grille dans `charte/grilles.json`. Les images sont générées par l'utilisateur dans l'appli Gemini, puis découpées avec `charte/decoupe.py`.

## Reprise rapide

La version de référence est [Le Pré Fleuri V17.2](https://pre-fleuri-7429.timelycatfish32.chatgpt.site). Ce site privé peut être inaccessible au nouveau compte. Les fichiers proviennent de la révision publiée a50a48ff9a5f4fb9b6f730dec04994ffba798c11. Le lanceur local et ce guide ont été ajoutés pour le relais.

1. Extraire le ZIP. Ouvrir un terminal dans le dossier contenant build.mjs.
2. Avec Node.js 24, exécuter `node apercu.mjs` puis ouvrir http://127.0.0.1:4173/ sur la même machine. Arrêter avec Ctrl+C. Autre possibilité avec Python, `python3 -m http.server 4173 --bind 127.0.0.1 --directory web`.
3. Exécuter `node test17.mjs` pour les tests de l’API sociale et `node build.mjs` pour générer dist/server/index.js. Aucune installation npm nécessaire. Modifier web/ et worker/ puis reconstruire. Le dossier dist est généré.

## Sauvegarde de la ferme

Le ZIP transfère le jeu. La progression personnelle reste dans le navigateur d’origine, sous la clé localStorage.preFleuri. Avant de perdre l’accès, ouvrir le jeu sur le navigateur et l’appareil habituels. Dans ⚙️ → Mes sauvegardes → Exporter ma partie, télécharger Pre-Fleuri-….json et en conserver une copie privée. Dans la nouvelle instance, ouvrir ⚙️ → Mes sauvegardes → Importer un fichier, vérifier le niveau et les pièces puis choisir Restaurer. Exporter d’abord toute partie que l’on veut préserver sur la destination. Le JSON reste en version 17 pour la V17.2. Aucun besoin de transmettre ce fichier personnel à l’IA pour poursuivre le développement.

## Expérience recherchée

Jeu original en français pour navigateur sur ordinateur et mobile, inspiré des mécaniques de Hay Day et FarmVille 3. Vue isométrique de haut, déplacement libre de la caméra, zoom, extension de la ferme. Garder les couleurs nettes sans voile blanc, des ombres de contact cohérentes et un ordre d’affichage qui évite l’impression de flottement des bâtiments et barrières. Varier les enclos et les mouvements des animaux. Privilégier la fluidité sur téléphone et laisser un maximum de place au décor.

Le jeu associe cultures et récolte par glissement, élevage, verger, production, silo et grange, ventes, commandes, quêtes, aménagement et agrandissement. On peut aussi explorer la carte, le village et la pêche, ouvrir le journal, trouver les cadeaux et visiter des voisins.

## Dernière livraison validée

- « Ma ferme » ouvre Ferme, Marché, Aménager et Agrandir.
- « Explorer » ouvre Carte, Cadeaux, Voisins, Village et Journal.
- La barre permanente des légumes a été supprimée. Toucher une parcelle vide ouvre un éventail de graines. Conserver les semis et la récolte au glissement.
- Une étoile indique le gain d’XP et rejoint la jauge. Chaque palier de 50 XP déclenche une médaille, des confettis, une mélodie et un bonus de 50 pièces. Préserver le mode léger et la réduction des animations.

## Où intervenir

| Fichiers | Fonction |
| --- | --- |
| web/index.html, web/*.webp | Interface, ordre de chargement des scripts et visuels originaux du projet |
| web/game.js, web/farm.js | État, sauvegarde, panneaux, progression et ferme |
| web/controls.js, web/harvest.js | Interactions, choix des semences, récoltes et transfert JSON |
| web/hud.js, web/hud.css, web/mobile.css | Menus, animations d’XP et adaptation mobile |
| web/animals.js, pasture.js, grove.js, production.js | Animaux, enclos, verger et ateliers dans web/ |
| web/economy.js, boutique.js, edition.js | Économie, boutique et aménagement dans web/ |
| web/neighbors.js, web/view17.js, worker/api.mjs | Voisins, visites et service en ligne |
| worker/index.js, drizzle/, build.mjs | Serveur, migration SQL et construction |

Les scripts du navigateur partagent des variables globales. Conserver leur ordre et vérifier les références HTML et les versions de cache après changement.

## Mise en ligne sur un autre compte

L’aperçu local sert les fichiers du jeu solo. Les fonctions sociales en ligne dépendent de /api/neighbors, d’une base D1 liée sous le nom DB et de l’identité authentifiée fournie par l’hébergement. Pour les réactiver, créer un nouveau projet privé, appliquer drizzle/0000_neighbors.sql sur une base neuve et déployer le Worker généré. Adapter l’authentification si la plateforme change. Seul un serveur de confiance doit fournir oai-authenticated-user-id. Ne jamais accepter une identité déclarée directement par le navigateur. Les comptes, voisins, données de production, accès au site, identifiant de projet et historique Git sont exclus. Un nouvel hébergement aura généralement une nouvelle adresse.

## Contrôles pour la suite

- Vérifier les deux menus sur PC et mobile portrait et paysage. Tester fermeture, zoom, déplacement et semis sans déclencher d’action involontaire.
- Sur une partie de test, passer de 48 à 50 XP avec une récolte de 2 XP. Vérifier un seul bonus de 50 pièces, le nouveau niveau et une jauge à 0/50.
- Tester récolte en série, stockage plein, vente et rechargement. Comparer les stocks avant et après export et import sur une instance de test.
- Pistes V18 à discuter avec le joueur, sans engagement préalable — mesurer la fluidité des grandes fermes sur mobile, améliorer les animations propres à chaque espèce, vérifier les superpositions des clôtures à tous les zooms.

## V18 (reprise avec Claude)

- Fiche des graines : survol à la souris, focus clavier ou appui long (380 ms) sur mobile dans l’éventail de semis. Un appui long n’est pas compté comme un semis.
- Silo et grange : amélioration avec 6 matériaux (s.mats18, niveaux dans s.store18). Silo +20 places, grange +15 places. Le bouton Compléter achète les matériaux manquants. Les matériaux viennent des récoltes, des animaux, des vergers, du camion, du port, des paniers du village et du cadeau du jour.
- Machines 32 à 36 (ateliers 5 à 9) : Pâtisserie (niv. 4), Cuisine du pré (5), Pressoir (6), Cabane du pêcheur (7), Savonnerie (9). Produits 30 à 57. Les recettes s’ouvrent par niveau (r.lvl), et l’XP dépend de la recette (r.xp). Un livre de recettes est accessible depuis Ma ferme.
- Tout se trouve dans web/atelier18.js et web/atelier18.css, chargés juste après farm.js. Les helpers isShop, shopIndex et shopKind sont dans farm.js. L’export JSON est en version 18 : les versions 11 à 17 sont importées et complétées automatiquement.

## V18.1 · sauvegarde du compte

- web/cloud18.js est chargé en dernier. Sur le lien Claude, la partie est aussi enregistrée dans le document `data/users/<id>/farm18`, privé pour chaque joueur, environ 6 s après une action et quand la page est masquée. Ailleurs, rien ne change.
- Au démarrage, si la partie du compte est plus récente et différente, elle est reprise automatiquement quand la partie locale est neuve. Sinon, le jeu demande au joueur laquelle garder. L’autre partie reste dans « Revoir la partie précédente ».
- Sur le lien Claude, l’export passe par la capacité downloads. L’horodatage s.saved18 est mis à jour à chaque save().

## V19 · animaux, commandes urgentes, onglets

- Aliments 58 à 62, un par espèce, fabriqués à la fabrique d’aliments (atelier 2, ex-fabrique de rations). La ration reste acceptée par toutes les espèces. Le blé ne nourrit plus les enclos (les poules gardent le blé).
- Une fois nourris, les animaux grossissent pendant le repas : laine, ventre et pis. Prêts, ils portent une bulle. On les récolte un par un en glissant l’outil sur eux : tondeuse, seau, panier ou brosse. Le bit j de s.herd[i].cut19 marque l’animal j déjà récolté. Quand tous le sont, end repasse à 0. Le bouton « Tout ramasser » reste disponible.
- Commandes urgentes (s.urgent19) : un villageois demande 2 ou 3 produits en 10 min, payés environ 1,8 fois le prix avec beaucoup d’XP et 1 matériau. Elles commencent au niveau 2. Un bouton ⚡ apparaît sous les quêtes.
- « Ma ferme » a 4 onglets : Animaux, Ateliers, Vergers et Compagnons (siteTab19). Les nouveautés de niveau s’affichent avec leurs images (unlockCards19).
- Tout se trouve dans web/animaux19.js et web/animaux19.css, chargés après season.js.

## V20 · poules, fêtes, cadeaux, trophées, moteurs

- Tout se trouve dans web/fete20.js et web/fete20.css, chargés juste avant cloud18.js. Ce fichier enveloppe change, flock7, shear19, deliver19, supply10, thanks15, workView et bonus. Il redéfinit feed, enqueue, cancelLot et queueRow.
- Produit 63 · Aliment pour poules, fabriqué à la fabrique d’aliments (3 blés → 2 aliments). 1 aliment donne 3 œufs. 2 blés en donnent toujours 2 (s.eggs20). 4 aliments sont offerts une seule fois (s.hen20).
- Une bulle rouge apparaît au-dessus des enclos et du poulailler sans repas. Le mouton tondu a une peau rose et quelques brins de laine. Le mouton prêt a une épaisse toison.
- Les fêtes de saison suivent la date : Marché de Noël (déc.-janv.), Chasse aux œufs (févr.-avr.), Fête des moissons (mai-août), Récolte d’automne (sept.-nov.). Chaque gain d’XP peut faire tomber un jeton. Les paliers 10/25/45/70/100 donnent des récompenses, et 3 commandes de fête rapportent aussi des jetons. L’état est dans s.fete20 {key,n,got,asks} et se réinitialise à chaque nouvelle fête. Un bouton flottant apparaît sous le bouton urgent.
- Les villageois offrent un cadeau à chaque nouveau niveau d’amitié et à la première livraison du jour (s.thank20).
- 14 trophées, chacun avec 3 paliers bronze, argent et or (s.troph20). Les compteurs sont dans s.stat20 = [récoltes au glissement, urgences, cadeaux, jetons]. On y accède par Explorer → Trophées ou par Cadeaux.
- Le moteur des machines a 3 niveaux, de −15 % de temps chacun (s.works[i].speed20). Il coûte des pièces, des rivets et des poutres. Chaque lot garde sa durée dans j.d.

## V21 · nouvelles cultures, champs labourés, ruche animée

- Tout se trouve dans web/cultures21.js, chargé après fete20.js. Les styles de l’éventail paginé sont dans fete20.css.
- 34 cultures (produits 64 à 97, table crops21), débloquées du niveau 2 au niveau 20 (level21). Leurs niveaux et durées sont propres au jeu. Elles vont au silo.
- Leurs dessins sont en SVG générés dans le code : plantes dans imgs[id+8] (cropSprite), icônes par art18 et glyph18.
- L’argile n’est pas une culture : elle n’a pas été ajoutée.
- field() est redéfini : une planche surélevée, 4 sillons et 12 plants par parcelle. Chaque pied est recouvert d’une butte de terre. La terre est plus sombre quand elle est semée, et des étincelles marquent une parcelle prête.
- L’éventail de graines montre 6 graines par page, avec des flèches ‹ ›, et seulement les graines débloquées. plantMenu, le garage, la fiche de graine et les nouveautés de niveau tiennent compte du niveau. availableGoods inclut les nouvelles cultures en stock ou semées.
- La ruche (kind 30, déjà présente) a 6 abeilles qui volent vers les fleurs semées (camomille, tournesol, lys, pivoine, indigo) dans un rayon d’environ 520 px. Un pot se remplit à côté. Avec des fleurs proches, elle donne 2 miels en 30 s au lieu de 1 miel en 45 s. Elle apparaît aussi dans l’onglet Animaux.

## V22 · nourriture obligatoire, décor varié, chevauchements, verger, compagnons

- Nourriture : chaque espèce mange uniquement son aliment (58 à 63). La ration et le blé ne nourrissent plus les enclos, les poules ni les canards (les canards mangent l’aliment pour poules).
- web/decor22.js, chargé après cultures21.js :
  - thing() est enveloppé. Hors de la ferme, les pommiers de décor (kind 4 décor) et environ la moitié des sapins deviennent des chênes, hêtres, bouleaux, érables, peupliers, saules, cerisiers en fleurs, buissons ou sapins bleus (wood22). Rien de haut n’est dessiné juste devant la clôture.
  - valid() est enveloppé : les arbres, la ruche et la mare restent à distance des enclos et ateliers, avec une case d’écart devant.
  - Les sapins et rochers à défricher ne bloquent pas un chantier : clear22, appelé à chaque change(), retire ceux qui touchent un enclos ou un atelier.
  - Une réparation unique (s.fix22) déplace les arbres du verger, la ruche ou la mare mal placés.
  - borders() dans farm.js ne dessine plus la clôture de la ferme sous un enclos ou un atelier, quel que soit le côté.
- web/vie22.js, chargé après decor22.js :
  - 13 arbres et buissons (kinds 40 à 52, fruits 98 à 110, table trees22), débloqués du niveau 5 au niveau 18. Ils ajoutent des entrées à orchard11, produce11, dur11 et palette11. Ils sont dessinés par plant11 (formes arbre, buisson et palmier) et proposés dans le catalogue du verger.
  - L’import accepte les kinds 40 à 52 (controls.js et worker/api.mjs).
  - 12 compagnons (s.pets22, position [i,j] ou 0) : âne, lapin, cochon d’Inde, alpaga, paon, flamant rose, cygne, cacatoès, toucan, héron, pélican et ara. Ils sont dessinés dans life11 et débloqués du niveau 2 au niveau 12.

- V22b : « Ma ferme » ouvre directement Animaux (#sites), Ateliers (#shops22), Verger (#grove22) et Compagnons (#pals22). Le titre du panneau suit siteTab19.

## V23 · 7 nouvelles machines et 44 recettes

- Tout se trouve dans web/machines23.js, chargé après vie22.js et avant cloud18.js. Les scripts sont en ?v=23.
- Machines (kinds 53 à 59, ateliers recipes[10] à recipes[16]) :

  | Kind | Machine | Niveau | Prix |
  |---|---|---|---|
  | 53 | Sucrerie | 6 | 130 |
  | 54 | Filature | 7 | 150 |
  | 55 | Moulin à huile | 9 | 160 |
  | 56 | Salon de thé | 10 | 170 |
  | 57 | Conserverie | 11 | 180 |
  | 58 | Chocolaterie | 13 | 200 |
  | 59 | Glacier | 15 | 220 |

  Chacune est ajoutée à machines18, shops, shopPrice, fees, siteLevel18 et shopLook18.
- isShop, shopIndex et shopKind (farm.js) couvrent 53 à 59. Les listes de kinds ont été mises à jour dans animals.js, village.js, production.js et le panneau d’atelier d’atelier18.js. L’import accepte les kinds 53 à 59 (controls.js et worker/api.mjs).
- 44 produits (ids 111 à 154, table products23) : 32 dans les nouvelles machines et 12 dans les anciennes (boulangerie, laiterie, pâtisserie, cuisine, pressoir). Le Sucre (111) sert d’ingrédient à beaucoup d’entre eux. Leurs icônes viennent de draw18 ou de look18.
- availableGoods inclut ces produits quand la machine est posée et la recette débloquée.
- journal.js ignore un atelier dont les recettes ne sont pas encore chargées, parce que launch() s’exécute avant machines23.js.

## V24 · ateliers sur la carte, inspirés de Hay Day

- web/atelier24.js et web/atelier24.css, chargés après machines23.js. Les scripts sont en ?v=24.
- openSite est enveloppé : toucher un atelier n'ouvre plus de fenêtre. Les enclos gardent leur panneau.
  1. Les lots prêts sont ramassés (takeLot), avec une icône qui s'envole.
  2. La caméra se cale doucement sur la machine.
  3. Le plateau #hud24 s'affiche, avec 3 éléments :
     - des bulles de recettes, 8 par page avec ‹ › ;
     - une rangée d'emplacements sous la machine ;
     - un cercle de dépôt pendant le glisser.
- Toucher une bulle montre l'info-bulle : ingrédients x/y en vert ou rouge, durée, XP, prix et bouton Fabriquer. Glisser une bulle sur la machine lance le lot (start24 → enqueue).
- L'emplacement en cours affiche une barre et un minuteur. Un lot en attente porte un ✕ pour l'annuler (cancelLot), et un lot fini un bouton « Prêt ! ».
- La case ＋ achète un emplacement : 9 au maximum, au prix slotCost24 (40, 60, 80, puis 150, 250, 400, 600). Le validateur accepte maintenant w.slots ≤ 9.
- ⋯ ouvre l'ancien panneau 'workshop' (moteur, livre de recettes). ✕, Échap, un toucher sur la carte ou l'ouverture d'un panneau ferme le plateau.
- tap, panel et change sont enveloppés. end24 écoute pointerup en capture, pour que relâcher une bulle sur la carte ne compte pas comme un toucher.
- Avec la réduction des animations ou le mode léger, la caméra ne glisse pas et aucune icône ne s'envole.

## V25 · progression jusqu'au niveau 40, outils, obstacles, enclos en bulles

- Courbe d'XP dans game.js :
  - need25(l) donne l'XP d'un niveau : 50 XP jusqu'au niveau 7, puis de plus en plus. total25[l] est l'XP totale pour atteindre le niveau l (environ 16 400 XP pour le niveau 40).
  - lv25(xp) donne le niveau. levelNow, render, change, cloud18 et la restauration l'utilisent.
  - Une ancienne partie est convertie une seule fois par curve25 (drapeau s.curve25). Elle garde son niveau et son avancée dans le niveau. Un import ou une restauration recharge la page, donc la conversion s'applique aussi.
  - Une montée de niveau rapporte 40 + 10 × niveau pièces.
- web/progres25.js, chargé après atelier24.js :
  - Outils s.tools25 = [hache, pioche, pelle], 3 de chaque au départ. drop18 est enveloppé : un outil peut tomber avec une probabilité de 0,45 × taux.
  - Obstacles (obst25) :

    | Obstacle | Kind | Outil |
    |---|---|---|
    | Sapin | 5 | 1 hache |
    | Rocher | 6 | 1 pioche |
    | Souche | 60 (nouveau) | 1 pelle |
    | Gros rocher | 61 (nouveau) | 2 pioches |

  - Toucher un obstacle ouvre la bulle tapObstacle25. Le mode Défricher (manage) utilise aussi les outils. Retirer et Ranger refusent les obstacles.
  - Défricher donne des pièces, de l'XP, une chance de matériau et une chance d'outil (20 %).
  - buyLand sème des obstacles sur le terrain acheté. Une ferme existante en reçoit 4 une seule fois (s.seed25). Les obstacles ne sont jamais posés près d'un bâtiment ni sur la rangée de la clôture.
  - landLimit des côtés 1 et 3 gagne 3 cases aux niveaux 18, 28 et 36.
  - Récompenses de niveau (levelGift25) : un outil par niveau à partir du niveau 6, les 3 outils tous les 5 niveaux. Elles apparaissent sur les cartes de niveau (unlockCards19).
  - 16 recettes du niveau 21 au niveau 40 (products25, ids 155 à 170). names.length vaut 171.
  - La grange affiche une ligne Outils.
- web/enclos25.js, chargé après progres25.js :
  - Toucher un enclos ou le poulailler depuis la carte ouvre une bulle (#pen25) au lieu du panneau. On peut nourrir en glissant l'aliment sur l'enclos ou avec le bouton, suivre le minuteur, tout ramasser ou acheter un animal.
  - ⋯ ouvre l'ancien panneau.
  - Le glissement sur les animaux pour récolter reste inchangé.
- Les kinds 60 et 61 sont acceptés à l'import (controls.js et worker/api.mjs).

## V26 · bulle des produits prêts, essai de vache détaillée

- web/animaux26.js, chargé après enclos25.js :
  - machines() est redéfinie. Au-dessus d'un atelier dont des lots sont finis, une bulle crème (bubble26) montre jusqu'à 3 icônes de produits et le nombre total. La toucher ramasse les produits (cible = l'atelier).
  - Dans animals.js, l'étiquette « Prêt ! » n'est plus dessinée pour les ateliers : seul le minuteur reste.
- Essai « Animaux détaillés » (s.cute26, Réglages → Graphismes → Animaux), désactivé par défaut. Il redessine seulement la vache (cuteCow26) : grosse tête, yeux brillants, museau rose souriant, joues, cornes, oreilles animées, cloche qui se balance, taches et dégradé.
  - pasture.js appelle cuteCow26 à la place du dessin de la vache quand s.cute26 est vrai. Les animations existantes sont conservées : marche, repas, sommeil, respiration.
- Bibliothèques de sprites : les packs libres trouvés sont en pixel art vus de dessus, sous licence CC BY ou CC BY-SA. Ils ne correspondent pas au style isométrique peint du jeu, donc les animaux restent dessinés en code.

## V27 — Tous les animaux détaillés
- `web/animaux27.js` (chargé après animaux26, avant cloud18) : `cute27(k,o)` dessine vache (cuteCow26), cochon, mouton (laine selon remplissage / tondu), chèvre, cheval, poule ; aides `eye27`, `blush27`, `smile27`, `shape27`, `body27`, `ears27`.
- `pasture.js` `critter` appelle `cute27` par défaut ; `s.cute26===false` = style classique (Réglages › Animaux : Classiques / Détaillés).
- Yeux brillants `eye27` pour les compagnons (vie22.js), le chien et le chat (grove.js).
- Correctif : re-tracer le chemin avant `stroke()` (les `oval()` dans le clip remplaçaient le chemin → anneau sombre).
- Test : test27 (+ planche v27_planche.png). index.html ?v=27.

## V28 — Décorations à poser et charme
- `web/decor28.js` (après animaux27, avant cloud18) : 15 décors kinds 62 à 76 (`deco28` : nom, prix, niveau, charme, hauteur, lueur). Banc fleuri, Réverbère, Grande fontaine, Épouvantail, Jardinière, Pas japonais, Nichoir, Petit moulin, Statue de lapin, Tonneau fleuri, Balançoire ; fêtes : Sapin décoré, Œufs géants, Citrouilles, Bonhomme de neige.
- Dessin en code (`art28`), animé (eau, ailes du moulin, balançoire, oiseaux, guirlandes) et figé si `quiet172()` (mode léger ou réduction des animations). Wrapper `thing`.
- Nuit : wrapper `ambient` → halo + `light28` (ampoule, visage de citrouille, guirlandes) redessinés au-dessus de l’assombrissement.
- Charme : `charm28()` = somme des décors (21 à 26 compris via `charmOld28`). Paliers `tiers28` 10/25/45/70/100 → +5 à +25 % sur les paniers du village (wrapper `terms10`, ligne « charme + » dans le dialogue).
- Catalogue Aménager › Décors : cartes `cards28()` (icônes générées sur canvas, verrou par niveau `lock28`), encadré `charmLine28()`. Réserve : nom et icône via `deco28`.
- Toucher un décor (21 à 26 et 62 à 76) : petit rebond + étincelles + note de charme (`tapDeco28`) au lieu d’ouvrir Aménager.
- Validateur controls.js et worker/api.mjs : kinds jusqu’à 76. Test : test28. index.html ?v=28.

## V29 — Toujours jour et commandes plus vivantes
- Demande du joueur : plus de nuit. village.js : `night=()=>0`, option « Nuit » retirée de l’Ambiance, `s.climate==='nuit'` converti en `'soleil'` au chargement. Les halos de V28 restent en place mais ne s’affichent plus.
- `web/commandes29.js` (après decor28, avant cloud18).
  - Habitants au stand : `vis29` (non sauvegardé), 2 visiteurs (3 dès le niveau 10), à partir du niveau 2. Ils viennent de l’entrée de la route (`door29`) jusqu’aux places devant le stand (`spot29`), bulle `bubble26` avec produits, quantités et coche verte si prêt, pastille de pièces `pill29`. Remplace `farmGuest15`.
  - Toucher : `meet15` enveloppé → si le panier est prêt, livraison directe (`serve29` : supply10, pièces qui volent `coins29`, XP, cœurs, départ joyeux) ; sinon le dialogue habituel. `invite15` fait venir l’habitant au stand.
  - Tableau du camion en cartes (`truckBoard` redéfini), changement de commande ↻, barre de retour du camion, pièces qui volent au départ (`dispatch` enveloppé).
  - Journal des ventes `s.sales29` = [date, type, pièces, réf] (40 max) ; types 0 panier, 1 camion, 2 urgent, 3 village, 4 boutique (réservé). Enveloppes : supply10, deliver, deliver19, deal9. Panneau `panel('sales29')`, bouton en tête des Livraisons (`urgentCard19` enveloppé).
- Test : test29. index.html ?v=29.

## V30 — Ferme plus « peinte »
- `web/peint30.js` (après commandes29, avant cloud18). Réglages › Effets : Simples / Peints (`s.paint30===false` = simples). Rien en mode léger ; figé (`time30()=0`) si les animations sont réduites.
- Corde à linge derrière la grange (`laundry30`, dessinée avant la grange via le wrapper `thing`, suit le retournement).
- Fumée douce des ateliers au repos (`smoke30`, mêmes cheminées que la fumée de travail d’`ambient`).
- Moulin à eau sur la rivière à y = −160 (`watermill30`) : roue qui tourne, éclaboussures, cabane qui fume.
- Moineaux qui picorent sur la route du camion (`birds30`), s’envolent quand le camion roule (`scare30`) et reviennent.
- `light30` (wrapper `weather13`, en coordonnées écran) : rayons de soleil, coups de vent, vignette chaude.
- Test : test30. index.html ?v=30.

## V31 — Refonte graphique, étape 1 : base éclatante
- Choix du joueur : « redessin total », livré par étapes ; ordre ensuite : refonte → équilibrage (11) → album (8).
- `web/style31.js` (après peint30, avant cloud18). Réglages › Graphismes : Classiques / Éclatants (`s.vif31===false` = classiques, `apply31()` bascule et vide les caches de décor).
  - Herbe vive (`grass31`/`pattern31`, remplace `pattern`), pelouse en damier dans la ferme (`lawn31`), chemins dorés (`pathNetwork`, `road9`), fleurs vives (`flowers`), clôtures orangées (`rail`).
  - Images webp de la ferme ravivées une fois au chargement (`boost31` : saturation ×1,5, contraste ; l’image d’origine est gardée dans `orig31`, les SVG sont ignorés).
  - Arbres dessinés en code ravivés (`viv31` sur `crown22`). Vignette V30 adoucie en mode éclatant.
- Test : test31. index.html ?v=31.
- Étapes suivantes prévues : bâtiments principaux, ateliers, arbres et cultures redessinés en code.

## V32 · bâtiments redessinés (style autocollant)
- Nouveau fichier `web/batiments32.js`, chargé après `style31.js` et avant `cloud18.js`. Il n'agit qu'en Graphismes « Éclatants » (`on32()` = `vif31()`).
- Les peintures d'origine restent la base. Les essais d'un redessin entièrement en code donnaient un rendu moins fin.
- Contour cartoon brun foncé (#4a2410) derrière la grange, le poulailler, l'étal, le moulin, le silo et le camion :
  - la silhouette élargie est calculée une fois par image dans `ring32` (`halo32` / `behind32`) ;
  - elle est appliquée par les surcouches de `sprite` et `house9` ;
  - le cache est vidé dans `apply31`.
- Ailes du moulin rayées rouge et blanc, avec contour (surcouche de `wind`).
- Animations dessinées à chaque image (surcouche de `ambient`) :
  - fanion rouge qui flotte sur le silo (`flag32`) ;
  - guirlande de fanions colorés entre la grange et le silo (`bunting32`) ;
  - reflets qui scintillent sur les toits (`shineAll32`), coupés en mode léger ou avec animations réduites.
- Les zones de toucher, les sauvegardes et les commandes tactiles sont inchangées.
- Test : `test32.js` (8 vérifications).
- Prochaine étape : V33, les ateliers et machines dans le même style.

## V33 · ateliers et machines redessinés
- Nouveau fichier `web/ateliers33.js`, chargé après `batiments32.js`. Il n'agit qu'en mode « Éclatants » (`on32()`).
- Surcouche de `siteArt` pour les 17 ateliers (`isShop(k)`) :
  - le contour cartoon est calculé hors écran par `halo33` : on dessine l'atelier, on ne garde que les pixels opaques (pas l'ombre), puis on élargit la silhouette ;
  - le cache `ring33` est indexé par type d'atelier et par sens (normal ou retourné) ;
  - les couleurs sont ravivées par `vivLook33` (copie de `shopLook18` passée dans `viv31`), puis `shopLook18` est remis tel quel après le dessin.
- `busy33` : des étincelles montent au-dessus des ateliers qui travaillent. Elles sont coupées en mode léger ou avec animations réduites.
- Test : `test33.js` (8 vérifications). `test32` accepte maintenant un titre de version supérieur ou égal à 32.

## V34 · arbres, rochers et cultures redessinés
- Nouveau fichier `web/nature34.js`, chargé après `ateliers33.js`. Il n'agit qu'en mode « Éclatants ».
- Contour cartoon sur les images 4 (pommier), 5 (sapin), 6 (rochers) et 8 à 10 (cultures) : ces clés sont ajoutées à `out32`.
- Arbres du décor (`wood22`) : 10 variantes par essence et par saison, dessinées une fois avec leur contour dans `tree34` (au plus 150 en mémoire), puis recopiées. L'échelle et le sens propres à chaque arbre sont conservés. Le défilement est plus léger qu'avant.
- `ripe34` : des reflets scintillent sur les parcelles mûres. Ils sont coupés en mode léger ou avec animations réduites.
- Test : `test34.js` (7 vérifications).
- La refonte graphique (V31 à V34) est terminée. Prochaines étapes : 11 (équilibrage), puis 8 (album de collection).

## V35 · étape 11 : équilibrage
- Nouveau fichier `web/equilibre35.js`, chargé après `nature34.js` et avant `cloud18.js`.
- Prix de vente : une table statique `prix35` de lignes [id, nom, prix]. Un prix n'est appliqué que si le nom correspond.
- Règles appliquées (77 prix changés) :
  - cultures : un champ rapporte au moins 18 + 0,6 × niveau pièces par minute ; le blé reste à part (gratuit) ;
  - recettes : prix au moins égal à (1,25 + 0,005 × niveau) fois les ingrédients, gain d'au moins 12 + 0,4 × niveau pièces par minute ;
  - plafond à 40 + 0,5 × niveau pièces par minute : seuls Sushis, Smoothie tropical et Plateau de fromages baissent ;
  - les aliments pour animaux (Fabrique d'aliments) ne changent pas.
- XP des recettes : au moins round(durée / 60 × (12 + 0,5 × niveau)), recette par recette, jamais en baisse.
- La courbe de niveaux (`need25`) n'est pas modifiée : environ 17 800 XP jusqu'au niveau 40.
- Le serveur ne recalcule aucun prix.
- Tests :
  - `test35.js` (8 vérifications) ;
  - `test18` vérifie maintenant une XP de recette au moins égale à l'ancienne ;
  - `test34` force le réaffichage du décor avant de compter le cache des arbres.

## V36 · étape 8 : album de collection
- Nouveau fichier `web/album36.js`, chargé après `equilibre35.js` et avant `cloud18.js`.
- Données dans `s.album36` (que des nombres entiers, pour que l'export reste relisible) :
  - `p` : produits obtenus ; `d` : décorations posées ; `claim` : pages récompensées ;
  - `start` : date de suivi ; `play` : temps de jeu en secondes entières ;
  - `earned` : pièces gagnées ; `got` : quantités obtenues par produit ; `seen` : dernier stock lu ; `last` : dernier montant de pièces lu.
- `scan36` tourne chaque seconde. À la première ouverture, ce que la ferme possède déjà est reconnu sans notification. Ensuite, chaque nouveauté affiche une bannière `#toast36` ; la toucher ouvre l'album.
- 7 pages, 185 autocollants : Potager, Verger, Ferme et étang, Douceurs, Cuisine et boissons, Artisanat, Décorations. Les aliments pour animaux sont exclus.
- Une page complète rapporte 25 pièces et 6 XP par autocollant, une seule fois (`claim36`).
- Onglet « Ma ferme en chiffres » (`stats36`) : 16 compteurs et le podium « Tes produits stars ».
- Accès : bouton « 📒 Mon album » dans « Cadeaux et succès » (surcouche de `bonus`). Panneau `panel('album36')`.
- Test : `test36.js` (14 vérifications).

## V37 · semer en glissant depuis l'éventail
- Nouveau fichier `web/semis37.js`, chargé après `album36.js`.
- Appuyer sur une graine de l'éventail (`#fan11 button[data-seed]`), garder le clic gauche (ou le doigt), puis passer sur les champs vides : chacun est semé avec `paint()`. Au relâchement, `finish()` affiche le bilan habituel.
- Le geste démarre au-delà de 10 px. Un simple clic sème toujours le champ choisi (`sow11`). L'appui long tactile garde la fiche de la graine.
- Pendant le geste :
  - un calque `.layer37` capte le pointeur : la carte ne bouge pas et rien d'autre n'est touché ;
  - la graine (`.ghost37`) suit le pointeur avec le stock, le prix ou le nombre de semis ;
  - le trajet est découpé en pas de 8 px pour ne sauter aucun champ.
- Le rappel « Glisse une graine sur les champs » s'affiche sous l'éventail (surcouche de `fan11`).
- Le semis et la récolte au glissement depuis la carte sont inchangés.
- Test : `test37.js` (9 vérifications avec une souris réelle simulée).

## V38 · application installable (PWA)
- Nouveaux fichiers dans `web/` :
  - `manifest.webmanifest` (`start_url` et `scope` à `./`, pour que ça marche sous /le-pre-fleuri/ sur GitHub Pages) ;
  - icônes `icone192.png`, `icone512.png`, `icone512m.png` (rognable) et `icone180.png` (Apple) ;
  - `sw.js` : le service worker ;
  - `pwa38.js`, chargé après `semis37.js`.
- `sw.js` :
  - le cache `pre-fleuri-v38` est rempli à l'installation à partir des fichiers cités dans `index.html` ;
  - la page passe par le réseau d'abord, sinon par le cache ;
  - les autres fichiers sont servis depuis le cache puis rafraîchis en arrière-plan ;
  - `/api/` n'est jamais mis en cache ;
  - `prune()` retire les fichiers dont le `?v=` ne correspond plus à la version courante.
- `pwa38.js` : enregistre le service worker et ajoute la rubrique « Application » dans les réglages (surcouche de `qualityMenu13`). Selon l'appareil, elle propose le bouton Installer (`beforeinstallprompt`), l'explication pour iPhone, ou le menu du navigateur.
- `apercu.mjs`, `build.mjs` et `worker/index.js` servent maintenant les fichiers png et webmanifest (toutes les images sont en base64).
- Correctif dans `farm.js` : le premier dessin attend la fin du chargement de la page (DOMContentLoaded). Servis très vite par le cache, les scripts laissaient sinon passer une image avant le chargement d'`animaux27.js` (erreur `eye27 is not defined`).
- Test : `test38.js` (9 vérifications, dont le jeu hors connexion).

## V39 · gestes glissés pour les ateliers
- Gestes glissés qui existaient déjà : semis et récolte (champs), cueillette du verger (`swipe11`), récolte des animaux (`herd19`), plateaux d'ateliers et d'enclos (V24 et V25), graines depuis l'éventail (V37).
- Nouveau fichier `web/gestes39.js`, chargé après `pwa38.js`. Il ajoute des surcouches aux gestionnaires `cv.onpointerdown`, `onpointermove`, `onpointerup` et `onpointercancel`.
- Appuyer sur un atelier qui a un lot prêt, puis glisser au-delà de 6 px (9 px au doigt) : chaque atelier survolé (`shopAt39`, d'après `targets`) livre ses lots prêts avec `collect24`. `active` est remis à sa valeur après chaque ramassage.
- Pendant ce geste, la carte ne défile pas, l'appui long est annulé et aucun panneau ne s'ouvre. À la fin, un bilan s'affiche (ou « Grange pleine »).
- Un simple appui garde son comportement habituel.
- Test : `test39.js` (8 vérifications avec une souris simulée).

## V40 · musique et sons
- Nouveau fichier `web/musique40.js`, chargé après `gestes39.js`.
- Musique générée avec WebAudio, sans fichier audio :
  - `schedule40` programme les notes 0,5 s à l'avance, toutes les 120 ms ;
  - nappe d'accords, basse, mélodie pentatonique (`motif40`, renouvelée toutes les 3 répétitions de 4 mesures), shaker coupé en mode léger ;
  - `moods40` donne le tempo, les accords et le timbre selon la saison (`s.season13`).
- Deux sorties réglables (`bus40`) : musique (passée dans un filtre doux) et effets.
- `tone13` est redéfinie pour passer par le volume des effets.
- Dans `edition.js`, l'ancienne mélodie de 16 notes ne joue plus quand `schedule40` existe. Les sons d'animaux et d'oiseaux restent.
- Réglages : `s.mvol40` (60 par défaut) et `s.fvol40` (80), en entiers de 0 à 100. `s.music13` vaut `true` par défaut s'il n'avait jamais été choisi.
- Rubrique « Son » dans les réglages : boutons sons et musique, deux curseurs. L'ancien bouton de musique est retiré.
- Jingles : passage de niveau (surcouche de `celebrate172`), nouvel autocollant (`toast36`), page d'album complétée (`claim36`).
- Test : `test40.js` (12 vérifications, dont la mesure du niveau sonore avec un analyseur).

## V41 · tutoriel pour débutants
- Nouveau fichier `web/tuto41.js`, chargé après `musique40.js`.
- Rose la fermière guide le joueur en 6 étapes (`steps41`) :
  1. bienvenue ;
  2. récolter en glissant (`s.records[0]` augmente) ;
  3. semer (événement `progress('sow')`, compté par une surcouche de `progress`) ;
  4. ouvrir Stocks ;
  5. ouvrir Commandes ;
  6. conclusion avec un cadeau de 50 pièces et 10 XP, une seule fois (`s.tutoGift41`).
- La flèche `#arrow41` pointe le champ concerné au milieu du potager, ou le bouton de la barre (`#barn`, `#orders`). La bulle `#tuto41` se cache quand un panneau est ouvert.
- `s.tuto41` : 0 à 5 pour l'étape en cours, 99 quand le tutoriel est terminé ou passé. Une ferme avancée (au moins 3 récoltes ou au-delà du niveau 2) reçoit 99 directement.
- « Passer le tutoriel » dans la bulle. Rubrique « Aide » dans les réglages avec « Revoir le tutoriel » (`replay41`).
- Test : `test41.js` (12 vérifications, parcours complet à la souris).

## V42 · Défis de la semaine

- Nouveau fichier `web/defis42.js`, chargé après `tuto41.js`. L'index passe à `?v=42` et « Le Pré Fleuri · V42 ».
- Une semaine va du lundi 0 h au dimanche 24 h, heure locale :
  - `week42()` donne le numéro de la semaine ;
  - `weekEnd42()` donne le lundi suivant à minuit.
- Trois familles de défis (`pool42`). Chaque semaine en tire un par famille selon les bits du numéro de semaine :
  - champs : récolter ou semer ;
  - ventes : vendre des produits ou livrer des commandes ;
  - ateliers : terminer des fabrications ou ramasser des œufs.
- Les objectifs dépendent du niveau atteint au début de la semaine (`l`, plafonné à 40).
- Comptage :
  - par une surcouche de `progress` pour les événements existants ;
  - pour les fabrications, par une surcouche de `takeLot`, à partir de `s.milestones[1]`.
- Sauvegarde, que des entiers :
  - `s.defi42={w,l,n:[a,b,c],got}` ;
  - `s.won42`, masque des décors gagnés (bit `k-77`) ;
  - `s.weeks42`, nombre de semaines réussies.
- Récompense (`claim42`), une fois par semaine quand les 3 défis sont réussis :
  - le décor exclusif de la semaine, rangé dans la réserve (`s.bag`) ;
  - 120 + 10 × niveau pièces et 40 XP.
- 4 décors exclusifs ajoutés à `deco28`/`art28`, kinds 77 à 80, 8 de charme chacun, absents de la boutique (filtre sur `cards28`) et de l'album :
  - 77 Coupe du Pré ;
  - 78 Ruche fleurie (abeilles animées) ;
  - 79 Petite montgolfière ;
  - 80 Arc-en-ciel fleuri.
- Les kinds 77 à 80 sont désormais acceptés par `controls.js` (`decode11`) et `worker/api.mjs`, qui limitent maintenant à 80 au lieu de 76.
- Affichage :
  - un tableau « 🏆 Défis de la semaine » sous le défi du jour, dans Quêtes, avec barres, compte à rebours, décor à gagner et vitrine des 4 décors ;
  - la pastille 🏆 sur le bouton Quêtes quand la récompense attend.
- Le défi est personnel. Une version collective demandera le multijoueur.
- Correctif V41 : la règle `#tuto41{display:flex}` l'emportait sur `[hidden]`. La bulle restait donc visible après « Passer le tutoriel ». Ajout de `#tuto41[hidden],#arrow41[hidden]{display:none!important}`, et `test41` vérifie maintenant la visibilité réelle.
- Test : `test42.js`, 15 vérifications.

## V43 · Mobile plus fluide

- Nouveau fichier `web/mobile43.js`, chargé après `defis42.js`. L'index passe à `?v=43` et « Le Pré Fleuri · V43 ».
- Mesure de départ sur un Pixel 7 simulé, processeur ralenti 4 fois : environ 5 ms de script par image. Le coût vient surtout du redessin continu à environ 60 images/s, même quand rien ne bouge. Les boutons faisaient déjà presque tous au moins 44 px.
- Cadence selon l'activité : une surcouche de `draw` impose un écart minimal entre deux images (`gap43`).
  - `input43` retient la dernière action (pointeur, molette, clavier).
  - Doigt posé ou glissé (`pts.size`, `drag`) : pleine cadence.
  - Repos de plus de 5 s : 30 images/s.
  - Repos de plus de 60 s : 20 images/s.
  - Panneau ouvert : pas de limitation, `draw` gère ce cas lui-même.
  - `frames43` compte les images réellement dessinées.
- Économie de batterie, `s.eco43` (0 Auto, 1 Toujours, 2 Jamais) :
  - quand elle est active, 30 images/s au plus, 15 au repos ;
  - en Auto, elle s'active si `navigator.getBattery` indique 20 % ou moins sans charge (`lowBat43`).
  - Une rubrique des réglages est insérée après Graphismes, par une surcouche de `qualityMenu13`.
- Résolution adaptative, pour la session seulement, rien n'est sauvegardé :
  - `watch43` mesure les intervalles entre images pendant que le joueur agit à pleine cadence ;
  - si la médiane de 45 images dépasse 31 ms, `scale43` baisse de 0,15 (jusqu'à 0,7) et une note s'affiche ;
  - le délai minimal entre deux baisses est de 8 s.
  - `resize` est enveloppé : l'ancien écouteur est retiré, puis remplacé.
- Arrière-plan : `visibilitychange` suspend l'AudioContext quand la page est cachée et le reprend au retour.
- Cibles tactiles :
  - boutons de la bulle du tutoriel à 44 px ;
  - zone de toucher élargie (`::after`) pour l'échange de commande `.swap29` ;
  - curseurs de volume de 44 px de haut sur écran tactile.
- Test : `test43.js`, 16 vérifications (cadences mesurées, batterie, résolution, réglages, cibles, son en arrière-plan).

## V44 · Nouvelle zone : la serre tropicale

- Nouveau fichier `web/serre44.js`, chargé après `mobile43.js`. L'index passe à `?v=44` et « Le Pré Fleuri · V44 ».
- 3 nouveaux ateliers, enregistrés comme ceux de la V23 (`machines18`, `shops`, `shopPrice`, `fees`, `siteLevel18`, `shopLook18`, `recipes`) :
  - kind 81, Serre tropicale, atelier 17, niveau 25, 900 pièces ;
  - kind 82, Parfumerie, atelier 18, niveau 27, 1100 pièces ;
  - kind 83, Confiserie fine, atelier 19, niveau 29, 1300 pièces.
- Plages d'ateliers dans `farm.js` :
  - `isShop` accepte maintenant 81 à 83 ;
  - `shopIndex(k)=k-64` pour k ≥ 60 ;
  - `shopKind(i)=64+i` pour i ≥ 17.
  - Les kinds 60 et 61 restent des obstacles (souche, rocher).
- Autres limites portées à 83 :
  - `ateliers33.js` (boucle des étincelles) ;
  - `production.js` (liste de l'onglet Ateliers) ;
  - `controls.js` (`decode11`) ;
  - `worker/api.mjs`.
- 6 plantes de serre (ids 171 à 176), récoltées 2 par 2 et sans ingrédient : Vanille, Orchidée, Fruit du dragon, Litchi, Kiwi, Safran. Elles ont des icônes SVG propres (`icons44`, `art18` enveloppé, `pics18` pour le canevas).
- 11 recettes (ids 177 à 187) : 5 pour la Parfumerie et 6 pour la Confiserie fine.
  - Prix calculé avec la règle de la V35 : `entrées × (1,25 + 0,005·niveau) + minutes × (14 + 0,4·niveau)`.
  - XP donnée par `xp35`.
- Le dessin de la serre (`serreArt44`) passe par une surcouche de `shop18`, ce qui garde le contour et le style de la V33 : verre, armature blanche, palmier et fleurs à l'intérieur, girouette, reflets animés.
- Le livre de recettes liste désormais aussi les machines de la V23 et de la V44 (`bookOrder18` complété).
- `availableGoods` est enveloppé : les commandes peuvent demander les nouveaux produits une fois l'atelier installé.
- Dans le panneau de la serre, « Fabriquer » devient « Planter ».
- Les anciennes sauvegardes sont complétées automatiquement : `stock` passe à 188 et `works` à 20.
- Test : `test44.js`, 16 vérifications.

## V45 · Maîtrise des cultures

- Nouveau fichier `web/maitrise45.js`, chargé après `serre44.js`. L'index passe à `?v=45` et « Le Pré Fleuri · V45 ».
- Chaque culture des champs (`seedList21`) gagne une étoile à 40, 150 et 400 récoltes (`steps45`).
- Sauvegarde, que des entiers :
  - `s.mast45={id: récoltes}` ;
  - `s.star45={id: étoiles récompensées}`.
- Bonus permanents (`perks45`) :
  - ★ : 15 % de chance d'une unité en plus à la récolte (si le silo a la place) ;
  - ★★ : en plus, la culture pousse 10 % plus vite ;
  - ★★★ : 30 % de chance d'une unité en plus, et pousse 20 % plus vite.
- Récompense à chaque étoile, une seule fois : 50 pièces et 20 XP, puis 150 et 50, puis 400 et 120. Un bandeau `#toast45` s'affiche et ouvre le panneau.
- Branchements :
  - surcouche de `paint`, qui compare le champ avant et après l'appel pour distinguer une récolte d'un semis ;
  - le semis raccourcit `end` (toujours entier) ;
  - surcouche de `finish`, qui affiche une seule note pour les bonus d'un même geste.
- Affichage :
  - des étoiles sur les graines de l'éventail (`.fan45`) ;
  - dans la fiche de la graine, la maîtrise et la durée réduite (barrée) ;
  - le panneau `panel('mast45')` ;
  - un bouton « 🌟 Maîtrise des cultures » dans Cadeaux et succès (`bonus`).
- Test : `test45.js`, 13 vérifications.

## V46 · Ateliers améliorables

- Nouveau fichier `web/niveaux46.js`, chargé après `maitrise45.js`. L'index passe à `?v=46` et « Le Pré Fleuri · V46 ».
- Chaque atelier a un niveau de 1 à 5, sauvegardé dans `s.works[i].lvl46` (entier ; absent = 1). Ce niveau s'ajoute au moteur de la V20 (`speed20`) sans le remplacer.
- Effets par niveau gagné :
  - −4 % de temps, par une surcouche de `lotTime20` ;
  - +5 % de chance de doubler un lot au retrait, par une surcouche de `takeLot`, si la grange a la place. Une note unique « Lot doublé » s'affiche.
- Coût (`cost46`) : `shopPrice × 0,5 × niveau` pièces, arrondi à la dizaine, plus 2 matériaux (`mats18`) en quantité égale au niveau. « Compléter » paie les matériaux manquants à `25 + 10 × niveau` pièces l'unité, comme pour le silo.
- Interface : un bloc « Atelier · niveau n / 5 » sous le moteur, dans le panneau de l'atelier (surcouche de `workView`). La fonction `up46(pay)` fait l'amélioration.
- Décor dessiné par-dessus la scène (surcouche de `ambient`, coordonnées du monde, comme `busy33`) :
  - niveau 2 : pots de fleurs ;
  - niveau 3 : enseigne étoilée ;
  - niveau 4 : enseigne dorée et lanternes ;
  - niveau 5 : étincelles dorées (sans animation en mode calme).
- Test : `test46.js`, 11 vérifications.

## V47 · Résumé d'absence et calendrier de 7 jours

- Fichier `web/calendrier47.js`, chargé après `niveaux46.js` et avant `cloud18.js`.
- Sauvegarde (entiers seulement) : `s.cal47={d,n}`, le jour (`day42()`) du dernier cadeau reçu et le nombre de cadeaux reçus.
- L'heure du dernier passage est rangée à part, dans `localStorage.preFleuri47`, toutes les 15 s et quand l'onglet est caché. Ne jamais appeler `save()` quand l'onglet se cache : un import ou un « retour à la partie » réécrit `localStorage.preFleuri` puis recharge la page, et cette sauvegarde l'écraserait.
- Fiche « Bon retour ! » (`panel('cal47')`) : au chargement ou au retour d'onglet, après 10 minutes d'absence ou plus. Elle n'apparaît ni pendant le tutoriel, ni en visite, ni si un panneau est déjà ouvert. Elle liste les champs mûrs, les lots d'atelier prêts (par atelier), les enclos prêts, les œufs et les ventes d'étal conclues ; sinon « Tout est calme ».
- Calendrier : 7 cadeaux qui tournent en boucle (`gifts47`) : 50 pièces, 2 matériaux, 100 pièces, 3 matériaux, 150 pièces + 20 XP, 5 matériaux, 300 pièces + 50 XP + une décoration de boutique (hors fête et défi) dans le sac. Un cadeau par jour (`claim47`). Un jour manqué ne fait rien perdre.
- Accès : bouton « 📅 Calendrier » dans Cadeaux et succès, pastille rouge sur le bouton Cadeaux quand un cadeau attend. Si un cadeau attend et que la série a commencé, le calendrier s'ouvre seul au chargement.
- Test : `test47.js`, 17 vérifications.

## V48 · Étal qui montre tes produits, bâtiments ancrés dans le pré

Demande de l'utilisateur : voir sur l'étal les objets réellement mis en vente, et des éléments moins « posés ».

### Étal (`web/marche48.js`, `web/etal48.png`)
- L'image de l'étal (`place2.webp`) a 6 cageots de fruits peints. `etal48.png` (même taille) donne la forme exacte de chaque tas peint : rouge = 30 + 40 × n° du cageot. Ce masque a été tiré des couleurs des fruits (enveloppe convexe, coupée au-dessus du bord avant du cageot).
- Cageots 0-2 devant (gauche → droite) = emplacements de vente 1-3 ; cageots 3-4 derrière = emplacements 4-5 ; le cageot 5 garde un bouquet.
- Contenu d'un cageot : produit en vente (icône du produit comme dans les menus, étiquette « ×quantité »), vente conclue (pièces, étiquette « Vendu »), emplacement libre (paille), emplacement pas encore acheté (toile de jute et cadenas).
- Surcouche de `shopArt16` : l'étal du pré et l'aperçu du panneau Marché montrent la même chose. Le dessin est mis en cache (`cache48`) ; `revision++` quand l'étal change (vérifié chaque seconde).

### Ancrage (`web/ancrage48.js`)
- Le contour cartoon V32 (`halo32`) et V33 (`halo33`) s'efface en bas : il reste sur les murs et les toits, plus sur l'îlot d'herbe ni sur le bas des ateliers.
- Touffes d'herbe, parfois une fleur ou un caillou, sur le bord avant de la grange, du poulailler, de l'étal, du silo et des ateliers. Bord calculé une fois depuis l'image (`imageEdge48`) ou un rendu hors écran de l'atelier (`shopEdge48`). Pas d'animation.
- Sous chaque atelier, terre battue et ombre douce peintes au sol (surcouche de `floorPaint`).
- Test : `test48.js`, 13 vérifications.

## V49 · Histoires des villageois

- Fichier `web/histoires49.js`, chargé après `ancrage48.js`.
- Lou, Malo, Rose et Nina (habitants de la place, `people15`) ont chacun une histoire en 5 chapitres (`stories49`) : un texte et une demande de produits.
- Un chapitre s'ouvre selon deux conditions :
  - ton niveau (`lvl` : 1, 3, 5 ou 6, 8 ou 9, 12) ;
  - ton amitié sur la place, `rank15(i) ≥ min(3, n° du chapitre)` : il faut donc livrer des paniers sur la place, jusqu'à « Complicité ».
- Livrer (`tell49`) retire les produits et donne `valeur × 1,5 + 30 + 25 × chapitre` pièces et `10 + 10 × chapitre` XP. Le 5e chapitre offre aussi un souvenir (décoration de boutique dans le sac) et affiche un épilogue.
- Sauvegarde : `s.story49=[n,n,n,n]` (chapitres terminés, entiers).
- Accès : bloc « 📖 Histoires du village » dans Quêtes (surcouche de `dailyBoard`), panneau `panel('vie49')` avec les portraits (`portrait15`/`portraits15`), pastille 📖 sur Quêtes quand un chapitre peut être livré.
- Test : `test49.js`, 15 vérifications.

## V50 · La carrière

- Fichier `web/carriere50.js`, chargé après `histoires49.js`.
- Accès : bouton « ⛏️ Carrière » ajouté au menu Explorer (`#explore172`), panneau `panel('carr50')`.
- Ouverture au niveau 6 en payant 500 pièces de remise en état (`repair50`).
- Expéditions (`trips50`), qui coûtent des pièces et parfois des produits :
  - petit filon : niveau 6, 10 min, 60 pièces, 2 matériaux ;
  - galerie : niveau 9, 30 min, 120 pièces et 1 pain, 4 matériaux ;
  - grande veine : niveau 13, 2 h, 200 pièces, 1 soupe de légumes et 2 pains, 8 matériaux, 35 % de chance d'une pépite d'or (150 à 300 pièces).
- On choisit un matériau visé (`aim50`) : au moins la moitié du butin est de ce matériau, le reste est au hasard parmi les 6 `mats18`.
- 2 wagonnets au départ ; un 3e au niveau 15 pour 800 pièces (`moreCart50`).
- Retour : « Décharger » (`back50`) ou « Tout décharger ». Pastille ⛏️ sur Explorer et sur le bouton Carrière quand un wagonnet est rentré. Le résumé d'absence V47 (`ready47`) le signale aussi.
- Illustration dessinée sur un canevas (`scene50`) : falaise, galerie, rails, wagonnets qui avancent selon le temps restant (sans balancement en mode calme).
- Attention : la règle générale `canvas{position:fixed;inset:0}` de index.html s'applique à tout canevas. Un canevas dans un panneau doit la neutraliser (`position:static`).
- Sauvegarde (entiers) : `s.quarry50={on,carts,pick,runs,jobs:[[type,fin,matériau]]}`.
- Test : `test50.js`, 16 vérifications.

## V51 · Parcours de saison

- Fichier `web/parcours51.js`, chargé après `carriere50.js`.
- 30 paliers pendant la saison en cours (`season20()`, la même que la fête V20). À chaque nouvelle saison, le parcours repart de zéro.
- Points (`pts51`) :
  - récolte d'un champ : 1 ;
  - lot d'atelier récupéré : 3 ;
  - vente d'étal encaissée : 3 ;
  - commande : 6 ;
  - œufs, moulin : 2 ;
  - wagonnet de carrière : 8 ;
  - chapitre de villageois : 20 ;
  - cadeau du calendrier : 5.
- Comment les points sont branchés : surcouches de `progress`, `takeLot`, `back50`, `tell49` et `claim47`.
- Palier k : `40 + 5k` points (3 525 points pour les 30). Au-delà, un coffre bonus (100 pièces et 1 matériau) tous les 150 points.
- Récompenses (`prize51`) :
  - paliers 10, 20 et 30 : décoration (au 20 et au 30, celle de la fête de la saison si elle existe : 76 et 73 en hiver, 74 au printemps, 75 en automne) ; le palier 30 ajoute 500 pièces ;
  - multiples de 5 : pièces et 30 XP ;
  - multiples de 3 : matériaux ;
  - k % 4 = 2 : aliments ;
  - sinon : pièces.
- « Recevoir » (`claim51`) donne toutes les récompenses atteintes d'un coup.
- Accès : bouton « 🛤️ Parcours » en tête du menu Explorer, bloc dans Quêtes, pastille sur Explorer quand une récompense attend, panneau `panel('pass51')` avec la frise des paliers qui défile.
- Sauvegarde (entiers) : `s.pass51={key,pts,got,box}`.
- Test : `test51.js`, 15 vérifications.

## V52 · Animaux vivants et décor implanté
Demande : animaux plus vivants, et décor « vraiment implanté » (plus d'effet objet posé au premier plan).
- `implant52.js` (après parcours51) :
  - fleurs sauvages retirées sous et autour de chaque objet (`covers52`, wrapper `ground`/`flowers`) ; le pré (chunks) est redessiné quand la disposition change (`layout52`, intervalle 400 ms → `chunks.clear()`, `revision++`) ;
  - `floorPaint` : ombre de contact + terre battue irrégulière (`blob52`, `earth52`) sous grange, étal, moulin, silo, ateliers ; feuilles/aiguilles/cailloux et touffes au pied des arbres et rochers (`litter52`) ; ombre fondue autour des enclos ; sentier usé jusqu'au chemin le plus proche si la voie est libre (`trail52`) ;
  - enclos (`habitat`, `ranch9` enveloppés par `softPen52`) : sol aux bords fondus (filtre flou), touffes sur la limite, herbe piétinée et traces de sabots (`edge52`) ;
  - contour cartoon adouci : `halo32`/`halo33` recolorés brun-vert translucide (`recolor52`) ; arbres V34 adoucis directement dans `nature34.js`.
- `vivants52.js` : toucher un animal → petit saut, cri propre à l'espèce (`cry52`), cœurs ; l'enclos s'ouvre comme avant. Siestes de jour (`nap52`, jamais en mangeant ou prête), sauts de joie spontanés (`lift52`, coupés en mode léger / réduction des animations).
- `pasture.js` : 3 crochets (`nap52`, `lift52`, `pet:k*8+j` dans la cible).
- Aucune donnée nouvelle dans la sauvegarde. Mode léger : pas de peinture d'implantation ni de sauts.

## V52.1 · Vrai sol sous les bâtiments peints
- Les images `place0/1/2/12.webp` (grange, poulailler, étal, silo) n'ont plus leur îlot d'herbe peint (découpe par polygone, les objets d'accompagnement sont gardés : foin, tonneau, sacs, buisson). Chargées avec `?v=52` dans `farm.js`.
- `implant52.js` § 6 : `pad52` (dans un wrapper de `sprite`) peint sous ces images une terre battue qui suit le bas du bâtiment (`imageEdge48`), un parvis devant la porte (`door52`), du gravier et des pas japonais. Le sol suit l'image partout (ferme, village, port).
- Contour adouci à 30 % (bâtiments, ateliers, arbres).

## V53 · Vache peinte (sprites générés)
- Clé AI Studio : en Network secret (type « Bearer » dans le formulaire, mais en-tête `x-goog-api-key` et préfixe VIDE). Elle fonctionne, mais l'API refuse les images en formule gratuite (429, quota 0) : il faudrait activer la facturation. Solution retenue : l'utilisateur génère les images dans l'appli Gemini gratuite et les envoie dans le chat.
- Texte utilisé dans Gemini (avec `place0.webp` jointe comme référence de style) : « Crée un sprite pour un jeu de ferme isométrique sur mobile, dans le même style que l'image jointe : 3D cartoon doux et peint, couleurs chaudes, lumière venant d'en haut à gauche. Une seule [animal] entière… Vue isométrique 3/4 légèrement d'en haut, tournée vers la GAUCHE, centrée… Image carrée. Fond uni magenta #FF00FF partout, sans sol, sans herbe, sans ombre, sans texte. » Puis, dans la même conversation : « Exactement la même [animal], même taille, même angle, même fond magenta uni, mais en train de marcher / brouter / couchée en train de dormir ».
- Détourage : script PIL (clé magenta `min(R,B)-G`, alpha entre 40 et 170, couleur dé-mélangée du fond, dépollution du magenta), cadre commun aux 4 poses (les poses restent alignées), 320 px de large, webp q90 (~21 Ko).
- `web/vache53_{debout,marche,broute,dort}.webp` et `web/vache53.js` (après vivants52.js) : surcouche de `cute27` pour k===0. Choix de la pose : `lie>.5` dort, `eat>.5 || nod>.55` broute, marche/debout alternés selon `stride` quand `speed>.12`. Largeur 74 unités, pieds au sol (`foot53` = bas de l'image par pose, 217 pour dort), demi-tour par écrasement horizontal (`turn`), respiration en léger étirement. Retournement, sauts et caresses V52, bulle « prêt », zzz, nourriture et glissement inchangés.
- Réglages → Graphismes → « Vache peinte » Oui/Non (`s.paint53===false` = vache dessinée V27). Visible seulement en animaux « Détaillés ». Aucune autre donnée dans la sauvegarde.
- index.html en `?v=53`, titre « Le Pré Fleuri · V53 ». Vérifié : aucun erreur JS au chargement, captures PC et Pixel 7, test17 OK, build OK.
- Cochon ajouté (même méthode, même conversation Gemini) : `web/cochon53_*.webp`. `vache53.js` gère désormais plusieurs espèces via `sprites53[k]` = {name, w (largeur en unités : vache 74, cochon 58), cx (centre du corps en px), foot (bas des pieds par pose)}. Réglage renommé « Animaux peints » (toujours `s.paint53`).
- Mouton ajouté : `web/mouton53_*.webp` (en laine) et `web/moutontondu53_*.webp` (tondu), cadre commun aux 8 images. `sprites53[2].shorn` est utilisé quand `o.fill<.25` (même seuil que l'ancien dessin). Largeur 62.
- Poule (k=3, w 50, picore = pose broute, couve = pose dort), chèvre (k=4, w 66) et cheval (k=5, w 80) ajoutés : `web/{poule,chevre,cheval}53_*.webp`. Le cheval a un cy de repos différent dans pasture.js (`base` = -25+13·lie au lieu de -19+7·lie). Les 6 animaux de la ferme sont peints.
- Tests en navigateur : un nouveau jeu n'a `henHouse` qu'après un rechargement (const évaluée au chargement de farm.js) ; ne pas utiliser `H` comme variable de test (hauteur de l'écran) ; des orages aléatoires peuvent gâcher une capture.
- Suite : compagnons, puis icônes de produits (grilles 4 × 4), ateliers, cultures, arbres, décorations, personnages (voir charte/README.md).

## Charte graphique générée (validée)
- L'utilisateur a validé une charte graphique complète générée avec l'appli Gemini (abonnement Google AI Plus ; l'API reste sans images). Tout est dans `charte/` : `planche_style.webp` (référence à joindre à chaque demande), `README.md` (style, méthode, consignes par catégorie), outils `detoure.py` et `grille.py`, originaux dans `charte/sources/`.
- Ordre prévu : animaux (mouton, chèvre, cheval, poule) → icônes de produits (grilles 4 × 4) → ateliers → cultures → arbres → décorations → compagnons → personnages. Garder à chaque étape l'ancien style dans les réglages.

## V53 · Charte peinte, étape 1 : icônes, champs, arbres fruitiers
- `web/peint53.js` (après vache53.js), même réglage que les animaux : « Style peint » (`s.paint53`).
- Icônes : `icones53.webp` (16 colonnes × 12, cases de 80 px, case = id du produit). Au chargement, chaque icône est copiée en data URL PNG (`iconUrl53`) ; `product(i)` renvoie alors `<img class="icon">` (tous les styles CSS existants s'appliquent) ; `glyph18` (canevas) lit directement l'atlas.
- Champs : `field` enveloppé. Dessus = texture vue de haut (`sol53_laboure` / `sol53_seme` si semé) projetée sur le losange (sillons dans l'axe j, comme les rangs de plants) ; côtés avant en planches (`sol53_bois`), le droit assombri. Plants : `plantes53.webp` (13 colonnes, cases de 112 px, culture k : pousse 2k, mûr 2k+1, ordre `crops53` = 0,1,2,12,13,64…97). Pousse jusqu'à 50 % puis mûr qui grandit ; léger balancement (coupé si `quiet172()`).
- Arbres : `plant11` enveloppé, `arbres53.webp` (8 colonnes, cases de 200 px, ordre `trees53`, sans fruits = 2n, chargé = 2n+1 au stade 2 ; stade 3 « Tailler » = filtre sépia). Grenadier : ancien dessin en attendant la grille `arbres-3`.
- Découpe : `charte/decoupe.py` (d'après `charte/grilles.json`), planches : `charte/atlas.py`. Originaux des grilles : `charte/sources/grilles/`.
- Reste à intégrer : arbres-3 (grenadier, arbres du décor, obstacles), ateliers, décorations, compagnons, personnages (textes dans `charte/PROMPTS.md`).

## V53 · Charte peinte, étape 2 : ateliers, décorations, compagnons, personnages, budget de test
- `peint53.js` § 4 à 8. Ateliers : `siteArt` enveloppé pour `isShop(k)`, `ateliers53.webp` (5 colonnes, cases de 360 px, case = `shopIndex(k)`), le losange de sol peint (centre (180,262), largeur 340 px) est calé sur l'emprise 2 × 2 (largeur 204 unités). Décorations : `thing` enveloppé pour les kinds 21-26, 30 (ruche) et 62-80 (`deco53.webp`, 7 colonnes, cases de 170 px, tailles `decoSize53`) ; la mare (31) garde l'ancien dessin (ses canards animés). Compagnons : `pet22` enveloppé (`compagnons53.webp`, 7 colonnes, cases de 150 px, debout 2n / marche 2n+1) ; chien et chat : `life11` appelé avec `s.pals` vidé, puis redessinés avec les mêmes trajets. Fermier : `walk7` ; villageois et portraits : `person15` (`personnages53.webp`, 5 colonnes, cases de 180 px, 4 images par personne). Les images regardent à gauche.
- Budget illimité (test) : réglage dans ⚙️, `s.dev53` ; garde 999 999 pièces, l'ancien montant (`s.money53`) revient quand on désactive.
- Textes restants : `charte/PROMPTS2.md` (enclos, clôtures, sols, bâtiments principaux, village, pêche, port, carrière, interface) et `arbres-3` dans `PROMPTS.md`.

## V53 · Confort de jeu et diamants (`web/jeu53.js`, après peint53.js)
- Bulles des villageois et des ateliers : `icon26` lit l'atlas d'icônes peintes.
- Au-dessus des bâtiments, des images au lieu des textes : `label` enveloppé ; « Prêt ! » d'un enclos → bulle avec le produit (`yield9`), « Miel » 28, « Œufs » 29, « Aliment » 63, « Tailler » ✂️. Les minuteurs restent en texte.
- Pommier et arbres : plus de changement de couleur au stade « à tailler ».
- Survol (souris) d'une recette dans le plateau d'atelier : `#hover53` avec nom, ingrédients (quantité requise, stock) et durée.
- Silo et grange : `storage` enveloppé, les lignes à 0 sont retirées (« Ton silo est vide » sinon).
- Diamants `s.gems53` (5 au départ), compteur `#gems53` dans l'en-tête, panneau `panel('gems53')`. Gains : 1,2 % de chance par `drop18`, 1 💎 par niveau (3 tous les 5 niveaux), vidéo +2 💎 (5 par jour, `s.ads53`, **simulée** : à relier à AdMob / H5 Games Ads), packs d'achat (**non branchés**, offerts en mode test `s.dev53`). Coût d'accélération `gemCost53` = 1 💎 par tranche de 4 min.
- Accélérer : bouton 💎 sous la fabrication en cours (`rush53`, décale aussi les lots suivants) ; silo et grange « Compléter · n 💎 » (2 💎 par matériau manquant, `gemStore53`) ; chantiers (`finish53`).
- Chantiers : un atelier ou un enclos jamais construit (`s.built53`, initialisé avec la ferme existante) lance `s.build53[kind]=fin` à sa pose (6 s par pièce de prix, de 30 s à 2 h). Pendant le chantier : bâtiment estompé, échafaudage, barre et minuteur, pas d'animaux, toucher = panneau « Chantier » avec « Terminer maintenant · n 💎 ».
- Accélérer aussi les animaux et les champs (`jeu53.js` § 7) : bouton 💎 sous le minuteur de la bulle d'enclos et du poulailler (`drawPen25` enveloppé, `rushPen53`) ; toucher un champ qui pousse ouvre une bulle (`fan11` enveloppé) « Terminer ce champ » ou « Tous les champs (n) » (`rushField53`, somme des coûts par champ).
- Poulailler : « n œufs ! » devient une bulle œuf + nombre. Mode test étendu (`dev53`) : pièces 999 999, diamants 99 999, silo et grange à 99 999 places, 100 de chaque récolte (`harvest53`) ; à la désactivation, pièces, diamants et places reviennent (`s.dev53bak`), les récoltes restent.

## V53 · Performances (60 images/s sur PC)
- Mesures (Playwright, processeur ÷4 pour simuler un téléphone, profileur CDP) : le coût venait de `imageSmoothingQuality='high'` (retiré), de la terre des champs recalculée à chaque image (mise en cache par état et par palier de zoom : `soilCanvas53`) et surtout de la **reconstruction complète du fond fixe chaque seconde** tant qu'un champ poussait (clé `sceneKey` de farm.js). Clé remplacée par `fieldKey53()` (paliers de 10 % par champ) ; les minuteurs des champs sont dessinés à chaque image (`fieldTimers53`, via `machines`).
- `gap43` (mobile43) ne baisse plus la cadence au repos (60 images/s), sauf économie de batterie.
- Décor préparé pendant les pauses (`prebake53`, une tuile de 512 px toutes les 120 ms autour de la vue).
- Reste : sur un téléphone lent, un à-coup quand on fait défiler loin (reconstruction du fond quand la caméra dépasse la marge `pad`). À traiter avec les **modes graphiques 30 / 60 images/s pour téléphone** demandés par l'utilisateur pour plus tard.
- Fichiers en `?v=54` (index.html, images de peint53/vache53) pour forcer le rechargement ; titre toujours « V53 ».
- À faire ensuite (demande de l'utilisateur) : refaire l'interface (onglets, panneaux, boutons) dans le thème champêtre de la charte ; il enverra aussi le reste des images (PROMPTS2, arbres-3).

## V53 · Charte peinte, étape 3 (`web/monde53.js`, `web/charte53.css`)
- Enclos : `habitat` et `ranch9` enveloppés (`enclos53.webp`, 4 colonnes, cases de 420 px, losange au sol centré (210,306), large de 403 px, calé sur la demi-largeur 136 de l'enclos, ×1,13 si grand enclos) ; `yard` (clôtures dessinées) coupé, les clôtures sont dans l'image. Poulailler : cour peinte + `bat53_poulailler.webp`.
- Bâtiments : `sprite` enveloppé pour les images 0 (grange), 12 (silo), 3 (moulin), 16 (camion) avec `bat53` (mesures du losange, décalage `off` du pied) ; ailes du moulin `bat53_ailes.webp` qui tournent sur l'axe peint (point (110,115) de l'image) ; moulin à eau `watermill30` remplacé. L'étal garde son image (masque des cageots `etal48.png` à refaire pour `bat53_etal.webp`).
- Herbe et chemins : motifs `sol53_herbe` / `sol53_chemin` dans `ground`, `pathNetwork`, `road9`.
- Interface : `ui53.webp` (8 colonnes, cases de 96 px, ordre `uiKeys53`) copié en data URL ; `icon(4|5|6|7)` (pièce, commandes, grange, étoile), boutons du bas, roue des réglages, menu Explorer, matériaux et outils dans `store18`.
- Thème champêtre `charte53.css` (classe `body.p53` quand le style peint est actif) : panneaux parchemin, titres et boutons en planches, onglets et boutons verts feuille.
- Reste : textures `interface-3` (parchemin, bois, vichy…) pour affiner le thème, `arbres-3`, étal, village, pêche/port, carrière, clôtures de la ferme.

## V53 · Garage, allées, Noël, VIP, listes « Ma ferme » (`monde53.js` § 5 à 8)
- Garage retiré (`#garage14`, `#machines14` masqués). Allées devant les bâtiments retirées en style peint (`trail52` coupé).
- Fête de Noël retirée : `token20` ne donne plus de jetons pendant `season20().i===0`, bouton `#fete20` et menu `#feteMenu20` masqués. Les autres fêtes restent.
- VIP 1 à 15 : `s.vip53` (points entiers), paliers `vipSteps53` (10 → 2 800). Points : 1 par diamant acheté ou dépensé (`spend53`, `buy53`), 3 par vidéo. Avantages `vipPerks53(l)` : fabrication −2 %/niveau (`lotTime20`), 5 + l/3 vidéos par jour (`adsMax53`), cadeau quotidien 50·l pièces + ⌈l/2⌉ 💎 (`vipGift53`, `s.vipDay53`). Bouton 👑 dans l'en-tête, panneau `panel('vip53')`, « +100 points » en mode test.
- Listes « Ma ferme » : `siteRow19`, `orchardPanel19`, `palsPanel19`, `listSites` enveloppés ; images peintes (animaux debout, ateliers, arbres chargés, compagnons, ruche, mare) en data URL (`cellUrl53`). Menu « Ma ferme » : icônes Animaux/Ateliers/Verger/Compagnons par CSS (`--i-…`). Marché, Aménager, Agrandir, Livre de recettes : en attente de la grille `interface-4`.
- Textes Gemini partie 3 : `charte/PROMPTS3.md` (nourriture des enclos, icônes des menus).
- Village (`monde53.js` § 9) : pendant `square15`, `sprite` dessine les 4 boutiques peintes (`v53_*.webp`, clés d'image 14 bistrot, 2 épicerie, 15 fleurs, 13 boulangerie). Fontaine, lampadaires et bancs de la place : encore en code (images `v53_fontaine/lampadaire/banc/parasol/arbre/panneau.webp` prêtes).
- Carrière (§ 10) : `scene50` redessinée avec `car53_*.webp` (mêmes positions de wagonnets).
- Émojis (§ 11) : un `MutationObserver` sur `#modal`, les menus et les plateaux remplace les émojis isolés (matériaux, outils, pièce, cadeau, trophée, calendrier, album, carte, pêche…) et ceux en début de bouton par les icônes `ui53` ; retire le bouton « Marché de Noël » pendant Noël.
- Reste à faire : pêche et port (`pe53_*.webp` prêts), mobilier de la place du village, clôtures du tour de la ferme, étal (masque des cageots), nourriture des enclos et icônes des menus (en attente de `nourriture-1` et `interface-4`), `arbres-3`, `interface-3`.
- Voile orangé retiré en style peint (`monde53.js` § 12) : plus de teinte de saison (`weather13` avec `season13()=0`), ni de vignette ni de rayons (`light30`). La pluie et l'orage restent.
- Textes Gemini partie 4 : `charte/PROMPTS4.md` (kit d'interface « cozy champêtre » : boutons en bois de couleurs, onglet vichy, pastille, fenêtre parchemin, bannière, barre, bouton fermer), à découper en 9 morceaux (border-image).

## V53 · Kit d'interface cozy, icônes des menus, nourriture, arbres du décor
- Kit (`kit53_*.webp`, `tex53_*.webp`) en `border-image` 9 morceaux dans `charte53.css` : boutons verts (`.action`, onglet actif), miel (`.wood`), gris (désactivé), pastille (boutons ronds), bouton fermer, fenêtre parchemin à cadre fleuri (`dialog`), bannière de titre (`dialog h2`), fonds parchemin.
- Icônes des menus `ui253.webp` (§ 13) : Ma ferme (Animaux, Ateliers, Verger, Compagnons, Marché, Aménager, Agrandir, Recettes), diamant et VIP de l'en-tête, émojis 📒🧺🚚🎯👑💎📺.
- Nourriture (§ 14) : crochet `trough53(k,u,v)` dans `flock7` (pasture.js) ; grains pour les poules, pâtée pour les cochons, foin pour les autres.
- Décor (§ 15, `decor53.webp`) : `wood22` (chêne, hêtre, bouleau, érable, peuplier, saule, cerisier, buisson, sapin), `sprite(5|6)` (sapins et rochers), obstacles 60/61 (souche, gros rocher), Grenadier du verger.
- Clôtures de la ferme (§ 16) : `rail` dessine `cl53_droite/gauche.webp` entre les deux pieds de poteau (écrasé ×0,62 en hauteur), `post` coupé.
- Étal (§ 17) : `shopArt16` dessine `bat53_etal.webp` et, dans les 6 cageots (`crates53`, coordonnées image 420 × 392), les icônes du produit en vente, les pièces + « Vendu », un cadenas (emplacement non acheté) ou des fleurs (6e cageot). Remplace le masque `etal48.png` en style peint.
- Port, pêche, place (§ 18) : bateau `pe53_bateau` (crochet `boat53()` dans `sea11`, harbor.js), quai `pe53_quai` (sprite 2 pendant `shore11`), fontaine `v53_fontaine` (sprite 22 pendant `glade9`), bancs, lampadaires et panneau ajoutés après `west9`, ponton `pe53_ponton` sur l'étang. Anciens bancs et lampadaires de square.js coupés en style peint, remplacés aux mêmes positions dans le wrapper de `square15`.
- Style peint : plus d'engrenage qui tourne au-dessus des ateliers (animaux26.js `machines`), plus d'étoiles scintillantes (`shineAll32`, `ripe34`, ✨ des champs) ni d'étincelles (`busy33`) ; niveau affiché dans l'étoile (`#level`) ; émojis de la barre du haut, des quêtes et du bouton urgent remplacés (§ 19-20).
- Le bouton de fête Noël (`#fete20`) clignotait (feteTick20 le réaffichait chaque seconde) : masqué en CSS (`display:none!important`, avec `#feteMenu20`). Barre du haut (`#profile`, `#quest`, `#cash`, `#gems53`, `#vip53`, `#urgent19`) en `kit53_barre`, boutons crème du bas en `kit53_miel`.
- Graines offertes (`jeu53.js` § 11) : chaque culture nouvellement débloquée (`openSeeds21`) donne 5 graines en stock, une seule fois (`s.seeds53`, liste d'ids ; initialisée avec les cultures déjà ouvertes).
- Recommencer (§ 12) : bouton dans ⚙️ ; efface les clés `preFleuri*` du navigateur et pose `preFleuriReset53`, qui date la nouvelle partie (`s.saved18`) pour qu'elle remplace aussi la sauvegarde du compte Claude (cloud18) au lieu d'être écrasée par elle.
- Réglages refaits (`monde53.js` § 21) : `panel('settings')` et `panel('guide')` en style peint → 3 onglets (`setTab53`) : Réglages (qualité, style peint, batterie, compteur d'images/s, son), Astuces (`tips53` + revoir le tutoriel), Compte (sauvegardes, application, budget illimité, recommencer). Plus de liste de cultures, de semences ni de niveaux. Les anciens réglages (Classiques/Éclatants, Effets, Animaux) ne sont plus proposés.

## V53 · Vrai départ guidé (`web/tuto53.js`, après monde53.js)
- Nouvelle partie (`s.start53===1` : xp 0 et aucune récolte) : seulement grange (0), silo (9) et étal (2) ; aucun champ (`s.plots=[]`). Poulailler (1) et moulin (3) « garés » hors carte (coordonnées < −50) jusqu'à leur étape ; le pré des vaches (10, recréé par `starter()`) retiré tant que `s.pen53` n'est pas posé.
- Tutoriel : `steps41` remplacé (12 étapes) : bienvenue, poser 1 puis 3 champs (bouton `edit('field')`), semer, attendre ou 💎, récolter, Stocks, mettre en vente à l'étal, Commandes, poulailler (`unpark53(1)`, nourrir), moulin + vache (`unpark53(3)`, `s.pen53`), cadeau (50 pièces, 10 XP, 5 💎, 2 aliments). « Passer » débloque tout.
- Guide : portrait peint de la fermière (personnages53, case 19) à la place de l'émoji 👩‍🌾.
- Profil (`monde53.js` § 22) : bouton VIP de l'en-tête masqué ; `#profile` = étoile + pseudo (`s.name53`, panneau `panel('me53')` pour le changer) + XP + ligne « VIP n » (🎁 si cadeau du jour).
- Clôtures (§ 23) : chaque segment est déformé (`c.transform`) pour coller exactement au bord de la case, plus d'escalier. Banderole (`bunting32`) et linge (`laundry30`) retirés.

## V53 · Pose glissée, progression, marché, tableau des commandes
- Pose glissée (`jeu53.js` § 13) : avec l'outil Champ, Pommier, Sapin ou un décor, glisser pose un élément par case traversée (capture de `pointermove`, `tap0_53`), le `tap` du relâchement est ignoré.
- Champ qui pousse : toucher ouvre la bulle d'accélération (farm.js, pointerdown) s'il n'y a rien de mûr ; plus de faux pour rien.
- Progression (`monde53.js` § 24) : blé et carotte au niveau 1, tomate 2, maïs 3, fraise 4, autres cultures +3 niveaux.
- Marché (§ 25) : `panel('market')` = « Marché entre joueurs bientôt » ; boutons Vendre du silo masqués ; étape étal retirée du tutoriel.
- Bulle de faim peinte (§ 26, `hungry20`) avec l'icône de l'aliment ; bulle du tutoriel dans le cadre fleuri (§ 27).
- Tableau des commandes (§ 28) : à côté de la grange (`boardPos53`), 6 affiches `s.board53` {i villageois, g produits, pay, xp, wait} ; livrer = pièces, XP, +1 amitié (`s.pond.orders[i]`), nouvelle affiche après 45 s ; ↻ change une affiche (5 pièces). Image `tableau53.webp` attendue (texte Gemini : `charte/PROMPTS5.md`), dessin provisoire sinon.
- V53 §28 : tableau des commandes peint (tableau53.webp, image Gemini PROMPTS5) à droite de la grange, clic → panneau Commandes.
- V54 (tuto53.js) : le joueur pose lui-même le poulailler (outil site1, bâtiment « garé » déplacé) ; plus de pré offert (starter désactivé si start53) ; moulin posé via Ma ferme → Ateliers (site3, niveau 3). Déblocages : 1 poulailler · 2 fabrique d'aliments · 3 moulin + vaches · 4 boulangerie + laiterie · 5 cochons + confiturerie · 6 moutons + tissage · 7 chèvres + pâtisserie · 8 cuisine + ruche · 9 chevaux + pressoir · 10 sucrerie · 11 pêcheur + filature · 12 savonnerie · 13 huile · 14 thé · 15 conserverie · 17 chocolaterie · 19 glacier. Recettes et aliments alignés (r.lvl ≥ niveau de l'atelier).
- V54 : PROMPTS6.md (étang + cascade, ponton sans eau, poissons 4×2, eau 2×2, chemin 2×2) et grilles ajoutées ; refonte du coin pêche en attente des images.
- V55 (monde53 §29) : coin pêche peint — étang + cascade (peche53_etang, calé sur l'ellipse de pêche 245×137, k=.7, centre eau 490/570), ponton sans eau (peche53_ponton), poissons nage/saut (poisson53_*), cascade animée par-dessus, eau texturée (eau53_*) pour rivière (river) et mer (shore11) via texturize55 (remplace les couleurs unies par des motifs), chemin village → pont en terre battue (chemin53_terre). Textures rendues raccordables (seam + passe-haut). img53 en ?v=56.
- V56 : croix des champs vides retirées ; fenêtre de niveau #lvl56 (10 s, ✕ + Super !, gains pièces/diamants, déblocages, plus de doublon) ; Stocks = silo peint ; chrono de chantier peint (chrono56, marteau, par image) + ruban rouge/blanc retiré ; #quest décalée de 16 px ; bulles des villageois = produits demandés + coche verte ; rivière animée (monde53 §30, pont et moulin épargnés) ; chemin raccordé au pont ; fontaine reconstruite symétrique ; anciens pommiers du village retirés. PROMPTS7.md : place du village + pont (en attente des images).
- V57 : le mode test (Budget illimité) est une partie à part : activer met la partie classique de côté (preFleuriClassic57) et ouvre/reprend la partie test (preFleuriDev57 : niveau 99, VIP 15, tout débloqué, 100 de chaque produit) ; désactiver rend la partie classique intacte (rechargement). Partie test jamais envoyée au compte (queue18). Badge « PARTIE TEST ».
- V58 : place du village peinte (village53_place, monde53 §31 ; boutiques et noms recalés via shopPos57, anciennes boutiques/guirlandes masquées) et pont peint (pont53, à la place des planches) ; rations retirées (inutiles) ; étang : plus d'étiquette, panneau cliquable (fishPanel58, chances 28/36/36 %, koï rare) ; niveaux ×1,35 dès le niveau 3 (sp58) ; semis : après le choix d'une graine, glisser depuis n'importe quel champ vide (armed58, 20 s) ; tuto : 4 champs, texte final raccourci, carte cadeau peinte (giftCard58) ; poulailler : bulle « Aliment » du toit et bouton ⋯ retirés ; Mes quêtes en onglets (Quêtes / Défis de la semaine / Histoire du village / Saison / Succès), bonus 40 pièces, bouton Commandes et Défis de la ferme retirés ; Succès 1 à 5 étoiles (succ58, 1/2/3/5/10 diamants) ; étal : plus de prix sous le client ; chantier animé (drawBuild58 : montée de bas en haut, échafaudage, marteau) ; Terminer maintenant instantané (revision++) ; Explorer → Monde ; Villageois (villagers58) : affinité 5 cœurs, +8 % pièces et +2 XP par cœur.
- V59 : ancien menu Trophées retiré (remplacé par Succès) ; bouton Villageois avec le portrait de Rose ; menu Monde en grille 2 × 4 (Journal sur une case).
- V60 · fluidité sur téléphone. Mesures (Playwright, Pixel 7, processeur ÷4, défilement continu de 8 s) : une image normale coûte ~2 ms, mais le fond fixe était entièrement redessiné chaque fois que la caméra dépassait la marge `pad` (192 px), soit 80 à 250 ms par reconstruction, ~39 fois en 8 s. Corrections :
  - Défilement par bandes (farm.js, dans `draw`) : si seule la caméra a bougé (`key===sceneKey`), l'ancien fond est recopié décalé dans une 2e toile (`spare`, échange avec `background`/`bg`, devenus `let`) et seule la bande découverte est redessinée (découpe `clip('evenodd')`). Les objets de la file `q` sont triés sur ces bandes (`strips`, `seen60`) ; pendant ce dessin, W et H sont élargis de la marge pour que les tests `inView9` couvrent tout le fond (sinon un objet au bord pouvait manquer). Vérifié au pixel près contre un fond redessiné en entier (5 trajets, 0 écart). `s.scroll60=false` coupe le mode bande.
  - Résultat au 2e passage (zones déjà vues) : images > 50 ms 25 → 5, plus aucune > 100 ms, pire image 100 → 67 ms ; au 1er passage, pire image ~250 → ~80 ms.
  - Essayé sans gain : déclencher les bandes plus tôt (pad/2, pad/3) — le coût fixe par reconstruction (`landscape`, ~8 ms) domine. Piste suivante si besoin : mettre en cache `landscape()`.
  - Réglage « Images par seconde » Auto / 30 / 60 (`web/fluide60.js`, après tuto53.js ; `s.fps60` 0/1/2 ; ligne dans Réglages → Affichage via `fpsRow60`). Auto passe à 30 images/s régulières si la médiane du travail par image dépasse 13 ms, et revient à 60 sous 6 ms (au plus un changement toutes les 6 s). L'économie de batterie (mobile43) reste prioritaire.
  - Fichiers en `?v=64`. Aucune nouvelle image (pas de texte Gemini).
- V60 · APK Android de test (`android/`) : un WebView plein écran qui sert les fichiers de `web/` embarqués (assets/www) sous `https://appassets.androidplatform.net/` (`MainActivity.serve`), sauvegarde dans le localStorage du téléphone, pas de service worker ni d'API en ligne (sw.js et /api/ → 404). Bouton Retour : ferme la fenêtre ou le menu ouvert du jeu, sinon quitte. Construction sans Gradle : `ANDROID_HOME=… bash android/construire_apk.sh` → `dist/LePreFleuri.apk` (build-tools 35.0.0 obligatoire : le d8 de la 34.0.0 plante sur les classes internes). Signée avec `android/cle-test.jks` (clé de TEST, mot de passe `prefleuri`, gardée dans le dépôt pour que les mises à jour s'installent par-dessus). Paquet `fr.prefleuri.jeu`, versionCode 60, Android 7 minimum. À chaque nouvelle version : monter versionCode/versionName dans `android/AndroidManifest.xml` et reconstruire.
- V61 · retours sur téléphone (vidéo de l'utilisateur, APK en paysage). Écran de test : 915×412 et 800×360 (paysage).
  - `web/paysage61.js` (chargé en dernier, après cloud18.js, pour passer après tous les styles injectés) :
    - Clic fantôme : toucher un champ vide ouvrait la roue des graines sous le doigt, puis le `click` automatique qui suit le toucher tombait sur le bouton × du centre et la refermait. Les clics sur `#fan11` sont ignorés 500 ms après son ouverture (`fanAt61`). Choisir une graine sème ce champ (sow11).
    - Paysage imposé : `screen.orientation.lock('landscape')` quand le navigateur l'accepte, sinon écran « Tourne ton téléphone » (`#turn61`, portrait + pointeur tactile + largeur < 600). APK : `android:screenOrientation="sensorLandscape"`. manifest.webmanifest : `"orientation":"landscape"`.
    - Styles `@media (orientation:landscape) and (max-height:520px)` : profil, quête (sous le profil, plus de chevauchement), pièces, diamants et roue des réglages plus petits ; fenêtres (#modal) centrées, cadre 16 px, police 13 px, bannière de titre centrée (police grasse cernée de brun), bouton fermer en haut à droite ; onglets compacts ; Aménager en 4 colonnes (`.catalog .part`) ; matériaux (`.mats18`) et livre de recettes (`.book18`) compacts ; menus Ma ferme et Monde centrés en 4 colonnes × 2, icône au-dessus du texte, sans défilement. Un seul point rouge sur Cadeaux (cal47dot + ready).
  - Netteté (farm.js `resize`) : Moyenne = jusqu'à 2× la taille CSS sur téléphone (avant 1,35×), Élevée = densité réelle de l'écran (jusqu'à 3×), PC 1,5×. Tuiles de décor à la résolution utile : `chunkRes60` (512, 768 ou 1024 px selon step × échelle), réserve limitée à ~96 Mo (`chunkCap60`). jeu53 `bake53`/`prebake53` alignés. Défilement par bandes revérifié au pixel près.
  - Coût mesuré (Pixel 7 simulé, processeur ÷4, sans carte graphique, 2e passage) : pire image ~180 ms au lieu de ~70 ms à l'ancienne résolution. Sur un vrai téléphone (canevas accéléré par la carte graphique) l'écart devrait être bien moindre ; sinon « Images par seconde » Auto passe à 30, mobile43 baisse la résolution si l'appareil peine, et Qualité « Faible » reste disponible.
  - APK reconstruit (versionCode 61, `apk/LePreFleuri.apk`). Fichiers en `?v=65`. Aucune nouvelle image (pas de texte Gemini).
- V62 · retours téléphone (3 captures entourées). `web/paysage62.js`, chargé après paysage61.js :
  - Récolte d'un toucher : `penOpen25` enveloppé ; œufs prêts → `feed()`, produits d'enclos prêts → `tend()`, sans ouvrir la bulle (grange pleine : la grange s'ouvre comme avant). Message « Les animaux ont fini de manger · 💎 » supprimé (jeu53.js `rushPen53` → `change('')`).
  - En-tête : profil sur deux lignes (nom + VIP, puis barre d'XP) ; la quête est placée en JS juste sous le bas réel du profil (`quest62`, au redimensionnement et toutes les 0,7 s), donc plus aucun chevauchement quelle que soit la longueur du pseudo. Les styles compacts s'appliquent aussi aux téléphones tactiles en paysage jusqu'à 760 px de haut (`compact62`).
  - Bulles compactes (poulailler, enclos, ateliers, obstacles) : `.tray24`, `.feed25`, `.gem53`, `.dish24`, `.slot24`… environ deux fois plus petites en paysage téléphone.
  - Moulin à eau retiré (`watermill30` vide).
  - Pont : `pont62.webp` = `pont53.webp` détouré (talus de terre retirés, script PIL : polygone + suppression du vert derrière le garde-corps). Grille `pont-2` + prompt Gemini d'une version native dans PROMPTS2.md.
  - Route : raccord du chemin du village jusqu'au pied gauche du pont, et nouvelle route du pied droit jusqu'à la sortie sud-ouest de la ferme (`road62`), peinte dans les tuiles de sol (`ground` enveloppé) avec la même texture que le chemin du village (repère `lake9`) ; les arbres du décor s'écartent de la route (`thing` enveloppé, `nearRoad62`). Le raccord gauche et le pont sont repassés après `glade9`.
  - Fichiers en `?v=66`. APK versionCode 62.
- V63 · `web/jeu63.js` (après paysage62.js) + petites retouches :
  - Pose d'un nouveau bâtiment au doigt : le premier toucher pose un aperçu (`draft13` + `picked` provisoire), on le fait glisser en restant appuyé, puis « Construire ici » (`place63` rejoue `tap` à la position). À la souris, le clic construit comme avant.
  - Bouton Urgent (#urgent19) compact en paysage téléphone.
  - Emplacements d'atelier en diamants, de plus en plus chers : 2, 3, 5, 8, 12, 18, 25 💎 (`gemSlot63`, `moreSlots` remplacé ; bouton « + » centré, prix sur une ligne).
  - Enclos améliorables niveaux 1 à 3 : capacité `penCap63` (farm.js) = base × niveau, base vaches/cochons/moutons 5, chèvres 4, chevaux 3 ; améliorations aux niveaux (8,18) (10,20) (12,24) (14,28) (16,30) pour 400→2 500 pièces (`upLvl63`, `upCost63`, `a.lv63`). Prix des animaux ×1/×4/×8 selon le remplissage (`sync63` réécrit `animalPrice`). Les `(a.large?4:3)` des anciens fichiers sont remplacés par `penCap63(a)` ; « Agrandir à 4 places » remplacé par `penUpRow63`. Validation des sauvegardes (controls.js) : jusqu'à 15 animaux.
  - Poulailler 4 / 8 / 12 poules (niveaux 1 / 12 / 23, 800 et 2 400 pièces) : `s.coop63`, `s.hens63` (poule 60 puis 150 pièces), 1 aliment pour 4 poules, 1 œuf par poule (`feed` enveloppé).
  - Grands troupeaux rangés en grille et rapetissés (`critter` enveloppé quand plus de 4 animaux ; clés d'animation `k*16+j` dans pasture.js et vivants52.js).
  - Pêche débloquée au niveau 24 (`westTap9` enveloppé).
  - APK : dessin sous l'encoche de la caméra (`layoutInDisplayCutoutMode`), plus de bande noire à gauche en paysage. versionCode 63.
  - Prompts Gemini + grilles : ruche-1, roue-1, pass-1, coursiere-1, bateau-fleuve-1, mine-1, icones-63 (PROMPTS2.md §9).
  - Fichiers en `?v=67`.
- Après V63 · l'utilisateur garde les images actuelles (13 planches régénérées non intégrées). Rappel : la ruche existe déjà (V21, miel toutes les 45 s, case 8 de enclos53.webp) ; `ruche-1` n'est qu'une version améliorée facultative. Prochaine étape : images du lot A d'ATELIERS63.md.
- V64 · `web/ateliers64.js` (après jeu63.js) : les 32 ateliers d'ATELIERS63.md (lots A à D, niveaux 10 à 78), kinds 84 à 115 = ateliers 20 à 51 (`isShop` étendu jusqu'à 115 dans farm.js, contrôle de sauvegarde jusqu'à 115 dans controls.js, boucle des étincelles dans ateliers33.js, liste « Ateliers » dans production.js).
  - 96 produits (ids 188 à 283) + matières 284 à 289 : lingots de cuivre, d'argent et d'or, pierre bleue, argile, cire d'abeille. Prix selon la règle V35, XP `xp35`, durées 90 + niv / 120 + 1,5·niv / 150 + 2·niv secondes, coût de construction arrondi de 400 + 30·niv.
  - Minerais : en attendant la mine, la carrière rapporte en plus loot/2 minerais à chaque retour à partir du niveau 24 (`back50` enveloppé ; argile 30 %, cuivre 30 %, argent 20 %, or 12 %, pierre bleue 8 %). Cire : 4e recette de la Miellerie (2 miels).
  - Dessins : `ateliers63.webp` (5 colonnes × 360 px, losange recalé à (180,262) sur 340 px) et `produits63.webp` (16 colonnes × 80 px) faits par `charte/atlas63.py` depuis `charte/sources/grilles/*-63*.webp` découpées par grille.py. Lingot d'or et cire provisoires (planche `icones-63` à générer).
  - Fichiers en `?v=68`. APK versionCode 64.
- V64b · tableau des commandes : plus de bulle produit au-dessus ; pastille verte ✓ discrète qui pulse au coin du tableau, avec le nombre de commandes prêtes (monde53.js, drawBoard53). Prompt `matieres-64` (lingot d'or, cire) pour remplacer les icônes provisoires. Fichiers en `?v=69`.
- V65 · `web/monde65.js` (après ateliers64.js), dessins `v65_*.webp` faits par `charte/atlas65.py` (planches mine-1, roue-1, pass-1, coursiere-1, bateau-fleuve-1 ; l'eau carrée des péniches est retirée) ; vraies icônes lingot d'or et cire (matieres-64) dans produits63.webp. Tout s'ouvre depuis Monde (boutons grisés tant que le niveau n'est pas atteint, pastille « ! » quand il y a quelque chose à prendre).
  - Roue de la fortune (niv 8) : 1 tour gratuit par jour (`s.wheel65.day`), puis 4 💎 ; 8 cases (pièces, 💎, XP, coffre = 3 produits ×2 + 100 pièces), roue peinte qui tourne sur canvas (disque : centre (198,197), rayon 130 dans v65_roue.webp).
  - Pass de saison (niv 11) : mois civil, 30 paliers, coût d'un palier = max(120, XP du niveau de départ / 3), avance avec l'XP gagnée depuis le début du mois ; voie gratuite et premium (120 💎, pas de paiement réel) ; `s.pass65`.
  - Coursière Tatiana (niv 14) : abonnement 1 j / 3 j / 1 sem / 1 mois = 8 / 20 / 40 / 120 💎 ; toutes les 2 h un colis de 3 produits déjà connus, à 60 % du prix ; elle attend près du tableau des commandes tant que le colis n'est pas vidé ; `s.cour65`.
  - Péniche (niv 17) : amarrée sur le fleuve en y=430 avec un quai (dessinée après la rivière animée) ; 3 caisses payées 125 % + 5, départ = XP 20 + niv, 25 % de chance d'1 💎, retour en 45 min ; `s.barge65`.
  - Mine (niv 24, 3 000 pièces) : 2 wagonnets, 3 galeries (15 min / 1 h / 4 h, niv 24 / 30 / 40) → argile et pierre bleue dans la grange, minerais de cuivre/argent/or dans la mine ; fonderie 1 à 5 fours (niv 24/30/40/55/70), 3 minerais → 1 lingot en 10/20/40 min ; `s.mine65`. La carrière ne donne plus de minerais.
  - Fichiers en `?v=70`. APK versionCode 66.
- V66 · `web/evenements66.js` (après monde65.js) : événements dès le niveau 9, distincts des fêtes de saison. Un concours de 3 jours (numéro = jours depuis 1970 / 3, heure locale), 6 thèmes en boucle : moisson (champs récoltés), artisans (produits d'atelier récupérés, `takeLot` enveloppé), livraisons (commandes ×4 pts), poulailler (œufs), marché (ventes), concours agricole (récoltes + ateliers + commandes ×3). Points via `progress` enveloppé. Paliers 40/120/260 × (1 + niv/25) ; récompenses 40/60/100 × niv pièces, 0/3/8 💎, coffre au palier d'or ; compteur de rubans. Pastille sous la quête (#pill66) + Monde → Événement. Émojis tant que `ART66=false` ; prompts `evenements-1` et `evenements-2` (PROMPTS2.md §11). `s.ev66`. Fichiers en `?v=71`. APK versionCode 67.
- V67 · `web/equilibre67.js` (chargé en dernier) + retouches, à la demande du joueur :
  - Ateliers : niveaux et prix (`lvl67`, `fee67`) — fabrique d'aliments 2 gratuite, moulin 3 (30 pièces, tuto53.js), boulangerie 4 (50), laiterie 5 (200), confiturerie 6 (650), tissage 7 (1 000), pâtisserie 8 (1 300), cuisine 9 (1 600), sucrerie 10 (2 000), filature 11 (2 100), pressoir 12 (2 200), cabane 13 (2 250), huile 14 (2 700), savonnerie 15 (3 000), thé 16 (3 250), conserverie 17 (3 500), chocolaterie 20 (7 000), glacier 25 (12 500), serre 30 (17 500), parfumerie 33 (20 000), confiserie 36 (28 500). Les 32 ateliers V64 gardent leur niveau, prix sur la même courbe (`priceAt67`, puis +2 500 par niveau après 36). Les recettes suivent le décalage de niveau de leur atelier. Liste « Ateliers » triée par niveau (production.js), moulin juste après la fabrique d'aliments.
  - Bâtiment verrouillé : « 🔒 Niveau N · prix » et le prix à la place d'« Installer » (`siteRow19` enveloppé).
  - Animaux, prix par animal selon l'abri rempli (= niveau d'enclos 1/2/3) : poules 20/140/270, vaches 50/600/1 150, cochons 500/1 400/2 300, moutons 800/2 300/3 800, chèvres 2 150/3 600/5 050 (`price67`, `henPrice63` dans jeu63.js). Capacités inchangées (poules 4/8/12, vaches 5/10/15…).
  - Abeilles (niveau 36) : 3 par niveau de ruche, 1 000 / 2 500 / 4 000 pièces ; ruche niveau 2 (niv 40, 12 000) et 3 (niv 50, 30 000) ; miel par récolte = 1 + abeilles/2 (+1 près des fleurs). Ligne « Abeilles » dans Ma ferme → Animaux. `s.bees67`, `s.hive67`.
  - Déblocages payants : pêche 10 000 (après le niveau 24, `s.fish67`), village 20 000 (niveau 10, `s.vill67`), embarcadère 9 000 (`s.barge65.open`, déjà ouvert si la péniche a déjà voyagé), mine 19 000.
  - Événements : dessins `v66_*.webp` (charte/atlas66.py, `ART66=true`), fanions en tête de la fenêtre, tente pour le bouton du menu Monde.
  - Fichiers en `?v=72`. APK versionCode 68.

## V68 · retours téléphone (fixes68.js, chargé en dernier)
- Boutons 💎 « terminer » (poulailler, enclos, ateliers) : l'action était posée en `b.onclick`, perdue quand le jeu repeint l'emoji en image (data-e53). Elle est maintenant dans l'attribut `onclick` (jeu53.js l. 136 et 211). En plus, fixes68 déclenche les boutons 💎 et ceux de la bulle d'enclos au relâchement du doigt, même si la bulle vient d'être redessinée, puis ignore le click natif qui suit. Coût : 1 💎 par tranche de 10 min (avant : 4 min).
- Délais : `dur68` et `egg68` en tête de game.js. Vaches 45 min, cochons 3 h, moutons 4 h, chèvres 5 h, chevaux 6 h, poules 15 min, miel 25 min (cultures21 et equilibre67). `fmt18` affiche les heures ; les minuteurs « 895 s » de la carte et des messages passent en min/h (wrappers `label` et `note`).
- Prix des abris : vaches 20, cochons 150, moutons 300, chèvres 1 000 (construction et chaque agrandissement, `upCost63`). Poulailler : 6/12/18 poules, 5 pièces l'abri, 1 aliment par 6 poules ; poule 20/140/270.
- Village : sans niveau 10 ET achat (`s.vill67`), les villageois ne demandent rien (pas de bulle, toucher → panneau du village). Une fois ouvert, chaque demande dure 1 h (`s.vreq68[i]={end,back}`), sinon le villageois repart 10 à 20 min puis revient.
- Le parcours de saison (parcours51) est retiré : pas de bouton, pas de points, plus dans les défis. Le pass de saison du menu Monde (V65) reste.
- Coursière : `s.cour65.ph` passe par 0 absente, 1 arrive en marchant, 2 attend, 3 repart, 4 revient avec le panier, 5 tend le panier. On choisit UN ingrédient ×3/6/9 (60 % du prix), elle revient 2 min plus tard. Le panier d'osier est dessiné (`basket68`), avec la bulle de l'ingrédient ; le prompt `coursiere-2` est prêt pour une vraie planche.
- Péniche : à l'ouverture (9 000), la caméra va à l'embarcadère, puis le panneau s'ouvre.
- La pastille du concours agricole (#pill66) est masquée ; l'événement reste dans Monde → Événement.
- HUD : quête, Urgent et fête s'empilent sous le profil (`hud68`, variables CSS en !important). Si la quête est cachée (vue du village), l'Urgent prend sa place au lieu de sauter sur le profil.
- Barre du bas : icônes et textes centrés (flex en colonne, sans retour à la ligne).
- Graphismes : une fois par partie (`s.gfx68`), 60 images/s, qualité élevée, économie de batterie « Non », compteur d'images « Non ».

## V68b · planche coursiere-2 intégrée
- Planche source : `charte/sources/grilles/coursiere-2.webp`. Découpe : `grille.py … 2 2 panier_marche,panier_dos,panier_tend,panier`, puis `charte/atlas68.py` → `web/v68_panier_marche|dos|tend|panier.webp` (hauteur 200, panier seul 120).
- Sur la carte : elle arrive par le bas-gauche (`cour_marche` retourné), repart de dos vers le haut-droite avec son panier (`panier_dos`), revient avec le panier plein (`panier_marche`), puis tend le panier (`panier_tend`) sous la bulle de l'ingrédient. Un léger rebond et une petite inclinaison font la marche. `basket68` ne sert plus que de secours si les images ne sont pas chargées.
- Panneau : la pose change selon l'étape ; au retour, une ligne montre le panier, l'ingrédient et la quantité.

## V68c · coursière : essai gratuit au niveau 14
- Au niveau 14, si `s.cour65.trial68` n'est pas posé, Tatiana arrive aussitôt (`intro=1`). Son panneau s'ouvre tout seul : elle se présente et offre « 🎁 Essayer 1 jour gratuit » (`courTrial68` : `until` +24 h, prochain passage dans 2 h). Elle propose ensuite tout de suite ses 4 ingrédients. Après l'essai, l'abonnement se paie en 💎 comme avant.
- Une partie déjà abonnée avant la V68c reçoit `trial68=1` sans présentation.

## V68d · concours sur la carte, coursière « tout débloqué », mine dans la montagne
- Concours : un stand (tente, fanions, pancarte avec l'emblème du concours en cours et une barre de points) au bord du chemin, au nord de la ferme (`STAND68=[-300,-250]`). Visible dès le niveau 9. Un « ! » sautille quand un ruban est à recevoir ; toucher le stand ouvre l'événement. La pastille reste masquée.
- Coursière : on choisit parmi TOUS les ingrédients débloqués (`pool65()`, grille d'icônes), puis ×3, ×6 ou ×9 (`courGrid68`, `courSel68`). L'ancienne offre de 4 n'est plus utilisée.
- Mine : posée au pied de la chaîne du nord (`MINE68=[120,-985]`) avec la fonderie à côté. Cadenas tant qu'elle est fermée ou avant le niveau 24 ; wagonnet qui va et vient pendant une expédition ; fumée quand un four chauffe ; « ! » quand c'est prêt. Toucher → `open65('mine')`. À l'ouverture (19 000), la caméra y va. Prompts `montagne-1` et `mine-2` (PROMPTS2 §13, grilles.json) pour remplacer les dessins provisoires.

## V68e · planches montagne-1 et mine-2 intégrées
- Sources : `charte/sources/grilles/montagne-1.webp` et `mine-2.webp`. Découpe : `grille.py … 2 3`, puis `charte/atlas68m.py` → `web/v68_<nom>.webp`. La fumée de la fonderie, teintée par le fond magenta, est remise en gris.
- Chaîne du nord : le wrapper `sprite` remplace le sprite 26 de la rangée y≈-910 (monde53 l. 780) par `sommet_neige` ou `sommet_moyen` (tirage `rand(i,8)`, miroir aléatoire).
- Mine (`mineMap68`) : falaise et colline autour, entrée creusée dans la roche (`entree_fermee` avec planches et cadenas tant qu'elle n'est pas ouverte, `entree_ouverte` avec la lanterne ensuite), rails qui sortent du tunnel, fonderie adossée à la roche (fumée quand un four chauffe), éboulis et panneau. Le wagonnet plein va et vient pendant une expédition et reste garé au bout des rails quand c'est prêt. Si les images ne sont pas chargées, le jeu revient aux dessins de la V65.

## V68f · montagnes fondues dans le décor
- `atlas68m.py` adoucit le socle d'herbe du bas des sommets, de la colline, de la falaise et de l'éboulis (alpha érodé puis flouté, dicte `SOFT`), pour qu'ils se fondent dans la prairie.
- La chaîne du nord n'est plus la rangée de 15 sprites : `range68` place deux rangées décalées, des grands sommets enneigés derrière (y≈-1015) et des sommets moyens ou collines devant (y≈-915), triées de l'arrière vers l'avant, dessinées dans un wrapper de `landscape` sur un piémont (dégradé d'herbe sombre). Rien sur la rivière, ni devant la mine.
- Arbres, rochers et fleurs du décor retirés dans la bande de la montagne (`band68`, y de -1130 à -885) via les wrappers `thing` et `flowers`, puis `chunks.clear()`.

## V68g · port et village mieux intégrés
- `charte/nowater68.py` retire le carré d'eau peint sous `pe53_bateau` et `pe53_quai` (les originaux sont dans `charte/sources/pe53/`). Le bateau se balance toujours sur la mer du jeu.
- Village : plus d'arbres, de rochers ni de fleurs du décor dans l'ellipse de la place (`vill68`, wrappers `thing` et `flowers`). L'image peinte de la place ne coupe plus les arbres.
- Prompt `port-2` (PROMPTS2 §14, grilles.json) : ponton long sur pilotis, quai avec grue, phare sur îlot, voilier vide ou chargé, bouée. Il remplacera le ponton et le phare dessinés par le code (harbor.js `shore11`) ; le faisceau du phare (`sea11`) reste.

## V68h · planche port-2 intégrée
- Source : `charte/sources/grilles/port-2.webp`. Le quai et les voiliers débordent de leur case : découpe par boîtes avec `charte/coupe68.py` (même détourage que grille.py), puis `charte/atlas68p.py` → `web/v68_ponton_long|quai_grue|phare_ilot|voilier_vide|voilier_charge|bouee_poteaux.webp`.
- `shore11` (fixes68 §14) : le rivage du jeu (plage, mer texturée, sapins) est redessiné par `shoreBase68` ; le quai avec grue, le ponton en deux tronçons jusqu'au bateau, le phare sur son îlot (lanterne à l'origine du faisceau `sea11`), la bouée et les ronds dans l'eau remplacent les planches, le phare et le quai dessinés par le code. Si les images ne sont pas chargées, le jeu revient à l'ancien dessin.
- `boat53` : voilier vide, ou chargé de caisses dès qu'une caisse est chargée ; le balancement et les vagues de `sea11` restent.

### V68i · Décor vivant
- Fanion du silo supprimé (`flag32` vidé).
- `fixes68.js` § 15 : les arbres (`decorCell53`) et les touffes de fleurs du décor éloignés de la ferme (hors marge de 3 cases, entre y −880 et 950) ne sont plus cuits dans les tuiles de 512 : ils sont notés dans `tuile.t68` / `tuile.f68` (marquage dans `ground`) et redessinés à chaque image avant `drawRun14`, avec balancement + coups de vent (`gust68`). Fleurs : une petite image par motif q (`tuftImg68`). Vue éloignée (tuiles 1024) : décor cuit comme avant.
- `ambient68` (après `machines`) : reflets sur mer/étang/rivière, feuilles d'érable et pétales de cerisier, fumée de la cheminée de la boulangerie (la grange n'a pas de cheminée), neige soufflée sur les `sommet_neige`, 3 mouettes autour du phare, 3 ombres de nuages (`cloud68`). Tout est coupé hors écran et en mode économie (`quiet172`).
- Prompts `faune-1` et `vie-1` (PROMPTS2 § 15) en attente des planches.

### V68j · Faune, poissons, villageois, moulin (planches faune-1, vie-1)
- Découpe : `charte/grille.py` puis `charte/atlas68v.py` → 32 `web/v68_*.webp` (sources : `charte/sources/grilles/faune-1.webp`, `vie-1.webp`).
- `fixes68.js` § 16 : tout est calculé à partir de `t` (aucun état). `crea68()` renvoie [y, dessin] ; `decorLive68` les range avec les arbres par profondeur.
  - Animaux (`WILD68`) : 4 lapins, 2 écureuils, 2 hérissons (allers-retours), 1 renard (traverse 600 u toutes les 64 s). Ignorés s'ils tombent dans la ferme agrandie (`free68`).
  - Villageoise et villageois (`walker68`) sur `route68` (chemin du village + pont + `road62.right`), 34 u/s, pause aux deux bouts, croisés.
  - Moulin `MILL68=[1180,-560]` : décor dégagé autour (`millSpot68`), ailes `moulin_ailes` tournant sur l'axe peint, sacs de farine.
  - Poissons (`fish68`, via `ambient68`) : 5 créneaux étang/rivière/mer, saut + éclaboussure + ronds.
- Mode économie : seul le moulin reste (ailes figées).
- Papillons de farm.js : 3 au lieu de 7, plus petits, posés la moitié du temps ; prompt `papillons-1` (PROMPTS2 § 16) pour les remplacer (`bfly68` les coupera).

### V68k · Papillons peints, marche des villageois
- `fixes68.js` § 17 `bfly68` : atlas `v68_papillons.webp` (4 espèces × 4 battements, `charte/atlas68b.py`). Au plus un papillon par zone de 700 × 450, une zone sur deux ; vol de touffe en touffe (`near68f().tufts`) puis pose. Vue rapprochée seulement. Les papillons de farm.js sont coupés dès que `bfly68` existe.
- Villageois : orientation précalculée le long du trajet (`pose68`, tendance sur ±70 u, portions < 90 u fondues) ; plus de demi-tours gauche/droite ni face/dos à chaque virage.

### V68l · Marches sans tortillement, oiseaux « V » retirés
- Coursière : plus de rotation gauche/droite (`tilt`) ni d'alternance marche/debout ; petit rebond au rythme des pas.
- `fixes68.js` § 18 : `person15` (gens de la place) et `walk7` (fermière) alternent les deux images de pas au rythme du temps, sans l'image debout entre deux pas.
- village.js `ambient` : les 4 oiseaux en « V » sombres au-dessus de la ferme sont supprimés.
- Prompt `marche-1` (PROMPTS2 § 17) : vrais pas de face et de dos pour Lou, Malo, Rose, Nina et la fermière.
- square.js : trajet de Malo ramené sur les pavés devant l'épicerie (il marchait sur le toit de la place peinte).

### V68m · Vrais pas de face et de dos (planche marche-1)
- `charte/atlas68w.py` → `web/v68_marche.webp` (4 col. face1, face2, dos1, dos2 × 5 lignes Lou, Malo, Rose, Nina, fermière ; cases 120 × 212, pieds à 208).
- `fixes68.js` § 19 : `walk15` mesure le déplacement vertical de chaque personnage (`back68`) ; `person15` dessine « dos » quand il monte et « face » quand il descend (sens gauche/droite déjà donné par le repère). `walk7` : la fermière est de face en descendant (pace > 0) et de dos en remontant. À l'arrêt, l'image debout de personnages53.webp reste.

### V68n · Pas animés par le code (le personnage glissait)
- Les images de marche de `marche-1` et `vie-1` sont presque identiques d'un pas à l'autre. `legs68` (§ 19) garde une seule image et anime la bande des chaussures : coupée dans la colonne vide entre les deux pieds (`split68`, calculée une fois par image), chaque moitié se lève et avance à son tour, et le corps rebondit à chaque pas.
- Utilisé pour les gens de la place, la fermière, les villageois de la route et la coursière. `legFrac68` donne la hauteur de la bande des pieds par personnage.

### V68o · Pieds entiers, prompt de vraie marche
- `legs68` : le corps est dessiné d'abord et les pieds par-dessus (le pied levé passait sous le bas du corps et paraissait coupé, surtout pour la fermière). `split68` renvoie −1 si aucune colonne n'est vide entre les pieds : l'image n'est alors pas coupée (simple rebond).
- Prompt `marche-2-*` (PROMPTS2 § 18) : une planche par personnage, 2 × 4 (cycle contact / passage / contact inverse / passage inverse, de face et de dos). Quand les planches arriveront, remplacer `legs68` par les 4 vraies poses.

### V68p · Vraie marche en 4 poses (planches marche-2-*)
- `charte/atlas68w2.py` → `web/v68_marche2.webp` : 8 colonnes (face1..4, dos1..4) × 5 lignes (Lou, Malo, Rose, Nina, fermière), cases 150 × 212, pieds à 208. Même échelle pour tous, chaque pose calée sur la tête.
- `fixes68.js` § 20 : `stepImg68` dessine le cycle (5 poses par seconde). `legs68` ne sert plus qu'aux villageois de la route et à la coursière.
- Prompt `marche-2-coursiere`, `-villageoise`, `-villageois` (PROMPTS2 § 19) : même cycle de 4 poses pour la coursière et les villageois de la route (ils utilisent encore `legs68`).

## V68q — test global téléphone, performance, fenêtres symétriques
- Test global (Pixel 7 paysage simulé, processeur ralenti ×4, rendu logiciel) : aucune erreur, les 18 menus s'ouvrent correctement.
- Balancement des arbres et des touffes de fleurs supprimé (`liveOn68={trees:false,tufts:false}` dans fixes68.js §15) : en forêt, on tombait à 12 images/s au lieu de 49. Avec cette version : 45 images/s. Arbres et fleurs sont de nouveau cuits dans les tuiles ; leurs positions restent notées pour les feuilles qui tombent et les papillons.
- Fenêtres symétriques (fixes68.js §21) : la bannière du titre est toujours centrée en haut, y compris en affichage étroit ou en portrait. Fenêtres de Tatiana (intro et abonnement, classe `cour68c`) : texte centré, marge droite de la largeur du portrait ; en étroit, le portrait passe au-dessus du texte.

## V68r — HUD sans chevauchement, menus uniformes, chargement et connexion
- HUD (fixes68.js §9 et §22) : `hud68` testait `offsetParent`, qui vaut toujours null pour un élément en position fixe. La quête était donc ignorée et l'Urgent se posait dessus. Test de visibilité corrigé. Profil, quête, Urgent et fête rapetissent selon l'écran (`zoom` : 0,88 sur téléphone en paysage, 0,8 en portrait, 0,66 sur tablette et PC). Les positions calculées sont divisées par ce zoom.
- §23 : les tuiles de Ma ferme et de Monde sont toutes en bois miel (fin de l'alternance vert/orange). Pastille à pioche de la carrière retirée. Pastilles « ! » toutes du même rouge. Moineaux dessinés en code (`sparrows30`) retirés : planche Gemini `oiseaux-1` (PROMPTS2 § 20).
- Écran de chargement (index.html, `#loading9`) : logo, vraie barre de progression (scripts chargés et images `new Image()` comptés), petites phrases. Quand farm.js met `hidden`, la barre se remplit jusqu'à 100 %, l'écran s'efface en fondu, puis l'événement `loaded68` est envoyé. Fond définitif : planche `chargement` (§ 21) et logo `logo` (§ 22) → ajouter la classe `art68` / `img68`.
- Écran de connexion (§24, `#login68`) : « Se connecter avec Google » (non branché : un message l'explique et la partie reste sur l'appareil), « Jouer en invité », réglages ⚙️ en haut à droite. `skip41()` le retire, ce qui le cache dans les tests.

## V68s — oiseaux peints, fond de chargement
- `oiseaux-1` intégrée (`charte/atlas68o.py` → `web/v68_oiseaux.webp`) : 5 oiseaux sur le chemin de la ferme (moineaux, mésange, rouge-gorge, tourterelle). Ils picorent, sautillent, changent de sens et s'envolent vers le haut-droite au départ du camion, puis reviennent environ 10 s plus tard (`sparrows30` remplacé dans fixes68.js §23). Corrigé au passage : l'envol ne se déclenchait jamais, `scare30` étant remis à zéro à chaque image tant que le camion roulait.
- `chargement` intégrée (`web/v68_chargement.webp`, classe `art68`) : fond de l'écran de chargement et de l'écran de connexion.
- Logo : la planche livrée dit « Cozy Farm ». Elle est refusée et gardée dans `charte/sources/grilles/logo-essai-cozyfarm.webp`. Le prompt § 22 est renforcé ; en attendant, le logo reste écrit en code.

## V68t — fluidité (zoom et balade), panneaux d'agrandissement, tutoriel, flocons, autocollants
- Mesures (téléphone simulé, processeur ×4, rendu logiciel, pinceau CDP Profiler) :
  - La clé du fond (`sceneKey`) contient `z`. Chaque image de zoom redessinait donc tout le fond, décor et bâtiments compris (5 img/s, images de 0,9 s).
  - Une tuile de décor coûte 50 à 180 ms et toutes les tuiles entrantes étaient faites dans la même image.
  - La résolution adaptative (mobile43) vidait toutes les tuiles.
- Corrections :
  - farm.js : pendant un zoom (z modifié depuis moins de 200 ms, rien d'autre de changé), l'ancien fond est simplement agrandi ou réduit (`keyZ68`, `sceneZ68`). Il est redessiné une seule fois quand le zoom s'arrête. Réglage de secours : `s.zoomPreview68=false`.
  - farm.js : une tuile absente à la bonne résolution est remplacée, le temps d'être refaite pendant une pause, par la même tuile à une autre résolution ou par sa voisine 512/1024 (`altChunk68`, `stale68`). Le fond est redessiné une fois quand toutes ces tuiles sont refaites (fixes68 §25).
  - fixes68 §25 : pendant un déplacement, une tuile est préparée toutes les 160 ms dans la direction du mouvement.
  - mobile43 : la baisse de résolution ne vide plus les tuiles.
  - Résultat : zoom 5 → 17-20 img/s ; pire image en zoom 0,9 s → 0,1 s ; pire image en balade 0,6 s → 0,2 s.
- edition.js : particules saisonnières (flocons blancs) retirées.
- farm.js `tap` : en mode agrandissement, seuls les panneaux de prix comptent, avec une zone de toucher plus large. Un élément vivant dessiné après eux (promeneur, animal…) volait le toucher.
- fixes68 §26 : bulle de Rose compacte, en haut au centre. Elle se réduit à une ligne pendant une pose (outil actif) et ne capte plus le toucher. Les étapes « Poser un champ » et « poulailler » ont une flèche vers une case libre (`spot68`). Avant, la bulle couvrait la ferme : à l'étape 2/11, on ne pouvait pas poser le champ.
- fixes68 §27 : encadré « Nouvel autocollant » en bois et parchemin, avec l'icône peinte de l'album. Prompt `notif-1` (PROMPTS2 § 23).
