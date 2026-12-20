# nic01asfr.github.io

What is built, why and how: a complete AI assistant on public infrastructure, and business applications built on Grist.

[Site](https://nic01asfr.github.io/en/) · [Français](README.md) · [llms.txt](https://nic01asfr.github.io/en/llms.txt) · [api/reseau.json](https://nic01asfr.github.io/api/reseau.json)

## What it is

The hub links each project, its showcase and its repository. It presents the tools and how they are understood for the public, and publishes the same information in forms that agents and search engines can read. Each project's showcase stays on its own site; the hub links to it.

## Getting started

Node.js 22, no dependencies.

```bash
node generate.mjs --preview   # local preview in out/, relative links
node generate.mjs             # published build, absolute links
node generate.mjs --reseau    # same, rereading what each showcase publishes
```

## Structure

| File | Role |
|---|---|
| `generate.mjs` | The only writer of the HTML: FR and EN pages, files for agents, checks |
| `data/projets.mjs` | One record per repository: short sentence, status, licence, showcase, documented relations |
| `data/site.mjs`, `data/recit.mjs` | Navigation, home texts, evolution |
| `data/comprendre.mjs`, `data/mcp.mjs`, `data/passerelle.mjs`, `data/outils.mjs`, `data/besoins.mjs`, `data/widgets.mjs`, `data/details.mjs` | Content of the thematic pages |
| `data/hub.css`, `ds/` | The hub's stylesheet on the house theme: `ds/maison.css` (light and dark colour variables, Figtree and Atkinson Hyperlegible fonts, SIL OFL licence) is an identical copy, never edited here |
| `data/og.png` | Shared preview image (1200 x 630) |
| `.github/workflows/build.yml` | Check, build and publish: on every change and every day |

## For agents

| Surface | Content |
|---|---|
| [llms.txt](https://nic01asfr.github.io/en/llms.txt), [llms-full.txt](https://nic01asfr.github.io/en/llms-full.txt) | The hub as text, in English; French versions at the root |
| [api/index.json](https://nic01asfr.github.io/api/index.json) | The full records of the projects and widgets |
| [api/reseau.json](https://nic01asfr.github.io/api/reseau.json) | What each showcase reads to attach itself to the hub: record, family, documented relations |
| [reseau.js](https://nic01asfr.github.io/reseau.js) | Shared script each showcase includes with one line: "In the same set" block with links to the record and the catalogue, JSON-LD. One line: `<script src="https://nic01asfr.github.io/reseau.js" data-projet="SLUG" defer></script>` |
| [.well-known/ai-catalog.json](https://nic01asfr.github.io/.well-known/ai-catalog.json) | The catalogue of these files, with those the showcases publish |

The rules for working on this repository are in [AGENTS.md](AGENTS.md).

## Checking

`node generate.mjs --check` applies the safeguards without writing anything: consistent data, terms kept off the public site, titles and descriptions within useful lengths for search, a single main heading per page, links between languages, and the theme's floors (no hard-coded colour, text of at least 14 px, no emoji). The build fails rather than publish a page that breaks them.

## Publishing

A push to `main` rebuilds and publishes the site. A daily rebuild rereads the showcases: their `llms.txt`, sitemaps and catalogues are then linked from the hub. Training crawlers follow the rule declared for each repository in its record (`ai_train`).

## Contributing

A change goes through a pull request; the workflow runs the same checks there. Content changes in `data/`, never in the generated HTML.

## Licence

To be specified.

The projects and views presented on this site are the author's own and do not represent any organisation.
