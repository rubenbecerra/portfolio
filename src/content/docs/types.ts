export type DocBlock =
  | { kind: 'p'; text: string }
  | { kind: 'h'; text: string }
  | { kind: 'ul'; items: string[] }
  | { kind: 'table'; head: string[]; rows: string[][] }
  | { kind: 'code'; text: string; caption?: string }
  | { kind: 'cards'; items: { title: string; body: string; status?: 'soon' }[] }
  | { kind: 'image'; src: string; alt: string; caption?: string; narrow?: boolean }
  | { kind: 'note'; text: string }

export type DocPage = {
  id: string
  title: string
  lede: string
  blocks: DocBlock[]
}

export type ProjectDoc = {
  lede: string
  glance: { label: string; value: string }[]
  pages: DocPage[]
}
