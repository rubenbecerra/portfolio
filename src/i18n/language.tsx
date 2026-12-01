import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { dictionaries } from './index'
import type { Dictionary, Language } from './types'

const STORAGE_KEY = 'portfolio.lang'

type LanguageContextValue = {
  language: Language
  setLanguage: (language: Language) => void
  toggle: () => void
  t: Dictionary
}

const LanguageContext = createContext<LanguageContextValue | null>(null)

/** Reads the saved preference once. Private mode can throw, so it is guarded. */
function readStoredLanguage(): Language {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    return stored === 'es' ? 'es' : 'en'
  } catch {
    return 'en'
  }
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(readStoredLanguage)

  useEffect(() => {
    document.documentElement.lang = language
    try {
      window.localStorage.setItem(STORAGE_KEY, language)
    } catch {
      // Storage can be unavailable; the toggle still works for this session.
    }
  }, [language])

  const setLanguage = useCallback((next: Language) => setLanguageState(next), [])
  const toggle = useCallback(
    () => setLanguageState((current) => (current === 'en' ? 'es' : 'en')),
    [],
  )

  const value = useMemo<LanguageContextValue>(
    () => ({ language, setLanguage, toggle, t: dictionaries[language] }),
    [language, setLanguage, toggle],
  )

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLanguage(): LanguageContextValue {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error('useLanguage() must be used inside <LanguageProvider>')
  }
  return context
}
