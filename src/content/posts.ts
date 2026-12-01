import type { Localized } from '../i18n/types'

export type PostCopy = {
  title: string
  summary: string
}

export type Post = {
  slug: string
  date: string
  tags: string[]
  copy: Localized<PostCopy>
}

/** Empty until the first post exists; the page shows an honest empty state. */
export const posts: Post[] = []
