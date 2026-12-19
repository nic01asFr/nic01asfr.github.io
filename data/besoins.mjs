import { WIDGETS } from './widgets.mjs';
// Index par besoin : → ce qui répond, d'après ce que les dépôts documentent.
// Une entrée n'existe que si le dépôt documente la fonction. Les parties en cours sont dites telles.
export const BESOINS = {
  titre: { fr: 'Par besoin — widgets, services et outils classés par usage', en: 'By need — widgets, services and tools sorted by use' },
  desc: {
    fr: 'Retrouver un widget ou un service par ce qu’on veut faire : organiser, afficher, créer une carte, brancher un assistant souverain.',
    en: 'Widgets and services sorted by need: organise, display, make a map, plug in a sovereign assistant.',
  },
  h1: { fr: 'À chaque besoin, sa |réponse|.', en: 'For every need, its |answer|.' },
  lead: {
    fr: 'Chaque outil est résumé par ses fonctions clés, et chaque besoin renvoie vers la fiche du projet qui y répond.',
    en: 'Each tool is summed up by its key functions, and each need links to the project sheet that answers it.',
  },
  groupes: [
    { id: 'grist', t: { fr: 'Dans Grist', en: 'In Grist' } },
    { id: 'cartes', t: { fr: 'Cartes et données géographiques', en: 'Maps and geographic data' } },
    { id: 'assistant', t: { fr: 'Un assistant IA souverain', en: 'A sovereign AI assistant' } },
    { id: 'autres', t: { fr: 'Autres besoins', en: 'Other needs' } },
  ],
  items: [
    ...WIDGETS.flatMap(w => w.fonctions.map(f => ({ g: f.g, fr: f.fr, en: f.en, r: f.r, w: [w.id] }))),
    { g: 'grist', fr: 'Faire construire une application dans Grist par une IA', en: 'Have an AI build an application in Grist', r: { fr: 'GristCoder : un serveur MCP qui relie Claude à un document Grist, avec un IDE et un aperçu en direct.', en: 'GristCoder: an MCP server that connects Claude to a Grist document, with an IDE and a live preview.' }, l: ['gristcoder'] },
    { g: 'grist', fr: 'Faire lire et modifier un document Grist par un assistant', en: 'Have an assistant read and edit a Grist document', r: { fr: 'mcp-server-grist, publié sur PyPI, donne accès à l’API Grist ; GristCoder va plus loin avec 35 outils.', en: 'mcp-server-grist, published on PyPI, gives access to the Grist API; GristCoder goes further with 35 tools.' }, l: ['mcp-server-grist', 'gristcoder'] },
    { g: 'grist', fr: 'Ajouter des fonctions géospatiales à Grist', en: 'Add geospatial functions to Grist', r: { fr: 'Le fork de grist-core ajoute des fonctions vectorielles et géospatiales.', en: 'The grist-core fork adds vector and geospatial functions.' }, l: ['grist-core'] },

    { g: 'cartes', w: ['atlas'], fr: 'Créer des cartes', en: 'Make maps', r: { fr: 'Dans Grist, le widget Atlas ; dans le navigateur, un bureau QGIS complet avec son agent IA.', en: 'In Grist, the Atlas widget; in the browser, a full QGIS desktop with its AI agent.' }, l: ['widgets-grist', 'qgis-sspcloud'] },
    { g: 'cartes', fr: 'Piloter QGIS depuis un assistant IA', en: 'Drive QGIS from an AI assistant', r: { fr: 'Qgis-sspcloud, dont le moteur est QgisRemoteMCP : 46 outils MCP, scripts PyQGIS et environ 730 algorithmes Processing.', en: 'Qgis-sspcloud, whose engine is QgisRemoteMCP: 46 MCP tools, PyQGIS scripts and about 730 Processing algorithms.' }, l: ['qgis-sspcloud', 'qgisremotemcp'] },
    { g: 'cartes', fr: 'Donner un contexte spatial à un LLM', en: 'Give an LLM spatial context', r: { fr: 'geocontext, serveur MCP expérimental.', en: 'geocontext, an experimental MCP server.' }, l: ['geocontext'] },

    { g: 'assistant', fr: 'Disposer d’un assistant souverain', en: 'Get a sovereign assistant', r: { fr: 'L’Atelier : Claude Code par projet, passerelle MCP intégrée et agents planifiés, sur SSPCloud.', en: 'The Atelier: Claude Code per project, built-in MCP gateway and scheduled agents, on SSPCloud.' }, l: ['atelier-sspcloud'] },
    { g: 'assistant', fr: 'Faire piloter un poste de calcul SSPCloud par un assistant', en: 'Have an assistant drive an SSPCloud compute workstation', r: { fr: 'sspcloud-mcp : un assistant IA pilote un poste SSPCloud/Onyxia.', en: 'sspcloud-mcp: an AI assistant drives an SSPCloud/Onyxia workstation.' }, l: ['sspcloud-mcp'] },
    { g: 'assistant', fr: 'Installer n8n et un serveur MCP sur SSPCloud', en: 'Install n8n and an MCP server on SSPCloud', r: { fr: 'n8n-onyxia : n8n et un serveur MCP pour SSPCloud/Onyxia, installés en une commande.', en: 'n8n-onyxia: n8n and an MCP server for SSPCloud/Onyxia, installed in one command.' }, l: ['n8n-onyxia'] },
    { g: 'assistant', fr: 'Faire travailler plusieurs agents ou projets ensemble', en: 'Make several agents or projects work together', r: { fr: 'Wikichat : collaboration entre projets et agents pour Claude Code, en local, sans clé API.', en: 'Wikichat: collaboration between projects and agents for Claude Code, local, no API key.' }, l: ['wikichat'] },
    { g: 'assistant', fr: 'Un bureau Blender dans le navigateur, piloté par un agent', en: 'A Blender desktop in the browser, driven by an agent', r: { fr: 'BlenderRemoteMCP : bureau Blender diffusé et éditable dans le navigateur.', en: 'BlenderRemoteMCP: a Blender desktop that streams and can be edited in the browser.' }, l: ['blenderremotemcp'] },
    { g: 'assistant', fr: 'Faire chercher et extraire du contenu web par des agents', en: 'Have agents search and extract web content', r: { fr: 'webtools : API d’extraction et de recherche web pour agents IA, propulsée par SSPCloud.', en: 'webtools: a web extraction and search API for AI agents, powered by SSPCloud.' }, l: ['webtools'] },
    { g: 'assistant', fr: 'Déboguer une page web avec un agent', en: 'Debug a web page with an agent', r: { fr: 'chrome-devtools-mcp : Chrome DevTools pour agents de code (fork).', en: 'chrome-devtools-mcp: Chrome DevTools for coding agents (fork).' }, l: ['chrome-devtools-mcp'] },
    { g: 'assistant', fr: 'Piloter un téléphone Android depuis un assistant', en: 'Drive an Android phone from an assistant', r: { fr: 'MCP-Phone-Use : serveur MCP auto-hébergé pour piloter un téléphone Android.', en: 'MCP-Phone-Use: a self-hosted MCP server to drive an Android phone.' }, l: ['mcp-phone-use'] },


    { g: 'autres', fr: 'Suivre des projets construits en public', en: 'Follow projects built in public', r: { fr: 'KickStarteringAgentPlatform : des projets construits en public, et à terme par le public (à venir).', en: 'KickStarteringAgentPlatform: projects built in public, and eventually by the public (to come).' }, l: ['kickstarteringagentplatform'] },
    { g: 'autres', fr: 'Une plateforme de notes, de wiki et de documentation', en: 'A notes, wiki and documentation platform', r: { fr: 'docs : plateforme collaborative de notes, de wiki et de documentation (fork).', en: 'docs: a collaborative notes, wiki and documentation platform (fork).' }, l: ['docs'] },
  ],
};
