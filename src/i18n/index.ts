import { en } from './en'
import { es } from './es'
import type { Dictionary, Language } from './types'

export const dictionaries: Record<Language, Dictionary> = { en, es }

export const languages: Language[] = ['en', 'es']

export type { Dictionary, Language }
export type { Localized } from './types'
