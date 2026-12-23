# AGENTS.md — travailler sur nic01asfr.github.io

Ce dépôt construit le hub public. Un agent qui le modifie suit ces règles.

## Commandes

- `node generate.mjs --check` : garde-fous, sans rien écrire. À lancer avant tout commit.
- `node generate.mjs --preview` : aperçu dans `out/` (liens relatifs).
- `node generate.mjs` : construction publiée (liens absolus).

Le dossier `out/` n'est jamais commité : le workflow le reconstruit.

## Règles de contenu

1. **Une seule source.** Le contenu vit dans `data/`. Le HTML produit ne s'édite pas à la main.
2. **Rien que ce qui est documenté.** Une affirmation sur un projet vient de son dépôt (README, code, vitrine). Un chiffre se vérifie dans le code avant d'être écrit.
3. **Les mots de l'auteur.** La phrase courte d'un projet reprend celle de sa vitrine ; elle ne se reformule pas.
4. **Pas de rapprochement ténu.** Deux projets ne sont reliés que par une relation documentée dans leurs fiches (`relations`), ou présentés comme membres d'une même famille du hub. Une hypothèse se dit comme telle.
5. **Ton impersonnel.** Ni « je », ni « tu », ni « vous » dans les pages ; pas d'emoji.
6. **Deux langues.** Chaque texte existe en français et en anglais, sous la même structure.
7. **Termes tenus hors du site.** Le générateur en garde les empreintes et refuse la construction s'ils apparaissent. Une erreur « terme interdit » se corrige en retirant le terme, jamais en touchant aux empreintes.

## Apparence

Le hub suit le thème maison, clair ou sombre selon le réglage du système.

- Couleurs : seulement les variables `--kit-*` de `ds/maison.css`, lues dans `data/hub.css`. Aucune couleur écrite en dur.
- `ds/` est une copie à l'identique du thème (feuille, polices, vérificateur) : elle se remplace en entier, elle ne se retouche pas.
- Planchers : texte d'au moins 14 px, cibles d'au moins 44 px, focus visible, jamais la couleur seule (un mot accompagne chaque état), pas d'emoji ni de flèche-caractère pour un lien sortant (icône au trait).
- Étiquettes de technologie : logos monochromes ; `tech_seul` limite une fiche aux technologies au cœur du projet.
- `node generate.mjs --check` applique ces planchers à tout ce qui est produit.

## Applications (`apps/`)

Une application est construite dans son propre dépôt, puis posée ici en entier : ses fichiers ne se retouchent pas à la main. Elle existe en français (`apps/<nom>/`) et en anglais (`apps/en/<nom>/`), lit le thème servi sous `/ds/`, et passe les mêmes garde-fous que les pages du hub. Son chemin s'ajoute au plan du site dans `generate.mjs`.

## Moteur commun des vitrines

- `ds/vitrine.mjs` construit la vitrine d'un dépôt depuis son `site/vitrine.json` (FR et EN, ton impersonnel vérifié, chiffres relus dans le code, `llms.txt`, `sitemap.xml`, `apercu.json`).
- `outils/installer-moteur.sh <dépôt>` copie le moteur dans `site/maison/` du dépôt, avec `site/generate.mjs` et ses tests ; relancer après toute évolution de `ds/`.
- `outils/og.py <dossier site>` fabrique l'image de partage (1200 x 630).
- `apercu.json` publié à la racine d'une vitrine donne l'image principale reprise en tête de la fiche du projet sur le hub.
- Dépôts à générateur propre (GristCoder, mcp-server-grist, Widgets-Grist, Atelier) : mêmes règles, appliquées dans leur générateur ; Widgets-Grist garde une copie de `ds/` dans `published/maison/`.

## Ajouter un projet

Une fiche dans `data/projets.mjs` : `slug`, `nom`, `depot`, `statut` (`publie` ou `fork`), `axe` (sa famille), `licence`, `site` (sa vitrine), `court` (FR et EN, la phrase de la vitrine), `relations` documentées. `page: true` lui donne une page sur le hub. `masque: true` la garde hors du site.
