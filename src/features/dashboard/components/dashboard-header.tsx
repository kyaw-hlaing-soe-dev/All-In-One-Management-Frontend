import { PageHeader } from '@/shared/components/common/page-header'
import { CalendarDays } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import type { ReactNode } from 'react'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/shared/components/ui/select'
import { formatWorkspaceDate } from '@/shared/lib/date'
import type { Language } from '@/shared/types/common.types'
import { periods, type Period } from '../dashboard.types'

interface HeaderProps {
  menuButton: ReactNode
  title: string
  lang: Language
  period: Period
  onPeriodChange: (period: Period) => void
}

export function DashboardHeader({ title, lang, menuButton, period, onPeriodChange }: HeaderProps) {
  const { t } = useTranslation('dashboard')
  const date = formatWorkspaceDate(new Date(), lang, 'full')
  return (
    <PageHeader
      menuButton={menuButton}
      title={title}
      actions={
        <>
          <p className="type-secondary">{date}</p>
          <Select value={period} onValueChange={onPeriodChange}>
            <SelectTrigger
              aria-label={t('period')}
              className="w-auto border-border-card gap-3 py-1.5 font-medium"
            >
              <CalendarDays aria-hidden size={16} />
              <SelectValue />
            </SelectTrigger>
            <SelectContent align="end" sideOffset={4}>
              {periods.map((key) => (
                <SelectItem key={key} value={key} className="min-h-control">
                  {t(key)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </>
      }
    />
  )
}
