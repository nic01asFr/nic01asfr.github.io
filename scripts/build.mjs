#!/usr/bin/env node
// Builds the host hub into _site/: discovers every GitHub Pages project of the
// owner and publishes the root surfaces (page, llms.txt, JSON, sitemap, robots,
// AI catalog). No dependency, no secret: GITHUB_TOKEN only raises the API limit.
//
//   node scripts/build.mjs [--out _site]
import { mkdirSync, readFileSync, writeFileSync, rmSync } from 'node:fs'
import { join } from 'node:path'
import {
  mergeCatalogs, pickDescription, render404, renderApiIndex, renderIndexHtml, renderLlmsFull, renderLlmsTxt,
  renderRobots, renderSitemapHub, renderSitemapIndex,
} from './lib.mjs'

const cfg = JSON.parse(readFileSync(new URL('../site.json', import.meta.url), 'utf8'))
cfg.host = cfg.host.replace(/\/$/, '')
cfg.profile ??= `https://github.com/${cfg.owner}`
const out = process.argv.includes('--out') ? process.argv[process.argv.indexOf('--out') + 1] : '_site'
const token = process.env.GITHUB_TOKEN

const H = { Accept: 'application/vnd.github+json', 'User-Agent': 'host-hub' }
if (token) H.Authorization = `Bearer ${token}`

async function gh(path, accept) {
  const url = path.startsWith('http') ? path : `https://api.github.com${path}`
  let res = await fetch(url, { headers: { ...H, ...(accept ? { Accept: accept } : {}) }, signal: AbortSignal.timeout(15000) })
  if (res.status === 401 && token) {
    const { Authorization: _drop, ...anon } = H
    res = await fetch(url, { headers: { ...anon, ...(accept ? { Accept: accept } : {}) }, signal: AbortSignal.timeout(15000) })
  }
  return res
}

async function exists(url) {
  try {
    const r = await fetch(url, { method: 'GET', redirect: 'follow', headers: { 'User-Agent': 'host-hub' }, signal: AbortSignal.timeout(12000) })
    return r.ok ? r : null
  } catch {
    return null
  }
}

async function listRepos() {
  const all = []
  for (let page = 1; page < 10; page++) {
    const r = await gh(`/users/${cfg.owner}/repos?per_page=100&type=owner&page=${page}`)
    if (!r.ok) throw new Error(`GitHub ${r.status} listing repositories`)
    const batch = await r.json()
    all.push(...batch)
    if (batch.length < 100) break
  }
  return all
}

async function describe(repo) {
  const own = cfg.repos?.[repo.name] ?? {}
  const site = await siteInfo(repo)
  let description = pickDescription({ repoDescription: own.description ?? repo.description })
  let siteHtml = null
  if (!description && site.url) siteHtml = await (await exists(site.url))?.text().then((t) => t.slice(0, 60000)).catch(() => null)
  if (!description && siteHtml) description = pickDescription({ siteHtml })
  if (!description) {
    const r = await gh(`/repos/${repo.full_name}/readme`, 'application/vnd.github.raw')
    if (r.ok) description = pickDescription({ readme: (await r.text()).slice(0, 20000) })
  }
  return { description, site }
}

async function siteInfo(repo) {
  if (!repo.has_pages) return { url: null }
  const r = await gh(`/repos/${repo.full_name}/pages`)
  const info = r.ok ? await r.json() : null
  let url = (info?.html_url ?? `${cfg.homepage_of?.[repo.name] ?? `${cfg.host}/${repo.name}/`}`).replace(/\/?$/, '/')
  const live = await exists(url)
  if (!live) return { url: null, dead: url }
  // A project on a custom domain redirects there: keep the real address (it stays out of this host's sitemap).
  if (live.url && new URL(live.url).host !== new URL(url).host) url = new URL(live.url).origin + '/'
  const base = url
  const [llms, sitemap, catalog] = await Promise.all([exists(base + 'llms.txt'), exists(base + 'sitemap.xml'), exists(base + '.well-known/ai-catalog.json')])
  const isXml = sitemap && /xml/i.test(sitemap.headers.get('content-type') ?? '')
  let catalogJson = null
  if (catalog) try { catalogJson = await catalog.json() } catch { /* not a catalog */ }
  return {
    url,
    llms_url: llms && !/html/i.test(llms.headers.get('content-type') ?? '') ? base + 'llms.txt' : null,
    sitemap_url: isXml ? base + 'sitemap.xml' : null,
    catalog: catalogJson && Array.isArray(catalogJson.entries) ? catalogJson : null,
  }
}

const repos = (await listRepos()).filter((r) => {
  const own = cfg.repos?.[r.name] ?? {}
  if (own.hidden || r.archived) return false
  if (r.fork && !cfg.include_forks) return false
  if (r.name.toLowerCase() === `${cfg.owner}.github.io`.toLowerCase()) return false
  return r.has_pages
})

const projects = []
const catalogs = []
const skipped = []
for (const r of repos) {
  const own = cfg.repos?.[r.name] ?? {}
  const { description, site } = await describe(r)
  if (!site.url) { skipped.push(`${r.name} (site not reachable: ${site.dead ?? 'no pages'})`); continue }
  if (site.catalog) catalogs.push(site.catalog)
  projects.push({
    name: own.title ?? r.name,
    slug: r.name,
    description,
    topics: r.topics ?? [],
    language: r.language,
    stars: r.stargazers_count,
    pushed_at: r.pushed_at,
    repo_url: r.html_url,
    site_url: site.url,
    llms_url: site.llms_url,
    sitemap_url: site.sitemap_url,
    featured: Boolean(own.featured),
    archived: !own.featured && Date.now() - Date.parse(r.pushed_at) > (cfg.archive_after_days ?? 730) * 86400000,
    ai_train: own.ai_train ?? (cfg.ai_train_default !== false),
  })
}
// robots.txt paths use the repository name (the path on this host), not a display title.
const forRobots = projects.map((p) => ({ ...p, name: p.slug }))

const generated = new Date().toISOString().slice(0, 10)
rmSync(out, { recursive: true, force: true })
mkdirSync(join(out, 'api'), { recursive: true })
mkdirSync(join(out, '.well-known'), { recursive: true })
const w = (f, s) => writeFileSync(join(out, f), s, 'utf8')
w('index.html', renderIndexHtml(cfg, projects, generated))
w('404.html', render404(cfg, projects))
w('llms.txt', renderLlmsTxt(cfg, projects))
w('llms-full.txt', renderLlmsFull(cfg, projects))
w('robots.txt', renderRobots(cfg, forRobots))
w('sitemap.xml', renderSitemapIndex(cfg, projects, generated))
w('sitemap-hub.xml', renderSitemapHub(cfg, projects, generated))
w('api/index.json', JSON.stringify(renderApiIndex(cfg, projects, new Date().toISOString()), null, 2) + '\n')
w('.well-known/ai-catalog.json', JSON.stringify(mergeCatalogs(catalogs), null, 2) + '\n')
w('.nojekyll', '')

console.log(`hub: ${projects.length} projects, ${catalogs.length} catalogs merged`)
for (const s of skipped) console.log(`  skipped: ${s}`)
