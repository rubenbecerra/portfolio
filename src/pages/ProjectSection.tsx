import { Link, useParams } from 'react-router-dom'
import { DocBlocks } from '../components/DocBlocks'
import { projectDocs } from '../content/docs'
import { projects } from '../content/projects'
import { useLanguage } from '../i18n/language'
import { usePageMeta } from '../lib/meta'
import { NotFound } from './NotFound'

export function ProjectSectionPage() {
  const { slug, pageId } = useParams<{ slug: string; pageId: string }>()
  const { language, t } = useLanguage()
  const project = projects.find((item) => item.slug === slug)
  const doc = slug ? projectDocs[slug]?.[language] : undefined
  const page = doc?.pages.find((item) => item.id === pageId)

  usePageMeta({
    title: project && page ? `${page.title} — ${project.title}` : t.meta.title,
    description: page ? page.lede : t.meta.description,
    path: `/projects/${slug ?? ''}/${pageId ?? ''}`,
    type: 'article',
    noindex: !project || !doc || !page,
  })

  if (!project || !doc || !page) {
    return <NotFound />
  }

  const index = doc.pages.findIndex((item) => item.id === page.id)
  const previous = doc.pages[(index - 1 + doc.pages.length) % doc.pages.length]
  const next = doc.pages[(index + 1) % doc.pages.length]

  return (
    <div className="mx-auto max-w-[1200px] px-6 md:px-8">
      <div className="pt-8">
        <Link
          to={`/projects/${project.slug}/`}
          className="font-mono text-[10.5px] text-faint transition-colors hover:text-ink"
        >
          ← {project.title}
        </Link>
      </div>

      <nav className="mt-6 flex gap-2 overflow-x-auto pb-1 lg:hidden">
        {doc.pages.map((item) => (
          <Link
            key={item.id}
            to={`/projects/${project.slug}/${item.id}/`}
            className={`shrink-0 rounded-full border px-3 py-1.5 text-[12px] transition-colors ${
              item.id === page.id
                ? 'border-accent/40 text-accent'
                : 'border-line text-muted hover:text-ink'
            }`}
          >
            {item.title}
          </Link>
        ))}
      </nav>

      <div className="grid gap-10 pt-8 pb-16 lg:grid-cols-[200px_1fr] lg:gap-14">
        <aside className="hidden lg:block">
          <div className="sticky top-20">
            <p className="font-mono text-[10px] text-faint">{t.labels.documentation}</p>
            <nav
              aria-label={t.labels.documentation}
              className="mt-3 flex flex-col gap-2 text-[12.5px]"
            >
              {doc.pages.map((item) => (
                <Link
                  key={item.id}
                  to={`/projects/${project.slug}/${item.id}/`}
                  className={`transition-colors ${
                    item.id === page.id ? 'text-accent' : 'text-muted hover:text-ink'
                  }`}
                >
                  {item.title}
                </Link>
              ))}
            </nav>
          </div>
        </aside>

        <article className="min-w-0 max-w-[820px]">
          <p className="font-mono text-[10.5px] text-faint">{project.title}</p>
          <h1 className="mt-2 text-[clamp(26px,4vw,38px)] leading-tight font-medium tracking-[-0.03em]">
            {page.title}
          </h1>
          <p className="mt-3 max-w-[70ch] text-[15px] leading-relaxed text-muted">{page.lede}</p>

          <div className="mt-10">
            <DocBlocks blocks={page.blocks} />
          </div>

          <nav className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6 text-[13px]">
            <Link
              to={`/projects/${project.slug}/${previous.id}/`}
              className="text-muted transition-colors hover:text-ink"
            >
              ← {previous.title}
            </Link>
            <Link
              to={`/projects/${project.slug}/${next.id}/`}
              className="text-muted transition-colors hover:text-ink"
            >
              {next.title} →
            </Link>
          </nav>
        </article>
      </div>
    </div>
  )
}
