import { useTranslation } from 'react-i18next'
import { MoneyDisplay } from '@/shared/components/common/money-display'
import { StatCard } from '@/shared/components/common/stat-card'
import type { OrderOverviewMetrics } from '../types/order.types'

interface OrderOverviewCardsProps {
  overview?: OrderOverviewMetrics
}

export function OrderOverviewCards({ overview }: OrderOverviewCardsProps) {
  const { t } = useTranslation('orders')

  return (
    <section
      aria-label={t('overview.ariaLabel')}
      className="grid grid-cols-2 gap-3 @4xl:grid-cols-4 @4xl:gap-panel"
    >
      <StatCard label={t('overview.totalOrders')} value={overview?.totalOrders} />
      <StatCard label={t('overview.pendingOrders')} value={overview?.pendingOrders} />
      <StatCard label={t('overview.inProgressOrders')} value={overview?.inProgressOrders} />
      <StatCard
        label={t('overview.revenue')}
        value={overview && <MoneyDisplay amount={overview.revenue} />}
      />
    </section>
  )
}
