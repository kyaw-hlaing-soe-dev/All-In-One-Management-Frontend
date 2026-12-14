import type { ReactNode } from 'react'
import { formatYangonDate } from '@/shared/lib/date'
import { Link } from 'react-router'
import { ArrowUpRight } from 'lucide-react'
import { useCopy, useReports } from '../hooks/use-analyst'
import { ReportHistory, SavedVideos } from '../components/report-history'
import { VideoDetail } from '../components/video-detail'
import { VideoPoster } from '../components/video-preview'
import type { AnalysisReport } from '../types/analysis.types'

export function AnalystHome({ children, sample }: { children: ReactNode; sample: AnalysisReport }) {
  const { t, lang } = useCopy()
  const { library } = useReports()
  const latest = library.reports[0]
  const preview = latest ?? sample
  const ids = new Set(preview.recommendations.map(({ evidence }) => evidence[0]))
  const clips = [...ids]
    .flatMap((id) => preview.videos.filter((video) => video.id === id))
    .slice(0, 3)
  const previews = clips.length > 0 && (
    <div className="flex gap-2">
      {clips.map((video) => (
        <VideoDetail key={video.id} video={video} reportId={preview.id}>
          <button
            type="button"
            className="w-12 shrink-0 sm:w-14 rounded-ds-md text-left hover:underline"
            title={video.title[lang]}
            aria-label={t('source_' + video.source) + ' · ' + video.title[lang]}
          >
            <VideoPoster video={video} width="w-full" />
          </button>
        </VideoDetail>
      ))}
    </div>
  )
  return (
    <div className="mx-auto max-w-2xl space-y-8 sm:pt-4">
      <section className="space-y-6">
        <header className="space-y-2">
          <h2 className="type-section">{t('heading')}</h2>
          <p className="type-secondary">{t('intro')}</p>
        </header>
        {children}
      </section>
      {latest ? (
        <section className="border-t pt-6">
          <ReportHistory compact />
          {previews && (
            <details>
              <summary>
                {t('latest')} · {t('videosShort')}
              </summary>
              {previews}
            </details>
          )}
        </section>
      ) : (
        <section className="space-y-3 border-t pt-6">
          <h3 className="type-subsection">{t('sample')}</h3>
          <div className="flex flex-wrap items-center gap-4">
            {previews}
            <Link
              className="group min-w-0 flex-1 basis-56 space-y-1 rounded-ds-sm"
              aria-label={[t('sample'), preview.title, t('open')].join(' · ')}
              to="?view=sample"
            >
              <span className="flex flex-wrap items-baseline gap-x-3">
                <span className="type-card">{preview.title}</span>
                <span className="text-caption text-muted-text">
                  {formatYangonDate(preview.createdAt, lang)}
                </span>
              </span>
              <p className="type-secondary">
                {preview.recommendations[0]?.discovery[lang] ?? preview.summary[lang]}
              </p>
              <span className="inline-flex items-center gap-1 text-sm font-medium group-hover:underline">
                {t('open')}
                <ArrowUpRight size={15} />
              </span>
            </Link>
          </div>
        </section>
      )}
      {!!library.saved.length && <SavedVideos compact />}
      <details className="text-muted-text">
        <summary>{t('discover')}</summary>
        <ul className="list-disc space-y-1 pl-5 text-sm">
          {[1, 2, 3].map((n) => (
            <li key={n}>{t('explain' + n)}</li>
          ))}
        </ul>
      </details>
    </div>
  )
}
