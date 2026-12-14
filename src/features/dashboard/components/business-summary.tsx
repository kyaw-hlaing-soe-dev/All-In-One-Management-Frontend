import { useTranslation } from 'react-i18next'
import { MoneyDisplay } from '@/shared/components/common/money-display'
import { Card } from '@/shared/components/ui/card'
import type { Summary } from '../dashboard.types'

export function BusinessSummary({ summary }: { summary: Summary }) {
  const { t } = useTranslation('dashboard')
  return (
    <div
      aria-live="polite"
      aria-atomic="true"
      className="grid grid-cols-2 gap-3 @xl:grid-cols-3 @xl:gap-panel"
    >
      {(['sales', 'orders', 'customers'] as const).map((key) => (
        <Card key={key} className="min-w-0 p-panel first:col-span-2 @xl:first:col-span-1 @4xl:p-5">
          <dl className="flex h-full flex-col justify-between gap-2">
            <dt className="type-secondary font-medium">{t(key)}</dt>
            <dd className="type-page tabular-nums wrap-anywhere @xl:text-lg @2xl:text-section @4xl:text-page">
              {key === 'sales' ? (
                <MoneyDisplay amount={summary.sales} />
              ) : (
                summary[key].toLocaleString('en-US')
              )}
            </dd>
          </dl>
        </Card>
      ))}
    </div>
  )
}
