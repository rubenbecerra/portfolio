// Local emulation of Cloudflare Pages for previewing dist/ (headers, pretty URLs, 404).
import { createReadStream, existsSync, readFileSync, statSync } from 'node:fs'
import http from 'node:http'
import { extname, join, normalize } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('..', import.meta.url))
const dist = join(root, 'dist')
const port = Number(process.env.PORT || 4173)

const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.pdf': 'application/pdf',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml',
  '.json': 'application/json',
}

const rules = []
for (const block of readFileSync(join(dist, '_headers'), 'utf8').split(/\n\s*\n/)) {
  const lines = block.split('\n').map((line) => line.trim()).filter(Boolean)
  if (lines.length < 2) continue
  const headers = {}
  for (const line of lines.slice(1)) {
    const index = line.indexOf(':')
    headers[line.slice(0, index).trim()] = line.slice(index + 1).trim()
  }
  rules.push({ pattern: lines[0], headers })
}

const matches = (pattern, path) => {
  if (pattern.endsWith('/*')) return path.startsWith(pattern.slice(0, -1))
  return path === pattern
}

function fileFor(pathname) {
  const candidates = [
    normalize(join(dist, pathname)),
    normalize(join(dist, `${pathname}.html`)),
    normalize(join(dist, pathname, 'index.html')),
  ]
  for (const candidate of candidates) {
    if (!candidate.startsWith(dist)) continue
    if (existsSync(candidate) && statSync(candidate).isFile()) return candidate
  }
  return null
}

const server = http.createServer((request, response) => {
  const url = new URL(request.url, `http://localhost:${port}`)
  const requested = decodeURIComponent(url.pathname)

  // Cloudflare Pages redirects directory indexes to their trailing-slash URL.
  if (!requested.endsWith('/') && !extname(requested)) {
    const asIndex = normalize(join(dist, requested, 'index.html'))
    if (existsSync(asIndex)) {
      response.writeHead(308, { Location: `${requested}/${url.search}` })
      response.end()
      return
    }
  }

  const file = fileFor(requested)
  const notFound = file === null
  const path = notFound ? join(dist, '404.html') : file

  const headers = {}
  for (const rule of rules) {
    if (matches(rule.pattern, requested)) Object.assign(headers, rule.headers)
  }
  headers['Content-Type'] = types[extname(path)] ?? 'application/octet-stream'
  headers['Cache-Control'] = headers['Cache-Control'] ?? 'public, max-age=0, must-revalidate'

  response.writeHead(notFound ? 404 : 200, headers)
  createReadStream(path).pipe(response)
})

server.listen(port, () => console.log(`dist preview on http://localhost:${port}`))
