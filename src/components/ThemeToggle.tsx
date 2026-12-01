import { Moon, Sun } from 'lucide-react'
import { useLanguage } from '../i18n/language'
import { useTheme } from '../theme/theme'

export function ThemeToggle() {
  const { theme, toggle } = useTheme()
  const { t } = useLanguage()
  const label = theme === 'dark' ? t.labels.themeLight : t.labels.themeDark

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      title={label}
      className="p-1 text-muted transition-colors hover:text-ink"
    >
      {theme === 'dark' ? (
        <Sun size={16} strokeWidth={1.75} aria-hidden="true" />
      ) : (
        <Moon size={16} strokeWidth={1.75} aria-hidden="true" />
      )}
    </button>
  )
}
