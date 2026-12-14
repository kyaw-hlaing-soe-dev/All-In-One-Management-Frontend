import { CalendarDays } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Badge } from '@/shared/components/ui/badge'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/shared/components/ui/select'
import { formatYangonDate } from '@/shared/lib/date'
import type { Language } from '@/shared/types/common.types'
import { periods, type Period } from '../dashboard.types'

interface HeaderProps {
  title: string
  lang: Language
  period: Period
  onPeriodChange: (period: Period) => void
}

export function DashboardHeader({ title, lang, period, onPeriodChange }: HeaderProps) {
  const { t } = useTranslation('dashboard')
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <h1 className="type-page">{title}</h1>
          <Badge>{t('sample')}</Badge>
        </div>
        <p className="type-secondary mt-1 font-light">
          {formatYangonDate(new Date(), lang, { weekday: 'long', month: 'long' })}
        </p>
      </div>
      <Select value={period} onValueChange={onPeriodChange}>
        <SelectTrigger aria-label={t('period')} className="w-auto gap-3 font-medium">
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
    </div>
  )
}
