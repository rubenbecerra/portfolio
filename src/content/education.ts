import type { Localized } from '../i18n/types'

export type EducationCopy = {
  title: string
  institution: string
  period: string
  detail: string
}

export const education: Localized<EducationCopy[]> = {
  en: [
    {
      title: 'B.S. Chemical Industrial Engineering (STEM)',
      institution: 'University of Extremadura, Badajoz',
      period: '2022 — 2026',
      detail:
        'Final thesis awarded Matrícula de Honor: mathematical modeling, numerical optimization and systems analysis. Self-directed software engineering: Java, algorithms and data structures, relational databases, concurrency and distributed systems.',
    },
  ],
  es: [
    {
      title: 'Grado en Ingeniería Química Industrial (STEM)',
      institution: 'Universidad de Extremadura, Badajoz',
      period: '2022 — 2026',
      detail:
        'TFG con Matrícula de Honor: modelado matemático, optimización numérica y análisis de sistemas. Formación autodidacta en ingeniería de software: Java, algoritmos y estructuras de datos, bases de datos relacionales, concurrencia y sistemas distribuidos.',
    },
  ],
}
