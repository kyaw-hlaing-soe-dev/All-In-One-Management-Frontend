import type { ReactNode } from 'react'
import { Inbox } from 'lucide-react'
import { cn } from '@/shared/lib/utils'

interface EmptyStateProps {
  title: string
  description?: string
  action?: ReactNode
  className?: string
}

export function EmptyState({ title, description, action, className }: EmptyStateProps) {
  return (
    <div
      className={cn(
        'flex min-h-44 flex-col items-center justify-center gap-2 rounded-ds-lg border border-dashed border-[var(--color-border-card)] bg-[var(--color-surface)] p-6 text-center',
        className,
      )}
    >
      <Inbox className="h-6 w-6 text-[var(--color-muted-text)]" aria-hidden="true" />
      <h3 className="text-sm font-semibold text-[var(--color-text-body)]">{title}</h3>
      {description ? (
        <p className="max-w-md text-sm text-[var(--color-muted-text)]">{description}</p>
      ) : null}
      {action ? <div className="mt-2">{action}</div> : null}
    </div>
  )
}
