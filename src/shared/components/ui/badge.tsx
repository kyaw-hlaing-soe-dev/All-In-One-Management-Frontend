import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/shared/lib/utils'

const badgeVariants = cva(
  'inline-flex items-center gap-1 rounded-ds-md border px-2 py-0.5 text-xs font-semibold transition-colors',
  {
    variants: {
      variant: {
        neutral:
          'border-[var(--color-border-card)] bg-[var(--color-surface-shell)] text-[var(--color-label)]',
        brand: 'border-[#bfdbfe] bg-[var(--color-brand-soft)] text-[var(--color-brand-hover)]',
        success: 'border-[#bbf7d0] bg-[#ecfdf3] text-[var(--color-success)]',
        warning: 'border-[#fde68a] bg-[#fffbeb] text-[#b45309]',
        danger: 'border-[#fecaca] bg-[#fef2f2] text-[var(--color-danger)]',
        info: 'border-[#a5f3fc] bg-[#ecfeff] text-[#0e7490]',
        purple: 'border-[#ddd6fe] bg-[#f5f3ff] text-[#6d28d9]',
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
