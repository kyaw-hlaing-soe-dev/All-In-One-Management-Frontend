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
import { DEFAULT_TIMEZONE } from '@/shared/constants/app.constants'
import { formatYangonDate } from '@/shared/lib/date'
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
    <div className="border-b border-border-card bg-surface px-panel py-3 md:px-6">
      <div className="mx-auto grid max-w-6xl grid-cols-[1fr_auto] items-center gap-x-2 gap-y-2 @2xl:flex @2xl:gap-5">
        <div className="col-span-full flex items-center gap-3 [&>button]:size-control @2xl:mr-auto">
          {menuButton}
          <h1 className="type-section font-bold">{title}</h1>
        </div>
        <p className="type-secondary">{date}</p>
        <Select value={period} onValueChange={onPeriodChange}>
          <SelectTrigger
            aria-label={t('period')}
            className="w-auto border-border-card gap-3 font-medium"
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
    </div>
  )
}
