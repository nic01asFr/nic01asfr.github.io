// Le récit du site : sens, idées, évolution, convergences. Grand public d'abord.
// Règles : seulement ce qui est documenté (dépôts, dates, mesures) ou dit par l'auteur ;
// un rapprochement entre projets est soit documenté, soit présenté comme piste.
export const RECIT = {
  accueil: {
    titre: { fr: 'nic01asFr — des outils d’IA libres, souverains, auto-hébergeables', en: 'nic01asFr — open, sovereign, self-hostable AI tools' },
    desc: {
      fr: 'Ce qui est construit, pourquoi et comment : un assistant IA complet sur une infrastructure publique, et des applications métier bâties sur Grist.',
      en: 'What is built, why and how: a complete AI assistant on public infrastructure, and business applications built on Grist.',
    },
    eyebrow: { fr: 'nic01asFr · projets libres', en: 'nic01asFr · open projects' },
    h1: { fr: 'Des outils d’IA |libres, |souverains, |auto-hébergeables.', en: 'Open, |sovereign, |self-hostable |AI tools.' },
    lead: {
      fr: 'Des outils pour qu’un assistant IA complet et des applications métier restent entre les mains de ceux qui s’en servent, notamment les agents publics. Ce site présente le travail, son sens, et la façon dont les pièces s’emboîtent.',
      en: 'Tools so that a complete AI assistant and business applications stay in the hands of the people who use them, public servants in particular. This site presents the work, its purpose, and how the pieces fit together.',
    },
    btn1: { fr: 'Comprendre la démarche', en: 'Understand the approach' },
    btn2: { fr: 'Voir les projets', en: 'See the projects' },
    s_fil: { fr: 'Trois phrases pour tout résumer', en: 'Three sentences to sum it all up' },
    fil: [
      { t: { fr: 'Une IA qui travaille seule, sur une infrastructure publique.', en: 'An AI that works on its own, on public infrastructure.' }, d: { fr: 'C’est l’Atelier : un poste de travail d’IA qui tourne sur SSPCloud, avec ses outils, ses agents planifiés et ses bureaux dans le navigateur.', en: 'This is the Atelier: an AI workstation running on SSPCloud, with its tools, scheduled agents and desktops in the browser.' }, h: 'atelier', l: { fr: 'Découvrir l’Atelier', en: 'Explore the Atelier' } },
      { t: { fr: 'Des documents qui deviennent des applications.', en: 'Documents that become applications.' }, d: { fr: 'C’est l’axe Grist : un tableur-base de données libre dont on fait des applications métier, construites à la main, puis par une IA.', en: 'This is the Grist axis: an open-source spreadsheet-database turned into business applications, built by hand, then by an AI.' }, h: 'grist', l: { fr: 'Découvrir l’axe Grist', en: 'Explore the Grist axis' } },
      { t: { fr: 'Des briques ouvertes, branchées par un standard commun.', en: 'Open building blocks, plugged together through a common standard.' }, d: { fr: 'Les services exposent leurs outils en MCP, un standard qui permet à une IA d’utiliser des outils. C’est ce qui les fait tenir ensemble.', en: 'The services expose their tools over MCP, a standard that lets an AI use tools. That is what makes them hold together.' }, h: 'demarche', l: { fr: 'Lire la démarche', en: 'Read the approach' } },
    ],
    s_idees: { fr: 'Les idées qui reviennent partout', en: 'The ideas that keep coming back' },
    s_idees_d: { fr: 'Quatre idées, vérifiables dans les dépôts, structurent l’ensemble. La page Démarche les détaille.', en: 'Four ideas, verifiable in the repositories, structure the whole. The Approach page details them.' },
    idees: [
      { n: '01', t: { fr: 'Garder les outils entre les mains de ceux qui s’en servent.', en: 'Keep the tools in the hands of the people who use them.' }, d: { fr: 'Les projets tournent sur une infrastructure publique (SSPCloud) et s’appuient sur un logiciel libre (Grist). Ils sont conçus pour s’auto-héberger.', en: 'The projects run on public infrastructure (SSPCloud) and build on open-source software (Grist). They are designed to be self-hosted.' } },
      { n: '02', t: { fr: 'Standardiser pour que chaque nouveau service coûte moins.', en: 'Standardise so each new service costs less.' }, d: { fr: 'Les services de l’Atelier sont packagés de la même façon et exposent leurs outils en MCP. On en installe un sans réapprendre le suivant.', en: 'The Atelier’s services are packaged the same way and expose their tools over MCP. Installing one requires no relearning for the next.' } },
      { n: '03', t: { fr: 'Faire travailler des agents pour de vrai, même machine éteinte.', en: 'Put agents to real work, even with the machine off.' }, d: { fr: 'Un assistant peut être planifié, reprendre un travail, se coordonner avec d’autres agents et utiliser de vrais bureaux, Blender ou QGIS, dans le navigateur.', en: 'An assistant can be scheduled, pick up a task, coordinate with other agents and use real desktops, Blender or QGIS, in the browser.' } },
      { n: '04', t: { fr: 'Transformer un document en application.', en: 'Turn a document into an application.' }, d: { fr: 'Dans Grist, un document devient une application : composée à la main, puis par une IA, puis pilotée par MCP. Chaque étape a laissé des savoir-faire réutilisés.', en: 'In Grist, a document becomes an application: composed by hand, then by an AI, then driven over MCP. Each step left know-how that was reused.' } },
    ],
    s_univers: { fr: 'Les deux univers, vus d’en haut', en: 'The two universes, seen from above' },
    s_univers_d: { fr: 'Un agent travaille dans l’Atelier ; les services qu’il utilise sont des dépôts autonomes, qu’il atteint en MCP. Grist se branche par le même canal.', en: 'An agent works inside the Atelier; the services it uses are stand-alone repositories, reached over MCP. Grist plugs in through the same channel.' },
    s_evol: { fr: 'D’où ça vient', en: 'Where it comes from' },
    s_evol_d: { fr: 'Comment les outils ont pris forme, étape par étape, de 2025 à aujourd’hui.', en: 'How the tools took shape, step by step, from 2025 to today.' },
    evol_ids: ['2025-05f', '2025-09', '2026-03', '2026-06', '2026-08'],
    btn_parcours: { fr: 'Voir toute l’évolution et les convergences', en: 'See the whole evolution and the convergences' },
    s_entrer: { fr: 'Par où entrer', en: 'Where to start' },
    entrer: [
      { l: { fr: 'Découvrir sans prérequis', en: 'Start with no prior knowledge' }, e: { fr: 'Comprendre, en 8 étapes', en: 'Understand, in 8 steps' }, h: 'comprendre' },
      { l: { fr: 'Le sens de la démarche', en: 'The purpose behind it' }, e: { fr: 'La démarche', en: 'The approach' }, h: 'demarche' },
      { l: { fr: 'Voir d’où ça vient', en: 'See where it comes from' }, e: { fr: 'L’évolution des outils', en: 'How the tools evolved' }, h: 'evolution' },
      { l: { fr: 'Déployer une IA autonome sur SSPCloud', en: 'Deploy an autonomous AI on SSPCloud' }, e: { fr: 'L’Atelier', en: 'The Atelier' }, h: 'atelier' },
      { l: { fr: 'Utilisateurs de Grist', en: 'Grist users' }, e: { fr: 'L’axe Grist, puis Widgets-Grist', en: 'The Grist axis, then Widgets-Grist' }, h: 'grist' },
      { l: { fr: 'Un besoin précis (organiser, cartographier, brancher un assistant)', en: 'A precise need (organise, map, plug in an assistant)' }, e: { fr: 'Par besoin', en: 'By need' }, h: 'besoins' },
      { l: { fr: 'Un projet précis', en: 'A specific project' }, e: { fr: 'Le catalogue', en: 'The catalogue' }, h: 'projets' },
      { l: { fr: 'Agents et moteurs de recherche', en: 'Agents and search engines' }, e: { fr: 'llms.txt et api/index.json', en: 'llms.txt and api/index.json' }, h: 'llms.txt', brut: true },
    ],
  },

  // Chronologie commune (accueil : extrait ; parcours : tout). id = clé d'extrait.
  chrono: [
    { id: '2025-02', d: '2025-02', axe: 'origine', fr: 'GenAI for Public Good, hackathon de la DINUM dans le cadre du Sommet pour l’action sur l’IA (5–6 février, Paris) : un assistant conversationnel branché sur la messagerie et les documents de travail. Constat qui guide la suite : un assistant n’est utile que s’il accède à tout ce qui est traité.', en: 'GenAI for Public Good, a DINUM hackathon held as part of the AI Action Summit (5–6 February, Paris): a conversational assistant connected to messaging and working documents. The lesson that guides the rest: an assistant is only useful if it can reach everything being worked on.', u: 'https://ia.numerique.gouv.fr/hackathon/ai-action-summit/' },
    { id: '2025-05f', d: '2025-05', axe: 'grist', fr: 'Le serveur MCP pour l’API Grist est présenté sur le forum Grist (5 mai), puis relevé dans la newsletter de Grist Labs du mois : un assistant peut lire et modifier un document Grist.', en: 'The MCP server for the Grist API is presented on the Grist forum (5 May), then noted in that month’s Grist Labs newsletter: an assistant can read and edit a Grist document.', u: 'https://forum.grist.libre.sh/t/acceder-aux-donnees-grist-via-llm-mcp-server/1211', u2: 'https://support.getgrist.com/newsletters/2025-05/' },
    { id: '2025-06', d: '2025-06', axe: 'grist', fr: 'Hack Days de la DINUM (2–4 juin, campus Jourdan de l’ENS, Paris) : prototype d’une base Grist de veille thématique qui s’alimente seule (collecte des sources, tri par un modèle de langage, enregistrement structuré) et d’un widget pour l’interroger en langage naturel.', en: 'DINUM Hack Days (2–4 June, ENS Jourdan campus, Paris): prototype of a self-populating Grist database for topic monitoring (source collection, sorting by a language model, structured storage) and of a widget to query it in natural language.', u: 'https://interoperable-europe.ec.europa.eu/collection/open-source-observatory-osor/event/hack-days-ia-digital-workplace' },
    { id: '2025-09', d: '2025-09', axe: 'grist', fr: 'mcp-server-grist : première version publiée sur PyPI (0.1.0, 4 septembre).', en: 'mcp-server-grist: first release published on PyPI (0.1.0, 4 September).', u: 'https://pypi.org/project/mcp-server-grist/#history' },
    { id: '2025-10', d: '2025-10', axe: 'grist', fr: 'Fork de grist-core avec des fonctions vectorielles et géospatiales.', en: 'Fork of grist-core with vector and geospatial functions.' },
    { id: '2026-02', d: '2026-02', axe: 'grist', fr: 'Widgets-Grist, nouveau dépôt à l’architecture projects/ et published/ ; TaskFlow ; qgis2grist en versions 1 puis 2.', en: 'Widgets-Grist, a new repository with a projects/ and published/ layout; TaskFlow; qgis2grist in versions 1 then 2.' },
    { id: '2026-03', d: '2026-03', axe: 'grist', fr: 'GristCoder : un LLM construit des applications dans Grist, avec un aperçu en direct.', en: 'GristCoder: an LLM builds applications in Grist, with a live preview.' },
    { id: '2026-06', d: '2026-06', axe: 'grist', fr: 'Grist Labs annonce son serveur MCP officiel (hébergé et édition complète auto-hébergée).', en: 'Grist Labs announces its official MCP server (hosted and self-hosted full edition).', u: 'https://support.getgrist.com/newsletters/2026-06/' },
    { id: '2026-08', d: '2026-08', axe: 'atelier', fr: 'Mesures sur Onyxia/SSPCloud (23 août) : pas de proxy d’authentification, redirection navigateur refusée. D’où le modèle d’accès par clé porteuse, adopté par l’Atelier et le bureau QGIS.', en: 'Tests on Onyxia/SSPCloud (23 August): no authentication proxy, browser redirects rejected. Hence the bearer-token access model adopted by the Atelier and the QGIS desktop.' },
    { id: '2026-09', d: '2026-09', axe: 'grist', fr: 'GristCoder expose 35 outils MCP (6 septembre) et reçoit sa page de présentation générée, en français et en anglais.', en: 'GristCoder exposes 35 MCP tools (6 September) and gets a generated presentation page, in French and English.' },
    { id: '2026', d: '2026', axe: 'atelier', fr: 'Les services de l’Atelier prennent forme : sspcloud-mcp, n8n-onyxia, un bureau Blender, un bureau QGIS avec son agent ; l’Atelier y intègre Wikichat, projet distinct, pour coordonner les agents.', en: 'The Atelier’s services take shape: sspcloud-mcp, n8n-onyxia, a Blender desktop, a QGIS desktop with its agent; the Atelier integrates Wikichat, a separate project, to coordinate agents.' },
  ],

  parcours: {
    titre: { fr: 'Évolution — comment les outils et leur compréhension ont pris forme', en: 'Evolution — the tools and the understanding behind them' },
    desc: {
      fr: 'De 2025 à aujourd’hui : comment les outils se sont construits, ce que chaque étape a fait comprendre, et où ils convergent vers un même but.',
      en: 'From 2025 to today: how the tools were built, what each step made clearer, and where they converge towards one goal.',
    },
    h1: { fr: 'D’où ça vient, et où ça |converge|.', en: 'Where it comes from, and where it |converges|.' },
    lead: {
      fr: 'Les étapes datées qui ont fait évoluer les outils et la manière de les comprendre, puis les points où ils se rejoignent. Ce qui se vérifie dans les dépôts est dit comme un fait ; ce qui reste un objectif est dit comme tel.',
      en: 'The dated steps that shaped the tools and the way they are understood, then the points where they meet. What can be checked in the repositories is stated as fact; what is still a goal is labelled as such.',
    },
    s_chrono: { fr: 'La chronologie', en: 'Timeline' },
    s_conv: { fr: 'Où les projets convergent', en: 'Where projects converge' },
    s_conv_d: { fr: 'Tout va vers un même but : mettre tout à disposition des agents, et disposer de tous les types d’agents, tout le temps, partout, sur un environnement personnel, autonome et souverain. Chaque rapprochement ci-dessous s’appuie sur un fait vérifiable dans les dépôts.', en: 'Everything heads towards one goal: make everything available to agents, and have every kind of agent, all the time, everywhere, on a personal, autonomous and sovereign environment. Each link below rests on a fact that can be checked in the repositories.' },
    conv: [
      { t: { fr: 'Les données et les services dans Grist', en: 'Data and services in Grist' }, d: { fr: 'Objectif : que les données et les services de l’utilisateur vivent dans Grist. Des widgets existent déjà pour cela : gestion des tâches et des projets avec TaskFlow, cartographie et récits avec Atlas, et d’autres applications personnalisées construites avec Widgets-Grist.', en: 'Goal: the user’s data and services living in Grist. Widgets already exist for it: task and project management with TaskFlow, maps and stories with Atlas, and other tailor-made applications built with Widgets-Grist.' }, l: ['widgets-grist'] },
      { t: { fr: 'Grist et MCP', en: 'Grist and MCP' }, d: { fr: 'mcp-server-grist donne accès à l’API Grist et GristCoder expose 35 outils : un assistant peut lire, construire et modifier un document Grist.', en: 'mcp-server-grist gives access to the Grist API and GristCoder exposes 35 tools: an assistant can read, build and edit a Grist document.' }, l: ['mcp-server-grist', 'gristcoder'] },
      { t: { fr: 'Tout converge sur l’Atelier', en: 'Everything converges on the Atelier' }, d: { fr: 'L’Atelier rassemble ses propres briques : la passerelle MCP comme point d’accès unique aux outils des services connectés, Wikichat (projet distinct qu’il intègre) pour la coordination et la mémoire partagée entre agents, des services packagés de la même façon et des bureaux dans le navigateur.', en: 'The Atelier brings its own pieces together: the MCP gateway as the single access point to the tools of connected services, Wikichat (a separate project it integrates) for coordination and shared memory between agents, services packaged the same way and desktops in the browser.' }, l: ['atelier-sspcloud', 'wikichat'] },
      { t: { fr: 'Représenter, modéliser, diffuser', en: 'Represent, model, publish' }, d: { fr: 'Fait : les bureaux Blender et QGIS suivent le même modèle, un conteneur diffusé dans le navigateur et piloté en MCP ; QGIS y ajoute son propre agent intégré. Objectif : une chaîne où Blender modélise en 3D, QGIS analyse et cartographie, et Atlas diffuse cartes 3D et récits dans Grist ; aucun échange direct entre eux n’est encore en place.', en: 'Fact: the Blender and QGIS desktops follow the same model, a container streamed to the browser and driven over MCP; QGIS adds its own built-in agent. Goal: a chain where Blender models in 3D, QGIS analyses and maps, and Atlas publishes 3D maps and stories in Grist; no direct exchange between them is in place yet.' }, l: ['blenderremotemcp', 'qgis-sspcloud', 'widgets-grist'] },
      { t: { fr: 'Tout mis à disposition des agents', en: 'Everything made available to agents' }, d: { fr: 'Plusieurs projets sont livrés avec de quoi être utilisés par un agent : AGENTS.md dans sspcloud-mcp, CLAUDE.md dans GristCoder, dossier skills/ et fiche de capacités dans Widgets-Grist.', en: 'Several projects ship with what an agent needs to use them: AGENTS.md in sspcloud-mcp, CLAUDE.md in GristCoder, a skills/ folder and a capability card in Widgets-Grist.' }, l: ['sspcloud-mcp', 'gristcoder', 'widgets-grist'] },
      { t: { fr: 'Pensé pour une organisation', en: 'Designed for an organisation' }, d: { fr: 'Pensé pour une équipe ou un service, pas seulement pour un poste de travail individuel : profils et droits filtrés dans la passerelle, secrets donnés par référence, services déployables un par un, conventions communes, et l’état de chaque solution affiché.', en: 'Designed for a team or a department, not just a single workstation: profiles and rights filtered in the gateway, secrets given by reference, services deployable one by one, shared conventions, and the status of each solution shown.' }, l: ['atelier-sspcloud'] },
    ],
    s_pistes: { fr: 'Pistes ouvertes, pas encore des projets', en: 'Open leads, not yet projects' },
    s_pistes_d: { fr: 'Ce qui suit est exploré ou cadré, rien de cela n’est publié ni utilisable aujourd’hui.', en: 'What follows is being explored or scoped; none of it is published or usable today.' },
    pistes: [
      { fr: 'Faire des widgets Grist autonomes des applications installables (PWA ou APK) : exploration ouverte depuis mai 2026.', en: 'Turn stand-alone Grist widgets into installable applications (PWA or APK): exploration open since May 2026.' },
      { fr: 'Un « portail » qui transforme les workflows n8n d’un utilisateur en actions utilisables par des agents : cadré, non réalisé.', en: 'A “portal” that turns a user’s n8n workflows into actions agents can use: scoped, not built.' },
      { fr: 'Des projets construits par le public, avec contribution par son propre LLM : à venir dans KickStarteringAgentPlatform.', en: 'Projects built by the public, with contributions through one’s own LLM: to come in KickStarteringAgentPlatform.' },
    ],
  },

  demarche: {
    titre: { fr: 'La démarche — le sens, les idées, la méthode', en: 'The approach — purpose, ideas, method' },
    desc: {
      fr: 'Pourquoi ces outils : souveraineté, standards communs, agents qui travaillent, documents devenus applications. Les idées, expliquées simplement.',
      en: 'Why these tools: sovereignty, common standards, agents that work, documents turned into applications. The ideas, explained simply.',
    },
    h1: { fr: 'Pourquoi |construire |ces outils.', en: 'Why |build |these tools.' },
    lead: {
      fr: 'L’IA et les données utiles à un service public doivent pouvoir tourner sur des briques ouvertes, qu’on héberge soi-même et qu’on comprend.',
      en: 'The AI and data a public service needs should be able to run on open building blocks that can be self-hosted and understood.',
    },
    s_sens: { fr: 'Le sens', en: 'Purpose' },
    sens: {
      fr: [
        'Chaque agent public peut disposer d’un bureau numérique complet, avec son assistant IA, installé sur l’infrastructure publique SSPCloud et fait de services qui se déploient indépendamment.',
        'Grist suit la même logique côté données : un logiciel libre et souverain, dont on fait des applications métier sur mesure.',
        'Les deux axes se rejoignent par un standard, MCP, qui permet à un assistant IA d’utiliser des outils.',
      ],
      en: [
        'Every public servant can have a complete digital desktop, with its AI assistant, installed on the public SSPCloud infrastructure and made of services that deploy independently.',
        'Grist follows the same logic on the data side: open-source, sovereign software, used to build tailor-made business applications.',
        'The two axes meet through a standard, MCP, which lets an AI assistant use tools.',
      ],
    },
    s_idees: { fr: 'Les principes qui guident le travail', en: 'The principles that guide the work' },
    idees: [
      { n: '01', t: { fr: 'Donner à un assistant l’accès à tout ce qui est traité, pour le comprendre et le manipuler.', en: 'Give an assistant access to everything being worked on, so it can understand and handle it.' }, d: { fr: 'Tout part de là. Un assistant n’est utile que s’il atteint les outils et les données de travail. MCP est le standard commun pour cela : des serveurs MCP donnent accès aux outils et aux services et les font travailler. Ces services sont ensuite organisés pour que des modèles ouverts, plus petits, puissent aussi s’en servir : moins d’outils à la fois, des consignes plus précises.', en: 'Everything starts here. An assistant is only useful if it can reach the tools and data being worked on. MCP is the common standard for that: MCP servers give access to tools and services and put them to work. These services are then organised so that smaller open-weight models can use them too: fewer tools at a time, more precise instructions.' } },
      { n: '02', t: { fr: 'Cadrer pour que de petits modèles réussissent.', en: 'Frame things so small models succeed.' }, d: { fr: 'Les widgets Grist servent à faire écrire plus facilement, de manière cadrée, des applications par des agents à modèles ouverts. Atlas est déclaratif, le constructeur de formulaires aussi. Des standards de données structurent les échanges entre agents, dans le cadre de MCP, des skills et de l’optimisation.', en: 'Grist widgets make it easier for open-weight agents to write applications in a framed way. Atlas is declarative, and so is the form builder. Data standards structure the exchanges between agents, within MCP, skills and optimisation.' } },
      { n: '03', t: { fr: 'Garder les outils entre les mains de ceux qui s’en servent.', en: 'Keep the tools in the hands of the people who use them.' }, d: { fr: 'Les projets tournent sur une infrastructure publique, SSPCloud, et s’appuient sur un logiciel libre, Grist. Les licences libres sont indiquées sur chaque fiche quand elles existent. L’objectif est que chacun puisse héberger ces briques lui-même.', en: 'The projects run on public infrastructure, SSPCloud, and build on open-source software, Grist. Open licences are shown on each sheet when they exist. The goal is that anyone can host these blocks themselves.' } },
      { n: '04', t: { fr: 'Standardiser pour que chaque nouveau service coûte moins.', en: 'Standardise so each new service costs less.' }, d: { fr: 'Une même convention de packaging pour les services de l’Atelier (chart Helm, NOTES.txt, image publique, script d’installation) et un même canal, MCP. Plus la forme est commune, moins chaque nouveau service coûte à installer.', en: 'One packaging convention for the Atelier’s services (Helm chart, NOTES.txt, public image, install script) and one channel, MCP. The more common the form, the less each new service costs to install.' } },
      { n: '05', t: { fr: 'Faire travailler des agents pour de vrai, même machine éteinte.', en: 'Put agents to real work, even with the machine off.' }, d: { fr: 'Un assistant n’est pas qu’un chat : il peut être planifié, travailler quand la machine locale est éteinte, se coordonner avec d’autres agents et utiliser des bureaux complets dans le navigateur.', en: 'An assistant is more than a chat: it can be scheduled, work while the local machine is off, coordinate with other agents and use full desktops in the browser.' } },
      { n: '06', t: { fr: 'Transformer un document en application.', en: 'Turn a document into an application.' }, d: { fr: 'Avec Grist, un document devient une application. L’idée suivie : d’abord composer à la main, puis faire composer par une IA, puis piloter par MCP. À chaque étape, les savoir-faire acquis sur les widgets et sur Grist ont servi à la suivante.', en: 'With Grist, a document becomes an application. The idea pursued: first compose by hand, then have an AI compose, then drive it over MCP. At each step, the know-how gained on widgets and on Grist served the next.' } },
      { n: '07', t: { fr: 'Écrire pour les humains et pour les agents.', en: 'Write for people and for agents.' }, d: { fr: 'Un projet n’est pas fini quand il tourne : il doit aussi pouvoir être utilisé par un agent. D’où les fichiers de consignes (AGENTS.md, CLAUDE.md, skills/), les fiches de capacités et les fiches lisibles par machine de ce site.', en: 'A project is not done when it runs: it must also be usable by an agent. Hence the instruction files (AGENTS.md, CLAUDE.md, skills/), the capability sheets and this site’s machine-readable sheets.' } },
    ],
    s_methode: { fr: 'Comment ce site est fabriqué', en: 'How this site is built' },
    methode: {
      fr: 'Chaque projet a une fiche. Un seul générateur écrit les pages pour les lecteurs, les versions Markdown, le fichier llms.txt, le plan du site et les données JSON, et il refuse une fiche incomplète. Un lecteur, un agent et un moteur de recherche lisent ainsi la même source.',
      en: 'Each project has a sheet. A single generator writes the pages for readers, the Markdown versions, the llms.txt file, the sitemap and the JSON data, and it rejects an incomplete sheet. A reader, an agent and a search engine thus read the same source.',
    },
    s_lexique: { fr: 'Petit lexique', en: 'Short glossary' },
    lexique: [
      { q: { fr: 'SSPCloud, c’est quoi ?', en: 'What is SSPCloud?' }, a: { fr: 'L’infrastructure publique, fondée sur Onyxia, sur laquelle tournent ces projets.', en: 'The public infrastructure, built on Onyxia, that these projects run on.' } },
      { q: { fr: 'MCP, c’est quoi ?', en: 'What is MCP?' }, a: { fr: 'Le Model Context Protocol : un standard qui permet à un assistant IA d’utiliser des outils extérieurs, comme lire un document ou piloter un logiciel.', en: 'The Model Context Protocol: a standard that lets an AI assistant use outside tools, such as reading a document or driving a piece of software.' } },
      { q: { fr: 'Grist, c’est quoi ?', en: 'What is Grist?' }, a: { fr: 'Un tableur-base de données libre. Ici, il sert de socle à des applications métier.', en: 'An open-source spreadsheet-database. Here, it is the base of business applications.' } },
      { q: { fr: 'Un agent, c’est quoi ?', en: 'What is an agent?' }, a: { fr: 'Un assistant IA qui peut enchaîner des actions de lui-même, avec des outils, plutôt que de répondre à une seule question.', en: 'An AI assistant that can chain actions on its own, with tools, rather than answering a single question.' } },
      { q: { fr: 'Un dépôt, c’est quoi ?', en: 'What is a repository?' }, a: { fr: 'Le dossier public d’un projet sur GitHub, avec son code et sa documentation.', en: 'A project’s public folder on GitHub, with its code and documentation.' } },
      { q: { fr: 'Un fork, c’est quoi ?', en: 'What is a fork?' }, a: { fr: 'Une copie d’un projet existant, adaptée ici, le projet d’origine restant crédité.', en: 'A copy of an existing project, adapted here, with the original project still credited.' } },
      { q: { fr: 'Un pod, c’est quoi ?', en: 'What is a pod?' }, a: { fr: 'Un service lancé sur SSPCloud : l’équivalent d’un ordinateur dans le cloud, qu’on démarre et qu’on arrête depuis Onyxia.', en: 'A service launched on SSPCloud: the equivalent of a computer in the cloud, started and stopped from Onyxia.' } },
      { q: { fr: 'Onyxia, c’est quoi ?', en: 'What is Onyxia?' }, a: { fr: 'Le logiciel libre, développé par l’Insee, qui fait fonctionner SSPCloud : un catalogue de services à lancer en quelques clics.', en: 'The open-source software, developed by Insee, that runs SSPCloud: a catalogue of services to launch in a few clicks.' } },
      { q: { fr: 'Agent ou agent public ?', en: 'Agent or public servant?' }, a: { fr: 'Sur ce site, « agent » seul désigne un agent IA ; « agent public » désigne la personne qui l’utilise.', en: 'On this site, “agent” on its own means an AI agent; “public servant” means the person using it.' } },
      { q: { fr: 'Un widget, c’est quoi ?', en: 'What is a widget?' }, a: { fr: 'Un petit composant qui s’ajoute à une page Grist pour y afficher ou y manipuler les données : un kanban, une carte, un calendrier.', en: 'A small component that plugs into a Grist page to display or handle its data: a kanban, a map, a calendar.' } },
    ],
  },
};

