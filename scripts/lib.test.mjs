// Run: node --test scripts/lib.test.mjs
import assert from 'node:assert/strict'
import test from 'node:test'
import {
  finish, mergeCatalogs, partition, pickDescription, renderIndexHtml, renderJsonLd, renderLlmsTxt, renderRobots,
  renderSitemapHub, renderSitemapIndex, sortProjects,
} from './lib.mjs'

const cfg = {
  title: 'owner', tagline: 'tag', description: 'About the owner', lang: 'en',
  host: 'https://h.example', profile: 'https://github.com/owner', ai_train_default: true,
}
const proj = (name, extra = {}) => ({
  name, description: `About ${name}`, topics: ['a'], language: 'JS', stars: 0, pushed_at: '2026-01-01T00:00:00Z',
  repo_url: `https://github.com/owner/${name}`, site_url: `https://h.example/${name}/`, llms_url: null, sitemap_url: null,
  featured: false, archived: false, ai_train: true, ...extra,
})

test('pickDescription: repo wins, then meta (apostrophes inside double quotes), then README', () => {
  assert.equal(pickDescription({ repoDescription: '  Repo   text ' }), 'Repo text')
  const html = '<head><meta name="description" content="L\'Atelier fait travailler Claude Code sur votre pod">'
  assert.equal(pickDescription({ siteHtml: html }), "L'Atelier fait travailler Claude Code sur votre pod")
  const reversed = '<meta content=\'Single quoted description here\' name=\'description\'>'
  assert.equal(pickDescription({ siteHtml: reversed }), 'Single quoted description here')
  assert.equal(pickDescription({ siteHtml: '<meta name="description" content="x">' }), '', 'too short is ignored')
  const readme = '# Title\n\n[![CI](https://x/badge.svg)](https://x)\n[![Lic](https://y/b.svg)](https://y)\n\nA real first paragraph that explains what this project does for people.\n\n## More'
  assert.match(pickDescription({ readme }), /^A real first paragraph/)
  assert.equal(pickDescription({}), '')
})

test('sortProjects and partition: featured first, then recent; archive apart', () => {
  const list = [proj('old', { pushed_at: '2020-01-01T00:00:00Z', archived: true }), proj('new', { pushed_at: '2026-06-01T00:00:00Z' }), proj('star', { featured: true, pushed_at: '2025-01-01T00:00:00Z' })]
  assert.deepEqual(sortProjects(list).map((p) => p.name), ['star', 'new', 'old'])
  const { current, archive } = partition(list)
  assert.deepEqual(current.map((p) => p.name), ['star', 'new']); assert.deepEqual(archive.map((p) => p.name), ['old'])
})

test('llms.txt follows the llmstxt.org shape and keeps the archive last', () => {
  const t = renderLlmsTxt(cfg, [proj('a', { llms_url: 'https://h.example/a/llms.txt' }), proj('old', { archived: true })])
  assert.match(t, /^# owner\n\n> About the owner\n/)
  assert.ok(t.includes('- [a](https://h.example/a/): About a Guide for agents: https://h.example/a/llms.txt'))
  assert.ok(t.indexOf('## Optional') < t.indexOf('- [old]'), 'archive listed under Optional')
  assert.ok(!/\n\n\n/.test(t))
})

test('robots: default allowed with per-repo exceptions, default denied with per-repo allows', () => {
  const projects = [proj('open'), proj('closed', { ai_train: false })]
  const r = renderRobots(cfg, projects)
  assert.match(r, /User-agent: GPTBot\nDisallow: \/closed\//); assert.ok(!r.includes('Disallow: /open/'))
  assert.ok(!r.includes('ai-train=no'), 'no claim about training at host level when the default is open')
  assert.match(r, /Sitemap: https:\/\/h\.example\/sitemap\.xml/)
  const strict = renderRobots({ ...cfg, ai_train_default: false }, [proj('open', { ai_train: true }), proj('other', { ai_train: false })])
  assert.match(strict, /User-agent: ClaudeBot\nDisallow: \/\nAllow: \/open\//); assert.match(strict, /ai-train=no/)
  const none = renderRobots(cfg, [proj('a')]); assert.ok(!none.includes('GPTBot'), 'no training rules needed when everything is allowed')
})

test('sitemaps: index lists the hub and each project sitemap on this host; XML is escaped', () => {
  const projects = [proj('a', { sitemap_url: 'https://h.example/a/sitemap.xml' }), proj('b'), proj('c & d', { site_url: 'https://h.example/c & d/' })]
  const idx = renderSitemapIndex(cfg, projects, '2026-11-30')
  assert.ok(idx.includes('https://h.example/sitemap-hub.xml') && idx.includes('https://h.example/a/sitemap.xml'))
  const hub = renderSitemapHub(cfg, projects, '2026-11-30')
  assert.ok(hub.includes('<loc>https://h.example/b/</loc>'), 'a project without sitemap gets its front page listed')
  assert.ok(!hub.includes('<loc>https://h.example/a/</loc>'), 'a project with its own sitemap is not duplicated')
  assert.ok(hub.includes('c &amp; d') && !hub.includes('c & d/'))
  const foreign = renderSitemapIndex(cfg, [proj('x', { sitemap_url: 'https://other.example/sitemap.xml' })], '2026-11-30')
  assert.ok(!foreign.includes('other.example'), 'only same-host sitemaps in the index')
})

test('catalog merge: union, deduplicated, always valid', () => {
  assert.deepEqual(mergeCatalogs([]), { specVersion: '1.0', entries: [] })
  assert.deepEqual(mergeCatalogs([{ entries: [] }, null, {}]), { specVersion: '1.0', entries: [] })
  const e = { identifier: 'urn:air:x:mcp:a', type: 't', url: 'u' }
  assert.equal(mergeCatalogs([{ entries: [e] }, { entries: [e, { identifier: 'urn:air:x:mcp:b', type: 't', url: 'v' }] }]).entries.length, 2)
})

test('page: escapes content, carries SEO tags and valid JSON-LD that cannot close the script', () => {
  const evil = proj('x', { description: '</script><b>"hi"</b>', topics: ['<t>'] })
  const html = renderIndexHtml(cfg, [evil, proj('old', { archived: true })], '2026-11-30')
  assert.ok(!html.includes('</script><b>')); assert.ok(html.includes('&lt;/script&gt;'))
  for (const needle of ['<link rel="canonical" href="https://h.example/">', 'name="description"', 'property="og:title"', 'rel="alternate" type="text/markdown"', '<details>', '<html lang="en">']) assert.ok(html.includes(needle), needle)
  const ld = JSON.parse(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/.exec(html)[1])
  assert.equal(ld['@graph'].length, 3); assert.equal(ld['@graph'][2].itemListElement.length, 2)
  assert.ok(!renderJsonLd(cfg, [evil]).includes('<'))
})

test('finish: strips inline markdown and cuts at a word boundary, never mid-word', () => {
  assert.equal(finish('Hosted on **GitHub Pages** and `npm`'), 'Hosted on GitHub Pages and npm')
  const long = 'word '.repeat(80).trim()
  const f = finish(long, 50)
  assert.ok(f.endsWith('...') && f.length <= 53 && !/wor\.\.\.$/.test(f), f)
  assert.ok(f.slice(0, -3).split(' ').every((w) => w === 'word'), 'only whole words kept')
  assert.equal(finish('short'), 'short')
})
