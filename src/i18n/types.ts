export type Language = 'en' | 'es'

/** Same shape in every language. Components never branch on the language. */
export type Localized<T> = Record<Language, T>

export type Dictionary = {
  meta: {
    title: string
    description: string
  }
  nav: {
    intro: string
    projects: string
    education: string
    writing: string
    contact: string
  }
  actions: {
    email: string
    cv: string
    seeProjects: string
    openProject: string
    seeCode: string
    readCaseStudy: string
    openApp: string
    viewSource: string
    backToProjects: string
    demoAccess: string
  }
  labels: {
    language: string
    navigation: string
    skip: string
    live: string
    openSource: string
    private: string
    languages: string
    currently: string
    themeLight: string
    themeDark: string
    onThisPage: string
    comingSoon: string
    documentation: string
    loginNote: string
  }
  notFound: {
    title: string
    body: string
    cta: string
  }
  sections: {
    projects: string
    education: string
    writing: string
    contact: string
  }
  empty: {
    posts: string
  }
}
