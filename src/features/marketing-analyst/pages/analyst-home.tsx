import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { ArrowUpRight, Clapperboard, MessagesSquare, Lightbulb } from 'lucide-react'
import { Card } from '@/shared/components/ui/card'
import { useCopy, useReports } from '../hooks/use-analyst'
import { ReportHistory, SavedVideos } from '../components/report-history'
import { VideoDetail } from '../components/video-detail'
import { VideoPoster } from '../components/video-preview'
import type { AnalysisReport } from '../types/analysis.types'

const benefits = [Clapperboard, MessagesSquare, Lightbulb]
export function AnalystHome({ children, sample }: { children: ReactNode; sample: AnalysisReport }) {
  const { t, lang } = useCopy()
  const { library } = useReports()
  const latest = library.reports[0]
  const preview = latest ?? sample
  const ids = new Set(preview.recommendations.map(({ evidence }) => evidence[0]))
  const clips = [...ids]
    .flatMap((id) => preview.videos.filter((video) => video.id === id))
    .slice(0, 3)
  return (
    <div className="space-y-6">
      <div className="analyst-home grid items-start gap-6">
        <section className="min-w-0 space-y-5">
          <h2 className="text-xl font-semibold">{t('heading')}</h2>
          {children}
        </section>
        <aside className="space-y-4">
          <Card className="space-y-4 p-4">
            <h3 className="font-semibold">{t(latest ? 'latest' : 'sample')}</h3>
            {clips.length > 0 && (
              <div className="flex justify-center gap-3">
                {clips.map((video) => (
                  <VideoDetail key={video.id} video={video} reportId={preview.id}>
                    <button
                      type="button"
                      className="min-w-0 max-w-24 flex-1 rounded-ds-md text-left hover:underline"
                      title={video.title[lang]}
                      aria-label={t('source_' + video.source) + ' · ' + video.title[lang]}
                    >
                      <VideoPoster video={video} width="w-full" />
                      <span className="mt-2 block text-center text-[13px]">
                        {video.format[lang]}
                      </span>
                    </button>
                  </VideoDetail>
                ))}
              </div>
            )}
            <Link
              className="group flex flex-wrap items-center justify-between gap-2 border-t pt-3"
              aria-label={[t(latest ? 'latest' : 'sample'), preview.title, t('open')].join(' · ')}
              to={latest ? '?report=' + encodeURIComponent(latest.id) : '?view=sample'}
            >
              <strong>{preview.title}</strong>
              <span className="inline-flex items-center gap-1 font-medium group-hover:underline">
                {t('open')}
                <ArrowUpRight size={16} />
              </span>
            </Link>
          </Card>
          <details className="text-muted-text">
            <summary className="text-[13px]">{t('discover')}</summary>
            <p className="py-3">{t('intro')}</p>
            <ul className="space-y-3">
              {benefits.map((Icon, i) => (
                <li key={i} className="flex items-start gap-3">
                  <Icon size={18} className="mt-1 shrink-0" />
                  <div>
                    <strong className="font-medium text-text-body">{t('benefit' + (i + 1))}</strong>
                    <p className="text-[13px]">{t('explain' + (i + 1))}</p>
                  </div>
                </li>
              ))}
            </ul>
          </details>
        </aside>
      </div>
      {!!latest && <ReportHistory compact />}
      {!!library.saved.length && <SavedVideos compact />}
    </div>
  )
}
