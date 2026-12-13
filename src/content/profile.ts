import type { Localized } from '../i18n/types'

export type ProfileCopy = {
  location: string
  availabilityLine: string
  availability: string
  definitionLead: string
  definitionRest: string
  chips: string[]
  languages: { name: string; level: string }[]
  currently: string
  contactHeading: string
  emailSubject: string
}

export const profile = {
  name: 'Rubén Becerra Cortés',
  shortName: 'Rubén Becerra',
  initials: 'RB',
  domain: 'rubenbecerra.tech',
  email: 'rubenbc04@gmail.com',
  cv: {
    en: '/cv/ruben-becerra-cv-en.pdf',
    es: '/cv/ruben-becerra-cv-es.pdf',
  },
  links: {
    github: 'https://github.com/rubenbecerra',
    linkedin: 'https://linkedin.com/in/ruben-becerra',
  },
  copy: {
    en: {
      location: 'Badajoz, Spain',
      availabilityLine: 'Open to backend roles · remote, hybrid or on-site · EU relocation',
      availability: 'Available from January 2027 · EU citizen · new grad 2026',
      definitionLead: 'Software engineer focused on Java backend and applied AI.',
      definitionRest:
        'I build REST services with Spring Boot, from schema and security to the tests and CI that keep them shippable. I also build LLM pipelines with structured output, evals and cost controls.',
      chips: [
        'Java 21',
        'Spring Boot',
        'Spring Security',
        'PostgreSQL',
        'Redis',
        'Docker',
        'GitHub Actions',
        'Cloudflare Tunnel',
        'React',
        'TypeScript',
        'LLM evals',
        'Gemini',
      ],
      languages: [
        { name: 'Spanish', level: 'native' },
        { name: 'English', level: 'C1' },
      ],
      currently: 'Building and running dontbemean.app',
      contactHeading: 'Hiring for a Java backend or applied AI role? I reply fast.',
      emailSubject: 'Java backend or applied AI role',
    },
    es: {
      location: 'Badajoz, España',
      availabilityLine: 'Abierto a puestos backend · remoto, híbrido o presencial · reubicación en la UE',
      availability: 'Disponible desde enero de 2027 · Ciudadano UE · recién graduado 2026',
      definitionLead: 'Ingeniero de software centrado en backend Java e IA aplicada.',
      definitionRest:
        'Construyo servicios REST con Spring Boot, desde el esquema y la seguridad hasta los tests y el CI que los mantienen desplegables. También construyo pipelines de LLM con salida estructurada, evals y control de coste.',
      chips: [
        'Java 21',
        'Spring Boot',
        'Spring Security',
        'PostgreSQL',
        'Redis',
        'Docker',
        'GitHub Actions',
        'Cloudflare Tunnel',
        'React',
        'TypeScript',
        'Evals de LLM',
        'Gemini',
      ],
      languages: [
        { name: 'Español', level: 'nativo' },
        { name: 'Inglés', level: 'C1' },
      ],
      currently: 'Construyendo y operando dontbemean.app',
      contactHeading: '¿Buscas un backend Java o un perfil de IA aplicada? Respondo rápido.',
      emailSubject: 'Puesto backend Java o IA aplicada',
    },
  } satisfies Localized<ProfileCopy>,
} as const

/** Mailto with an optional prefilled subject, so replies are easy to triage. */
export function mailtoHref(subject?: string): string {
  const base = `mailto:${profile.email}`
  return subject ? `${base}?subject=${encodeURIComponent(subject)}` : base
}
