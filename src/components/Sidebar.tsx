import { profile } from '../content/profile'
import { useLanguage } from '../i18n/language'
import { sidebarItems } from '../content/navigation'

export function Sidebar() {
  const { language, t } = useLanguage()
  const copy = profile.copy[language]

  return (
    <aside className="sticky top-14 hidden h-[calc(100dvh-3.5rem)] w-[176px] shrink-0 flex-col py-12 lg:flex">
      <nav aria-label={t.labels.navigation} className="flex flex-col gap-3.5 text-[13px]">
        {sidebarItems.map((item, index) => (
          <a
            key={item.href}
            href={item.href}
            className="flex items-baseline gap-2.5 text-muted transition-colors hover:text-ink"
          >
            <span className="tnum font-mono text-[10px] text-faint">
              {String(index + 1).padStart(2, '0')}
            </span>
            {t.nav[item.key]}
          </a>
        ))}
      </nav>

      <div className="mt-auto border-t border-line pt-4">
        <p className="flex items-center gap-2 text-[11.5px] text-muted">
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 shrink-0 rounded-full bg-live ring-[3px] ring-live/15"
          />
          {copy.location}
        </p>
        <p className="mt-2 text-[11.5px] leading-relaxed text-faint">{copy.availabilityShort}</p>
      </div>
    </aside>
  )
}
