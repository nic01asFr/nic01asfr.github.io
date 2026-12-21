// Widgets Grist individualisés. Chaque widget a une ou plusieurs fonctions clés.
// Seuls les faits déjà documentés dans la fiche Widgets-Grist sont repris ici.
const CONTRATS = { fr: 'Les widgets du dépôt partagent des contrats communs : FormDef 1.0, Conditions 1.0, Kit Theme 0.1 et Scene Manifest 0.2.2.', en: 'The repository’s widgets share common contracts: FormDef 1.0, Conditions 1.0, Kit Theme 0.1 and Scene Manifest 0.2.2.' };
const CADRE = { fr: 'Il fait partie de Widgets-Grist : un dépôt, une carte par widget, une page de présentation par widget.', en: 'It is part of Widgets-Grist: one repository, one card per widget, one presentation page per widget.' };
export const WIDGETS = [
  {
    id: 'taskflow', vitrine: 'https://nic01asfr.github.io/Widgets-Grist/w/taskflow/', nom: 'TaskFlow', usage: { fr: 'Gestion de projet', en: 'Project management' },
    titre: { fr: 'TaskFlow — kanban, Gantt et calendrier dans Grist', en: 'TaskFlow — kanban, Gantt and calendar in Grist' },
    desc: { fr: 'TaskFlow, widget Grist : kanban, Gantt, calendrier et tableau de bord sur les tables d’un document Grist, pour organiser un projet ou des tâches.', en: 'TaskFlow, a Grist widget: kanban, Gantt, calendar and dashboard on the tables of a Grist document, to organise a project or tasks.' },
    h1: { fr: 'Organiser |un projet |dans Grist.', en: 'Organise |a project |in Grist.' },
    court: { fr: 'Kanban, Gantt, calendrier et tableau de bord sur les tables d’un document Grist.', en: 'Kanban, Gantt, calendar and dashboard on the tables of a Grist document.' },
    lead: { fr: 'TaskFlow présente les tables d’un document Grist sous quatre formes : un kanban, un Gantt, un calendrier et un tableau de bord. On choisit la forme selon ce qu’on veut faire.', en: 'TaskFlow shows the tables of a Grist document in four forms: a kanban, a Gantt, a calendar and a dashboard. The form is chosen to fit the task.' },
    fonctions: [
      { g: 'grist', fr: 'Suivre des tâches par colonnes', en: 'Follow tasks in columns', r: { fr: 'La vue kanban de TaskFlow, sur les tables du document Grist.', en: 'TaskFlow’s kanban view, on the Grist document’s tables.' } },
      { g: 'grist', fr: 'Planifier un projet dans le temps', en: 'Schedule a project over time', r: { fr: 'La vue Gantt de TaskFlow.', en: 'TaskFlow’s Gantt view.' } },
      { g: 'grist', fr: 'Voir les échéances dans un calendrier', en: 'See deadlines in a calendar', r: { fr: 'La vue calendrier de TaskFlow.', en: 'TaskFlow’s calendar view.' } },
      { g: 'grist', fr: 'Une vue d’ensemble du projet', en: 'An overview of the project', r: { fr: 'Le tableau de bord de TaskFlow.', en: 'TaskFlow’s dashboard.' } },
    ],
    faits: { fr: [CADRE.fr, CONTRATS.fr], en: [CADRE.en, CONTRATS.en] },
  },
  {
    id: 'atlas', vitrine: 'https://nic01asfr.github.io/Widgets-Grist/w/atlas/', nom: 'Atlas', usage: { fr: 'Cartographie et terrain', en: 'Mapping and field work' },
    titre: { fr: 'Atlas — carte 3D et récits interactifs dans Grist', en: 'Atlas — 3D map and interactive stories in Grist' },
    desc: { fr: 'Atlas, widget Grist : les tables d’un document sur une carte 3D et dans des récits, et sur le terrain un relevé depuis un téléphone qui écrit dans la table.', en: 'Atlas, a Grist widget: a document’s tables on a 3D map and in stories, and in the field a survey from a phone that writes into the table.' },
    h1: { fr: 'Une carte 3D |et des récits |dans Grist.', en: 'A 3D map |and stories |in Grist.' },
    court: { fr: 'Les tables d’un document Grist sur une carte 3D et dans des récits ; sur le terrain, un relevé depuis un téléphone.', en: 'A Grist document’s tables on a 3D map and in stories; in the field, a survey from a phone.' },
    lead: { fr: 'Atlas montre les tables d’un document Grist sur une carte, en trois dimensions, et sert à raconter avec une carte. Sur le terrain, la même carte s’ouvre sur un téléphone, dans le navigateur ou dans l’application : un objet touché ouvre le relevé préparé par l’équipe, et l’envoi écrit la ligne dans la table.', en: 'Atlas shows a Grist document’s tables on a map, in three dimensions, and is used to tell a story with a map. In the field, the same map opens on a phone, in the browser or in the app: touching an object opens the survey prepared by the team, and sending it writes the row into the table.' },
    fonctions: [
      { g: 'cartes', fr: 'Afficher des données sur une carte 3D', en: 'Show data on a 3D map', r: { fr: 'La cartographie 3D d’Atlas, avec MapLibre et Three.js.', en: 'Atlas’s 3D mapping, with MapLibre and Three.js.' } },
      { g: 'cartes', fr: 'Raconter avec une carte', en: 'Tell a story with a map', r: { fr: 'Les récits interactifs d’Atlas, pilotés par un manifeste de scène (Scene Manifest 0.2.2).', en: 'Atlas’s interactive stories, driven by a scene manifest (Scene Manifest 0.2.2).' } },
      { g: 'cartes', fr: 'Relever sur le terrain', en: 'Survey in the field', r: { fr: 'Sur un téléphone, dans le navigateur ou dans l’application Android (version de test) : on touche un objet ou on prend le plus proche, le formulaire de relevé s’ouvre, et l’envoi écrit la ligne dans la table.', en: 'On a phone, in the browser or in the Android app (test version): touch an object or pick the nearest one, the survey form opens, and sending it writes the row into the table.' } },
    ],
    faits: { fr: [CADRE.fr, CONTRATS.fr], en: [CADRE.en, CONTRATS.en] },
  },
  {
    id: 'qgis2grist', vitrine: 'https://nic01asfr.github.io/Widgets-Grist/w/qgis2grist/', nom: 'qgis2grist', usage: { fr: 'Import depuis QGIS', en: 'Import from QGIS' },
    titre: { fr: 'qgis2grist — un projet QGIS devient un document Grist', en: 'qgis2grist — a QGIS project becomes a Grist document' },
    desc: { fr: 'qgis2grist, widget Grist : un projet QGIS devient un document Grist, couches, attributs et symbologie compris ; la v2 affiche la carte avec Atlas.', en: 'qgis2grist, a Grist widget: a QGIS project becomes a Grist document, layers, attributes and symbology included; v2 shows the map with Atlas.' },
    h1: { fr: 'Un projet QGIS |devient |un document Grist.', en: 'A QGIS project |becomes |a Grist document.' },
    court: { fr: 'Un projet QGIS devient un document Grist : couches, attributs et symbologie importés, schéma déduit de la donnée.', en: 'A QGIS project becomes a Grist document: layers, attributes and symbology imported, schema inferred from the data.' },
    lead: {
      fr: 'Avant : un projet QGIS sur un poste, avec ses couches et son style. Après : un document Grist partagé, une table par couche, la symbologie conservée, et une carte qui se relit dans Grist. La v2 affiche la carte avec le composant d’Atlas et écrit un Scene Manifest, qu’Atlas sait relire.',
      en: 'Before: a QGIS project on one computer, with its layers and style. After: a shared Grist document, one table per layer, the symbology kept, and a map that reads back inside Grist. Version 2 shows the map with the Atlas component and writes a Scene Manifest that Atlas can read.',
    },
    fonctions: [
      { g: 'cartes', fr: 'Importer un projet QGIS dans Grist', en: 'Import a QGIS project into Grist', r: { fr: 'Export qgis2web, projet QGZ, paquet QField ou GeoPackage : le contenu est reconnu et déplié.', en: 'qgis2web export, QGZ project, QField package or GeoPackage: the content is recognised and unpacked.' } },
      { g: 'cartes', fr: 'Ne pas décrire les tables à la main', en: 'No need to describe the tables by hand', r: { fr: 'Les tables et leurs colonnes sont créées d’après les champs rencontrés.', en: 'Tables and their columns are created from the fields found.' } },
      { g: 'cartes', fr: 'Garder la symbologie', en: 'Keep the symbology', r: { fr: 'Les règles de couleur et de classification du projet QGIS sont converties, pas perdues à l’import.', en: 'The QGIS project’s colour and classification rules are converted, not lost on import.' } },
      { g: 'cartes', fr: 'Saisir sur le terrain', en: 'Collect data in the field', r: { fr: 'Un paquet QField devient des formulaires Grist ; « Publier le pack » crée les pages Carte, Terrain et saisie.', en: 'A QField package becomes Grist forms; “Publish the pack” creates the Map, Field and entry pages.' } },
    ],
    faits: { fr: [CADRE.fr, CONTRATS.fr], en: [CADRE.en, CONTRATS.en] },
  },
  {
    id: 'form-builder', vitrine: 'https://nic01asfr.github.io/Widgets-Grist/w/grist_forms/', nom: 'Form Builder', usage: { fr: 'Formulaires', en: 'Forms' },
    titre: { fr: 'Form Builder — des formulaires reliés aux colonnes de Grist', en: 'Form Builder — forms linked to Grist columns' },
    desc: { fr: 'Form Builder, widget Grist : composer, mettre en ligne et dépouiller un formulaire dans le même document, chaque question visant une colonne de la table.', en: 'Form Builder, a Grist widget: compose, publish and analyse a form in the same document, each question targeting a column of the table.' },
    h1: { fr: 'Un formulaire |qui écrit |dans les colonnes.', en: 'A form |that writes |into the columns.' },
    court: { fr: 'Composer, mettre en ligne et dépouiller un formulaire dans le même document Grist.', en: 'Compose, publish and analyse a form in the same Grist document.' },
    lead: { fr: 'Un formulaire n’est pas une boîte aux lettres : ce qui est répondu atterrit dans les colonnes de la table, à la seconde près. Composer, mettre en ligne et dépouiller se font dans le même document — et la synthèse relit les réponses avec la définition qui les a produites.', en: 'A form is not a letterbox: what is answered lands in the table’s columns, to the second. Composing, publishing and analysing happen in the same document — and the summary rereads the answers with the definition that produced them.' },
    fonctions: [
      { g: 'grist', fr: 'Lié aux colonnes', en: 'Linked to the columns', r: { fr: 'Chaque question vise une colonne de la table : il n’y a pas de base intermédiaire, rien à recopier, rien à exporter.', en: 'Each question targets a column of the table: no intermediate database, nothing to copy, nothing to export.' } },
      { g: 'grist', fr: 'Un parcours, pas une liste', en: 'A path, not a list', r: { fr: 'Les questions se regroupent en étapes, une étape entière peut être épargnée à qui n’est pas concerné, et l’avancement reste sous les yeux.', en: 'Questions are grouped into steps, a whole step can be skipped for those it does not concern, and progress stays in view.' } },
      { g: 'cartes', fr: 'Un lieu sur une carte', en: 'A place on a map', r: { fr: 'Un point se pose au doigt, un trajet ou un contour se trace sommet par sommet. Fonds IGN, et chaque sommet posé est enregistré.', en: 'A point is placed with a finger, a route or an outline is drawn vertex by vertex. IGN base maps, and every vertex placed is saved.' } },
      { g: 'grist', fr: 'Une adresse qui existe', en: 'An address that exists', r: { fr: 'La personne choisit dans la liste de la Base adresse nationale : l’adresse complète, le code postal, la commune et les coordonnées s’écrivent dans les colonnes.', en: 'The person picks from the national address database (Base adresse nationale): the full address, postcode, municipality and coordinates are written into the columns.' } },
      { g: 'grist', fr: 'Des formats contrôlés', en: 'Checked formats', r: { fr: 'IBAN, SIRET, code postal, téléphone : un calcul, jamais un service tiers, refait côté Grist pour un envoi hors de Grist.', en: 'IBAN, SIRET, postcode, phone: a calculation, never a third-party service, redone on the Grist side for a submission from outside Grist.' } },
      { g: 'grist', fr: 'Mise en ligne qui fige', en: 'Publishing that freezes', r: { fr: 'La version publiée reste stable pendant que l’édition continue à côté. Le formulaire vit dans le document, avec ses droits.', en: 'The published version stays stable while editing continues alongside. The form lives in the document, with its access rules.' } },
      { g: 'grist', fr: 'Une synthèse qui a du sens', en: 'A summary that makes sense', r: { fr: 'Une table de réponses ne se lit pas seule : une échelle y écrit « 4 », un classement est éclaté en trois colonnes. La synthèse remet ce que la définition sait.', en: 'A table of answers does not read on its own: a scale writes “4”, a ranking is split into three columns. The summary puts back what the definition knows.' } },
      { g: 'grist', fr: 'Saisir sur le terrain', en: 'Collect in the field', r: { fr: 'Le formulaire se remplit sur un téléphone : photo prise sur place, enregistrement sonore, dictée vocale, lecture d’un code. Chaque réponse s’écrit dans les colonnes de la table.', en: 'The form is filled in on a phone: a photo taken on site, a sound recording, voice dictation, reading a code. Each answer is written into the table’s columns.' } },
    ],
    faits: { fr: [CADRE.fr, CONTRATS.fr], en: [CADRE.en, CONTRATS.en] },
  },
];
