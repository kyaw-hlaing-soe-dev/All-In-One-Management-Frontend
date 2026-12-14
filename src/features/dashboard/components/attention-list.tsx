import { ClipboardCheck, ListChecks, Truck, Wallet } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import type { Task } from '../dashboard.types'
import { DashboardCard } from './dashboard-card'

const icons = { confirm: ClipboardCheck, ship: Truck, payment: Wallet }

export function AttentionList({ tasks }: { tasks?: Task[] }) {
  const { t } = useTranslation('dashboard')
  const pending = tasks?.filter((task) => task.count > 0)
  return (
    <DashboardCard title={t('attention')} icon={ListChecks}>
      {!pending?.length ? (
        <p className="type-secondary">{t(pending ? 'clear' : 'pendingHint')}</p>
      ) : (
        <ul className="divide-y divide-border-card">
          {pending.map(({ key, count }) => {
            const Icon = icons[key]
            return (
              <li key={key} className="flex min-h-12 items-center gap-3 py-2">
                <Icon size={18} aria-hidden className="shrink-0 text-muted-text" />
                <span>{t(key)}</span>
                <strong className="ml-auto tabular-nums">{count}</strong>
              </li>
            )
          })}
        </ul>
      )}
    </DashboardCard>
  )
}
