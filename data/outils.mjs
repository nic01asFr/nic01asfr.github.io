// Pages « Solutions » et « Outils ». Uniquement des faits présents dans les fiches du catalogue.
export const PRODUITS = {
  titre: { fr: 'Les solutions — des axes communs, un même objectif', en: 'The solutions — shared axes, one objective' },
  desc: {
    fr: 'Plusieurs solutions, chacune autonome, rangées sur des axes communs et cadrés (l’Atelier sur SSPCloud, Grist) et tournées vers un même objectif.',
    en: 'Several solutions, each stand-alone, arranged on shared, well-defined axes (the Atelier on SSPCloud, Grist) and aimed at one objective.',
  },
  h1: { fr: 'Plusieurs solutions, des axes communs, un même |objectif|.', en: 'Several solutions, shared axes, one |objective|.' },
  lead: {
    fr: 'Chaque solution répond à un besoin précis et se suffit à elle-même. Toutes se rangent sur des axes communs et cadrés, partagent les mêmes conventions (le standard MCP, des contrats de données, une forme commune pour les services) et servent un même objectif : un assistant qui accède à tout ce qui est traité, le comprend et le manipule.',
    en: 'Each solution answers a precise need and stands on its own. All of them sit on shared, well-defined axes, share the same conventions (the MCP standard, data contracts, a common form for services) and serve one objective: an assistant that can reach, understand and handle everything being worked on.',
  },
  s_amont: { fr: 'En amont : sspcloud-mcp', en: 'Upstream: sspcloud-mcp' },
  amont: {
    fr: [
      'sspcloud-mcp permet à un assistant IA de piloter un poste de calcul SSPCloud/Onyxia.',
      'Les services packagés en chart Helm (l’Atelier, n8n-onyxia, les bureaux…) s’installent sur SSPCloud : par sspcloud-mcp, un assistant peut les installer, et développer le reste depuis ce poste.',
      'C’est donc le point de départ de ce qui tourne sur SSPCloud. Les widgets Grist et le serveur MCP pour Grist n’en ont pas besoin.',
    ],
    en: [
      'sspcloud-mcp lets an AI assistant drive an SSPCloud/Onyxia compute workstation.',
      'Services packaged as Helm charts (the Atelier, n8n-onyxia, the desktops…) install on SSPCloud: through sspcloud-mcp, an assistant can install them, and develop the rest from that workstation.',
      'It is therefore the starting point for what runs on SSPCloud. The Grist widgets and the MCP server for Grist do not need it.',
    ],
  },
  s_atelier: { fr: 'Axe Atelier — le bureau numérique sur SSPCloud', en: 'Atelier axis — the digital desktop on SSPCloud' },
  atelier_lead: { fr: 'Un assistant, ses outils et ses services au même endroit, sur SSPCloud. Chaque solution de cet axe est un dépôt autonome, déployable seul, qui expose ses outils en MCP.', en: 'An assistant, its tools and its services in one place, on SSPCloud. Each solution on this axis is a stand-alone repository, deployable on its own, exposing its tools over MCP.' },
  s_coeur: { fr: 'Le cœur', en: 'The core' },
  s_services: { fr: 'Les services', en: 'The services' },
  s_bureaux: { fr: 'Les bureaux dans le navigateur', en: 'Desktops in the browser' },
  s_grist: { fr: 'Axe Grist — des applications métier sur un logiciel libre', en: 'Grist axis — business applications on open-source software' },
  grist_lead: {
    fr: 'Grist est un logiciel libre et souverain dont on fait des applications métier. Deux familles de solutions : les serveurs MCP, qui le font piloter par un assistant, et les widgets, qui l’étendent.',
    en: 'Grist is open-source, sovereign software turned here into business applications. Two families of solutions: the MCP servers, which let an assistant drive it, and the widgets, which extend it.',
  },
  s_mcp: { fr: 'Les serveurs MCP', en: 'The MCP servers' },
  s_widgets: { fr: 'Les widgets', en: 'The widgets' },
  btn_atelier: { fr: 'Voir toute la page Atelier', en: 'See the whole Atelier page' },
  btn_passerelle: { fr: 'Le fonctionnement de la passerelle', en: 'How the gateway works' },
  btn_grist: { fr: 'Voir toute la page Grist', en: 'See the whole Grist page' },
};

export const OUTILS = {
  titre: { fr: 'Le socle — les outils sur lesquels tout repose', en: 'The foundations — the tools everything is built on' },
  desc: {
    fr: 'Les outils employés : SSPCloud, MCP, Claude, Grist, QGIS, Blender, n8n, GitHub. Pour chacun, son rôle et les projets qui l’utilisent.',
    en: 'The tools used: SSPCloud, MCP, Claude, Grist, QGIS, Blender, n8n, GitHub. For each, its role and the projects that use it.',
  },
  h1: { fr: 'Chaque outil a son |rôle|.', en: 'Each tool has its |role|.' },
  lead: {
    fr: 'Ce qui sert à construire : une infrastructure publique, un assistant, un standard, des logiciels libres. Chaque outil mène aux projets qui s’en servent.',
    en: 'What everything is built on: public infrastructure, an assistant, a standard, open-source software. Each tool leads to the projects that use it.',
  },
  s_projets: { fr: 'Projets concernés', en: 'Projects concerned' },
  ordre: ['sspcloud', 'mcp', 'claude', 'grist', 'qgis', 'blender', 'n8n', 'github', 'docs'],
  // Pour un outil, un dépôt peut être remplacé par les widgets qui s’en servent vraiment (pages widgets/).
  remplace: { qgis: { 'widgets-grist': ['qgis2grist', 'atlas'] } },
  role: {
    sspcloud: { fr: 'L’infrastructure publique où tournent l’Atelier et ses services, la plupart en chart Helm déployable ; sspcloud-mcp la fait piloter par un assistant.', en: 'The public infrastructure where everything runs. Each service is a deployable Helm chart; sspcloud-mcp lets an assistant drive the platform.' },
    mcp: { fr: 'Le standard qui permet à une IA d’utiliser des outils. Les services exposent leurs outils en MCP.', en: 'The standard that lets an AI use tools. The services expose their tools over MCP.' },
    claude: { fr: 'L’assistant qui travaille dans l’Atelier : Claude Code, une conversation par projet.', en: 'The assistant that works in the Atelier: Claude Code, one conversation per project.' },
    grist: { fr: 'Le logiciel libre et souverain dont on fait des applications métier, avec des widgets et des serveurs MCP.', en: 'The open-source, sovereign software turned into business applications, with widgets and MCP servers.' },
    qgis: { fr: 'Le SIG libre, ouvert comme un bureau dans l’Atelier, utilisé par un assistant via MCP et relié à Grist.', en: 'The open-source GIS, run as a desktop in the Atelier, used by an assistant over MCP and linked to Grist.' },
    blender: { fr: 'La 3D libre, ouverte comme un bureau dans l’Atelier et pilotée par un assistant via MCP.', en: 'Open-source 3D software, run as a desktop in the Atelier and driven by an assistant over MCP.' },
    n8n: { fr: 'L’automatisation de flux, installée avec son serveur MCP sur SSPCloud.', en: 'Workflow automation, installed with its MCP server on SSPCloud.' },
    github: { fr: 'Là où sont publiés les dépôts et ce site.', en: 'Where the repositories and this site are published.' },
    docs: { fr: 'La plateforme collaborative de notes et de documentation de La Suite numérique, dont une copie adaptée (fork) est publiée.', en: 'The collaborative notes and documentation platform of La Suite numérique, of which a fork is kept here.' },
  },
};
