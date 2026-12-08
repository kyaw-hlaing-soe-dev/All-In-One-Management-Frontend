import type { ReactNode } from 'react'

export function PosLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-dvh bg-[var(--color-surface-subtle)] p-3 text-[var(--color-text-body)] md:p-4">
      {children}
    </div>
  )
}
