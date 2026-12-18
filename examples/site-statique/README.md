# Modèle de site statique

Un mini-site responsive en français, sans dépendance externe ni étape de compilation.

## Tester

Depuis ce dossier, lancer `python -m http.server 8000`, puis ouvrir `http://localhost:8000/`. Le filtre cherche les termes dans les fiches locales, sans requête réseau. `python -m http.server` convient uniquement à une prévisualisation locale.

## Modifier

- Éditer `index.html` pour le contenu et les cartes.
- Éditer `styles.css` pour les couleurs et la mise en page.
- `app.js` gère la recherche locale et l’état « aucun résultat ».

Les cartes sont des exemples fictifs. Avant de publier, remplacer le contenu, vérifier les licences de chaque ressource ajoutée et ne pas inclure de secret ni de données personnelles.

Depuis la racine du dépôt, exécuter `node --test tests/app.test.cjs` pour vérifier la recherche et la remise à zéro.
