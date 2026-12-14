import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/shared/lib/utils'

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-normal [overflow-wrap:anywhere] leading-[var(--control-leading)] rounded-ds-md text-sm font-medium transition-colors disabled:pointer-events-none disabled:bg-surface-shell disabled:text-disabled disabled:border-border-card [&_svg]:pointer-events-none [&_svg]:shrink-0',
  {
    variants: {
      variant: {
        default: 'bg-[var(--color-brand)] text-on-brand hover:bg-[var(--color-brand-hover)]',
        destructive: 'bg-[var(--color-danger)] text-on-brand enabled:hover:brightness-90',
        outline:
          'border border-[var(--color-border-control)] bg-[var(--color-surface)] text-[var(--color-text-body)] hover:bg-[var(--color-row-hover)]',
        secondary:
          'bg-[var(--color-surface-shell)] text-[var(--color-text-body)] hover:bg-[var(--color-row-hover)]',
        ghost: 'text-[var(--color-text-body)] hover:bg-[var(--color-row-hover)]',
        link: 'text-[var(--color-brand)] underline underline-offset-4 hover:text-brand-hover',
      },
      size: {
        default: 'min-h-control px-4 py-2',
        sm: 'min-h-9 px-3 py-1.5',
        lg: 'min-h-12 px-6 py-2 font-semibold',
        icon: 'size-control p-2',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button'
    return (
      <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />
    )
  },
)
Button.displayName = 'Button'

export { Button, buttonVariants }
