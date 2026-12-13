import { Link } from 'react-router-dom'
import type { Project } from '../content/projects'
import { profile } from '../content/profile'
import { useLanguage } from '../i18n/language'

export function ProjectHero({ project, lede }: { project: Project; lede: string }) {
  const { t } = useLanguage()
  const primary = project.links[0]

  const statusLabel = {
    live: t.labels.live,
    'open-source': t.labels.openSource,
    private: t.labels.private,
  }[project.status]

  const demoHref = `mailto:${profile.email}?subject=${encodeURIComponent(
    `Demo access: ${project.title}`,
  )}`

  return (
    <>
      <div className="pt-8">
        <Link
          to="/#projects"
          className="font-mono text-[10.5px] text-faint transition-colors hover:text-ink"
        >
          ← {t.actions.backToProjects}
        </Link>
      </div>

      <header className="pt-8">
        <p className="tnum font-mono text-[10.5px] text-faint">
          <span className={project.status === 'live' ? 'text-live' : undefined}>
            {project.status === 'live' ? '● ' : ''}
            {statusLabel}
          </span>
          {' · '}
          {project.year}
        </p>

        <h1 className="mt-3 text-[clamp(30px,4.6vw,46px)] leading-[1.05] font-medium tracking-[-0.03em]">
          {project.title}
        </h1>

        <p className="mt-4 max-w-[70ch] text-[15px] leading-relaxed text-muted">{lede}</p>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          {primary && (
            <a
              href={primary.href}
              target="_blank"
              rel="noreferrer"
              className="rounded-full bg-accent px-5 py-2.5 text-[13px] font-medium text-canvas transition-colors hover:bg-accent/90"
            >
              {project.status === 'live' ? t.actions.openApp : t.actions.viewSource} ↗
            </a>
          )}
          {project.status === 'live' && (
            <a
              href={demoHref}
              className="rounded-full border border-line px-5 py-2.5 text-[13px] transition-colors hover:border-line-strong"
            >
              {t.actions.demoAccess}
            </a>
          )}
        </div>

        {project.status === 'live' && (
          <p className="mt-3 font-mono text-[10.5px] leading-relaxed text-faint">
            {t.labels.loginNote}
          </p>
        )}

        <ul className="mt-5 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-full border border-line px-2.5 py-1 font-mono text-[10.5px] leading-none text-faint"
            >
              {tag}
            </li>
          ))}
        </ul>
      </header>
    </>
  )
}
