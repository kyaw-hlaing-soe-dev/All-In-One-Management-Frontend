import { useTranslation } from 'react-i18next'
import { MoneyDisplay } from '@/shared/components/common/money-display'
import { Card, CardContent } from '@/shared/components/ui/card'
import type { OrderOverviewMetrics } from '../types/order.types'

interface OrderOverviewCardsProps {
  overview: OrderOverviewMetrics
}

export function OrderOverviewCards({ overview }: OrderOverviewCardsProps) {
  const { t } = useTranslation('orders')

  const cards = [
    {
      key: 'total',
      label: t('overview.totalOrders'),
      value: <span className="tabular-nums">{overview.totalOrders}</span>,
    },
    {
      key: 'pending',
      label: t('overview.pendingOrders'),
      value: <span className="tabular-nums">{overview.pendingOrders}</span>,
    },
    {
      key: 'inProgress',
      label: t('overview.inProgressOrders'),
      value: <span className="tabular-nums">{overview.inProgressOrders}</span>,
    },
    {
      key: 'revenue',
      label: t('overview.revenue'),
      value: <MoneyDisplay amount={overview.revenue} />,
    },
  ]

  return (
    <section
      aria-label={t('overview.ariaLabel')}
      className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4"
    >
      {cards.map((card) => (
        <Card key={card.key} className="shadow-none">
          <CardContent className="p-4">
            <p className="text-xs font-medium text-[var(--color-muted-text)]">{card.label}</p>
            <p className="mt-1.5 text-xl font-semibold leading-tight text-[var(--color-text-body)]">
              {card.value}
            </p>
          </CardContent>
        </Card>
      ))}
    </section>
  )
}
