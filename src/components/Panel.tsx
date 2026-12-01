import type { ReactNode } from 'react'

export function Panel({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={`rounded-2xl border border-line bg-surface p-5 sm:p-7 ${className ?? ''}`}>
      {children}
    </div>
  )
}
