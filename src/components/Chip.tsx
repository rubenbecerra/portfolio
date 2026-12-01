import type { ReactNode } from 'react'

export function Chip({ children }: { children: ReactNode }) {
  return (
    <span className="rounded-full border border-line px-2.5 py-1 text-[11.5px] leading-none text-muted">
      {children}
    </span>
  )
}
