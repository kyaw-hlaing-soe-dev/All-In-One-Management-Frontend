import type { ComponentProps, ReactNode } from 'react'
import { Card } from '@/shared/components/ui/card'
import { cn } from '@/shared/lib/utils'

interface WorkspaceCardProps extends ComponentProps<typeof Card> {
  footer?: ReactNode
  contentClassName?: string
}

export function WorkspaceCard({
  children,
  footer,
  contentClassName,
  ...props
}: WorkspaceCardProps) {
  return (
    <Card {...props}>
      <div className={cn('p-panel sm:p-5', contentClassName)}>{children}</div>
      {footer && <div className="border-t border-border-card px-panel sm:px-5">{footer}</div>}
    </Card>
  )
}
