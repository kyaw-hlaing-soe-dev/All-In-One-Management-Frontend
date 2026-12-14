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
import { DEFAULT_TIMEZONE } from '@/shared/constants/app.constants'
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
  const today = new Date()
  // Some browser builds fall back to English for my-MM.
  const date =
    lang === 'my' && !Intl.DateTimeFormat.supportedLocalesOf('my-MM').length
      ? new Intl.DateTimeFormat('en-GB', {
          timeZone: DEFAULT_TIMEZONE,
          numberingSystem: 'mymr',
        }).format(today)
      : formatYangonDate(today, lang, { weekday: 'long', month: 'long' })
  return (
    <div className="grid grid-cols-[1fr_auto] items-center gap-x-2 gap-y-1">
      <div className="col-span-full @xl:col-span-1 flex flex-wrap items-center gap-x-3 gap-y-1">
        <h1 className="type-page">{title}</h1>
        <Badge>{t('sample')}</Badge>
      </div>
      <p className="type-secondary mt-1 font-light">{date}</p>
      <Select value={period} onValueChange={onPeriodChange}>
        <SelectTrigger
          aria-label={t('period')}
          className="@xl:col-start-2 @xl:row-start-1 @xl:row-span-2 w-auto gap-3 font-medium"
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
    </div>
  )
}
