// Une fiche par dépôt. Le générateur est le seul écrivain du HTML.
// Règle : on n'écrit ici que ce qui est documenté. Un lien entre projets est une
// relation typée (integre, consomme, convention) ou n'existe pas.
// statut public affiché : "publie" | "fork" ; "interne" n'est jamais affiché.
export const DONNEES_AU = '2026-12-19';

export const projets = [
  // ───────────────────────── PLATEFORME ─────────────────────────
  {
    slug: 'atelier-sspcloud', famille: 'atelier', nom: 'atelier-sspcloud', depot: 'nic01asFr/atelier-sspcloud', coin: 'atelier',
    statut: 'publie', axe: 'atelier', licence: 'Apache-2.0', site: 'https://nic01asfr.github.io/atelier-sspcloud/',
    maj: '2026-12-17', featured: true, page: true, ai_train: true,
    topics: ['sspcloud', 'onyxia', 'mcp', 'claude-code', 'agents'],
    court: { fr: 'L’Atelier fait travailler Claude Code sur un pod SSPCloud, avec une interface pour le suivre.', en: 'Atelier puts Claude Code to work on an SSPCloud pod, with an interface to follow it.' },
    resume: {
      fr: "Plateforme complète d’assistant IA autonome sur SSPCloud : Claude Code par projet, passerelle MCP intégrée, agents planifiés.",
      en: 'A complete autonomous AI assistant platform on SSPCloud: Claude Code per project, an integrated MCP gateway, scheduled agents.',
    },
    points: {
      fr: [
        "Fait tourner Claude Code sur un pod SSPCloud, avec une interface web.",
        "Passerelle MCP intégrée : un seul point d’accès aux outils des services.",
        'Agents planifiés et rappels, qui continuent de travailler machine locale éteinte.',
        "Intègre Wikichat (coordination entre agents, projet distinct), des services MCP, des bureaux dans le navigateur et l’environnement Onyxia/SSPCloud qui les fait tourner.",
        'Catalogue d’outils (catalog.yaml) et contrôle de cohérence par script.',
        'README en français et en anglais ; licence Apache-2.0.',
      ],
      en: [
        'Runs Claude Code on an SSPCloud pod, with a web interface.',
        'Integrated MCP gateway: a single access point to the services’ tools.',
        'Scheduled agents and reminders that keep working while the local machine is off.',
        'Integrates Wikichat (agent coordination, a separate project), MCP services, desktops in the browser and the Onyxia/SSPCloud environment that runs them.',
        'Tool catalogue (catalog.yaml) and a scripted consistency check.',
        'README in French and English; Apache-2.0 licence.',
      ],
    },
    limites: {
      fr: ["L’accès se fait par une clé porteuse affichée dans « Mes services » : la connexion navigateur derrière le compte SSPCloud n’est pas disponible, la plateforme n’acceptant pas l’adresse des services utilisateur."],
      en: ['Access uses a bearer token shown in “My services”: browser sign-in through the SSPCloud account is not available, because the platform does not accept user-service addresses.'],
    },
    relations: [{ type: 'integre', cible: 'wikichat' }, { type: 'convention', cible: null }],
  },
  {
    slug: 'wikichat', famille: 'coordination', nom: 'Wikichat', depot: 'nic01asFr/Wikichat',
    statut: 'publie', axe: 'atelier', licence: 'MIT', site: 'https://nic01asfr.github.io/Wikichat/',
    maj: '2026-12-17', featured: false, page: true, ai_train: true,
    topics: ['claude-code', 'agents', 'mcp', 'collaboration'],
    court: { fr: 'Collaboration projets et agents pour Claude Code — local, sans clé API, dormant à 0 % CPU.', en: 'Project and agent collaboration for Claude Code — local, no API key, idle at 0% CPU.' },
    resume: {
      fr: 'Collaboration projets et agents pour Claude Code : en local, sans clé API, au repos à 0 % de CPU.',
      en: 'Collaboration between projects and agents for Claude Code: local, no API key, idle at 0% CPU.',
    },
    points: {
      fr: [
        'Mémoire transverse des projets, consultable par chaque agent.',
        'Messages directs et canaux entre sessions Claude Code.',
        'Identité persistante par conversation.',
        'Agents sans interface déclenchés automatiquement.',
      ],
      en: [
        'Cross-project memory that every agent can query.',
        'Direct messages and channels between Claude Code sessions.',
        'A persistent identity per conversation.',
        'Headless agents started automatically.',
      ],
    },
    limites: { fr: [], en: [] },
    relations: [{ type: 'integre_par', cible: 'atelier-sspcloud' }],
  },
  {
    slug: 'sspcloud-mcp', partie_de: 'atelier', famille: 'mcp', nom: 'sspcloud-mcp', depot: 'nic01asFr/sspcloud-mcp',
    statut: 'publie', axe: 'atelier', licence: 'MIT', site: 'https://nic01asfr.github.io/sspcloud-mcp/',
    maj: '2026-12-05', featured: false, page: true, ai_train: true, interne: 'mirror',
    topics: ['mcp', 'sspcloud', 'onyxia', 'kubernetes'],
    court: { fr: 'Serveur MCP qui donne à un assistant IA un poste de calcul distant sur SSPCloud : exécuter du code, GPU, notebooks à état, déployer des services.', en: 'MCP server that gives an AI assistant a remote compute workstation on SSPCloud: run code, GPU, stateful notebooks, deploy services.' },
    resume: {
      fr: 'Serveur MCP : un assistant IA pilote un poste de calcul SSPCloud/Onyxia.',
      en: 'MCP server: an AI assistant drives an SSPCloud/Onyxia compute workstation.',
    },
    points: {
      fr: [
        'Chart Helm avec values.schema.json, publié dans un dépôt Helm.',
        'Page de présentation en français et en anglais.',
        'Consignes pour agents dans AGENTS.md.',
        'Licence MIT.',
      ],
      en: [
        'Helm chart with values.schema.json, published in a Helm repository.',
        'Presentation page in French and English.',
        'Agent instructions in AGENTS.md.',
        'MIT licence.',
      ],
    },
    limites: { fr: [], en: [] },
    relations: [{ type: 'convention', cible: null }],
  },
  {
    slug: 'n8n-onyxia', partie_de: 'atelier', famille: 'mcp', nom: 'n8n-onyxia', depot: 'nic01asFr/n8n-onyxia',
    statut: 'publie', axe: 'atelier', licence: null, site: 'https://nic01asfr.github.io/n8n-onyxia/',
    maj: '2026-10-01', featured: false, page: true, ai_train: true,
    topics: ['n8n', 'helm', 'onyxia', 'mcp'],
    court: { fr: 'n8n + serveur MCP pour SSPCloud Onyxia : chart Helm aux conventions InseeFrLab, installation en une commande.', en: 'n8n + MCP server for SSPCloud Onyxia: a Helm chart following InseeFrLab conventions, installed with a single command.' },
    resume: {
      fr: 'n8n et son serveur MCP pour SSPCloud Onyxia : un chart Helm aux conventions InseeFrLab, installation en une commande.',
      en: 'n8n and its MCP server for SSPCloud Onyxia: a Helm chart following InseeFrLab conventions, installed with one command.',
    },
    points: {
      fr: [
        'n8n et le serveur n8n-mcp dans un même pod, avec préparation automatique au premier démarrage.',
        'Chart écrit selon les conventions des charts InseeFrLab.',
        'Page de présentation générée depuis une fiche vitrine.json, avec test.',
      ],
      en: [
        'n8n and the n8n-mcp server in a single pod, set up automatically at first start.',
        'Chart following InseeFrLab conventions.',
        'Presentation page generated from a vitrine.json sheet, with a test.',
      ],
    },
    limites: {
      fr: ['Piste cadrée, non réalisée : un conteneur « portail » qui transforme les workflows de l’utilisateur en actions utilisables par des agents.'],
      en: ['Scoped but not yet built: a “portal” container that turns a user’s workflows into actions agents can use.'],
    },
    relations: [{ type: 'convention', cible: null }],
  },
  {
    slug: 'qgis-sspcloud', partie_de: 'atelier', famille: 'bureau', nom: 'Qgis-sspcloud', depot: 'nic01asFr/Qgis-sspcloud',
    statut: 'publie', axe: 'atelier', licence: 'Licence Ouverte 2.0', site: 'https://nic01asfr.github.io/Qgis-sspcloud/',
    maj: '2026-10-04', featured: false, page: true, ai_train: true,
    topics: ['qgis', 'sspcloud', 'mcp', 'sig'],
    court: { fr: 'QGIS Service sur SSPCloud : un bureau QGIS dans le navigateur, un agent IA qui agit sur le projet, des études et des livrables — installable en quelques minutes.', en: 'QGIS Service on SSPCloud: a QGIS desktop in the browser, an AI agent that acts on the project, studies and deliverables — installable in a few minutes.' },
    resume: {
      fr: 'Bureau QGIS autonome dans le navigateur sur SSPCloud, avec son agent IA intégré.',
      en: 'A self-contained QGIS desktop in the browser on SSPCloud, with its own built-in AI agent.',
    },
    points: {
      fr: [
        'Un hub, un agent IA et un bureau QGIS réunis dans un même service.',
        'Éditeur de livrables en blocs et publication de cartes interactives.',
        'Utilise QgisRemoteMCP comme moteur QGIS.',
      ],
      en: [
        'A hub, an AI agent and a QGIS desktop combined in one service.',
        'Block-based deliverable editor and publication of interactive maps.',
        'Uses QgisRemoteMCP as its QGIS engine.',
      ],
    },
    limites: {
      fr: ['Même modèle d’accès que le reste de la plateforme : clé porteuse affichée dans « Mes services ».'],
      en: ['Same access model as the rest of the platform: a bearer token shown in “My services”.'],
    },
    relations: [{ type: 'consomme', cible: 'qgisremotemcp' }, { type: 'convention', cible: null }],
  },
  {
    slug: 'blenderremotemcp', partie_de: 'atelier', famille: 'bureau', nom: 'BlenderRemoteMCP', depot: 'nic01asFr/BlenderRemoteMCP',
    statut: 'publie', axe: 'atelier', licence: null, site: 'https://nic01asfr.github.io/BlenderRemoteMCP/',
    maj: '2026-12-13', featured: false, page: true, ai_train: true,
    topics: ['blender', 'mcp', 'novnc', '3d'],
    court: { fr: 'Blender 4.0 dans le cloud, piloté par un agent via MCP — canvas noVNC live, outils scène / matériaux / rendu, déployable sur SSPCloud.', en: 'Blender 4.0 in the cloud, driven by an agent via MCP — live noVNC canvas, scene / materials / rendering tools, deployable on SSPCloud.' },
    resume: {
      fr: 'Bureau Blender diffusé et éditable dans le navigateur, piloté par un agent via MCP. Modèle de référence des bureaux, déployable sur SSPCloud.',
      en: 'A streamed, editable Blender desktop in the browser, driven by an agent over MCP. The reference model for desktops, deployable on SSPCloud.',
    },
    points: {
      fr: [
        'Un conteneur Blender 4.0 isolé par utilisateur, diffusé dans le navigateur (noVNC, flux MJPEG).',
        '37 outils MCP (README) ; authentification par jeton porteur.',
        'Piste en cours : préparer une maquette urbaine à partir de référentiels ouverts (BD TOPO, MNT).',
      ],
      en: [
        'One isolated Blender 4.0 container per user, streamed to the browser (noVNC, MJPEG).',
        '37 MCP tools (README); bearer-token authentication.',
        'In progress: preparing an urban model from open reference data (BD TOPO, DEM).',
      ],
    },
    limites: { fr: [], en: [] },
    relations: [{ type: 'convention', cible: null }],
  },
  {
    slug: 'kickstarteringagentplatform', nom: 'KickStarteringAgentPlatform', depot: 'nic01asFr/KickStarteringAgentPlatform',
    statut: 'publie', axe: 'outils', licence: null, site: 'https://nic01asfr.github.io/KickStarteringAgentPlatform/',
    maj: '2026-12-01', featured: false, page: true, ai_train: false,
    topics: ['build-in-public', 'agents', 'mcp'],
    court: { fr: 'Construire en public : chaque commit, décision et signal de la communauté suivis automatiquement par un plugin MCP local.', en: 'Build in public. Every commit, decision, and community signal tracked automatically via a local MCP plugin.' },
    resume: {
      fr: 'Projets construits en public, et à terme par le public : participation via son propre LLM, gestion des contributions et distribution des missions par l’administrateur du projet (prévu).',
      en: 'Projects built in public, and eventually by the public: participation through one’s own LLM, with contributions managed and missions assigned by the project administrator (planned).',
    },
    points: {
      fr: ['Suivi des commits et des signaux de la communauté, par un plugin MCP local.'],
      en: ['Tracking of commits and community signals through a local MCP plugin.'],
    },
    limites: {
      fr: ['À venir : la participation par son propre LLM, la gestion des contributions par l’administrateur et la distribution des missions.'],
      en: ['Still to come: participation through one’s own LLM, contribution management by the administrator, and handing out missions.'],
    },
    relations: [],
  },

  // ───────────────────────── GRIST ─────────────────────────
  {
    slug: 'widgets-grist', tech: ['grist'], tech_seul: true, partie_de: 'grist', famille: 'widgets', nom: 'Widgets-Grist', depot: 'nic01asFr/Widgets-Grist',
    statut: 'publie', axe: 'grist', licence: 'MIT', site: 'https://nic01asfr.github.io/Widgets-Grist/',
    maj: '2026-12-17', featured: true, page: true, ai_train: true, etoiles: 16,
    topics: ['grist', 'grist-widgets', 'widgets'],
    court: {
      fr: 'Des widgets pour exploiter les données d’un document Grist : planning, carte, formulaires, relevés de terrain.',
      en: 'Widgets to work with the data of a Grist document: planning, maps, forms, field surveys.',
    },
    resume: {
      fr: 'Des documents Grist qui deviennent des applications métier, sur mesure.',
      en: 'Grist documents that become tailor-made business applications.',
    },
    points: {
      fr: [
        'Un dépôt, une carte par projet, une page de présentation par projet.',
        'Les widgets : TaskFlow (kanban, Gantt, calendrier, tableau de bord), qgis2grist (échange avec QGIS) et Atlas (cartographie 3D et récits interactifs).',
        'Deux usages : des widgets qu’un agent peut construire et piloter via MCP, et une chaîne d’outils géo (données dans Grist, échange avec QGIS, carte 3D).',
        'Organisation projects/ pour la source, published/ pour ce qui est servi, skills/ pour les consignes aux agents.',
        'Contrats partagés publiés : FormDef 1.0, Conditions 1.0, Kit Theme 0.1 et Scene Manifest 0.2.2.',
        'Fiche de capacités décrivant un widget en dix verbes.',
      ],
      en: [
        'One repository, one card per project, one presentation page per project.',
        'The widgets: TaskFlow (kanban, Gantt, calendar, dashboard), qgis2grist (exchange with QGIS) and Atlas (3D mapping and interactive stories).',
        'Two uses: widgets an agent can build and drive over MCP, and a geo toolchain (data in Grist, exchange with QGIS, 3D map).',
        'Layout: projects/ for the source, published/ for what is served, skills/ for agent instructions.',
        'Published shared contracts: FormDef 1.0, Conditions 1.0, Kit Theme 0.1 and Scene Manifest 0.2.2.',
        'A capability sheet that describes a widget with ten verbs.',
      ],
    },
    limites: {
      fr: ['L’adresse d’un widget publié est un contrat : elle ne change pas, pour ne pas casser les installations existantes.'],
      en: ['A published widget’s address is a contract: it does not change, so existing installations keep working.'],
    },
    relations: [],
  },
  {
    slug: 'mcp-server-grist', tech: ['grist', 'mcp'], tech_seul: true, partie_de: 'grist', famille: 'grist_mcp', nom: 'mcp-server-grist', depot: 'nic01asFr/mcp-server-grist',
    statut: 'publie', axe: 'grist', licence: 'MIT', site: 'https://nic01asfr.github.io/mcp-server-grist/',
    maj: '2026-11-08', featured: false, page: true, ai_train: true, etoiles: 58,
    topics: ['grist', 'mcp', 'pypi'],
    court: { fr: 'Serveur MCP gratuit et open source pour Grist : un assistant IA comme Claude lit, interroge et structure les documents Grist, sur toute instance, avec une simple clé API.', en: 'Free and open source MCP server for Grist: an AI assistant such as Claude reads, queries and structures Grist documents, on any instance, with a simple API key.' },
    resume: {
      fr: "Serveur MCP pour l’intégration avec l’API Grist : un assistant lit et modifie des documents Grist.",
      en: 'MCP server for integrating with the Grist API: an assistant reads and edits Grist documents.',
    },
    points: {
      fr: [
        'Publié sur PyPI : première version 0.1.0 en septembre 2025, version 0.2.2 en novembre 2026.',
        'Le serveur MCP officiel de Grist Labs (annoncé en juin 2026) est disponible sur getgrist.com, avec une connexion OAuth. Celui-ci fonctionne sur toute instance Grist avec une clé API, y compris là où l’officiel n’est pas activé.',
        'Page de présentation générée depuis une fiche vitrine.json, en français et en anglais, avec llms.txt, plan du site et guide pour agents.',
        'Licence MIT.',
      ],
      en: [
        'Published on PyPI: first release 0.1.0 in September 2025, version 0.2.2 in November 2026.',
        'Grist Labs’ official MCP server (announced in June 2026) is available on getgrist.com, with an OAuth sign-in. This one works on any Grist instance with an API key, including those where the official one is not enabled.',
        'Presentation page generated from a vitrine.json sheet, in French and English, with llms.txt, a sitemap and an agent guide.',
        'MIT licence.',
      ],
    },
    limites: { fr: [], en: [] },
    relations: [],
  },
  {
    slug: 'gristcoder', tech: ['grist', 'mcp'], tech_seul: true, partie_de: 'grist', famille: 'grist_mcp', nom: 'GristCoder', depot: 'nic01asFr/GristCoder',
    statut: 'publie', axe: 'grist', licence: 'MIT', site: 'https://nic01asfr.github.io/GristCoder/',
    maj: '2026-09-22', featured: false, page: true, ai_train: true, interne: 'mirror',
    topics: ['grist', 'mcp', 'ide', 'claude'],
    court: { fr: 'Un document Grist devient une application métier complète — tables, interfaces, logique, intégrations — construite par l’IA, et qui continue de tourner quand le serveur s’arrête.', en: 'A Grist document becomes a complete business application — tables, interfaces, logic, integrations — built by AI, and still running once the server is gone.' },
    resume: {
      fr: "Serveur MCP qui relie Claude (ou tout LLM compatible MCP) à un document Grist, avec un IDE et un widget d’aperçu en direct.",
      en: 'MCP server that connects Claude (or any MCP-compatible LLM) to a Grist document, with an IDE and a live-preview widget.',
    },
    points: {
      fr: [
        '35 outils MCP exposés (relevé du 6 septembre 2026).',
        'Dans la lignée d’Artefactory, l’éditeur de widgets pour Grist.',
        'Page de présentation générée depuis une fiche vitrine.json, en français et en anglais.',
        'Consignes agents (CLAUDE.md) et document d’architecture dans le dépôt ; licence MIT.',
      ],
      en: [
        '35 MCP tools exposed (as of 6 September 2026).',
        'In the line of Artefactory, the widget editor for Grist.',
        'Presentation page generated from a vitrine.json sheet, in French and English.',
        'Agent instructions (CLAUDE.md) and an architecture document in the repository; MIT licence.',
      ],
    },
    limites: { fr: [], en: [] },
    relations: [{ type: 'convention', cible: null }],
  },

  // ───────────────────────── CATALOGUE SEUL ─────────────────────────
  {
    slug: 'qgisremotemcp', tech: ['sspcloud', 'qgis', 'mcp'], tech_seul: true, partie_de: 'atelier', famille: 'moteur', nom: 'QgisRemoteMCP', depot: 'nic01asFr/QgisRemoteMCP',
    statut: 'publie', axe: 'atelier', licence: 'MIT', site: 'https://nic01asfr.github.io/QgisRemoteMCP/',
    maj: '2026-12-19', featured: false, page: true, ai_train: true,
    topics: ['qgis', 'mcp', 'novnc', 'sig'],
    court: { fr: 'QGIS Desktop en serveur MCP : interface complète via noVNC, scripts PyQGIS, environ 730 algorithmes Processing, sources de données françaises.', en: 'QGIS Desktop as an MCP server: full interface over noVNC, PyQGIS scripting, about 730 Processing algorithms, French data sources.' },
    resume: {
      fr: "Serveur MCP qui expose une instance QGIS Desktop complète, dans Docker : un assistant IA charge des données, lance des analyses spatiales, produit des cartes et exporte les résultats, pendant que l’utilisateur suit la même instance dans son navigateur.",
      en: "MCP server that exposes a full QGIS Desktop instance running in Docker: an AI assistant loads data, runs spatial analyses, produces maps and exports the results, while the user follows the same instance in the browser.",
    },
    points: {
      fr: [
        "51 outils MCP : chargement de données, exécution de scripts Python et d’algorithmes Processing, captures d’écran, tâches longues suivies par identifiant.",
        "Exports vers PDF, carte web, QField, Grist, et des « recettes » réutilisables.",
        "Environ 730 algorithmes Processing et 54 sources de données déclarées, centrées sur la France (IGN, BD TOPO).",
        "Même instance visible dans le navigateur (noVNC), avec un flux MJPEG ; accès MCP, API REST et noVNC sur des ports distincts.",
        "Connexion depuis Claude Desktop, Claude Code ou tout client MCP en HTTP ; contrôle d’accès configurable ; licence MIT.",
      ],
      en: [
        "51 MCP tools: data loading, running Python scripts and Processing algorithms, screenshots, long-running tasks tracked by id.",
        "Exports to PDF, web map, QField and Grist, plus reusable “recipes”.",
        "About 730 Processing algorithms and 54 declared data sources, centred on France (IGN, BD TOPO).",
        "The same instance is visible in the browser (noVNC), with an MJPEG stream; MCP, REST API and noVNC are on separate ports.",
        "Connects from Claude Desktop, Claude Code or any MCP client over HTTP; configurable access control; MIT licence.",
      ],
    },
    limites: {
      fr: [
        "Le rendu QGIS se fait sur le processeur ; le GPU ne sert qu’aux calculs.",
        "Le mode multi-utilisateur (conteneurs isolés) est en bêta : testé à deux utilisateurs, sessions gardées en mémoire, perdues au redémarrage.",
        "Le convertisseur de carte web vers Grist peut échouer sur des GeoJSON inhabituels.",
        "Les tests automatiques tournent sans QGIS avant chaque construction de l’image ; ceux qui demandent PyQGIS se lancent dans l’image. SAGA n’est pas installé ; les sources de données sont centrées sur la France.",
      ],
      en: [
        "QGIS rendering runs on the CPU; the GPU is only used for computation.",
        "Multi-user mode (isolated containers) is in beta: tested with two users, sessions are kept in memory and lost on restart.",
        "The web-map-to-Grist converter can fail on unusual GeoJSON.",
        "Automated tests run without QGIS before every image build; those that need PyQGIS run inside the image. SAGA is not installed; data sources are centred on France.",
      ],
    },
    relations: [{ type: 'consomme_par', cible: 'qgis-sspcloud' }],
  },
  {
    slug: 'mcp-phone-use', tech: ['mcp'], tech_seul: true, partie_de: 'atelier', famille: 'mcp', nom: 'MCP-Phone-Use', depot: 'nic01asFr/MCP-Phone-Use',
    statut: 'publie', axe: 'atelier', licence: 'MIT', site: 'https://nic01asfr.github.io/MCP-Phone-Use/',
    maj: '2026-11-27', featured: false, page: true, ai_train: true,
    topics: ['mcp', 'android', 'accessibilite', 'sspcloud'],
    court: {
      fr: "Serveur MCP auto-hébergé pour piloter un téléphone Android depuis un assistant IA, sans ADB ni ordinateur local.",
      en: "Self-hosted MCP server to control an Android phone from an AI assistant, with no ADB and no local computer.",
    },
    resume: {
      fr: "Un assistant IA compatible MCP lit l’écran d’un téléphone Android et agit dessus (toucher, glisser, saisir du texte, lancer des applications). Un relais auto-hébergé fait le lien ; une application sur le téléphone s’y connecte.",
      en: "An MCP-compatible AI assistant reads an Android phone’s screen and acts on it (tap, swipe, type, launch apps). A self-hosted relay links the two; an app on the phone connects to it.",
    },
    points: {
      fr: [
        "Cinq outils MCP : trois pour le téléphone — lire la hiérarchie d’accessibilité de l’application au premier plan, agir (toucher, glisser, saisir, touches système, lancer une application), capturer l’écran — et deux pour l’appairage et l’état de l’appareil.",
        "Aucun ADB ni ordinateur local : le téléphone se connecte au relais, qui est hébergé par la personne.",
        "Un Dockerfile et un chart Helm pour SSPCloud/Onyxia sont fournis ; une release publie l’application et son installateur.",
        "Appairage par un code à usage unique valable 10 minutes ; la capture d’écran demande une confirmation système à chaque session, que l’assistant ne valide jamais lui-même.",
        "Un fichier SECURITY.md décrit le modèle de sécurité, les tests faits et les limites connues ; licence MIT.",
      ],
      en: [
        "Five MCP tools: three for the phone — read the accessibility tree of the foreground app, act (tap, swipe, type, system keys, launch an app), capture the screen — and two for pairing and device status.",
        "No ADB and no local computer: the phone connects to the relay, which the person hosts.",
        "A Dockerfile and a Helm chart for SSPCloud/Onyxia are provided; a release ships the app and its installer.",
        "Pairing with a single-use code valid for 10 minutes; screen capture asks for a system confirmation each session, which the assistant never accepts by itself.",
        "A SECURITY.md describes the security model, the tests done and the known limits; MIT licence.",
      ],
    },
    limites: {
      fr: [
        "Ce n’est pas un serveur MCP local qu’on lance d’une commande : le relais est à déployer, et le premier déploiement prend 30 à 60 minutes selon le README.",
        "L’application est distribuée hors Play Store : il faut contourner le blocage Android « Paramètres restreints », ce que fait l’installateur fourni.",
        "Le registre des appareils est gardé en mémoire et perdu au redémarrage du relais ; sa persistance est au backlog.",
      ],
      en: [
        "It is not a local MCP server started with one command: the relay has to be deployed, and a first deployment takes 30 to 60 minutes according to the README.",
        "The app is distributed outside the Play Store: Android’s “Restricted settings” block has to be worked around, which the supplied installer does.",
        "The device registry is kept in memory and lost when the relay restarts; persisting it is on the backlog.",
      ],
    },
    relations: [],
  },
  {
    slug: 'webtools', tech: ['mcp'], tech_seul: true, partie_de: 'atelier', famille: 'mcp', nom: 'webtools', depot: 'nic01asFr/webtools',
    statut: 'publie', axe: 'atelier', licence: 'MIT', site: 'https://nic01asfr.github.io/webtools/',
    maj: '2026-12-19', featured: false, page: true, ai_train: true,
    topics: ['web', 'extraction', 'recherche', 'mcp'],
    court: { fr: 'Service d’extraction de contenu web et de recherche sourcée : une API REST (FastAPI) et un serveur MCP qui l’appelle.', en: 'Web content extraction and sourced search service: a REST API (FastAPI) and an MCP server that calls it.' },
    resume: {
      fr: "Une API qui permet à un agent IA d’extraire le contenu d’une page, d’analyser une image et de faire des recherches web, du simple résultat au rapport sourcé.",
      en: "An API that lets an AI agent extract a page’s content, analyse an image and search the web, from a simple result to a sourced report.",
    },
    points: {
      fr: [
        "Cinq routes : extraction (texte, liens, images, métadonnées, pages à JavaScript), analyse d’image, recherche, recherche rapide et recherche approfondie.",
        "Recherche rapide : une réponse synthétique à une question factuelle, avec de 3 à 15 sources citées et un niveau de confiance.",
        "Recherche approfondie : un rapport structuré en sections avec bibliographie, de 10 à 50 sources, en flux ou en JSON.",
        "Stratégies de sources réglables : ouverte, prioritaire, exclusive, complémentaire, liste blanche, liste noire.",
        "Un serveur MCP expose sept outils qui appellent l’API : extraction, recherche, analyse d’image, recherche rapide, recherche approfondie, et la recherche approfondie lancée en tâche de fond puis suivie.",
        "Le fournisseur de modèle de langage est configurable ; démarrage par docker compose ; licence MIT.",
      ],
      en: [
        "Five endpoints: extraction (text, links, images, metadata, JavaScript pages), image analysis, search, quick research and deep research.",
        "Quick research: a concise answer to a factual question, with 3 to 15 cited sources and a confidence level.",
        "Deep research: a structured report with sections and bibliography, 10 to 50 sources, streamed or as JSON.",
        "Adjustable source strategies: open, priority, exclusive, complement, whitelist, blacklist.",
        "An MCP server exposes seven tools that call the API: extraction, search, image analysis, quick research, deep research, and deep research started in the background then followed.",
        "The language-model provider is configurable; starts with docker compose; MIT licence.",
      ],
    },
    limites: {
      fr: [
        "Temps annoncés dans le README : extraction de 2 à 5 s, recherche approfondie de 30 à 300 s selon la complexité.",
      ],
      en: [
        "Times stated in the README: extraction in 2 to 5 s, deep research in 30 to 300 s depending on complexity.",
      ],
    },
    relations: [],
  },
  { slug: 'grist-app-nest', masque: true, partie_de: 'grist', nom: 'Grist-App-Nest', depot: 'nic01asFr/Grist-App-Nest', statut: 'publie', axe: 'grist', licence: null, site: 'https://nic01asfr.github.io/Grist-App-Nest/', maj: '2025-11-19', page: false, etoiles: 3,
    court: { fr: 'Des applications dans Grist : des composants React stockés dans une table de gabarits et chargés dynamiquement par un widget personnalisé (juillet 2025). Première étape de la lignée vers GristCoder.', en: 'Applications inside Grist: React components stored in a templates table and loaded dynamically by a custom widget (July 2025). First step in the lineage that led to GristCoder.' }, relations: [] },
  { slug: 'geovision', masque: true, nom: 'GeoVision', depot: 'nic01asFr/GeoVision', statut: 'publie', axe: 'sig', licence: null, site: 'https://nic01asfr.github.io/GeoVision/', maj: '2025-10-27', page: false,
    court: { fr: 'Extension QGIS expérimentale (preuve de concept) : créer des modèles de détection d’objets YOLO à partir d’annotations interactives ; un assistant (YOLO et SAM) propose des contours que l’utilisateur valide.', en: 'Experimental QGIS extension (proof of concept): build YOLO object-detection models from interactive annotations; an assistant (YOLO and SAM) suggests outlines that the user validates.' }, relations: [] },
  { slug: 'webdav-explorer', masque: true, nom: 'WebDAV-Explorer', depot: 'nic01asFr/WebDAV-Explorer', statut: 'publie', axe: 'sig', licence: 'GPL-3.0', site: null, maj: '2025-07-31', page: false,
    court: { fr: 'Extension QGIS pour explorer des serveurs WebDAV, Nextcloud ou ownCloud, charger des couches et des projets dans QGIS et y enregistrer les siens.', en: 'QGIS extension to browse WebDAV, Nextcloud or ownCloud servers, load layers and projects into QGIS and save projects back to it.' }, relations: [] },
  { slug: 'grist-core', partie_de: 'grist', famille: 'grist_essai', nom: 'grist-core', depot: 'nic01asFr/grist-core', statut: 'fork', axe: 'grist', upstream: { nom: 'gristlabs/grist-core', url: 'https://github.com/gristlabs/grist-core' }, licence: 'Apache-2.0', site: null, maj: '2025-11-22', page: false,
    court: { fr: 'Fork du dépôt officiel de Grist : un essai de fonctions vectorielles et géospatiales, pas utilisé en production. Aucun widget n’en a besoin.', en: 'Fork of the official Grist repository: a trial of vector and geospatial features, not used in production. No widget needs it.' }, relations: [] },
  { slug: 'chrome-devtools-mcp', partie_de: 'atelier', famille: 'mcp', nom: 'chrome-devtools-mcp', depot: 'nic01asFr/chrome-devtools-mcp', statut: 'fork', axe: 'atelier', upstream: { nom: 'ChromeDevTools/chrome-devtools-mcp', url: 'https://github.com/ChromeDevTools/chrome-devtools-mcp' }, licence: 'Apache-2.0', site: null, maj: '2026-09-21', page: false,
    court: { fr: 'Chrome DevTools pour agents de code.', en: 'Chrome DevTools for coding agents.' }, relations: [] },
  { slug: 'geocontext', nom: 'geocontext', depot: 'nic01asFr/geocontext', statut: 'fork', axe: 'sig', upstream: { nom: 'ignfab/geocontext', url: 'https://github.com/ignfab/geocontext' }, licence: 'MIT', site: 'https://nic01asfr.github.io/geocontext/docs/vitrine/', maj: '2026-10-26', page: false,
    court: { fr: 'Serveur MCP expérimental fournissant un contexte spatial aux LLM.', en: 'Experimental MCP server that gives LLMs spatial context.' }, relations: [] },
  { slug: 'docs', nom: 'docs', depot: 'nic01asFr/docs', statut: 'fork', axe: 'outils', tech: ['docs'], upstream: { nom: 'suitenumerique/docs', url: 'https://github.com/suitenumerique/docs' }, licence: 'MIT', site: null, maj: '2025-11-17', page: false,
    court: { fr: 'Plateforme collaborative de notes, de wiki et de documentation (Django et React).', en: 'Collaborative note-taking, wiki and documentation platform (Django and React).' }, relations: [] },
];

