import { useLanguage } from '../i18n/language'
import type { Language } from '../i18n/types'

const options: { value: Language; short: string; name: string }[] = [
  { value: 'en', short: 'EN', name: 'English' },
  { value: 'es', short: 'ES', name: 'Español' },
]

export function LanguageToggle() {
  const { language, setLanguage, t } = useLanguage()

  return (
    <div role="group" aria-label={t.labels.language} className="flex items-center font-mono text-[11px]">
      {options.map((option, index) => (
        <span key={option.value} className="flex items-center">
          {index > 0 && (
            <span aria-hidden="true" className="px-1 text-line-strong">
              /
            </span>
          )}
          <button
            type="button"
            lang={option.value}
            aria-pressed={language === option.value}
            onClick={() => setLanguage(option.value)}
            className="px-1 py-1 text-faint transition-colors hover:text-ink aria-pressed:text-ink"
          >
            <span className="sr-only">{option.name}</span>
            <span aria-hidden="true">{option.short}</span>
          </button>
        </span>
      ))}
    </div>
  )
}
