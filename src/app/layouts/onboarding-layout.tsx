import type { ReactNode } from 'react'

export function OnboardingLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-dvh items-center justify-center bg-[var(--color-surface-shell)] p-4">
      <div className="w-full max-w-xl">{children}</div>
    </div>
  )
}
