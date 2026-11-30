// Pure renderers for the host hub. No I/O, no network: tested in isolation.

export const STRINGS = {
  fr: {
    projects: 'Projets',
    archive: 'Archives : exercices et anciens projets',
    featured: 'À la une',
    all: 'Tous les projets',
    lastActivity: 'Dernière activité',
    site: 'Site',
    source: 'Code source',
    guide: 'llms.txt',
    noDescription: 'Pas encore de description.',
    skip: 'Aller au contenu',
    notFoundTitle: 'Page introuvable',
    notFoundText: 'Cette page n’existe pas. Voici les projets disponibles :',
    updated: 'Mis à jour',
    count: (n) => `${n} projet${n > 1 ? 's' : ''}`,
  },
  en: {
    projects: 'Projects',
    archive: 'Archive: exercises and older projects',
    featured: 'Featured',
    all: 'All projects',
    lastActivity: 'Last activity',
    site: 'Site',
    source: 'Source',
    guide: 'llms.txt',
    noDescription: 'No description yet.',
    skip: 'Skip to content',
    notFoundTitle: 'Page not found',
    notFoundText: 'This page does not exist. Available projects:',
    updated: 'Updated',
    count: (n) => `${n} project${n > 1 ? 's' : ''}`,
  },
}

const one = (s) => String(s ?? '').replace(/\s+/g, ' ').trim()
export const esc = (s) =>
  String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const xml = esc

