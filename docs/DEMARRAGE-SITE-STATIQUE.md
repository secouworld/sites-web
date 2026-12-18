# Démarrer gratuitement un site statique

Le modèle [`examples/site-statique/`](../examples/site-statique/) fonctionne dans un navigateur moderne sans framework, compte, dépendance CDN, compilation, serveur applicatif ni collecte de données. Le contenu d’exemple est fictif.

## Prévisualisation locale

1. Installer Python depuis son site officiel si nécessaire.
2. Ouvrir un terminal dans `examples/site-statique`.
3. Lancer `python -m http.server 8000`.
4. Ouvrir `http://localhost:8000/`.
5. Modifier `index.html` et `styles.css`, puis actualiser le navigateur.
6. Arrêter le serveur avec `Ctrl+C`.

Le serveur `http.server` de Python est conçu pour les essais locaux, pas pour servir un site de production sur Internet. Voir la [documentation Python](https://docs.python.org/3/library/http.server.html).

## Publication

GitHub Pages peut publier un site depuis un dépôt existant. Suivre la [documentation officielle de création d’un site GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site) pour choisir une source de publication compatible avec le dépôt. Avec GitHub Free, le dépôt du site doit être public. Un domaine personnalisé et les services tiers ne sont pas nécessaires pour apprendre ou prévisualiser le modèle.

## Avant la mise en ligne

- Remplacer tout le texte de démonstration et vérifier les droits des textes, images et polices ajoutés.
- Ne jamais placer de clé, mot de passe, document privé ou donnée personnelle dans un dépôt public.
- Tester les liens, le contraste, l’affichage mobile, le clavier et la navigation avec lecteur d’écran.
- Ajouter un formulaire ou une analytique uniquement après avoir choisi un service, vérifié ses coûts et documenté la collecte; le modèle n’en contient aucun.
