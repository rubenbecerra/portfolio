import { profile } from '../content/profile'

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-2 px-6 py-8 font-mono text-[11px] text-faint sm:flex-row sm:items-baseline sm:justify-between md:px-8">
        <p>
          © {new Date().getFullYear()} {profile.shortName}
        </p>
        <p>{profile.domain}</p>
      </div>
    </footer>
  )
}
