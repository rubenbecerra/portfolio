import { profile } from '../content/profile'
import { useLanguage } from '../i18n/language'
import { LanguageToggle } from './LanguageToggle'
import { ThemeToggle } from './ThemeToggle'
import { navItems } from '../content/navigation'

export function Header() {
  const { language, t } = useLanguage()

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-canvas/80 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-[1200px] items-center justify-between gap-4 px-6 md:px-8">
        <a href="#top" className="text-[12px] tracking-[-0.01em] sm:text-[13px]">
          rubenbecerra<span className="text-accent">.tech</span>
        </a>

        <nav aria-label={t.labels.navigation} className="hidden items-center gap-6 md:flex lg:hidden">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[13px] text-muted transition-colors hover:text-ink"
            >
              {t.nav[item.key]}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5 text-[11.5px] sm:gap-4 sm:text-[13px]">
          <a
            href={profile.links.github}
            target="_blank"
            rel="noreferrer"
            className="text-muted transition-colors hover:text-ink"
          >
            GitHub
          </a>
          <a
            href={profile.links.linkedin}
            target="_blank"
            rel="noreferrer"
            className="text-muted transition-colors hover:text-ink"
          >
            LinkedIn
          </a>
          <a
            href={profile.cv[language]}
            download
            aria-label={t.actions.cv}
            className="text-muted transition-colors hover:text-ink"
          >
            CV
          </a>
          <span aria-hidden="true" className="hidden h-3.5 w-px bg-line sm:block" />
          <LanguageToggle />
          <ThemeToggle />
        </div>
      </div>
    </header>
  )
}
