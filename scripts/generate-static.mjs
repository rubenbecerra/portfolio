/**
 * Writes one HTML file per route after `vite build`, with the title,
 * description, canonical and social tags for that route already in the markup.
 *
 * Why: the site is a client-rendered SPA. Crawlers that execute JavaScript see
 * the right head, but link unfurlers (LinkedIn, Slack, WhatsApp) and classic
 * crawlers do not. Generating static entry files also lets Cloudflare Pages
 * serve a real 404 instead of rewriting every unknown path to index.html.
 */
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = fileURLToPath(new URL('..', import.meta.url))
const dist = join(root, 'dist')
const template = await readFile(join(dist, 'index.html'), 'utf8')

const { buildRoutes, SITE_URL } = await import(
  pathToFileURL(join(root, '.seo', 'routes.mjs')).href
)

const SEO_BLOCK = /<!-- seo:start -->[\s\S]*?<!-- seo:end -->/
if (!SEO_BLOCK.test(template)) {
  throw new Error('index.html is missing the <!-- seo:start --> / <!-- seo:end --> block')
}

const escape = (value) =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')

const IMAGE = `${SITE_URL}/og.jpg`
const IMAGE_ALT = 'Rubén Becerra Cortés, Java Backend & AI Engineer'

function canonicalFor(path) {
  return path === '/' ? `${SITE_URL}/` : `${SITE_URL}${path}`
}

function seoBlock({ title, description, canonical, type = 'website', noindex = false }) {
  const tags = [
    `<title>${escape(title)}</title>`,
    `<meta name="description" content="${escape(description)}" />`,
    `<meta name="robots" content="${noindex ? 'noindex, follow' : 'index, follow'}" />`,
    canonical ? `<link rel="canonical" href="${escape(canonical)}" />` : null,
    '',
    `<meta property="og:type" content="${type}" />`,
    canonical ? `<meta property="og:url" content="${escape(canonical)}" />` : null,
    `<meta property="og:title" content="${escape(title)}" />`,
    `<meta property="og:description" content="${escape(description)}" />`,
    `<meta property="og:image" content="${IMAGE}" />`,
    `<meta property="og:image:width" content="1200" />`,
    '<meta property="og:image:height" content="630" />',
    `<meta property="og:image:alt" content="${escape(IMAGE_ALT)}" />`,
    '<meta property="og:site_name" content="rubenbecerra.tech" />',
    '<meta property="og:locale" content="en_US" />',
    '<meta property="og:locale:alternate" content="es_ES" />',
    '',
    '<meta name="twitter:card" content="summary_large_image" />',
    `<meta name="twitter:title" content="${escape(title)}" />`,
    `<meta name="twitter:description" content="${escape(description)}" />`,
    `<meta name="twitter:image" content="${IMAGE}" />`,
  ].filter((tag) => tag !== null)

  return `<!-- seo:start -->\n${tags.map((tag) => (tag ? `    ${tag}` : '')).join('\n')}\n    <!-- seo:end -->`
}

function htmlFor(route) {
  return template.replace(SEO_BLOCK, seoBlock(route))
}

const routes = buildRoutes()
const paths = new Set()

for (const route of routes) {
  const canonical = canonicalFor(route.path)
  const html = htmlFor({ ...route, canonical })
  const file =
    route.path === '/' ? join(dist, 'index.html') : join(dist, route.path, 'index.html')

  await mkdir(dirname(file), { recursive: true })
  await writeFile(file, html, 'utf8')
  paths.add(route.path)
}

// Cloudflare Pages serves this file with a real 404 status.
const notFound = htmlFor({
  title: '404 — Rubén Becerra',
  description: 'That page does not exist, or the project is not published.',
  canonical: null,
  noindex: true,
})
await writeFile(join(dist, '404.html'), notFound, 'utf8')

// The sitemap is the public contract; fail loudly if a listed URL has no file.
const sitemap = await readFile(join(dist, 'sitemap.xml'), 'utf8')
const listed = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)]
  .map((match) => new URL(match[1]).pathname)
  .map((path) => (path === '/' ? '/' : path.replace(/\/$/, '')))

const missing = listed.filter((path) => !paths.has(path))
if (missing.length > 0) {
  throw new Error(`sitemap.xml lists routes with no static page: ${missing.join(', ')}`)
}

const extra = [...paths].filter((path) => !listed.includes(path))
if (extra.length > 0) {
  console.warn(`Route(s) generated but absent from sitemap.xml: ${extra.join(', ')}`)
}

console.log(`Static pages: ${routes.length} routes + 404.html (sitemap matches)`)