/** Plain text, no inline markdown, cut at a word boundary with an ellipsis. */
export function finish(s, max = 200) {
  const text = one(String(s ?? '').replace(/[*]{2}|`/g, ''))
  if (text.length <= max) return text
  const cut = text.slice(0, max)
  const space = cut.lastIndexOf(' ')
  return (space > max * 0.6 ? cut.slice(0, space) : cut).replace(/[\s,;:.\-]+$/, '') + '...'
}

/** Best available description: repo, then the site's meta description, then the README's first paragraph. */
export function pickDescription({ repoDescription, siteHtml, readme }) {
  if (one(repoDescription)) return finish(repoDescription)
  if (siteHtml) {
    for (const tag of siteHtml.match(/<meta\b[^>]*>/gi) ?? []) {
      if (attr(tag, 'name').toLowerCase() !== 'description') continue
      const text = one(decodeEntities(attr(tag, 'content')))
      if (text.length >= 12) return finish(text)
    }
  }
  if (readme) {
    const noBadges = readme
      .replace(/\[!\[[^\]]*\]\([^)]*\)\]\([^)]*\)/g, '')
      .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    for (const raw of noBadges.split(/\r?\n\r?\n/)) {
      const p = one(raw.replace(/^[#>*\-|].*$/gm, '').replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/<[^>]+>/g, ''))
      if (p.length >= 40) return finish(p)
    }
  }
  return ''
}

/** Value of an HTML attribute, whichever quote it uses (no backreference needed). */
function attr(tag, name) {
  const m = new RegExp(`${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)')`, 'i').exec(tag)
  return m ? (m[1] ?? m[2] ?? '') : ''
}

function decodeEntities(s) {
  return s
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
}

/** Split into current projects and the archive (old, not featured). */
export function partition(projects) {
  const list = sortProjects(projects)
  return { current: list.filter((p) => !p.archived), archive: list.filter((p) => p.archived) }
}

/** Order: featured first, then most recent activity. */
export function sortProjects(projects) {
  return [...projects].sort(
    (a, b) => Number(b.featured) - Number(a.featured) || b.pushed_at.localeCompare(a.pushed_at) || a.name.localeCompare(b.name),
  )
}

export function renderLlmsTxt(cfg, projects) {
  const t = STRINGS[cfg.lang] ?? STRINGS.en
  const lines = [`# ${cfg.title}`, '', `> ${one(cfg.description)}`, '', cfg.about ? `${one(cfg.about)}\n` : '', `## ${t.projects}`, '']
  const item = (p) => `- [${p.name}](${p.site_url ?? p.repo_url}): ${p.description || t.noDescription}${p.llms_url ? ` Guide for agents: ${p.llms_url}` : ''}`
  const { current, archive } = partition(projects)
  lines.push(...current.map(item))
  lines.push(
    '',
    '## Machine-readable',
    '',
    `- [Index (JSON)](${cfg.host}/api/index.json): every project with its links and metadata`,
    `- [Everything in one file](${cfg.host}/llms-full.txt)`,
    `- [Sitemap](${cfg.host}/sitemap.xml)`,
    `- [Catalog for agents](${cfg.host}/.well-known/ai-catalog.json)`,
    '',
    '## Optional',
    '',
    `- [GitHub profile](${cfg.profile})`,
    ...archive.map(item),
    '',
  )
  return lines.filter((l, i, a) => !(l === '' && a[i - 1] === '')).join('\n')
}

export function renderLlmsFull(cfg, projects) {
  const t = STRINGS[cfg.lang] ?? STRINGS.en
  const out = [renderLlmsTxt(cfg, projects), '---', '', '# Details', '']
  for (const p of sortProjects(projects)) {
    out.push(
      `## ${p.name}`,
      '',
      p.description || t.noDescription,
      '',
      `- Site: ${p.site_url ?? 'none'}`,
      `- Source: ${p.repo_url}`,
      `- Language: ${p.language ?? 'n/a'}`,
      `- Topics: ${p.topics.join(', ') || 'none'}`,
      `- Last activity: ${p.pushed_at.slice(0, 10)}`,
      ...(p.llms_url ? [`- Guide for agents: ${p.llms_url}`] : []),
      ...(p.sitemap_url ? [`- Sitemap: ${p.sitemap_url}`] : []),
      '',
    )
  }
  return out.join('\n')
}

/** robots.txt: retrieval agents allowed everywhere; training crawlers follow the policy, per repository. */
export const TRAINING_AGENTS = ['GPTBot', 'ClaudeBot', 'Google-Extended', 'Applebot-Extended', 'CCBot', 'Bytespider']

export function renderRobots(cfg, projects) {
  const def = cfg.ai_train_default !== false
  const exceptions = projects.filter((p) => p.ai_train !== def).map((p) => `/${p.name}/`)
  const out = [
    `# Host-level rules for ${new URL(cfg.host).host}. Each site below is its own project.`,
    '# Agents may read and navigate everything. Crawlers whose purpose is model training',
    `# follow the policy declared per repository in site.json (default: ${def ? 'allowed' : 'not allowed'}).`,
    '',
    'User-agent: *',
    'Allow: /',
    `Content-Signal: search=yes, ai-input=yes${def ? '' : ', ai-train=no'}`,
    '',
  ]
  if (!def || exceptions.length) {
    for (const ua of TRAINING_AGENTS) {
      out.push(`User-agent: ${ua}`)
      if (!def) {
        out.push('Disallow: /')
        for (const p of projects.filter((q) => q.ai_train === true)) out.push(`Allow: /${p.name}/`)
      } else {
        for (const path of exceptions) out.push(`Disallow: ${path}`)
      }
      out.push('')
    }
  }
  out.push(`Sitemap: ${cfg.host}/sitemap.xml`, '')
  return out.join('\n')
}

/** Sitemap index: the hub's own pages, plus the sitemap of every project that publishes one. */
export function renderSitemapIndex(cfg, projects, lastmod) {
  const locs = [`${cfg.host}/sitemap-hub.xml`]
  for (const p of projects) if (p.sitemap_url && p.sitemap_url.startsWith(cfg.host + '/')) locs.push(p.sitemap_url)
  const body = locs.map((l) => `  <sitemap><loc>${xml(l)}</loc>${l.endsWith('sitemap-hub.xml') ? `<lastmod>${lastmod}</lastmod>` : ''}</sitemap>`).join('\n')
  return `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</sitemapindex>\n`
}

/** Hub pages: the root, plus each project's front page on this host (a project's own sitemap covers the rest). */
export function renderSitemapHub(cfg, projects, lastmod) {
  const urls = [{ loc: `${cfg.host}/`, lastmod }, { loc: `${cfg.host}/llms.txt`, lastmod }]
  for (const p of projects) {
    if (p.site_url && p.site_url.startsWith(cfg.host + '/') && !p.sitemap_url) urls.push({ loc: p.site_url, lastmod: p.pushed_at.slice(0, 10) })
  }
  const body = urls.map((u) => `  <url><loc>${xml(u.loc)}</loc><lastmod>${u.lastmod}</lastmod></url>`).join('\n')
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`
}

/** AI Catalog: merges the entries of every project's own catalog; always valid, empty when none publish one. */
export function mergeCatalogs(catalogs) {
  const seen = new Map()
  for (const c of catalogs) for (const e of c?.entries ?? []) if (e?.identifier && !seen.has(e.identifier)) seen.set(e.identifier, e)
  return { specVersion: '1.0', entries: [...seen.values()] }
}

const jsonLd = (obj) => JSON.stringify(obj).replace(/</g, '\\u003c')

export function renderJsonLd(cfg, projects) {
  const list = sortProjects(projects)
  return jsonLd({
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'Person', '@id': `${cfg.host}/#owner`, name: cfg.title, url: `${cfg.host}/`, sameAs: [cfg.profile] },
      { '@type': 'WebSite', '@id': `${cfg.host}/#site`, url: `${cfg.host}/`, name: cfg.title, description: one(cfg.description), inLanguage: cfg.lang, publisher: { '@id': `${cfg.host}/#owner` } },
      {
        '@type': 'ItemList',
        name: cfg.title,
        numberOfItems: list.length,
        itemListElement: list.map((p, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          item: {
            '@type': 'SoftwareSourceCode',
            name: p.name,
            description: p.description || undefined,
            url: p.site_url ?? p.repo_url,
            codeRepository: p.repo_url,
            keywords: p.topics.join(', ') || undefined,
            dateModified: p.pushed_at,
            programmingLanguage: p.language ?? undefined,
          },
        })),
      },
    ],
  })
}

