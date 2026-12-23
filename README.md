# nic01asfr.github.io

Ce qui est construit, pourquoi et comment : un assistant IA complet sur une infrastructure publique, et des applications métier bâties sur Grist.

[Site](https://nic01asfr.github.io/) · [English](README.en.md) · [llms.txt](https://nic01asfr.github.io/llms.txt) · [api/reseau.json](https://nic01asfr.github.io/api/reseau.json)

## Ce que c'est

Le hub relie chaque projet, sa vitrine et son dépôt. Il présente les outils et leur compréhension pour le public, et publie les mêmes informations sous des formes lisibles par les agents et les moteurs de recherche. Chaque vitrine de projet reste sur son propre site ; le hub y renvoie.

## Démarrer

Node.js 22, sans dépendance.

```bash
node generate.mjs --preview   # aperçu local dans out/, liens relatifs
node generate.mjs             # construction publiée, liens absolus
node generate.mjs --reseau    # idem, en relisant ce que publie chaque vitrine
```

## Structure

| Fichier | Rôle |
|---|---|
| `generate.mjs` | Le seul écrivain du HTML : pages FR et EN, fichiers pour agents, contrôles |
| `data/projets.mjs` | Une fiche par dépôt : phrase courte, statut, licence, vitrine, relations documentées |
| `data/site.mjs`, `data/recit.mjs` | Navigation, textes d'accueil, évolution |
| `data/comprendre.mjs`, `data/mcp.mjs`, `data/passerelle.mjs`, `data/outils.mjs`, `data/besoins.mjs`, `data/widgets.mjs`, `data/details.mjs` | Contenu des pages thématiques |
| `data/hub.css`, `ds/` | Feuille du hub sur le thème maison : `ds/maison.css` (variables de couleur claires et sombres, polices Figtree et Atkinson Hyperlegible, licence SIL OFL) est une copie à l'identique, jamais modifiée ici |
| `apps/` | Applications autonomes (`geoocr/`, et `en/geoocr/` en anglais), construites dans leur dépôt et servies telles quelles après les mêmes contrôles |
| `data/og.png` | Image de partage commune (1200 x 630) |
| `.github/workflows/build.yml` | Contrôle, construction et publication : à chaque changement et chaque jour |

## Pour les agents

| Surface | Contenu |
|---|---|
| [llms.txt](https://nic01asfr.github.io/llms.txt), [llms-full.txt](https://nic01asfr.github.io/llms-full.txt) | Le hub en texte, en français ; versions anglaises sous `/en/` |
| [api/index.json](https://nic01asfr.github.io/api/index.json) | Les fiches complètes des projets et des widgets |
| [api/reseau.json](https://nic01asfr.github.io/api/reseau.json) | Ce que chaque vitrine lit pour se rattacher au hub : fiche, famille, relations documentées |
| [reseau.js](https://nic01asfr.github.io/reseau.js) | Script commun inclus d'une ligne par chaque vitrine : bloc « Dans le même ensemble », JSON-LD. Une ligne : `<script src="https://nic01asfr.github.io/reseau.js" data-projet="SLUG" defer></script>` |
| [.well-known/ai-catalog.json](https://nic01asfr.github.io/.well-known/ai-catalog.json) | Le catalogue de ces fichiers, avec ceux que publient les vitrines |

Les règles de travail sur ce dépôt sont dans [AGENTS.md](AGENTS.md).

## Vérifier

`node generate.mjs --check` applique les garde-fous sans rien écrire : données cohérentes, termes tenus hors du site public, titres et descriptions dans les longueurs utiles au référencement, un seul titre principal par page, liens entre langues, et les planchers du thème (aucune couleur écrite en dur, texte d'au moins 14 px, pas d'emoji). La construction échoue plutôt que de publier une page qui ne les respecte pas.

## Publier

Un push sur `main` reconstruit et publie le site. Une reconstruction quotidienne relit les vitrines : leurs `llms.txt`, plans du site et catalogues sont alors reliés depuis le hub. Les robots d'entraînement suivent la règle déclarée pour chaque dépôt dans sa fiche (`ai_train`).

## Contribuer

Une modification passe par une pull request ; le workflow y lance les mêmes contrôles. Le contenu se change dans `data/`, jamais dans le HTML produit.

## Licence

À préciser.

Les projets et propos présentés sur ce site n'engagent que leur auteur et ne représentent aucune structure ni organisation.
