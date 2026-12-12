import { Link, useParams } from 'react-router-dom'
import { DocBlocks } from '../components/DocBlocks'
import { Glance } from '../components/Glance'
import { ProjectHero } from '../components/ProjectHero'
import { projectDocs } from '../content/docs'
import { projects } from '../content/projects'
import { useLanguage } from '../i18n/language'
import { usePageMeta } from '../lib/meta'
import { NotFound } from './NotFound'

export function ProjectPage() {
  const { slug } = useParams<{ slug: string }>()
  const { language, t } = useLanguage()
  const project = projects.find((item) => item.slug === slug)
  const doc = slug ? projectDocs[slug]?.[language] : undefined

  usePageMeta({
    title: project ? `${project.title} — Rubén Becerra` : t.meta.title,
    description: project ? project.copy[language].summary : t.meta.description,
    path: `/projects/${slug ?? ''}`,
    type: 'article',
    noindex: !project || !doc,
  })

  if (!project || !doc) {
    return <NotFound />
  }

  const single = doc.pages.length === 1
  const index = projects.findIndex((item) => item.slug === project.slug)
  const previous = projects[(index - 1 + projects.length) % projects.length]
  const next = projects[(index + 1) % projects.length]

  return (
    <div className="mx-auto max-w-[1200px] px-6 md:px-8">
      <ProjectHero project={project} lede={doc.lede} />

      <div className="pt-2">
        <Glance items={doc.glance} />
      </div>

      {single ? (
        <article className="mt-10 max-w-[820px] pb-16">
          <DocBlocks blocks={doc.pages[0].blocks} />
        </article>
      ) : (
        <section className="mt-12 pb-16">
          <h2 className="font-mono text-[10.5px] text-faint">{t.labels.documentation}</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {doc.pages.map((page) => (
              <Link
                key={page.id}
                to={`/projects/${project.slug}/${page.id}/`}
                className="group rounded-xl border border-line bg-surface p-5 transition-colors hover:border-line-strong"
              >
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="text-[15px] font-medium">{page.title}</h3>
                  <span className="text-[13px] text-faint transition-colors group-hover:text-accent">
                    →
                  </span>
                </div>
                <p className="mt-2 text-[13px] leading-relaxed text-muted">{page.lede}</p>
              </Link>
            ))}
          </div>
        </section>
      )}

      <nav className="flex flex-wrap items-center justify-between gap-4 border-t border-line pb-16 pt-6 text-[13px]">
        <Link
          to={`/projects/${previous.slug}/`}
          className="text-muted transition-colors hover:text-ink"
        >
          ← {previous.title}
        </Link>
        <Link to={`/projects/${next.slug}/`} className="text-muted transition-colors hover:text-ink">
          {next.title} →
        </Link>
      </nav>
    </div>
  )
}
