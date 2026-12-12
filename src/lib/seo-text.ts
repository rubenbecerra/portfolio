/** Shared SEO helpers. Imported by the React meta hook and by the static route build. */

export const SITE_URL = 'https://rubenbecerra.tech'
export const SITE_NAME = 'rubenbecerra.tech'

/** Absolute URL for a route path. The home page keeps its trailing slash. */
export function absoluteUrl(path: string): string {
  if (/^https?:\/\//.test(path)) return path
  if (path === '' || path === '/') return `${SITE_URL}/`
  return `${SITE_URL}${path.replace(/\/$/, '')}`
}

/**
 * Fits a description into a search/social snippet. A sentence that overruns the
 * limit by a few characters is kept whole; otherwise it cuts at a word boundary.
 */
export function clampDescription(text: string, max = 158): string {
  const flat = text.replace(/\s+/g, ' ').trim()
  if (flat.length <= max + 48) return flat

  const slice = flat.slice(0, max + 44)
  const sentence = Math.max(
    slice.lastIndexOf('. '),
    slice.lastIndexOf('! '),
    slice.lastIndexOf('? '),
  )
  if (sentence >= 90) return slice.slice(0, sentence + 1)

  const cut = flat.slice(0, max - 1)
  const lastSpace = cut.lastIndexOf(' ')
  const base = lastSpace > 60 ? cut.slice(0, lastSpace) : cut
  return `${base.replace(/[.,;:]$/, '')}…`
}
