# nic01asfr.github.io

The hub of every GitHub Pages site of `nic01asFr`. It is rebuilt every day from the repositories themselves, so a new project appears without anyone editing a list.

**What it publishes at the host root** (where crawlers and agents look first): the showcase page, `llms.txt` and `llms-full.txt`, `api/index.json`, `sitemap.xml`, `robots.txt`, `.well-known/ai-catalog.json`, with structured data (JSON-LD) and the usual SEO tags.

## The principle

A repository is a project of the hub when it has GitHub Pages enabled and the site answers. Nothing else to declare. For each one the hub reads the repository and the site:

| It finds | It does with it |
|---|---|
| the repository description, else the site's meta description, else the README's first paragraph | the project's blurb, in the page, `llms.txt` and the JSON |
| the site's `llms.txt`, if it publishes one | links it next to the project |
| the site's `sitemap.xml`, if it publishes one | lists it in the host `sitemap.xml` (a sitemap index), so each project keeps its own |
| the site's `.well-known/ai-catalog.json`, if it publishes one | merges its entries into the host catalog |
| a site on another domain (custom domain) | links it, and keeps it out of this host's sitemap |

So the more a project publishes for agents (BigStarter does), the more the hub carries, with no change here.

## Configure: `site.json`

| Key | Meaning |
|---|---|
| `title`, `tagline`, `description`, `about`, `lang` (`fr` or `en`) | the page and `llms.txt` header |
| `include_forks` | list forks too (default `false`) |
| `archive_after_days` | projects not touched for this long, and not featured, go to a collapsed Archive section (default `730`) |
| `ai_train_default` | whether crawlers whose purpose is model training may read the sites (default `true`: nothing changes for existing sites) |
| `repos.<name>.featured` | show first, never archived |
| `repos.<name>.ai_train` | override the training policy for one project (BigStarter is `false`) |
| `repos.<name>.hidden` | leave out of the hub |
| `repos.<name>.title`, `.description` | override the display name or blurb |

Retrieval and answer agents are never restricted: only training crawlers follow `ai_train`, per repository, using path rules in `robots.txt`.

## Run it

```bash
node --test scripts/lib.test.mjs                 # renderers
GITHUB_TOKEN=$(gh auth token) node scripts/build.mjs --out _site   # token optional, raises the API limit
```

The workflow `build.yml` does the same and deploys with GitHub Pages (Settings, Pages, Source: GitHub Actions). It also commits a `.keepalive` at most once a month, because GitHub disables scheduled workflows after 60 days without repository activity.

## Search engines

Submit `https://nic01asfr.github.io/sitemap.xml` once in Google Search Console and Bing Webmaster Tools. That needs your account, so it is not automated here.
