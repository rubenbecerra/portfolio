import { Link } from 'react-router-dom'
import type { Project } from '../content/projects'
import { useLanguage } from '../i18n/language'
import { Chip } from './Chip'
import { Panel } from './Panel'

export function ProjectEntry({ project }: { project: Project }) {
  const { language, t } = useLanguage()
  const copy = project.copy[language]
  const link = project.links[0]

  const statusLabel = {
    live: t.labels.live,
    'open-source': t.labels.openSource,
    private: t.labels.private,
  }[project.status]

  return (
    <Panel>
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h3 className="text-[19px] font-medium tracking-[-0.02em]">
          <Link
            to={`/projects/${project.slug}`}
            className="text-ink transition-colors hover:text-accent"
          >
            {project.title}
          </Link>
        </h3>
        <span className="tnum font-mono text-[10.5px] text-faint">
          <span className={project.status === 'live' ? 'text-live' : undefined}>
            {project.status === 'live' ? '● ' : ''}
            {statusLabel}
          </span>
          {' · '}
          {project.year}
        </span>
      </div>

      <p className="mt-2.5 max-w-[64ch] text-[14px] leading-relaxed text-muted">{copy.summary}</p>

      <ul className="mt-4 space-y-1.5">
        {copy.highlights.slice(0, 3).map((highlight) => (
          <li
            key={highlight}
            className="relative pl-4 text-[13.5px] leading-relaxed text-muted before:absolute before:top-[0.6em] before:left-0 before:h-px before:w-1.5 before:bg-accent"
          >
            {highlight}
          </li>
        ))}
      </ul>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        {project.tags.map((tag) => (
          <Chip key={tag}>{tag}</Chip>
        ))}

        <div className="ml-auto flex flex-wrap items-center gap-4">
          <Link
            to={`/projects/${project.slug}`}
            className="text-[12.5px] text-muted transition-colors hover:text-ink"
          >
            {t.actions.readCaseStudy} →
          </Link>
          {link && (
            <a
              href={link.href}
              target="_blank"
              rel="noreferrer"
              className="text-[12.5px] text-accent transition-colors hover:text-ink"
            >
              {project.status === 'live' ? t.actions.openApp : t.actions.viewSource} ↗
            </a>
          )}
        </div>
      </div>
    </Panel>
  )
}
