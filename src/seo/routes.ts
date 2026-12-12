/**
 * Route metadata for the build. This entry is bundled on its own (see
 * `vite.seo.config.ts`) so the static generator can write one HTML file per
 * route without shipping React to Node. Keep it free of DOM and JSX imports.
 */
import { projectDocs } from '../content/docs'
import { projects } from '../content/projects'
import { en } from '../i18n/en'
import { clampDescription } from '../lib/seo-text'

export type StaticRoute = {
  path: string
  title: string
  description: string
  type: 'website' | 'article'
}

export function buildRoutes(): StaticRoute[] {
  const routes: StaticRoute[] = [
    { path: '/', title: en.meta.title, description: en.meta.description, type: 'website' },
  ]

  for (const project of projects) {
    const doc = projectDocs[project.slug]?.en

    routes.push({
      path: `/projects/${project.slug}`,
      title: `${project.title} — Rubén Becerra`,
      // The card summary leads with the strongest evidence (users, tests).
      description: project.copy.en.summary,
      type: 'article',
    })

    // A single-page project renders its only section inside the hub.
    if (doc && doc.pages.length > 1) {
      for (const page of doc.pages) {
        routes.push({
          path: `/projects/${project.slug}/${page.id}`,
          title: `${page.title} — ${project.title}`,
          description: page.lede,
          type: 'article',
        })
      }
    }
  }

  return routes.map((route) => ({
    ...route,
    description: clampDescription(route.description),
  }))
}

export { absoluteUrl, SITE_URL } from '../lib/seo-text'
