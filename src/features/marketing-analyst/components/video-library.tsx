import { useLayoutEffect, useRef } from 'react'
import { useSearchParams } from 'react-router'
import { Button } from '@/shared/components/ui/button'
import { videoRate } from '../utils/engagement'
import { EmptyState } from '@/shared/components/feedback/empty-state'
import type { AnalysisReport } from '../types/analysis.types'
import { useCopy, useReports } from '../hooks/use-analyst'
import { VideoReferenceCard } from './video-reference-card'

export function VideoLibrary({ report }: { report: AnalysisReport }) {
  const { library } = useReports()
  const { t, lang } = useCopy()
  const [params, setParams] = useSearchParams()
  // A second control can fire before the router finishes rendering the previous URL.
  const latest = useRef(params)
  useLayoutEffect(() => {
    latest.current = params
  }, [params])
  const get = (key: string) => params.get(key) || ''
  function update(key: string, value: string) {
    const next = new URLSearchParams(latest.current)
    if (value) next.set(key, value)
    else next.delete(key)
    latest.current = next
    setParams(next, { replace: true })
  }
  const videos = [...report.videos, ...report.references]
  const options = {
    format: [...new Map(videos.map(({ format }) => [format.en, format[lang]]))],
    creator: [...new Set(videos.map((v) => v.creator))].map((name) => [name, name]),
    engagement: [
      ['4', '≥ 4%'],
      ['6', '≥ 6%'],
    ],
    views: [
      ['5000', '≥ 5,000'],
      ['10000', '≥ 10,000'],
    ],
    sort: ['views', 'engagement', 'newest'].map((key) => [key, t(key)]),
  }
  function select(key: keyof typeof options) {
    return (
      <label
        className={
          key === 'sort'
            ? 'flex items-center gap-3 whitespace-nowrap text-sm'
            : 'min-w-0 max-w-full grow text-sm text-label'
        }
      >
        {t(key)}
        <select
          className={key === 'sort' ? 'field-control' : 'field-control mt-2 block text-text-body'}
          value={get(key)}
          onChange={(e) => update(key, e.target.value)}
        >
          <option value="">{t(key === 'sort' ? 'relevance' : 'any')}</option>
          {options[key].map(([id, title]) => (
            <option key={id} value={id}>
              {title}
            </option>
          ))}
        </select>
      </label>
    )
  }
  const visible = videos.filter(
    (v) =>
      (!get('creator') || get('creator') === v.creator) &&
      (!get('format') || get('format') === v.format.en) &&
      (!get('views') || (v.metrics.views ?? -1) >= Number(get('views'))) &&
      (!get('engagement') || (videoRate(v) ?? -1) >= Number(get('engagement'))) &&
      (!get('saved') || library.saved.some((s) => s.reportId === report.id && s.video.id === v.id)),
  )
  const sort = get('sort')
  if (sort === 'newest')
    visible.sort((a, b) => (b.publishedAt ?? '').localeCompare(a.publishedAt ?? ''))
  if (sort === 'views') visible.sort((a, b) => (b.metrics.views ?? -1) - (a.metrics.views ?? -1))
  if (sort === 'engagement') visible.sort((a, b) => (videoRate(b) ?? -1) - (videoRate(a) ?? -1))
  const advancedCount = ['format', 'creator', 'views', 'engagement'].filter(get).length
  const filtered = advancedCount > 0 || !!get('saved')
  function reset() {
    const next = new URLSearchParams(latest.current)
    for (const key of ['format', 'creator', 'views', 'engagement', 'saved']) next.delete(key)
    latest.current = next
    setParams(next, { replace: true })
  }
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2">
        <div className="analyst-filters">
          <Button variant="secondary" aria-pressed={!filtered} onClick={reset}>
            {t('any')}
          </Button>
          <Button
            variant="secondary"
            title={t('engagement') + ' ≥ 6%'}
            aria-pressed={get('engagement') === '6'}
            onClick={() => update('engagement', get('engagement') === '6' ? '' : '6')}
          >
            {t('high')}
          </Button>
          <Button
            variant="secondary"
            aria-label={t('bookmarks')}
            aria-pressed={!!get('saved')}
            onClick={() => update('saved', get('saved') ? '' : '1')}
          >
            {t('savedShort')}
          </Button>
        </div>
        <div className="min-w-0 max-w-full sm:ml-auto">{select('sort')}</div>
      </div>
      {get('engagement') === '6' && (
        <p className="text-caption text-muted-text">
          {t('engagement')} ≥ 6% · {t('metricHelp')}
        </p>
      )}
      <details>
        <summary className="text-muted-text">
          {t('moreFilters')}
          {advancedCount > 0 && ' (' + advancedCount + ')'}
        </summary>
        <div className="mt-2 flex flex-wrap items-end gap-3">
          {select('format')}
          {select('creator')}
          {select('views')}
          {select('engagement')}
        </div>
      </details>

      {!visible.length && (
        <EmptyState
          title={t('empty')}
          action={
            filtered && (
              <Button variant="outline" onClick={reset}>
                {t('reset')}
              </Button>
            )
          }
        />
      )}
      {(['sample', 'user'] as const).map((group) => {
        const list = visible.filter((v) => (v.source === 'user') === (group === 'user'))
        return (
          list.length > 0 && (
            <section key={group} className="space-y-3">
              <h3 className="font-semibold">
                {t(group === 'user' ? 'source_user' : 'videos')} ({list.length})
              </h3>
              <div className="analyst-videos">
                {list.map((video) => (
                  <VideoReferenceCard key={video.id} video={video} reportId={report.id} />
                ))}
              </div>
            </section>
          )
        )
      })}
    </div>
  )
}