// Rattachements de la chronologie : projets (slugs) et thèmes. Uniquement des liens documentés plus haut.
export const THEMES = {
  mcp: { fr: 'MCP et agents', en: 'MCP and agents' },
  apps: { fr: 'Des applications dans Grist', en: 'Applications in Grist' },
  geo: { fr: 'Cartes et données géographiques', en: 'Maps and geographic data' },
  infra: { fr: 'Infrastructure souveraine', en: 'Sovereign infrastructure' },
  reperes: { fr: 'Repères', en: 'Milestones' },
};
const META = {
  '2025-02': { p: [], t: ['reperes', 'mcp'], ax: ['origine'] },
  '2025-05f': { p: ['mcp-server-grist'], t: ['mcp'], ax: ['grist', 'mcp'] },
  '2025-06': { p: [], t: ['reperes', 'apps'], ax: ['grist'] },
  '2025-09': { p: ['mcp-server-grist'], t: ['mcp'], ax: ['grist', 'mcp'] },
  '2025-10': { p: ['grist-core'], t: ['geo'], ax: ['grist'] },
  '2026-02': { p: ['widgets-grist'], t: ['apps', 'geo'], ax: ['grist'] },
  '2026-03': { p: ['gristcoder'], t: ['apps', 'mcp'], ax: ['grist', 'mcp'] },
  '2026-06': { p: [], t: ['mcp'], ax: ['grist', 'mcp'] },
  '2026-08': { p: ['atelier-sspcloud'], t: ['infra'], ax: ['sspcloud', 'atelier'] },
  '2026-09': { p: ['gristcoder'], t: ['mcp'], ax: ['grist', 'mcp'] },
  '2026': { p: ['atelier-sspcloud', 'sspcloud-mcp', 'n8n-onyxia', 'blenderremotemcp', 'qgis-sspcloud', 'wikichat'], t: ['infra', 'mcp'], ax: ['atelier', 'sspcloud', 'mcp'] },
};
for (const c of RECIT.chrono) Object.assign(c, META[c.id] || { p: [], t: [] });

