import { Link } from 'react-router-dom'
import { useLanguage } from '../i18n/language'
import { usePageMeta } from '../lib/meta'

export function NotFound() {
  const { t } = useLanguage()

  usePageMeta({
    title: '404 — Rubén Becerra',
    description: t.notFound.body,
    path: '/',
    noindex: true,
  })

  return (
    <div className="mx-auto max-w-[1120px] px-6 py-24 md:px-8">
      <p className="font-mono text-[11px] text-accent">404</p>
      <h1 className="mt-3 text-[clamp(26px,4vw,38px)] font-medium tracking-[-0.03em]">
        {t.notFound.title}
      </h1>
      <p className="mt-3 max-w-[52ch] text-[14px] leading-relaxed text-muted">{t.notFound.body}</p>
      <Link
        to="/"
        className="mt-7 inline-flex rounded-full bg-accent px-5 py-2.5 text-[13px] font-medium text-canvas transition-colors hover:bg-accent/90"
      >
        {t.notFound.cta}
      </Link>
    </div>
  )
}
