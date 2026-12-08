import { formatMmk } from '@/shared/lib/currency'
import { cn } from '@/shared/lib/utils'
import type { MoneyString } from '@/shared/types/common.types'

interface MoneyDisplayProps {
  amount: MoneyString | number
  withCurrency?: boolean
  className?: string
}

export function MoneyDisplay({ amount, withCurrency = true, className }: MoneyDisplayProps) {
  return (
    <span className={cn('tabular-nums', className)}>{formatMmk(amount, { withCurrency })}</span>
  )
}
