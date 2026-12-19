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

## Ajouter un projet

Une fiche dans `data/projets.mjs` : `slug`, `nom`, `depot`, `statut` (`publie` ou `fork`), `axe` (sa famille), `licence`, `site` (sa vitrine), `court` (FR et EN, la phrase de la vitrine), `relations` documentées. `page: true` lui donne une page sur le hub. `masque: true` la garde hors du site.
