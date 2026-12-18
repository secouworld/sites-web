# sites-web

🟦 **Catégorie :** Logiciel  
📁 **Secteur :** Nouvelles catégories — Sites web  
🔗 **Lien :** https://github.com/secouworld/sites-web

## Description
Projets logiciels pour la création et la gestion de sites web.

## Exemple fonctionnel

`examples/site-statique/` contient un mini-site français responsive sans dépendance externe : navigation accessible, trois fiches de démonstration et recherche locale insensible aux accents. Le navigateur ne contacte aucun service et aucune donnée n’est envoyée ou enregistrée.

Lancer depuis ce dossier avec `python -m http.server 8000`, puis ouvrir `http://localhost:8000/`. Ce serveur simple est destiné au test local, pas à l’hébergement de production.

Le guide [`docs/DEMARRAGE-SITE-STATIQUE.md`](docs/DEMARRAGE-SITE-STATIQUE.md) explique la prévisualisation gratuite et renvoie à la documentation officielle de GitHub Pages.

Tester la recherche avec Node.js, sans installer de paquet : `node --test tests/app.test.cjs`.

## Ressources

- [`RESSOURCES.md`](RESSOURCES.md) — générateurs open source vérifiés (Hugo et MkDocs) et limites de coût.
- [`examples/site-statique/README.md`](examples/site-statique/README.md) — modifier le modèle et le lancer.

Le dépôt fournit un modèle pédagogique, pas un service d’hébergement, un système de gestion de contenu, un formulaire de collecte ni une garantie de sécurité pour un site de production.

## Classement et suivi

- **Catégorie :** Logiciel
- **Secteur :** Nouvelles catégories — Sites web
- **Lien :** https://github.com/secouworld/sites-web
- **Description :** Projets logiciels pour la création et la gestion de sites web.

## Fonctionnalités prévues

- Pages, contenus et gestion de site

## Structure

- `docs/` : documentation du projet
- `src/` : squelette logiciel prévu, le cas échéant
- `scripts/` : squelette utilitaire prévu, le cas échéant
- `assets/` : emplacement de ressources à ajouter, le cas échéant

## Statut

Squelette de démarrage uniquement; les fonctionnalités listées sont prévues et ne sont pas déclarées comme implémentées.
Suivi central : https://github.com/secouworld/github-sync/blob/main/GITHUB_PROJECTS_SYNC.md
