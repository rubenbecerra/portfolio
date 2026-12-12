import { useEffect } from 'react'
import { absoluteUrl, clampDescription, SITE_URL } from './seo-text'

export { SITE_NAME, SITE_URL } from './seo-text'

const DEFAULT_IMAGE = '/og.jpg'

export type PageMeta = {
  /** Full document title. */
  title: string
  /** Used for the description, og:description and twitter:description. */
  description: string
  /** Route path, without the origin. */
  path: string
  /** Root-relative or absolute social image. */
  image?: string
  type?: 'website' | 'article'
  noindex?: boolean
}

/** Updates one meta tag, creating it when the built HTML does not have it yet. */
function setMeta(attribute: 'name' | 'property', key: string, content: string) {
  let element = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`)
  if (!element) {
    element = document.createElement('meta')
    element.setAttribute(attribute, key)
    document.head.append(element)
  }
  element.setAttribute('content', content)
}

function setCanonical(href: string) {
  let element = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
  if (!element) {
    element = document.createElement('link')
    element.setAttribute('rel', 'canonical')
    document.head.append(element)
  }
  element.setAttribute('href', href)
}

/**
 * Keeps title, description, canonical and social tags in sync with the route.
 * The build also writes these tags into each route's HTML for crawlers that do
 * not run JavaScript; this hook covers client-side navigation and the ES copy.
 */
export function usePageMeta({
  title,
  description,
  path,
  image = DEFAULT_IMAGE,
  type = 'website',
  noindex = false,
}: PageMeta) {
  useEffect(() => {
    const url = absoluteUrl(path)
    const summary = clampDescription(description)
    const socialImage = /^https?:\/\//.test(image) ? image : `${SITE_URL}${image}`

    document.title = title
    setMeta('name', 'description', summary)
    setMeta('name', 'robots', noindex ? 'noindex, follow' : 'index, follow')
    setCanonical(url)
    setMeta('property', 'og:type', type)
    setMeta('property', 'og:url', url)
    setMeta('property', 'og:title', title)
    setMeta('property', 'og:description', summary)
    setMeta('property', 'og:image', socialImage)
    setMeta('name', 'twitter:card', 'summary_large_image')
    setMeta('name', 'twitter:title', title)
    setMeta('name', 'twitter:description', summary)
    setMeta('name', 'twitter:image', socialImage)
  }, [title, description, path, image, type, noindex])
}
