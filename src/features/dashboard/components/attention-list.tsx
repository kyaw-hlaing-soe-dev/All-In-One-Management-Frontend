import { ClipboardCheck, Truck, Wallet } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Card } from '@/shared/components/ui/card'
import type { Task } from '../dashboard.types'

const icons = { confirm: ClipboardCheck, ship: Truck, payment: Wallet }

export function AttentionList({ tasks }: { tasks: Task[] }) {
  const { t } = useTranslation('dashboard')
  const pending = tasks.filter((task) => task.count > 0)
  return (
    <Card className="px-panel pt-panel pb-2 only:col-span-full @4xl:px-5">
      <h2 className="type-subsection mb-2">{t('attention')}</h2>
      {pending.length === 0 ? (
        <p className="type-secondary py-3">{t('clear')}</p>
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
    </Card>
  )
}