// Déroulé des idées : titre court de l'idée (k) et filiation documentée (de = identifiant parent, why = ce qui le relie).
// Un lien n'est posé que si le fait est écrit dans la fiche du projet ; sinon l'étape reste une racine.
const IDEES = {
  '2025-02': { k: { fr: 'Un assistant branché sur le travail des agents', en: 'An assistant connected to public servants’ work' } },
  '2025-06': { k: { fr: 'Une base Grist qui s’alimente et se questionne', en: 'A Grist base that feeds itself and can be queried' } },
  '2025-05f': { k: { fr: 'Un assistant lit et modifie Grist', en: 'An assistant reads and edits Grist' } },
  '2025-09': { k: { fr: 'Le serveur MCP devient installable', en: 'The MCP server becomes installable' }, de: '2025-05f', why: { fr: 'même projet, première version publiée', en: 'same project, first release published' } },
  '2025-10': { k: { fr: 'Grist avec fonctions vectorielles et géospatiales', en: 'Grist with vector and geospatial functions' } },
  '2026-02': { k: { fr: 'Une bibliothèque de widgets Grist', en: 'A library of Grist widgets' } },
  '2026-03': { k: { fr: 'Un LLM construit des applications dans Grist', en: 'An LLM builds applications in Grist' } },
  '2026-06': { k: { fr: 'Grist Labs publie son serveur MCP', en: 'Grist Labs releases its MCP server' } },
  '2026-08': { k: { fr: 'Ce que permet vraiment Onyxia/SSPCloud', en: 'What Onyxia/SSPCloud really allows' } },
  '2026-09': { k: { fr: 'GristCoder s’ouvre aux agents', en: 'GristCoder opens up to agents' }, de: '2026-03', why: { fr: 'même projet, ses outils exposés en MCP', en: 'same project, its tools exposed over MCP' } },
  '2026': { k: { fr: 'Des services regroupés dans l’Atelier', en: 'Services gathered in the Atelier' }, de: '2026-08', why: { fr: 'l’Atelier adopte le modèle d’accès par clé porteuse', en: 'the Atelier adopts the bearer-token access model' } },
};
for (const c of RECIT.chrono) Object.assign(c, IDEES[c.id] || {});