// Exercices de 2021 : visibles sur GitHub, hors index (noindex, hors sitemap).
export const archive2021 = [
  { nom: 'MySolarSystem', fr: 'Premier projet personnel : HTML/CSS, animations et transitions.', en: 'First personal project: HTML/CSS, animations and transitions.', date: '2021-05' },
  { nom: 'Snake', fr: 'Ma version du jeu Snake.', en: 'My version of the Snake game.', date: '2021-06' },
  { nom: 'challenge', fr: 'Premier projet de code en HTML/CSS.', en: 'First coding project in HTML/CSS.', date: '2021' },
  { nom: 'challenge2', fr: 'Flexbox et grid.', en: 'Flexbox and grid.', date: '2021-04' },
  { nom: 'challenge3', fr: 'Flexbox seul.', en: 'Flexbox only.', date: '2021-04' },
  { nom: 'challenge4', fr: 'Flexbox, suite.', en: 'Flexbox, continued.', date: '2021-04' },
  { nom: 'challenge5', fr: 'Variables CSS et pseudo-éléments.', en: 'CSS variables and pseudo-elements.', date: '2021-04' },
  { nom: 'challenge6', fr: 'Page de compte à rebours (défi Frontend Mentor).', en: 'Countdown landing page (Frontend Mentor challenge).', date: '2021-05' },
];
