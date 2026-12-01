import type { Dictionary } from '../i18n/types'
import { posts } from '../content/posts'

type NavItem = { href: string; key: keyof Dictionary['nav'] }

/** Writing only joins the nav once there is at least one post. */
export const navItems: NavItem[] = [
  { href: '/#projects', key: 'projects' },
  { href: '/#education', key: 'education' },
  ...(posts.length > 0 ? [{ href: '/#writing', key: 'writing' as const }] : []),
  { href: '/#contact', key: 'contact' },
]

export const sidebarItems: NavItem[] = [{ href: '/#top', key: 'intro' }, ...navItems]
