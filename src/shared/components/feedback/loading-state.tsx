import { Loader2 } from 'lucide-react'
import { cn } from '@/shared/lib/utils'

interface LoadingStateProps {
  label?: string
  className?: string
}

export function LoadingState({ label = 'Loading…', className }: LoadingStateProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        'flex min-h-40 flex-col items-center justify-center gap-2 rounded-ds-lg border border-[var(--color-border-card)] bg-[var(--color-surface)] p-6 text-sm text-[var(--color-muted-text)]',
        className,
      )}
    >
      <Loader2 className="h-5 w-5 animate-spin text-[var(--color-brand)]" aria-hidden="true" />
      <span>{label}</span>
    </div>
  )
}
