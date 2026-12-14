import { useState } from 'react'
import { Notification } from '../components/notification'
import { sampleReport } from '../mocks/analysis.mock'
import { Link, Navigate, useSearchParams } from 'react-router'
import { ArrowLeft, Bookmark, History, House, Plus } from 'lucide-react'
import { PageHeader } from '@/shared/components/common/page-header'
import { Button } from '@/shared/components/ui/button'
import { LoadingState } from '@/shared/components/feedback/loading-state'
import { ErrorState } from '@/shared/components/feedback/error-state'
import { EmptyState } from '@/shared/components/feedback/empty-state'
import { analystApi } from '../api/marketing-analyst.api'
import { useCopy, useLibrary, LibraryContext, useResearch, useReports } from '../hooks/use-analyst'
import type { ShopDefaults } from '../types/analysis.types'
import { AnalysisForm } from '../components/analysis-form'
import { AnalysisProgress } from '../components/analysis-progress'
import { ReportHistory, SavedVideos } from '../components/report-history'
import { AnalysisReportPage } from './analysis-report-page'
import { AnalystHome } from './analyst-home'
import '../analyst.css'

interface Props {
  businessId: string
  shop?: ShopDefaults
}
function Research({ businessId, shop }: Props) {
  const { t } = useCopy()
  const [params, setParams] = useSearchParams()
  const view = params.get('view')
  const active = view === 'result'
  const [sample] = useState(() => sampleReport(businessId))
  const { start, job, failed } = useResearch(businessId)
  if (view === 'sample') return <AnalysisReportPage report={sample} />
  if (active && job?.report) {
    if (!job.report.videos.length && !job.report.references.length) {
      return (
        <EmptyState
          title={t('empty')}
          description={t('emptyHelp')}
          action={
            <Button asChild>
              <Link to="?view=new">{t('start')}</Link>
            </Button>
          }
        />
      )
    }
    return <AnalysisReportPage report={job.report} />
  }
  if (active && !failed && (job || start.isPending))
    return <AnalysisProgress step={job?.step ?? 0} />
  if (active && !failed) return <Navigate replace to="?view=new" />
  const form = (
    <AnalysisForm
      shop={shop}
      focused={view === 'new'}
      initial={active ? start.variables : undefined}
      submit={(input) => {
        setParams({ view: 'result' })
        window.scrollTo(0, 0)
        start.mutate(input)
      }}
    />
  )
  if (view === 'new') return <section className="mx-auto max-w-xl pt-4 sm:pt-12">{form}</section>
  if (active && failed)
    return (
      <section className="mx-auto max-w-xl space-y-4">
        <ErrorState
          title={t('failed')}
          description={t('again')}
          retryLabel={t('retry')}
          onRetry={() => start.variables && start.mutate(start.variables)}
        />
        {form}
      </section>
    )
  return <AnalystHome sample={sample}>{form}</AnalystHome>
}

function AnalystView(props: Props) {
  const { library } = useReports()
  const { t } = useCopy()
  const [params] = useSearchParams()
  const id = params.get('report')
  if (id) {
    const report = library.reports.find((r) => r.id === id)
    return report ? <AnalysisReportPage report={report} /> : <EmptyState title={t('missing')} />
  }
  switch (params.get('view')) {
    case 'history':
      return <ReportHistory />
    case 'saved':
      return <SavedVideos />
    default:
      return <Research {...props} />
  }
}

const links = [
  ['home', 'homeLink', 'homeLink', House],
  ['history', 'history', 'historyShort', History],
  ['saved', 'bookmarks', 'savedShort', Bookmark],
] as const
export function MarketingAnalystPage(props: Props) {
  const { query, change } = useLibrary(props.businessId)
  const { t } = useCopy()
  const [params] = useSearchParams()
  const requested = params.get('view')
  const focused = requested === 'new' && !params.has('report')
  const view = params.has('report')
    ? 'history'
    : requested === 'saved' || requested === 'history'
      ? requested
      : 'home'
  return (
    <div className="analyst mx-auto max-w-[1320px] space-y-5 pb-12 [overflow-wrap:anywhere]">
      <PageHeader
        className="analyst-heading border-b pb-4"
        title={t(focused ? 'start' : 'name')}
        actions={
          <>
            {focused ? (
              <Button variant="ghost" asChild>
                <Link to="?view=home">
                  <ArrowLeft size={16} />
                  {t('back')}
                </Link>
              </Button>
            ) : (
              <nav className="flex flex-wrap gap-1" aria-label={t('name')}>
                {links.map(([key, label, short, Icon]) => (
                  <Button
                    className="aria-[current=page]:bg-brand-soft aria-[current=page]:text-brand max-sm:px-2 max-sm:text-[13px]"
                    asChild
                    variant={view === key ? 'secondary' : 'ghost'}
                    key={key}
                  >
                    <Link
                      aria-label={t(label)}
                      title={t(label)}
                      aria-current={view === key ? 'page' : undefined}
                      to={'?view=' + key}
                    >
                      <Icon size={16} />
                      {t(short)}
                    </Link>
                  </Button>
                ))}
                {!params.has('report') && view !== 'home' && (
                  <Button asChild>
                    <Link to="?view=new">
                      <Plus size={16} />
                      {t('start')}
                    </Link>
                  </Button>
                )}
              </nav>
            )}
            {analystApi.mode === 'demo' && (
              <details className="analyst-demo relative">
                <summary className="cursor-pointer rounded-ds-sm bg-amber-50 px-2 py-1 text-[13px] text-warning">
                  {t('demo')}
                </summary>
                <p className="absolute right-0 z-10 mt-2 w-60 rounded-ds-md border bg-surface p-3 shadow-sm ">
                  {t('demoNote')} {t('local')}
                </p>
              </details>
            )}
          </>
        }
      />
      {query.isPending ? (
        <LoadingState label={t('loading')} />
      ) : query.isError ? (
        <ErrorState
          title={t('storage')}
          description={t('check')}
          retryLabel={t('retry')}
          onRetry={() => void query.refetch()}
        />
      ) : (
        <LibraryContext.Provider value={{ library: query.data, change }}>
          {change.isError && (
            <ErrorState
              title={t('write')}
              description={t('check')}
              retryLabel={t('retry')}
              onRetry={() => change.variables && change.mutate(change.variables)}
            />
          )}
          <AnalystView {...props} />
          <Notification />
        </LibraryContext.Provider>
      )}
    </div>
  )
}
