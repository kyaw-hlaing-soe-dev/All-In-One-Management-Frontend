import { Link, useNavigate, useSearchParams } from 'react-router'
import { Bookmark, Check, Plus, Users, Film, MessagesSquare, Lightbulb } from 'lucide-react'
import { Button } from '@/shared/components/ui/button'
import { EmptyState } from '@/shared/components/feedback/empty-state'
import { formatYangonDate } from '@/shared/lib/date'
import { useCopy, useReports } from '../hooks/use-analyst'
import { splitLines } from '../schemas/analysis.schema'
import {
  Recommendations,
  PopularContent,
  CustomerInsights,
  Competitors,
  type ReportProps,
} from '../components/report-insights'

import { VideoLibrary } from '../components/video-library'

const sections = {
  overview: Recommendations,
  popular: PopularContent,
  interests: CustomerInsights,
  shops: Competitors,
  videos: VideoLibrary,
}
function ManualSources({ report }: ReportProps) {
  const { t } = useCopy()
  const { profiles, notes, keywords, urls } = report.request
  if (![profiles, notes, keywords, urls].some((v) => v.trim())) return null
  return (
    <details>
      <summary className="cursor-pointer">{t('manual')}</summary>
      <div className="space-y-2 py-3">
        {[...splitLines(urls), ...splitLines(profiles)].map((url, i) => (
          <a
            key={i}
            className="block underline"
            href={url}
            target="_blank"
            rel="noopener noreferrer"
          >
            {url}
          </a>
        ))}
        {keywords && (
          <p>
            {t('keywords')} · {keywords}
          </p>
        )}
        {notes && <p className="whitespace-pre-line">{notes}</p>}
      </div>
    </details>
  )
}

export function AnalysisReportPage({ report }: ReportProps) {
  const { t, lang } = useCopy()
  const { library, change } = useReports()
  const navigate = useNavigate()
  const [params, setParams] = useSearchParams()
  const section = params.get('section') ?? 'overview'
  const current = Object.hasOwn(sections, section) ? (section as keyof typeof sections) : 'overview'
  const Section = sections[current]
  const saved = library.reports.some((r) => r.id === report.id)
  const { request, limitations } = report
  const metrics = [
    ['videos', Film, report.videos.length],
    ['creators', Users, new Set(report.videos.map((v) => v.creator)).size],
    ['questions', MessagesSquare, report.customers.length],
    ['ideas', Lightbulb, report.recommendations.length],
  ] as const
  const save = () =>
    change.mutate(
      { type: 'save', report },
      {
        onSuccess: () =>
          navigate('?report=' + encodeURIComponent(report.id) + '&section=' + current, {
            replace: true,
          }),
      },
    )
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="min-w-0 space-y-1">
          <h2 className="text-xl font-semibold">{report.title}</h2>
          <p className="text-[13px] text-muted-text">
            {t(request.category)} · {formatYangonDate(report.createdAt, lang)} ·{' '}
            {t('dates', { days: request.period })} · TikTok {report.source === 'demo' && t('label')}
          </p>
          {report.title !== request.products && <p>{request.products}</p>}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Button asChild variant="outline">
            <Link aria-label={t('start')} to="?view=new">
              <Plus size={16} />
              {t('newShort')}
            </Link>
          </Button>
          {saved ? (
            <span className="flex items-center gap-1">
              <Check size={16} />
              {t('saved')}
            </span>
          ) : (
            <Button disabled={change.isPending} onClick={save}>
              <Bookmark size={16} />
              {t('save')}
            </Button>
          )}
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[13px] text-muted-text">
        <details className="max-w-full">
          <summary className="w-fit">
            {report.videos.length} {t('videosShort')} · {t('shortLimit')}
          </summary>
          <div className="mt-2 space-y-3 rounded-ds-md bg-surface-shell p-3">
            <div className="flex flex-wrap gap-4">
              {metrics.map(([key, Icon, count]) => (
                <span key={key} className="flex items-center gap-1">
                  <Icon size={16} />
                  {count} {t(key === 'videos' ? 'videosShort' : key)}
                </span>
              ))}
            </div>
            <p>
              {t(request.objective)} · {limitations.description[lang]}
            </p>
          </div>
        </details>
        {limitations.partial && (
          <details className="text-warning">
            <summary>{t('partial')}</summary>
            <p className="max-w-lg py-2">{t('manualHelp')}</p>
          </details>
        )}
        <ManualSources report={report} />
      </div>
      <nav aria-label={report.title} className="flex gap-1 overflow-x-auto border-b py-1">
        {Object.keys(sections).map((key) => (
          <Button
            variant="ghost"
            aria-label={t(key)}
            className="shrink-0 max-sm:px-2 max-sm:text-[13px] aria-[current=page]:bg-brand-soft aria-[current=page]:text-brand"
            key={key}
            aria-current={key === current ? 'page' : undefined}
            onClick={() =>
              setParams(
                saved
                  ? { report: report.id, section: key }
                  : { view: params.get('view') === 'sample' ? 'sample' : 'result', section: key },
                { replace: true },
              )
            }
          >
            {t(key === 'overview' ? key : key + 'Short')}
          </Button>
        ))}
      </nav>
      {!report.videos.length && Section !== VideoLibrary ? (
        <EmptyState
          title={t('empty')}
          description={t('emptyHelp')}
          action={
            <Button asChild>
              <Link to="?view=new">{t('start')}</Link>
            </Button>
          }
        />
      ) : (
        <Section report={report} />
      )}
    </div>
  )
}
