import { AlertTriangle } from 'lucide-react'
import { Button } from '@/shared/components/ui/button'
import { cn } from '@/shared/lib/utils'

interface ErrorStateProps {
  title?: string
  description?: string
  retryLabel?: string
  onRetry?: () => void
  className?: string
}

export function ErrorState({
  title = 'Something went wrong',
  description = 'Please try again in a moment.',
  retryLabel = 'Try again',
  onRetry,
  className,
}: ErrorStateProps) {
  return (
    <div
      role="alert"
      className={cn(
        'flex min-h-44 flex-col items-center justify-center gap-2 rounded-ds-lg border border-danger/35 bg-danger/10 p-6 text-center',
        className,
      )}
    >
      <AlertTriangle className="h-6 w-6 text-[var(--color-danger)]" aria-hidden="true" />
      <h3 className="text-sm font-semibold text-[var(--color-text-body)]">{title}</h3>
      <p className="max-w-md text-sm text-[var(--color-label)]">{description}</p>
      {onRetry ? (
        <Button type="button" variant="outline" size="sm" onClick={onRetry} className="mt-2">
          {retryLabel}
        </Button>
      ) : null}
    </div>
  )
}
