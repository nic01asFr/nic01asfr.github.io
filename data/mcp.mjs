// Page MCP : serveurs publiés, branchement, et savoir-faire de structure et d'optimisation.
// Règle : chaque pratique cite un exemple documenté dans un dépôt public (README, AGENTS.md,
// docs/fonctionnalites.md de l'Atelier). Rien d'annoncé qui ne soit écrit dans un dépôt.
export const MCP = {
  titre: { fr: 'MCP — des serveurs qu’un agent sait utiliser', en: 'MCP — servers an agent knows how to use' },
  desc: {
    fr: 'Les serveurs MCP publiés, comment les brancher, et ce qui a été appris pour qu’un agent s’en serve bien : structure, contexte, sécurité.',
    en: 'The published MCP servers, how to plug them in, and what has been learned so an agent uses them well: structure, context, security.',
  },
  h1: { fr: 'Des outils qu’un agent sait |utiliser|.', en: 'Tools an agent knows how to |use|.' },
  lead: {
    fr: 'MCP est le standard qui permet à une IA d’utiliser des outils. Brancher un outil ne suffit pas : encore faut-il qu’un agent, même petit, le comprenne et s’en serve sans s’égarer. Cette page rassemble les serveurs publiés et les pratiques qui les rendent utilisables.',
    en: 'MCP is the standard that lets an AI use tools. Plugging a tool in is not enough: an agent, even a small one, still has to understand it and use it without getting lost. This page gathers the published servers and the practices that make them usable.',
  },
  clair: {
    fr: 'Un serveur MCP est une prise : il présente à l’IA une liste d’outils, avec pour chacun ce qu’il fait et ce qu’il attend. L’IA choisit l’outil, l’appelle, lit la réponse. Le principe est expliqué pas à pas dans la page Comprendre (étape 6).',
    en: 'An MCP server is a plug: it presents the AI with a list of tools, each with what it does and what it expects. The AI picks a tool, calls it and reads the answer. The principle is explained step by step on the Understand page (step 6).',
  },
  s_serveurs: { fr: 'Les serveurs MCP publiés', en: 'The published MCP servers' },
  s_serveurs_d: { fr: 'Rangés selon ce qu’ils permettent de piloter.', en: 'Grouped by what they let an agent drive.' },
  groupes: [
    { t: { fr: 'Piloter une plateforme', en: 'Drive a platform' }, ids: ['sspcloud-mcp', 'n8n-onyxia'] },
    { t: { fr: 'Piloter un logiciel', en: 'Drive a piece of software' }, ids: ['qgisremotemcp', 'blenderremotemcp', 'mcp-phone-use', 'chrome-devtools-mcp'] },
    { t: { fr: 'Travailler dans Grist', en: 'Work in Grist' }, ids: ['mcp-server-grist', 'gristcoder'] },
    { t: { fr: 'Chercher et lire le web', en: 'Search and read the web' }, ids: ['webtools'] },
    { t: { fr: 'Coordonner des agents', en: 'Coordinate agents' }, ids: ['wikichat'] },
  ],
  s_fil: { fr: 'Le savoir-faire, dans l’ordre où il s’est construit', en: 'The know-how, in the order it was built' },
  s_fil_d: {
    fr: 'Chaque étape répond à une limite rencontrée à l’étape précédente. Le fil conducteur : l’environnement contraint l’erreur, pas le modèle.',
    en: 'Each step answers a limit met at the step before. The common thread: the environment constrains mistakes, not the model.',
  },
  fil: [
    {
      q: { fr: '2025', en: '2025' },
      t: { fr: 'Donner des outils à un assistant, puis adopter MCP', en: 'Giving an assistant tools, then adopting MCP' },
      d: { fr: 'Un assistant n’est utile que s’il peut agir sur ce qui est traité. Les premiers outils sont écrits pour cela, puis MCP devient le standard commun : un serveur par service, que tout client compatible peut brancher.', en: 'An assistant is only useful if it can act on what is being worked on. The first tools are written for that, then MCP becomes the common standard: one server per service, which any compatible client can plug in.' },
      p: ['mcp-server-grist'],
    },
    {
      q: { fr: 'Fin 2025 – début 2026', en: 'Late 2025 – early 2026' },
      t: { fr: 'Moins d’outils visibles, mieux décrits', en: 'Fewer visible tools, better described' },
      d: { fr: 'Constat : au-delà d’une quinzaine d’outils visibles à la fois, un modèle se perd. Les outils sont consolidés, le serveur donne des instructions d’usage, et n’expose que ce qui sert à l’étape en cours : l’agent navigue au lieu de chercher.', en: 'Finding: beyond about fifteen tools visible at once, a model gets lost. Tools are consolidated, the server gives usage instructions, and only exposes what the current step needs: the agent navigates instead of searching.' },
      p: ['gristcoder'],
    },
    {
      q: { fr: 'Début 2026', en: 'Early 2026' },
      t: { fr: 'Chercher puis exécuter : deux outils pour tout un catalogue', en: 'Search, then execute: two tools for a whole catalogue' },
      d: { fr: 'Plutôt que charger la liste de tous les outils de tous les services, l’agent dispose de deux outils : l’un cherche l’outil d’après l’intention, l’autre l’exécute par son nom exact. Des enchaînements éprouvés deviennent des compositions appelables d’un coup.', en: 'Rather than loading the list of every tool of every service, the agent has two tools: one searches for the tool by intent, the other executes it by its exact name. Proven sequences become compositions callable in one go.' },
      p: ['atelier-sspcloud'], h: 'atelier/passerelle/',
    },
    {
      q: { fr: 'Mars 2026', en: 'March 2026' },
      t: { fr: 'Une seule interface pour le serveur MCP et l’application web', en: 'One interface for the MCP server and the web app' },
      d: { fr: 'Le même service se branche depuis un client MCP ou s’ouvre dans le navigateur, sur la même interface et le même code. L’humain et l’agent voient la même instance ; une réponse porte un texte court pour le modèle et des données riches pour l’interface. Rien n’est dupliqué.', en: 'The same service plugs into an MCP client or opens in the browser, on the same interface and the same code. The human and the agent see the same instance; an answer carries short text for the model and rich data for the interface. Nothing is duplicated.' },
      p: ['qgisremotemcp', 'blenderremotemcp', 'gristcoder'],
    },
    {
      q: { fr: 'Mars 2026', en: 'March 2026' },
      t: { fr: 'Le harness et le MCP réunis dans le service', en: 'The harness and MCP brought together in the service' },
      d: { fr: 'Le service embarque son propre agent, lui-même client MCP du même serveur : utilisable sans client externe, il reste branchable par n’importe quel client. Quand le modèle est plus petit, c’est ce harness intégré qui porte ce qu’il doit savoir, à la mesure de sa fenêtre de contexte.', en: 'The service ships its own agent, itself an MCP client of the same server: usable without an external client, it stays pluggable into any client. When the model is smaller, this built-in harness carries what it needs to know, within its context window.' },
      p: ['qgis-sspcloud', 'gristcoder'],
    },
    {
      q: { fr: '2026', en: '2026' },
      t: { fr: 'Les skills livrés avec le serveur MCP', en: 'Skills shipped with the MCP server' },
      d: { fr: 'Le savoir-faire voyage avec l’outil : consignes pour agents, fiche de capacités et llms.txt générés depuis le code, recettes et pièges servis par un outil dédié, par petites unités plutôt que par chapitres.', en: 'The know-how travels with the tool: agent instructions, capability card and llms.txt generated from the code, recipes and pitfalls served by a dedicated tool, in small units rather than chapters.' },
      ex: { fr: 'mcp-server-grist publie SKILL.md, llms.txt et sa fiche de capacités ; l’outil savoir_faire de GristCoder rend deux unités bornées ; Widgets-Grist garde ses consignes dans skills/.', en: 'mcp-server-grist publishes SKILL.md, llms.txt and its capability card; GristCoder’s savoir_faire tool returns two bounded units; Widgets-Grist keeps its instructions in skills/.' },
      p: ['mcp-server-grist', 'gristcoder', 'widgets-grist'],
    },
    {
      q: { fr: 'Automne 2026', en: 'Autumn 2026' },
      t: { fr: 'Optimiser le contexte fourni au client', en: 'Optimising the context given to the client' },
      d: { fr: 'Le contexte toujours présent est mesuré et régénéré à chaque tour ; chaque agent ne reçoit que ce que son profil et son projet lui donnent. Constat de terrain : plusieurs clients ne relisent pas la liste d’outils en cours de conversation. D’où des listes courtes et fixes, dont les valeurs possibles se resserrent selon le contexte.', en: 'The always-present context is measured and regenerated at each turn; each agent only receives what its profile and project give it. Field finding: several clients do not re-read the tool list mid-conversation. Hence short, fixed lists whose possible values narrow with the context.' },
      ex: { fr: 'Dans l’Atelier : environ 16 000 unités de contexte toujours présent, un noyau de 10 outils Wikichat pour l’Assistant, 26 outils bornés pour un agent de projet.', en: 'In the Atelier: about 16,000 units of always-present context, a core of 10 Wikichat tools for the Assistant, 26 bounded tools for a project agent.' },
      p: ['atelier-sspcloud', 'wikichat'], h: 'atelier/passerelle/',
    },
  ],
  s_transverses: { fr: 'Appliqué partout', en: 'Applied throughout' },
  transverses: [
    { t: { fr: 'Indiquer l’étape suivante', en: 'Point to the next step' }, d: { fr: 'Chaque réponse dit quoi faire ou lire ensuite ; un instantané résume l’état du travail (GristCoder).', en: 'Each answer says what to do or read next; a snapshot sums up the state of the work (GristCoder).' }, p: ['gristcoder'] },
    { t: { fr: 'Ne pas bloquer sur les tâches longues', en: 'Do not block on long tasks' }, d: { fr: 'Un identifiant de tâche tout de suite, puis un suivi avec signe de vie et blocage probable (QgisRemoteMCP).', en: 'A task id right away, then tracking with heartbeat and probable freeze (QgisRemoteMCP).' }, p: ['qgisremotemcp'] },
    { t: { fr: 'Encapsuler les enchaînements', en: 'Package sequences' }, d: { fr: 'Des recettes qui vont des données à la carte exportée, en une fois ou pas à pas (QgisRemoteMCP).', en: 'Recipes from data to the exported map, in one go or step by step (QgisRemoteMCP).' }, p: ['qgisremotemcp'] },
    { t: { fr: 'Préparer les données pour l’agent', en: 'Prepare the data for the agent' }, d: { fr: 'Un GeoPackage local plutôt qu’une lecture en direct par WFS, qui tronque et ralentit (QgisRemoteMCP).', en: 'A local GeoPackage rather than live WFS reads, which truncate and slow down (QgisRemoteMCP).' }, p: ['qgisremotemcp'] },
    { t: { fr: 'Demander à l’utilisateur au bon moment', en: 'Ask the user at the right moment' }, d: { fr: 'Une question affichée dans l’interface, et l’outil reprend avec la réponse (GristCoder).', en: 'A question shown in the interface, and the tool resumes with the answer (GristCoder).' }, p: ['gristcoder'] },
    { t: { fr: 'Écrire pour l’agent qui installe', en: 'Write for the agent that installs' }, d: { fr: 'Un AGENTS.md avec étapes, vérifications et pièges mesurés (sspcloud-mcp).', en: 'An AGENTS.md with steps, checks and measured pitfalls (sspcloud-mcp).' }, p: ['sspcloud-mcp'] },
    { t: { fr: 'Sécuriser sans gêner', en: 'Secure without getting in the way' }, d: { fr: 'OAuth avec clé gardée côté serveur (GristCoder), PKCE (BlenderRemoteMCP), signature sans jeton statique (MCP-Phone-Use).', en: 'OAuth with the key kept on the server (GristCoder), PKCE (BlenderRemoteMCP), signing with no static token (MCP-Phone-Use).' }, p: ['gristcoder', 'blenderremotemcp', 'mcp-phone-use'] },
  ],
  s_brancher: { fr: 'Les brancher', en: 'Plugging them in' },
  brancher: [
    { t: { fr: 'Depuis Claude Desktop, mobile ou claude.ai', en: 'From Claude Desktop, mobile or claude.ai' }, d: { fr: 'Par un connecteur OAuth : l’adresse du serveur, puis un consentement.', en: 'Through an OAuth connector: the server address, then a consent step.' } },
    { t: { fr: 'Depuis Claude Code ou Cursor', en: 'From Claude Code or Cursor' }, d: { fr: 'Par une configuration avec un en-tête d’authentification.', en: 'Through a configuration with an authentication header.' } },
    { t: { fr: 'Depuis tout client MCP', en: 'From any MCP client' }, d: { fr: 'Les serveurs qui parlent MCP en HTTP se branchent à tout client compatible.', en: 'Servers that speak MCP over HTTP plug into any compatible client.' } },
    { t: { fr: 'Par la passerelle de l’Atelier', en: 'Through the Atelier’s gateway' }, d: { fr: 'Un seul accès pour tous les connecteurs, avec profils, recherche d’outils et compositions.', en: 'A single entry point for every connector, with profiles, tool search and compositions.' }, h: 'atelier/passerelle/' },
  ],
  s_limites: { fr: 'Limites', en: 'Limits' },
  limites: [
    { fr: 'Les nombres d’outils sont ceux annoncés par chaque dépôt à la date indiquée ; ils évoluent.', en: 'Tool counts are those announced by each repository at the date given; they change.' },
    { fr: 'Le mode multi-utilisateur de QgisRemoteMCP est en bêta, testé à deux utilisateurs.', en: 'QgisRemoteMCP’s multi-user mode is in beta, tested with two users.' },
    { fr: 'Les limites propres à la passerelle sont détaillées sur sa page.', en: 'The gateway’s own limits are detailed on its page.' },
  ],
}
