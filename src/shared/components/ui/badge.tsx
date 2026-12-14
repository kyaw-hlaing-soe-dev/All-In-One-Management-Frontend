import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/shared/lib/utils'

const badgeVariants = cva(
  'inline-flex items-center gap-1 rounded-ds-md border px-2 py-0.5 text-caption font-medium transition-colors',
  {
    variants: {
      variant: {
        neutral:
          'border-[var(--color-border-card)] bg-[var(--color-surface-shell)] text-[var(--color-label)]',
        brand: 'border-brand/35 bg-brand/10 text-brand',
        success: 'border-success/35 bg-success/10 text-success',
        warning: 'border-warning/35 bg-warning/10 text-warning',
        danger: 'border-danger/35 bg-danger/10 text-danger',
        info: 'border-info/35 bg-info/10 text-info',
        purple: 'border-purple/35 bg-purple/10 text-purple',
      },
    },
    defaultVariants: {
      variant: 'neutral',
    },
  },
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>, VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />
}

export { Badge, badgeVariants }
