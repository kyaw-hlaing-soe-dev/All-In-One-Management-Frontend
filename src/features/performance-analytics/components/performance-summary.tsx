import { useTranslation } from 'react-i18next'
import { WorkspaceCard } from '@/shared/components/common/workspace-card'
import { metrics, type Report, type Video } from '../types/performance.types'

export function PerformanceSummary({ report }: { report: Report }) {
  const { t } = useTranslation('performance')
  return (
    <div className="grid grid-cols-2 gap-panel @xl:grid-cols-3">
      {metrics.slice(0, 3).map((key) => {
        const count = report.totals[key]
        const baseline = report.previous?.[key]
        const change =
          count !== null && baseline && baseline > 0 ? (count - baseline) / baseline : null
        return (
          <WorkspaceCard key={key} className="first:col-span-2 @xl:first:col-span-1">
            <dl>
              <dt className="type-secondary font-medium">{t(key)}</dt>
              <dd className="type-page mt-2 tabular-nums wrap-anywhere">
                {count?.toLocaleString('en-US') ?? '—'}
              </dd>
            </dl>
            {change !== null && (
              <p className="type-secondary mt-1">
                {t('change', {
                  value: change.toLocaleString('en-US', {
                    style: 'percent',
                    maximumFractionDigits: 1,
                    signDisplay: 'exceptZero',
                  }),
                })}
              </p>
            )}
          </WorkspaceCard>
        )
      })}
    </div>
  )
}

export function ContentComparison({ videos }: { videos: Video[] }) {
  const { t } = useTranslation('performance')
  const groups = new Map<string, { total: number; count: number }>()
  for (const video of videos) {
    if (!video.format || video.views === null) continue
    const group = groups.get(video.format) ?? { total: 0, count: 0 }
    group.total += video.views
    group.count++
    groups.set(video.format, group)
  }
  const ranked = Array.from(groups, ([format, { total, count }]) => ({
    format,
    count,
    average: total / count,
  })).sort((a, b) => b.average - a.average)
  if (ranked.length < 2) return null
  return (
    <WorkspaceCard>
      <h2 className="type-subsection mb-4 font-bold">{t('formats')}</h2>
      <ol className="space-y-4">
        {ranked.map(({ format, count, average }) => (
          <li key={format}>
            <div className="flex justify-between gap-3">
              <span>
                {format} <span className="type-secondary">· {t('formatCount', { count })}</span>
              </span>
              <strong className="tabular-nums">
                {Math.round(average).toLocaleString('en-US')}
              </strong>
            </div>
            <div className="mt-1 h-2 rounded-full bg-surface-shell">
              <div
                className="h-full rounded-full bg-text-secondary"
                style={{ width: (100 * average) / (ranked[0].average || 1) + '%' }}
              />
            </div>
          </li>
        ))}
      </ol>
    </WorkspaceCard>
  )
}
