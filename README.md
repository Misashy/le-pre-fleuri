# Le Pré Fleuri

Jeu de ferme isométrique en français, pour navigateur et mobile. On sème et récolte en glissant le doigt, on élève des animaux, on fabrique des produits dans des machines dont les recettes se débloquent par niveau, on améliore le silo et la grange, on vend au marché et on livre des commandes.

## Jouer

- **Site web** : publié par GitHub Pages depuis le dossier `web/` à chaque envoi sur `main` (voir `.github/workflows/pages.yml`). La partie est sauvegardée dans le navigateur. Utilise « Mes sauvegardes » pour exporter ou importer un fichier.
- **En local** : `node apercu.mjs`, puis ouvre http://localhost:4173.

## Structure

- `web/` : le jeu (HTML, scripts classiques à variables globales partagées, images). L’ordre des scripts dans `index.html` compte.
- `worker/`, `drizzle/`, `build.mjs` : service des voisins pour l’hébergement d’origine (non utilisé par GitHub Pages).
- `test17.mjs` : tests du service des voisins (`node test17.mjs`).
- `RELAIS_V17.2.md` : notes de reprise et historique des versions.