function card(p, t) {
  const href = p.site_url ?? p.repo_url
  const links = [
    p.site_url ? `<a href="${esc(p.site_url)}">${t.site}</a>` : '',
    `<a href="${esc(p.repo_url)}">${t.source}</a>`,
    p.llms_url ? `<a href="${esc(p.llms_url)}">${t.guide}</a>` : '',
  ].filter(Boolean).join(' · ')
  return `<li class="card"><h3><a href="${esc(href)}">${esc(p.name)}</a></h3><p>${esc(p.description || t.noDescription)}</p>${
    p.topics.length ? `<p class="tags">${p.topics.slice(0, 6).map((x) => `<span>${esc(x)}</span>`).join('')}</p>` : ''
  }<p class="meta">${t.lastActivity} <time datetime="${esc(p.pushed_at.slice(0, 10))}">${esc(p.pushed_at.slice(0, 10))}</time> · ${links}</p></li>`
}

const CSS = `:root{color-scheme:light dark;--bg:#fff;--fg:#14161a;--mut:#5b6270;--line:#e3e6eb;--acc:#3b3bd9;--card:#f7f8fa}
@media(prefers-color-scheme:dark){:root{--bg:#0c0e12;--fg:#e8eaee;--mut:#9aa3b2;--line:#232831;--acc:#8b8bff;--card:#13161c}}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--fg);font:16px/1.55 system-ui,-apple-system,Segoe UI,Roboto,sans-serif}
a{color:var(--acc)}a:focus-visible{outline:2px solid var(--acc);outline-offset:2px}
.skip{position:absolute;left:-999px}.skip:focus{left:8px;top:8px;background:var(--bg);padding:6px 10px;z-index:9}
header,main,footer{max-width:62rem;margin:0 auto;padding:0 16px}header{padding-top:48px}
h1{font-size:clamp(1.8rem,5vw,2.6rem);margin:0 0 8px}.lead{color:var(--mut);max-width:42rem;margin:0 0 8px}
h2{margin:40px 0 12px;font-size:1.25rem}.grid{list-style:none;margin:0;padding:0;display:grid;gap:14px;grid-template-columns:repeat(auto-fill,minmax(17rem,1fr))}
.card{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:14px 16px}.card h3{margin:0 0 6px;font-size:1.05rem}.card p{margin:6px 0}
.tags span{display:inline-block;border:1px solid var(--line);border-radius:999px;padding:0 8px;margin:0 4px 4px 0;font-size:.8rem;color:var(--mut)}
.meta{color:var(--mut);font-size:.85rem}footer{padding-bottom:48px;color:var(--mut);font-size:.9rem;margin-top:40px}`

