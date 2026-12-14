import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { useTranslation } from 'react-i18next'
import { WorkspaceCard } from '@/shared/components/common/workspace-card'
import { formatWorkspaceDate } from '@/shared/lib/date'
import type { Language } from '@/shared/types/common.types'
import { metrics, type Metric, type Report } from '../types/performance.types'
import { Selector } from './selector'

interface Props {
  daily: NonNullable<Report['daily']>
  metric: Metric
  lang: Language
  onChange: (value: Metric) => void
}

export function PerformanceChart({ daily, metric, lang, onChange }: Props) {
  const { t } = useTranslation('performance')
  const points = [...daily]
    .sort((a, b) => Date.parse(a.date) - Date.parse(b.date))
    .map((day) => ({
      date: formatWorkspaceDate(day.date, lang, 'axis'),
      value: day[metric],
    }))
  const peak = points
    .filter((point) => point.value !== null)
    .sort((a, b) => Number(b.value) - Number(a.value))[0]
  return (
    <WorkspaceCard contentClassName="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="type-subsection font-bold">{t('trend')}</h2>
        <Selector label={t('metric')} value={metric} options={metrics} onChange={onChange} />
      </div>
      {peak ? (
        <>
          <div className="h-56 min-w-0 text-caption">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={points} margin={{ top: 10, right: 16, left: 0, bottom: 6 }}>
                <CartesianGrid vertical={false} stroke="var(--color-border-card)" />
                <XAxis
                  dataKey="date"
                  tickLine={false}
                  minTickGap={20}
                  tick={{ fill: 'var(--color-muted-text)' }}
                />
                <YAxis
                  width="auto"
                  axisLine={false}
                  tickLine={false}
                  allowDecimals={false}
                  tick={{ fill: 'var(--color-muted-text)' }}
                  tickFormatter={(v: number) => v.toLocaleString('en-US', { notation: 'compact' })}
                />
                <Tooltip isAnimationActive={false} />
                <Line
                  dataKey="value"
                  name={t(metric)}
                  stroke="var(--color-text-primary)"
                  strokeWidth={2}
                  dot={{ r: 2 }}
                  isAnimationActive={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <p className="type-secondary">
            {t('peak', {
              metric: t(metric),
              date: peak.date,
              value: peak.value?.toLocaleString('en-US'),
            })}
          </p>
        </>
      ) : (
        <p>{t('history')}</p>
      )}
    </WorkspaceCard>
  )
}
