import { Chip } from '../components/Chip'
import { Panel } from '../components/Panel'
import { ProjectEntry } from '../components/ProjectEntry'
import { Sidebar } from '../components/Sidebar'
import { education } from '../content/education'
import { posts } from '../content/posts'
import { profile, mailtoHref } from '../content/profile'
import { projects } from '../content/projects'
import { useLanguage } from '../i18n/language'
import { usePageMeta } from '../lib/meta'

function SectionTitle({
  id,
  index,
  title,
  meta,
}: {
  id: string
  index: string
  title: string
  meta?: string
}) {
  return (
    <div className="flex items-baseline justify-between gap-4">
      <div className="flex items-baseline gap-2.5">
        <span className="tnum font-mono text-[10px] text-accent">{index}</span>
        <h2 id={`${id}-title`} className="text-[15px] font-medium">
          {title}
        </h2>
      </div>
      {meta && <span className="font-mono text-[10.5px] text-faint">{meta}</span>}
    </div>
  )
}

export function Home() {
  const { language, t } = useLanguage()
  const copy = profile.copy[language]
  const studies = education[language]

  usePageMeta({ title: t.meta.title, description: t.meta.description, path: '/' })

  return (
    <div className="mx-auto flex max-w-[1200px] gap-12 px-6 md:px-8">
      <Sidebar />

      <div className="min-w-0 flex-1 space-y-10 py-8 lg:py-12">
        <section aria-labelledby="hero-title">
          <Panel className="p-6 sm:p-8">
            <div className="grid grid-cols-[auto_1fr] items-center gap-x-4 gap-y-5 sm:items-start sm:gap-x-6">
              <img
                src="/me.jpg"
                alt={profile.name}
                width={480}
                height={480}
                className="h-16 w-16 shrink-0 rounded-full border border-line object-cover object-top sm:row-span-2 sm:h-24 sm:w-24 sm:self-start"
              />

              <h1
                id="hero-title"
                className="text-[clamp(24px,5vw,42px)] leading-[1.04] font-medium tracking-[-0.03em]"
              >
                {profile.name}
              </h1>

              <div className="col-span-2 min-w-0 sm:col-span-1 sm:col-start-2">
                <p className="max-w-[64ch] text-[14.5px] leading-relaxed text-muted sm:text-[15px]">
                  <span className="font-medium text-ink">{copy.definitionLead}</span>{' '}
                  {copy.definitionRest}
                </p>

                <p className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[10.5px] leading-relaxed text-faint">
                  <span className="inline-flex items-center gap-1.5">
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 shrink-0 rounded-full bg-live ring-[3px] ring-live/15"
                    />
                    {copy.location}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{copy.availabilityLine}</span>
                </p>
                <p className="mt-1 font-mono text-[10.5px] leading-relaxed text-muted">
                  {copy.availability}
                </p>
                <p className="mt-1 font-mono text-[10.5px] text-faint">
                  {t.labels.currently} — {copy.currently}
                </p>

                <ul className="mt-5 flex flex-wrap gap-2">
                  {copy.chips.map((chip) => (
                    <li key={chip}>
                      <Chip>{chip}</Chip>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <a
                    href="#projects"
                    className="rounded-full bg-accent px-5 py-2.5 text-[13px] font-medium text-canvas transition-colors hover:bg-accent/90"
                  >
                    {t.actions.seeProjects}
                  </a>
                  <a
                    href={mailtoHref(copy.emailSubject)}
                    className="rounded-full border border-line px-5 py-2.5 text-[13px] transition-colors hover:border-line-strong"
                  >
                    {t.actions.email}
                  </a>
                  <a
                    href={profile.cv[language]}
                    download
                    className="px-1 py-2.5 text-[13px] text-muted transition-colors hover:text-ink"
                  >
                    {t.actions.cv}
                  </a>
                </div>
              </div>
            </div>
          </Panel>
        </section>

        <section id="projects" aria-labelledby="projects-title" className="space-y-4">
          <SectionTitle
            id="projects"
            index="02"
            title={t.sections.projects}
            meta={String(projects.length).padStart(2, '0')}
          />
          {projects.map((project) => (
            <ProjectEntry key={project.slug} project={project} />
          ))}
        </section>

        <section id="education" aria-labelledby="education-title" className="space-y-4">
          <SectionTitle id="education" index="03" title={t.sections.education} />
          <Panel>
            <div className="grid gap-6 md:grid-cols-[1.4fr_1fr] md:gap-8">
              <div>
                {studies.map((item) => (
                  <article key={item.title}>
                    <h3 className="text-[16px] font-medium">{item.title}</h3>
                    <p className="mt-1 text-[13px] text-muted">
                      {item.institution} · <span className="tnum">{item.period}</span>
                    </p>
                    <p className="mt-3 text-[13px] leading-relaxed text-faint">{item.detail}</p>
                  </article>
                ))}
              </div>

              <aside className="border-t border-line pt-4 md:border-t-0 md:border-l md:pt-0 md:pl-6">
                <dl className="m-0">
                  <dt className="font-mono text-[10.5px] text-faint">{t.labels.languages}</dt>
                  {copy.languages.map((item) => (
                    <dd key={item.name} className="mt-1 text-[13px] text-muted">
                      {item.name} — {item.level}
                    </dd>
                  ))}
                </dl>
              </aside>
            </div>
          </Panel>
        </section>

        {posts.length > 0 && (
          <section id="writing" aria-labelledby="writing-title" className="space-y-4">
            <SectionTitle id="writing" index="04" title={t.sections.writing} />
            <Panel>
              <ul>
                {posts.map((post) => (
                  <li key={post.slug} className="border-b border-line-soft py-5 last:border-b-0">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                      <h3 className="text-[15px] font-medium">{post.copy[language].title}</h3>
                      <p className="tnum font-mono text-[10.5px] text-faint">{post.date}</p>
                    </div>
                    <p className="mt-1 max-w-[60ch] text-[13.5px] text-muted">
                      {post.copy[language].summary}
                    </p>
                  </li>
                ))}
              </ul>
            </Panel>
          </section>
        )}

        <section id="contact" aria-labelledby="contact-title" className="space-y-4">
          <SectionTitle
            id="contact"
            index={posts.length > 0 ? '05' : '04'}
            title={t.sections.contact}
          />
          <Panel className="p-6 sm:p-8">
            <h2 className="max-w-[26ch] text-[clamp(23px,3.4vw,32px)] leading-tight font-medium tracking-[-0.03em]">
              {copy.contactHeading}
            </h2>
            <p className="mt-2 font-mono text-[10.5px] text-faint">{copy.availability}</p>
            <a
              href={mailtoHref(copy.emailSubject)}
              className="mt-5 inline-flex rounded-full bg-accent px-5 py-2.5 text-[13px] font-medium text-canvas transition-colors hover:bg-accent/90"
            >
              {profile.email}
            </a>
            <div className="mt-4 flex flex-wrap gap-5 text-[13px] text-muted">
              <a
                href={profile.links.github}
                target="_blank"
                rel="noreferrer"
                className="transition-colors hover:text-ink"
              >
                GitHub
              </a>
              <a
                href={profile.links.linkedin}
                target="_blank"
                rel="noreferrer"
                className="transition-colors hover:text-ink"
              >
                LinkedIn
              </a>
              <a href={profile.cv[language]} download className="transition-colors hover:text-ink">
                {t.actions.cv}
              </a>
            </div>
          </Panel>
        </section>
      </div>
    </div>
  )
}