export function renderIndexHtml(cfg, projects, generated) {
  const t = STRINGS[cfg.lang] ?? STRINGS.en
  const { current, archive } = partition(projects)
  const feat = current.filter((p) => p.featured)
  const shown = current.filter((p) => !p.featured)
  const title = `${cfg.title}: ${cfg.tagline}`
  return `<!doctype html>
<html lang="${esc(cfg.lang)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(one(cfg.description))}">
<link rel="canonical" href="${esc(cfg.host)}/">
<link rel="alternate" type="text/markdown" href="${esc(cfg.host)}/llms.txt">
<link rel="alternate" type="application/json" href="${esc(cfg.host)}/api/index.json">
<link rel="sitemap" type="application/xml" href="/sitemap.xml">
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(one(cfg.description))}">
<meta property="og:url" content="${esc(cfg.host)}/">
<meta name="twitter:card" content="summary">
<style>${CSS}</style>
<script type="application/ld+json">${renderJsonLd(cfg, projects)}</script>
</head>
<body>
<a class="skip" href="#projets">${t.skip}</a>
<header><h1>${esc(cfg.title)}</h1><p class="lead">${esc(cfg.tagline)}</p><p class="lead">${esc(one(cfg.description))}</p></header>
<main id="projets">
${feat.length ? `<section aria-labelledby="f"><h2 id="f">${t.featured}</h2><ul class="grid">${feat.map((p) => card(p, t)).join('')}</ul></section>` : ''}
<section aria-labelledby="a"><h2 id="a">${feat.length ? t.all : t.projects} (${shown.length})</h2><ul class="grid">${shown.map((p) => card(p, t)).join('')}</ul></section>
${archive.length ? `<section aria-labelledby="z"><details><summary><h2 id="z" style="display:inline">${t.archive} (${archive.length})</h2></summary><ul class="grid" style="margin-top:14px">${archive.map((p) => card(p, t)).join('')}</ul></details></section>` : ''}
</main>
<footer><p><a href="${esc(cfg.profile)}">GitHub</a> · <a href="/llms.txt">llms.txt</a> · <a href="/api/index.json">JSON</a> · <a href="/sitemap.xml">sitemap</a> · ${t.updated} ${esc(generated)}</p></footer>
</body>
</html>
`
}

export function render404(cfg, projects) {
  const t = STRINGS[cfg.lang] ?? STRINGS.en
  return `<!doctype html>
<html lang="${esc(cfg.lang)}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>${t.notFoundTitle} | ${esc(cfg.title)}</title><style>${CSS}</style></head>
<body><header><h1>${t.notFoundTitle}</h1></header><main><p>${t.notFoundText}</p><ul>${sortProjects(projects).map((p) => `<li><a href="${esc(p.site_url ?? p.repo_url)}">${esc(p.name)}</a></li>`).join('')}</ul><p><a href="/">${esc(cfg.title)}</a></p></main></body></html>
`
}

export function renderApiIndex(cfg, projects, generated) {
  return {
    name: cfg.title,
    host: cfg.host,
    generated_at: generated,
    projects: sortProjects(projects).map((p) => ({
      name: p.name, description: p.description, topics: p.topics, language: p.language, stars: p.stars,
      last_activity: p.pushed_at, site_url: p.site_url, repo_url: p.repo_url,
      llms_url: p.llms_url ?? null, sitemap_url: p.sitemap_url ?? null, ai_train: p.ai_train, featured: p.featured,
    })),
  }
}
