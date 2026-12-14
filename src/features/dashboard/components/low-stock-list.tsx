import { useTranslation } from 'react-i18next'
import { Card } from '@/shared/components/ui/card'
import type { StockItem } from '../dashboard.types'

export function LowStockList({ items }: { items: StockItem[] }) {
  const { t } = useTranslation('dashboard')
  if (items.length === 0) return null
  return (
    <Card className="px-panel pt-panel pb-2 @4xl:px-5">
      <h2 className="type-subsection mb-2">{t('stock')}</h2>
      <ul className="divide-y divide-border-card">
        {items.slice(0, 5).map(({ product, variant, remaining }) => (
          <li
            key={product + variant}
            className="flex min-h-12 items-center justify-between gap-3 py-2"
          >
            <span className="wrap-anywhere">
              {product}
              {variant && <span className="type-secondary ml-2 inline-block">{variant}</span>}
            </span>
            <span className="shrink-0 text-sm font-semibold text-warning tabular-nums">
              {t('remaining', { count: remaining })}
            </span>
          </li>
        ))}
      </ul>
    </Card>
  )
}
