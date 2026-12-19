// Contenu d'explication par projet : à qui ça sert, comment ça marche, comment l'utiliser, questions.
// Règle : uniquement des faits documentés dans les dépôts ou mesurés. Ce qui manque reste vide
// (le contrôle le signale), on ne le comble pas.
export const details = {
  'atelier-sspcloud': {
    titre: { fr: 'atelier-sspcloud — assistant IA autonome sur SSPCloud', en: 'atelier-sspcloud — autonomous AI assistant on SSPCloud' },
    pour_qui: {
      fr: 'les agents publics et les équipes qui veulent un assistant IA autonome sur une infrastructure publique, sans dépendre d’une machine locale allumée.',
      en: 'public servants and teams who want an autonomous AI assistant on public infrastructure, without relying on a local machine staying on.',
    },
    comment: {
      fr: [
        'Le dépôt se déploie sur SSPCloud (Onyxia), comme les autres services.',
        'Un pod fait tourner Claude Code avec une interface web, une conversation par projet.',
        'La passerelle MCP donne à l’agent l’accès aux outils des services connectés.',
        'Des agents planifiés et des rappels continuent de travailler machine locale éteinte.',
      ],
      en: [
        'The repository deploys on SSPCloud (Onyxia), like the other services.',
        'A pod runs Claude Code with a web interface, one conversation per project.',
        'The MCP gateway gives the agent access to the connected services’ tools.',
        'Scheduled agents and reminders keep working while the local machine is off.',
      ],
    },
    usage: {
      fr: 'Se déploie comme les autres services de l’Atelier, par chart Helm sur SSPCloud. Les instructions détaillées sont dans le README du dépôt, en français et en anglais.',
      en: 'Deploys like the Atelier’s other services, as a Helm chart on SSPCloud. Detailed instructions are in the repository README, in French and English.',
    },
    faq: [
      { q: { fr: 'Qu’est-ce que l’Atelier ?', en: 'What is the Atelier?' }, a: { fr: 'Un assistant IA autonome complet qui tourne sur SSPCloud. Il contient une passerelle MCP, Wikichat, des services MCP, des bureaux dans le navigateur et l’environnement Onyxia qui les fait tourner.', en: 'A complete autonomous AI assistant running on SSPCloud. It holds an MCP gateway, Wikichat, MCP services, desktops in the browser and the Onyxia environment that runs them.' } },
      { q: { fr: 'Faut-il garder son ordinateur allumé ?', en: 'Does the computer have to stay on?' }, a: { fr: 'Non pour les agents planifiés : ils continuent de travailler machine locale éteinte.', en: 'Not for scheduled agents: they keep working while the local machine is off.' } },
      { q: { fr: 'Comment s’y connecte-t-on ?', en: 'How does sign-in work?' }, a: { fr: 'Par une clé porteuse affichée dans « Mes services » de SSPCloud. La connexion navigateur derrière le compte SSPCloud n’est pas disponible, car la plateforme refuse l’adresse des services utilisateur comme redirection.', en: 'With a bearer token shown in SSPCloud’s “My services”. Browser sign-in through the SSPCloud account is not available, because the platform rejects user-service addresses as a redirect target.' } },
      { q: { fr: 'Quelle licence ?', en: 'Which licence?' }, a: { fr: 'Apache-2.0.', en: 'Apache-2.0.' } },
    ],
  },
  wikichat: {
    titre: { fr: 'Wikichat — collaboration entre agents Claude Code, en local', en: 'Wikichat — collaboration between Claude Code agents, local' },
    pour_qui: {
      fr: 'qui travaille avec plusieurs sessions Claude Code et veut qu’elles partagent une mémoire et puissent se parler.',
      en: 'anyone working with several Claude Code sessions who wants them to share a memory and talk to each other.',
    },
    comment: {
      fr: ['Chaque session s’enregistre avec une identité qui persiste d’une conversation à l’autre.', 'Les sessions échangent par messages directs et par canaux.', 'Une mémoire transverse aux projets peut être interrogée par chaque agent.', 'Des agents sans interface se déclenchent automatiquement.'],
      en: ['Each session registers with an identity that persists from one conversation to the next.', 'Sessions exchange through direct messages and channels.', 'A cross-project memory can be queried by every agent.', 'Headless agents are started automatically.'],
    },
    usage: {
      fr: 'Fonctionne en local avec Claude Code, sans clé API. Le mode d’emploi est dans le README du dépôt.',
      en: 'Runs locally with Claude Code, with no API key. Instructions are in the repository README.',
    },
    faq: [
      { q: { fr: 'Faut-il une clé API ?', en: 'Is an API key needed?' }, a: { fr: 'Non : Wikichat fonctionne en local, sans clé API.', en: 'No: Wikichat runs locally, with no API key.' } },
      { q: { fr: 'Est-ce lourd à faire tourner ?', en: 'Is it heavy to run?' }, a: { fr: 'Il reste dormant à 0 % de CPU quand rien ne se passe.', en: 'It stays dormant at 0% CPU when nothing is happening.' } },
    ],
  },
  'sspcloud-mcp': {
    titre: { fr: 'sspcloud-mcp — piloter SSPCloud/Onyxia par un assistant IA', en: 'sspcloud-mcp — drive SSPCloud/Onyxia with an AI assistant' },
    pour_qui: {
      fr: 'les utilisateurs de SSPCloud/Onyxia qui veulent faire piloter leur poste de calcul par un assistant IA.',
      en: 'SSPCloud/Onyxia users who want an AI assistant to drive their compute workstation.',
    },
    comment: {
      fr: ['Le service expose en MCP des outils qui pilotent un poste de calcul SSPCloud/Onyxia.', 'Il est packagé en chart Helm, avec values.schema.json, et publié dans un dépôt Helm.', 'Un fichier AGENTS.md donne aux agents les consignes d’utilisation.'],
      en: ['The service exposes, over MCP, tools that drive an SSPCloud/Onyxia compute workstation.', 'It is packaged as a Helm chart, with values.schema.json, and published in a Helm repository.', 'An AGENTS.md file gives agents their usage instructions.'],
    },
    usage: {
      fr: 'Se déploie par le chart Helm publié, sur SSPCloud/Onyxia. Les consignes pour l’agent sont dans AGENTS.md, celles pour l’humain dans le README.',
      en: 'Deploys from the published Helm chart on SSPCloud/Onyxia. Instructions for the agent are in AGENTS.md, those for people in the README.',
    },
    faq: [
      { q: { fr: 'Quelle licence ?', en: 'Which licence?' }, a: { fr: 'MIT.', en: 'MIT.' } },
      { q: { fr: 'Où trouver le mode d’emploi pour un agent ?', en: 'Where are the instructions for an agent?' }, a: { fr: 'Dans le fichier AGENTS.md du dépôt.', en: 'In the repository’s AGENTS.md file.' } },
    ],
  },
  'n8n-onyxia': {
    titre: { fr: 'n8n-onyxia — n8n et serveur MCP pour SSPCloud (Helm)', en: 'n8n-onyxia — n8n and MCP server for SSPCloud (Helm)' },
    pour_qui: {
      fr: 'qui veut utiliser n8n et son serveur MCP sur SSPCloud, sans assembler lui-même l’installation.',
      en: 'anyone who wants to use n8n and its MCP server on SSPCloud without assembling the setup themselves.',
    },
    comment: {
      fr: ['Un chart Helm installe n8n et le serveur n8n-mcp dans un même pod.', 'La préparation se fait automatiquement au premier démarrage.', 'Le chart suit les conventions des charts InseeFrLab.'],
      en: ['A Helm chart installs n8n and the n8n-mcp server in a single pod.', 'Setup happens automatically at first start.', 'The chart follows the InseeFrLab chart conventions.'],
    },
    usage: {
      fr: 'L’installation se fait en une commande, d’après le dépôt.',
      en: 'Installation takes one command, according to the repository.',
    },
    faq: [
      { q: { fr: 'Que contient le chart ?', en: 'What does the chart contain?' }, a: { fr: 'n8n et le serveur n8n-mcp, dans un même pod.', en: 'n8n and the n8n-mcp server, in a single pod.' } },
      { q: { fr: 'Le « portail » d’actions pour agents existe-t-il ?', en: 'Does the agent-actions “portal” exist?' }, a: { fr: 'Non : c’est une piste cadrée, pas encore réalisée.', en: 'No: it is scoped, but not yet built.' } },
    ],
  },
  'qgis-sspcloud': {
    titre: { fr: 'Qgis-sspcloud — bureau QGIS dans le navigateur avec agent IA', en: 'Qgis-sspcloud — QGIS desktop in the browser with AI agent' },
    pour_qui: {
      fr: 'les utilisateurs de QGIS qui veulent un bureau QGIS dans le navigateur, avec un agent IA qui travaille sur leurs projets.',
      en: 'QGIS users who want a QGIS desktop in the browser, with an AI agent that works on their projects.',
    },
    comment: {
      fr: ['Un hub, un agent IA et un bureau QGIS tournent ensemble dans un service SSPCloud.', 'Le bureau QGIS est diffusé dans le navigateur ; l’agent est intégré au service.', 'QgisRemoteMCP sert de moteur QGIS : il expose QGIS Desktop en serveur MCP.', 'Un éditeur de livrables en blocs permet de publier des cartes interactives.'],
      en: ['A hub, an AI agent and a QGIS desktop run together in one SSPCloud service.', 'The QGIS desktop is streamed to the browser; the agent is built into the service.', 'QgisRemoteMCP is the QGIS engine: it exposes QGIS Desktop as an MCP server.', 'A block-based deliverable editor publishes interactive maps.'],
    },
    usage: {
      fr: 'Se déploie sur SSPCloud avec les autres services de l’Atelier. Il utilise QgisRemoteMCP comme moteur QGIS ; le détail est dans le README du dépôt.',
      en: 'Deploys on SSPCloud with the Atelier’s other services. It uses QgisRemoteMCP as its QGIS engine; details are in the repository README.',
    },
    faq: [
      { q: { fr: 'Quelle différence avec QgisRemoteMCP ?', en: 'How does it differ from QgisRemoteMCP?' }, a: { fr: 'QgisRemoteMCP est le moteur (QGIS exposé en MCP). Qgis-sspcloud est la plateforme qui l’utilise : hub, agent, bureau et livrables.', en: 'QgisRemoteMCP is the engine (QGIS exposed over MCP). Qgis-sspcloud is the platform that uses it: hub, agent, desktop and deliverables.' } },
      { q: { fr: 'Comment s’y connecte-t-on ?', en: 'How does sign-in work?' }, a: { fr: 'Comme le reste de l’Atelier : par une clé porteuse affichée dans « Mes services ».', en: 'Like the rest of the Atelier: with a bearer token shown in “My services”.' } },
    ],
  },
  blenderremotemcp: {
    titre: { fr: 'BlenderRemoteMCP — Blender dans le navigateur, piloté par agent', en: 'BlenderRemoteMCP — Blender in the browser, driven by an agent' },
    pour_qui: {
      fr: 'qui veut piloter Blender par un agent, dans le navigateur, sans installer Blender en local.',
      en: 'anyone who wants an agent to drive Blender in the browser, without installing Blender locally.',
    },
    comment: {
      fr: ['Chaque utilisateur a son conteneur Blender 4.0, isolé.', 'Le bureau est diffusé dans le navigateur (noVNC, flux MJPEG).', 'L’agent le pilote avec 37 outils MCP, authentifiés par jeton porteur.'],
      en: ['Each user gets their own isolated Blender 4.0 container.', 'The desktop is streamed to the browser (noVNC, MJPEG).', 'The agent drives it with 37 MCP tools, authenticated by bearer token.'],
    },
    usage: {
      fr: 'Se déploie sur SSPCloud ; chaque utilisateur obtient son conteneur Blender et un jeton porteur pour l’agent. Le détail est dans le README du dépôt.',
      en: 'Deploys on SSPCloud; each user gets their own Blender container and a bearer token for the agent. Details are in the repository README.',
    },
    faq: [
      { q: { fr: 'Combien d’outils MCP ?', en: 'How many MCP tools?' }, a: { fr: '37 outils, d’après le README du dépôt.', en: '37 tools, according to the repository README.' } },
      { q: { fr: 'Où tourne-t-il ?', en: 'Where does it run?' }, a: { fr: 'Il se déploie sur SSPCloud.', en: 'It deploys on SSPCloud.' } },
    ],
  },
  kickstarteringagentplatform: {
    titre: { fr: 'KickStarteringAgentPlatform — projets construits en public', en: 'KickStarteringAgentPlatform — projects built in public' },
    pour_qui: {
      fr: 'qui veut suivre un projet construit en public.',
      en: 'anyone who wants to follow a project built in public.',
    },
    comment: {
      fr: ['Un plugin MCP local suit les commits et les signaux de la communauté.'],
      en: ['A local MCP plugin tracks commits and community signals.'],
    },
    usage: {
      fr: 'Le suivi passe par un plugin MCP local ; le fonctionnement est décrit dans le README du dépôt. La participation par son propre LLM n’existe pas encore.',
      en: 'Tracking goes through a local MCP plugin; how it works is described in the repository README. Participation through one’s own LLM does not exist yet.',
    },
    faq: [
      { q: { fr: 'Que fait-il aujourd’hui ?', en: 'What does it do today?' }, a: { fr: 'Le suivi des commits et des signaux de la communauté, par un plugin MCP local.', en: 'Tracking of commits and community signals, through a local MCP plugin.' } },
      { q: { fr: 'Qu’est-ce qui est à venir ?', en: 'What is still to come?' }, a: { fr: 'La participation par son propre LLM, la gestion des contributions par l’administrateur et la distribution des missions.', en: 'Participation through one’s own LLM, contribution management by the administrator, and handing out missions.' } },
    ],
  },
  'widgets-grist': {
    titre: { fr: 'Widgets-Grist — applications métier sur mesure dans Grist', en: 'Widgets-Grist — tailor-made business apps in Grist' },
    pour_qui: {
      fr: 'les utilisateurs de Grist qui veulent transformer un document en application métier sur mesure.',
      en: 'Grist users who want to turn a document into a tailor-made business application.',
    },
    comment: {
      fr: ['Chaque widget est un projet du dépôt, avec sa carte et sa page de présentation.', 'Le dossier projects/ porte la source, published/ ce qui est servi, skills/ les consignes pour agents.', 'Les widgets partagent des contrats communs : FormDef 1.0, Conditions 1.0, Kit Theme 0.1, Scene Manifest 0.2.2.', 'Une fiche de capacités décrit chaque widget en dix verbes, lisibles par un agent.'],
      en: ['Each widget is a project in the repository, with its card and presentation page.', 'The projects/ folder holds the source, published/ what is served, skills/ the instructions for agents.', 'Widgets share common contracts: FormDef 1.0, Conditions 1.0, Kit Theme 0.1, Scene Manifest 0.2.2.', 'A capability sheet describes each widget in ten verbs, readable by an agent.'],
    },
    usage: {
      fr: 'Chaque widget publié a une adresse stable qu’on renseigne comme widget personnalisé dans un document Grist. La page de chaque widget détaille ses fonctions.',
      en: 'Each published widget has a stable address that is entered as a custom widget in a Grist document. Each widget’s page details its functions.',
    },
    faq: [
      { q: { fr: 'Quels widgets y trouve-t-on ?', en: 'Which widgets are there?' }, a: { fr: 'TaskFlow (kanban, Gantt, calendrier, tableau de bord), qgis2grist (échange avec QGIS) et Atlas (cartographie 3D et récits interactifs).', en: 'TaskFlow (kanban, Gantt, calendar, dashboard), qgis2grist (exchange with QGIS) and Atlas (3D mapping and interactive stories).' } },
      { q: { fr: 'Un agent peut-il construire ou piloter ces widgets ?', en: 'Can an agent build or drive these widgets?' }, a: { fr: 'Oui : chaque widget publie une fiche de capacités lisible par un agent, et le dossier skills/ porte des consignes. GristCoder expose 35 outils MCP pour cela (relevé du 6 septembre 2026).', en: 'Yes: each widget publishes a capability sheet readable by an agent, and the skills/ folder carries instructions. GristCoder exposes 35 MCP tools for this (as of 6 September 2026).' } },
      { q: { fr: 'L’adresse d’un widget publié peut-elle changer ?', en: 'Can a published widget’s address change?' }, a: { fr: 'Non : cette adresse est un contrat. La déplacer ferait disparaître le widget chez l’utilisateur, sans message d’erreur.', en: 'No: that address is a contract. Moving it would make the widget vanish for the user, with no error message.' } },
    ],
  },
  'mcp-server-grist': {
    titre: { fr: 'mcp-server-grist — serveur MCP pour l’API Grist (PyPI)', en: 'mcp-server-grist — MCP server for the Grist API (PyPI)' },
    pour_qui: {
      fr: 'qui veut qu’un assistant IA lise et modifie des documents Grist, par l’API Grist.',
      en: 'anyone who wants an AI assistant to read and edit Grist documents through the Grist API.',
    },
    comment: {
      fr: ['Le serveur MCP traduit les demandes de l’assistant en appels à l’API Grist.', 'Il est publié sur PyPI.'],
      en: ['The MCP server turns the assistant’s requests into Grist API calls.', 'It is published on PyPI.'],
    },
    usage: {
      fr: 'Disponible sur PyPI ; les instructions d’installation et de configuration sont dans le README du dépôt.',
      en: 'Available on PyPI; installation and configuration instructions are in the repository README.',
    },
    faq: [
      { q: { fr: 'Où le trouver ?', en: 'Where is it available?' }, a: { fr: 'Sur PyPI (première version en septembre 2025, 0.2.2 en novembre 2026) et sur GitHub.', en: 'On PyPI (first release in September 2025, 0.2.2 in November 2026) and on GitHub.' } },
      { q: { fr: 'Quelle licence ?', en: 'Which licence?' }, a: { fr: 'MIT.', en: 'MIT.' } },
    ],
  },
  gristcoder: {
    titre: { fr: 'GristCoder — serveur MCP reliant Claude à Grist, avec IDE', en: 'GristCoder — MCP server connecting Claude to Grist, with IDE' },
    pour_qui: {
      fr: 'qui veut construire des applications dans Grist avec Claude, ou tout LLM compatible MCP, en voyant le résultat en direct.',
      en: 'anyone who wants to build applications in Grist with Claude, or any MCP-compatible LLM, seeing the result live.',
    },
    comment: {
      fr: ['Un serveur MCP relie le LLM à un document Grist.', 'Il expose 35 outils (relevé du 6 septembre 2026).', 'Un IDE et un widget d’aperçu en direct montrent ce qui se construit.'],
      en: ['An MCP server connects the LLM to a Grist document.', 'It exposes 35 tools (as of 6 September 2026).', 'An IDE and a live-preview widget show what is being built.'],
    },
    usage: {
      fr: 'Se branche comme serveur MCP sur Claude ou sur tout LLM compatible MCP. Les consignes pour l’agent sont dans CLAUDE.md, l’architecture dans le dépôt.',
      en: 'Plugs in as an MCP server for Claude or any MCP-compatible LLM. Agent instructions are in CLAUDE.md, the architecture in the repository.',
    },
    faq: [
      { q: { fr: 'Avec quels modèles fonctionne-t-il ?', en: 'Which models does it work with?' }, a: { fr: 'Avec Claude ou tout LLM compatible MCP.', en: 'With Claude or any MCP-compatible LLM.' } },
      { q: { fr: 'Quelle licence ?', en: 'Which licence?' }, a: { fr: 'MIT.', en: 'MIT.' } },
    ],
  },
  'qgisremotemcp': {
    titre: { fr: 'QgisRemoteMCP — QGIS Desktop piloté par un assistant IA, via MCP', en: 'QgisRemoteMCP — QGIS Desktop driven by an AI assistant, over MCP' },
    pour_qui: {
      fr: 'qui veut qu’un assistant IA mène des analyses spatiales dans un vrai QGIS, tout en suivant l’écran dans son navigateur.',
      en: 'anyone who wants an AI assistant to run spatial analyses in a real QGIS while following the screen in the browser.',
    },
    comment: {
      fr: ['Une instance QGIS Desktop complète tourne dans Docker.', 'Le serveur MCP expose 51 outils : charger des données, lancer des scripts et des algorithmes Processing, produire des cartes, exporter.', 'L’utilisateur suit la même instance dans son navigateur (noVNC).', 'Les tâches longues sont lancées puis suivies par identifiant.'],
      en: ['A full QGIS Desktop instance runs in Docker.', 'The MCP server exposes 51 tools: load data, run scripts and Processing algorithms, produce maps, export.', 'The user follows the same instance in the browser (noVNC).', 'Long tasks are started, then followed by id.'],
    },
    usage: {
      fr: 'Se lance avec docker compose après avoir copié le fichier d’exemple de configuration. Le serveur MCP écoute sur le port 8100 ; il se connecte depuis Claude Desktop, Claude Code ou tout client MCP en HTTP.',
      en: 'Starts with docker compose after copying the example configuration file. The MCP server listens on port 8100; it connects from Claude Desktop, Claude Code or any MCP client over HTTP.',
    },
    faq: [
      { q: { fr: 'Combien d’outils MCP ?', en: 'How many MCP tools?' }, a: { fr: '51 outils, plus environ 730 algorithmes Processing accessibles.', en: '51 tools, plus about 730 Processing algorithms.' } },
      { q: { fr: 'Quel est son lien avec Qgis-sspcloud ?', en: 'How does it relate to Qgis-sspcloud?' }, a: { fr: 'Qgis-sspcloud l’utilise comme moteur QGIS.', en: 'Qgis-sspcloud uses it as its QGIS engine.' } },
      { q: { fr: 'Quelles données ?', en: 'Which data sources?' }, a: { fr: 'Des sources déclarées dans un fichier de configuration, centrées sur la France (IGN, BD TOPO).', en: 'Sources declared in a configuration file, centred on France (IGN, BD TOPO).' } },
      { q: { fr: 'Peut-il servir plusieurs utilisateurs ?', en: 'Can it serve several users?' }, a: { fr: 'Un mode multi-utilisateur existe, en bêta : il a été testé à deux utilisateurs.', en: 'A multi-user mode exists, in beta: it has been tested with two users.' } },
      { q: { fr: 'Quelle licence ?', en: 'Which licence?' }, a: { fr: 'MIT.', en: 'MIT.' } },
    ],
  },
  'webtools': {
    titre: { fr: 'webtools — extraction et recherche web pour agents IA', en: 'webtools — web extraction and search for AI agents' },
    pour_qui: {
      fr: 'qui veut donner à un agent IA l’accès au contenu du web : lire une page, analyser une image, chercher et rédiger une synthèse sourcée.',
      en: 'anyone who wants to give an AI agent access to the web: read a page, analyse an image, search and write a sourced summary.',
    },
    comment: {
      fr: ['L’extraction lit une page (y compris à JavaScript) et en tire le texte, les liens, les images et les métadonnées.', 'La recherche rapide répond à une question factuelle avec des sources citées et un niveau de confiance.', 'La recherche approfondie produit un rapport structuré avec bibliographie, en flux ou en JSON.', 'Des stratégies de sources permettent de privilégier, d’exclure ou de limiter des sites.'],
      en: ['Extraction reads a page (including JavaScript pages) and pulls out its text, links, images and metadata.', 'Quick research answers a factual question with cited sources and a confidence level.', 'Deep research produces a structured report with a bibliography, streamed or as JSON.', 'Source strategies make it possible to favour, exclude or restrict sites.'],
    },
    usage: {
      fr: 'Se démarre avec docker compose, après avoir copié le fichier d’exemple de configuration et renseigné la clé du fournisseur de modèle de langage. Une page d’exploration des routes est fournie avec l’API.',
      en: 'Starts with docker compose, after copying the example configuration file and filling in the language-model provider key. A page to explore the routes comes with the API.',
    },
    faq: [
      { q: { fr: 'Combien de routes ?', en: 'How many routes?' }, a: { fr: 'Cinq : extraction, analyse d’image, recherche, recherche rapide et recherche approfondie.', en: 'Five: extraction, image analysis, search, quick research and deep research.' } },
      { q: { fr: 'Combien de temps prend une recherche ?', en: 'How long does a search take?' }, a: { fr: 'D’après le README : de 2 à 5 s pour une extraction, de 30 à 300 s pour une recherche approfondie.', en: 'According to the README: 2 to 5 s for an extraction, 30 to 300 s for a deep-research run.' } },
      { q: { fr: 'Quelle licence ?', en: 'Which licence?' }, a: { fr: 'MIT.', en: 'MIT.' } },
    ],
  },
  'mcp-phone-use': {
    titre: { fr: 'MCP-Phone-Use — piloter un téléphone Android depuis un assistant IA', en: 'MCP-Phone-Use — drive an Android phone from an AI assistant' },
    pour_qui: {
      fr: 'qui veut qu’un assistant IA lise l’écran d’un téléphone Android et agisse dessus, avec un relais qu’il héberge lui-même.',
      en: 'anyone who wants an AI assistant to read an Android phone’s screen and act on it, with a relay they host themselves.',
    },
    comment: {
      fr: ['Une application Android lit l’écran grâce au service d’accessibilité et peut le capturer.', 'Elle se connecte, en sortie, à un relais MCP auto-hébergé.', 'L’assistant agit sur le téléphone avec trois outils : lire l’interface, agir (toucher, glisser, saisir, lancer une application) et capturer l’écran ; deux autres servent à l’appairage et à l’état de l’appareil.', 'Le téléphone s’apparie avec un code à usage unique.'],
      en: ['An Android app reads the screen through the accessibility service and can capture it.', 'It connects outwards to an MCP self-hosted relay.', 'The assistant acts on the phone with three tools: read the interface, act (tap, swipe, type, launch an app) and capture the screen; two more handle pairing and device status.', 'The phone pairs with a single-use code.'],
    },
    usage: {
      fr: 'Déployer le relais (Dockerfile ou chart Helm pour SSPCloud/Onyxia), puis installer l’application avec l’installateur publié dans la release, saisir le code d’appairage et activer l’accessibilité. Le guide complet est dans CONTRIBUTING.md.',
      en: 'Deploy the relay (Dockerfile or Helm chart for SSPCloud/Onyxia), then install the app with the installer published in the release, enter the pairing code and turn on accessibility. The full guide is in CONTRIBUTING.md.',
    },
    faq: [
      { q: { fr: 'Faut-il ADB ou un ordinateur local ?', en: 'Is ADB or a local computer needed?' }, a: { fr: 'Non : le téléphone se connecte directement au relais.', en: 'No: the phone connects straight to the relay.' } },
      { q: { fr: 'Fonctionne-t-il avec d’autres assistants que Claude ?', en: 'Does it work with assistants other than Claude?' }, a: { fr: 'Oui : il s’adresse à tout client MCP compatible.', en: 'Yes: it targets any compatible MCP client.' } },
      { q: { fr: 'Où sont décrites les limites de sécurité ?', en: 'Where are the security limits described?' }, a: { fr: 'Dans le fichier SECURITY.md du dépôt.', en: 'In the repository’s SECURITY.md file.' } },
      { q: { fr: 'Quelle licence ?', en: 'Which licence?' }, a: { fr: 'MIT.', en: 'MIT.' } },
    ],
  },
};
