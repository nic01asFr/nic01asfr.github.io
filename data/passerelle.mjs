// La passerelle MCP de l'Atelier : présentation et fonctionnement détaillé.
// Règle : uniquement ce que documente le dépôt atelier-sspcloud (README, docs/fonctionnalites.md).
// Ce qui n'est pas fait est dit comme tel. Aucune autre passerelle n'est citée.
export const PASSERELLE = {
  clair: { fr: 'La passerelle range tous les outils derrière une seule porte. Chaque agent ne voit que ce que son projet lui donne ; certaines actions, comme accorder un secret ou publier un service sur internet, restent réservées à l’utilisateur. « L’Assistant » désigne l’agent généraliste de l’Atelier, qui n’est rattaché à aucun projet ; « la personne », l’utilisateur humain.', en: 'The gateway puts every tool behind a single door. Each agent only sees what its project gives it; some actions, such as granting a secret or publishing a service on the internet, stay reserved for the user. “The Assistant” is the Atelier’s general-purpose agent, not tied to any project; “the person” is the human user.' },
  titre: { fr: 'La passerelle MCP de l’Atelier — fonctionnement', en: 'The Atelier’s MCP gateway — how it works' },
  desc: {
    fr: 'Comment la passerelle MCP de l’Atelier gère les profils, optimise le contexte, spécialise, contraint et compose les outils d’un agent, par un accès unique.',
    en: 'How the Atelier’s MCP gateway manages profiles, optimises context, specialises, constrains and composes an agent’s tools, through a single entry point.',
  },
  h1: { fr: 'Une passerelle, |tous les outils, |un seul accès.', en: 'One gateway, |every tool, |one entry point.' },
  lead: {
    fr: 'La passerelle range les outils des services connectés derrière un seul accès. L’Assistant décrit ce qu’il veut faire, la passerelle trouve l’outil et il l’appelle ; un agent de projet ne reçoit que les connecteurs de son projet.',
    en: 'The gateway puts the tools of the connected services behind a single entry point. The Assistant describes what it wants to do, the gateway finds the tool and it calls it; a project agent only receives its project’s connectors.',
  },
  s_fait: { fr: 'Ce que fait la passerelle', en: 'What the gateway does' },
  fait: [
    { t: { fr: 'Gérer les profils', en: 'Manage profiles' }, d: { fr: 'Chaque conversation reçoit un profil, fixé côté serveur : « code » pour un agent de projet, « assistant » pour l’Assistant. Le profil filtre la liste des outils comme leurs appels.', en: 'Each conversation gets a profile, set on the server: “code” for a project agent, “assistant” for the Assistant. The profile filters both the list of tools and their calls.' } },
    { t: { fr: 'Optimiser le contexte', en: 'Optimise context' }, d: { fr: 'L’Assistant ne porte pas la liste de tous les outils : il cherche par intention et n’appelle que celui qu’il lui faut, et Wikichat y est réduit à un noyau de 10 outils. Un agent de projet ne reçoit que ce que son projet a choisi.', en: 'The Assistant does not carry the list of every tool: it searches by intent and calls only the one it needs, and Wikichat is reduced there to a core of 10 tools. A project agent only receives what its project has chosen.' } },
    { t: { fr: 'Spécialiser', en: 'Specialise' }, d: { fr: 'Chaque projet choisit ses connecteurs. Ses agents ne reçoivent que ceux-là, et une coordination limitée à 26 outils bornés au projet.', en: 'Each project chooses its connectors. Its agents receive only those, and coordination limited to 26 tools bound to the project.' } },
    { t: { fr: 'Contraindre', en: 'Constrain' }, d: { fr: 'La classe d’action est vérifiée à chaque appel. Un agent de code ne peut pas ajouter de connecteur, les secrets ne s’accordent que par la personne, et publier un service sur internet est refusé à tout modèle.', en: 'The action class is checked at every call. A code agent cannot add a connector, secrets are only granted by the person, and publishing a service on the internet is denied to every model.' } },
    { t: { fr: 'Composer', en: 'Compose' }, d: { fr: 'Des enchaînements d’outils, testés puis promus par la personne, deviennent des outils à part entière (composition_*).', en: 'Tool sequences, tested then promoted by the person, become tools in their own right (composition_*).' } },
  ],
  s_change: { fr: 'Ce que ça change', en: 'What it changes' },
  sans: { fr: 'Sans passerelle', en: 'Without a gateway' },
  avec: { fr: 'Avec la passerelle', en: 'With the gateway' },
  change: [
    { s: { fr: 'Chaque projet configure ses serveurs MCP et leurs secrets.', en: 'Each project configures its own MCP servers and secrets.' },
      a: { fr: 'Un pool unique ; chaque projet choisit ses connecteurs ; les secrets sont donnés par référence, jamais copiés.', en: 'A single pool; each project chooses its connectors; secrets are given by reference, never copied.' } },
    { s: { fr: 'L’agent reçoit la liste de tous les outils.', en: 'The agent is handed the list of every tool.' },
      a: { fr: 'L’Assistant dispose de deux méta-outils : chercher un outil, puis l’appeler.', en: 'The Assistant has two meta-tools: find a tool, then call it.' } },
    { s: { fr: 'Tout agent voit tout.', en: 'Every agent sees everything.' },
      a: { fr: 'Le profil est fixé côté serveur à partir de la conversation, et filtre la liste comme les appels.', en: 'The profile is set on the server from the conversation, and filters both the list and the calls.' } },
    { s: { fr: 'Les enchaînements d’outils se refont à la main.', en: 'Tool sequences are redone by hand.' },
      a: { fr: 'Des compositions enregistrées, testées puis promues par la personne.', en: 'Saved compositions, tested then promoted by the person.' } },
    { s: { fr: 'Les outils ne sont atteignables que depuis le pod.', en: 'Tools can only be reached from the pod.' },
      a: { fr: 'Le point d’accès /mcp se branche dans un client distant, par OAuth.', en: 'The /mcp endpoint plugs into a remote client, over OAuth.' } },
  ],
  s_marche: { fr: 'Comment elle fonctionne', en: 'How it works' },
  marche: {
    fr: [
      'Le pool, dans ~/work/mcp/gateway.db, contient le socle fourni par l’Atelier et les connecteurs que la personne branche.',
      'Chaque projet choisit ses connecteurs. Un agent de code reçoit ceux-là, ne peut rien en ajouter, et un connecteur en échec d’authentification n’est pas distribué.',
      'Le profil « code » reçoit les connecteurs du projet. Le profil « assistant » reçoit tout le pool, par les deux méta-outils.',
      'gateway_find_tools cherche par intention ; gateway_call_tool appelle l’outil par son nom exact, tel que rendu par la recherche.',
      'Le serveur vérifie la classe d’action à l’appel : le méta-outil ne contourne rien.',
    ],
    en: [
      'The pool, in ~/work/mcp/gateway.db, holds the base provided by the Atelier and the connectors the person plugs in.',
      'Each project chooses its connectors. A code agent receives those, cannot add any, and a connector failing authentication is not distributed.',
      'The “code” profile receives the project’s connectors. The “assistant” profile receives the whole pool, through the two meta-tools.',
      'gateway_find_tools searches by intent; gateway_call_tool calls the tool by its exact name, as returned by the search.',
      'The server checks the action class at call time: the meta-tool bypasses nothing.',
    ],
  },
  s_profils: { fr: 'Les profils', en: 'Profiles' },
  profils: {
    fr: [
      'Le profil est filtré à la source, à tools/list et à tools/call, et fixé côté serveur à partir de la conversation.',
      'Profil « code » : les connecteurs du projet ; la coordination entre agents (Wikichat) y est limitée à 26 outils bornés au projet.',
      'Profil « assistant » : tout le pool, par les deux méta-outils ; Wikichat y est réduit à un noyau de 10 outils, le reste passe par le catalogue de la passerelle.',
      'Le serveur « atelier » expose 10 outils au profil « code » et, à l’Assistant, gateway_find_tools et gateway_call_tool.',
    ],
    en: [
      'The profile is filtered at the source, at tools/list and at tools/call, and set on the server from the conversation.',
      '“Code” profile: the project’s connectors; agent coordination (Wikichat) is limited there to 26 tools bound to the project.',
      '“Assistant” profile: the whole pool, through the two meta-tools; Wikichat is reduced there to a core of 10 tools, the rest goes through the gateway’s catalogue.',
      'The “atelier” server exposes 10 tools to the “code” profile and, to the Assistant, gateway_find_tools and gateway_call_tool.',
    ],
  },
  s_secrets: { fr: 'Connecteurs et secrets', en: 'Connectors and secrets' },
  secrets: {
    fr: [
      'Ajouter un connecteur ne prend aucun secret en argument. Un secret s’accorde ensuite, par son nom de fichier, par la personne seule.',
      '« Accorder un secret » liste les noms présents dans ~/work/.secrets/, jamais les valeurs.',
      'Le fichier .mcp.json ne contient que des références, jamais de secret.',
      'Retirer un connecteur met sa déclaration hors service ; la vue Connecteurs règle ceux de chaque projet.',
      'Les plugins de Claude Code et leurs serveurs MCP sont écartés (option --strict-mcp-config), pour que le pool reste la seule source.',
    ],
    en: [
      'Adding a connector takes no secret as an argument. A secret is granted afterwards, by its file name, by the person alone.',
      '“Grant a secret” lists the names present in ~/work/.secrets/, never the values.',
      'The .mcp.json file only holds references, never a secret.',
      'Removing a connector takes its declaration out of service; the Connectors view sets each project’s connectors.',
      'Claude Code plugins and their MCP servers are set aside (--strict-mcp-config option), so the pool stays the only source.',
    ],
  },
  s_compo: { fr: 'Les compositions', en: 'Compositions' },
  compo: {
    fr: [
      'Une composition enchaîne plusieurs outils, en passant les données d’une étape à la suivante (${input.x} pour les entrées, ${étape.champ} pour les résultats).',
      'La personne la crée dans la vue Connecteurs, la teste, puis la promeut : elle devient un outil à part entière, nommé composition_*.',
    ],
    en: [
      'A composition chains several tools, passing data from one step to the next (${input.x} for inputs, ${step.field} for results).',
      'The person creates it in the Connectors view, tests it, then promotes it: it becomes a tool in its own right, named composition_*.',
    ],
  },
  s_acces: { fr: 'Accès distant', en: 'Remote access' },
  acces: {
    fr: [
      '/mcp, sur le port 8787, se branche dans un client distant comme claude.ai, par OAuth.',
      'La page de consentement demande la clé de l’Atelier ; la renouveler révoque les jetons accordés.',
      'Le mandataire /mcp/onyxia/projet/<projet> donne, selon la déclaration du projet, aucun outil, les outils du pod ou les outils de service, avec GPU en option. L’Assistant reçoit les 24 outils d’Onyxia ; la publication d’un service sur internet (expose_public, unexpose_public) est refusée à tout modèle.',
    ],
    en: [
      '/mcp, on port 8787, plugs into a remote client such as claude.ai, over OAuth.',
      'The consent page asks for the Atelier’s key; renewing it revokes the tokens granted.',
      'The /mcp/onyxia/projet/<project> proxy gives, depending on the project’s declaration, no tool, the pod’s tools or the service tools, with an optional GPU. The Assistant receives Onyxia’s 24 tools; publishing a service on the internet (expose_public, unexpose_public) is denied to every model.',
    ],
  },
  s_gardiens: { fr: 'Les gardiens et les agents lancés', en: 'Guardians and launched agents' },
  gardiens: {
    fr: [
      'Les gardiens surveillent l’Atelier : ce sont des contrôles en code, sans modèle, décrits dans gardiens.json (entretien, santé, sécurité, cohérence des surfaces) et joués par un exécuteur à part (python -m mcp_gateway.gardiens, API sur 127.0.0.1:8791).',
      'Quand il faut agir, ce sont des agents : les agents planifiés de Wikichat (réveil sur mention, trigger, routine) et les réparateurs proposés par les gardiens. L’Atelier les lance lui-même, avec le profil « code » : ils passent par la passerelle comme tout agent de projet.',
      'Ces lancements sont plafonnés (3 simultanés, 24 par origine et par jour, 100 par jour). Une réparation travaille sur une copie, ne peut ni pousser ni toucher la branche principale, et finit dans « À valider ».',
      'L’exécuteur des gardiens n’a qu’une liste fermée de trois relances, que l’on peut couper (ATELIER_GARDIENS_GESTES=0) ; les réparateurs sont limités à 3 par jour, et la déclaration livrée n’en active aucun.',
      'À côté, deux gardes sont posées dans les réglages de Claude Code : garde_bash et garde_navigation. La seconde refuse les adresses du pod et les schémas autres que http et https, sans porte de sortie.',
    ],
    en: [
      'Guardians watch over the Atelier: they are checks written in code, with no model, described in gardiens.json (upkeep, health, security, consistency of surfaces) and run by a separate runner (python -m mcp_gateway.gardiens, API on 127.0.0.1:8791).',
      'When something has to be done, agents step in: Wikichat’s scheduled agents (wake on mention, trigger, routine) and the repairers proposed by the guardians. The Atelier launches them itself, with the “code” profile: they go through the gateway like any project agent.',
      'These launches are capped (3 at a time, 24 per origin per day, 100 per day). A repair works on a copy, can neither push nor touch the main branch, and ends up in “To approve”.',
      'The guardians’ runner only has a closed list of three restarts, which can be turned off (ATELIER_GARDIENS_GESTES=0); repairers are limited to 3 per day, and the shipped declaration activates none.',
      'Alongside, two guards are set in Claude Code’s settings: garde_bash and garde_navigation. The second refuses the pod’s addresses and any scheme other than http and https, with no override.',
    ],
  },
  s_limites: { fr: 'Limites et pas encore fait', en: 'Limits and open items' },
  limites: {
    fr: [
      'La clé du propriétaire est lisible par les agents du pod : un agent qui omet l’en-tête de sa conversation garde un accès complet à /mcp. Le fermer demande des capacités courtes par conversation, qui ne sont pas faites.',
      'Un connecteur fait maison d’un projet n’est pas encore publiable dans le pool.',
    ],
    en: [
      'The owner’s key is readable by the pod’s agents: an agent that omits its conversation header keeps full access to /mcp. Closing this gap requires short-lived per-conversation capabilities, not yet implemented.',
      'A project’s home-made connector cannot yet be published into the pool.',
    ],
  },
  s_ou: { fr: 'Où est le code', en: 'Where the code is' },
  ou: {
    fr: [
      'Dans le dépôt atelier-sspcloud : le dossier atelier-src/mcp_gateway/ (registry.py, upstream/, mcp/gateway.py, tool_search.py, compositions/, oauth.py, gardiens/).',
      'Le détail fonction par fonction est dans docs/fonctionnalites.md.',
    ],
    en: [
      'In the atelier-sspcloud repository: the atelier-src/mcp_gateway/ folder (registry.py, upstream/, mcp/gateway.py, tool_search.py, compositions/, oauth.py, gardiens/).',
      'The function-by-function detail is in docs/fonctionnalites.md.',
    ],
  },
  faq: [
    { q: { fr: 'Pourquoi deux méta-outils plutôt que tous les outils ?', en: 'Why two meta-tools rather than every tool?' },
      a: { fr: 'L’Assistant reçoit tout le pool par gateway_find_tools et gateway_call_tool : il cherche l’outil par intention au lieu de porter la liste complète.', en: 'The Assistant receives the whole pool through gateway_find_tools and gateway_call_tool: it searches for the tool by intent instead of carrying the full list.' } },
    { q: { fr: 'Un agent peut-il ajouter un connecteur ?', en: 'Can an agent add a connector?' },
      a: { fr: 'Non pour un agent de code : il reçoit ceux du projet et ne peut rien ajouter. Les secrets ne s’accordent que par la personne.', en: 'Not a code agent: it receives the project’s connectors and cannot add any. Secrets are only granted by the person.' } },
    { q: { fr: 'Peut-on s’y connecter depuis claude.ai ?', en: 'Can it be connected from claude.ai?' },
      a: { fr: 'Oui : /mcp se branche dans un client distant par OAuth, avec la clé de l’Atelier sur la page de consentement.', en: 'Yes: /mcp plugs into a remote client over OAuth, with the Atelier’s key on the consent page.' } },
    { q: { fr: 'Quelle est la limite de sécurité connue ?', en: 'What is the known security limit?' },
      a: { fr: 'La clé du propriétaire est lisible par les agents du pod ; fermer cet accès demande des capacités courtes par conversation, pas encore faites.', en: 'The owner’s key is readable by the pod’s agents; closing that access requires short-lived per-conversation capabilities, not yet implemented.' } },
  ],
};
