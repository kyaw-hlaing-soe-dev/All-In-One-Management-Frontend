import { BusinessSummary } from '../components/business-summary'
import { useQuery } from '@tanstack/react-query'
import { useTranslation } from 'react-i18next'
import { useSearchParams } from 'react-router'
import { ErrorState } from '@/shared/components/feedback/error-state'
import { LoadingState } from '@/shared/components/feedback/loading-state'
import type { Language } from '@/shared/types/common.types'
import { DashboardHeader } from '../components/dashboard-header'
import { periods, type Period } from '../dashboard.types'

interface DashboardPageProps {
  title: string
  lang: Language
  businessId: string
}

export function DashboardPage({ title, lang, businessId }: DashboardPageProps) {
  const { t } = useTranslation('dashboard')
  const [params, setParams] = useSearchParams()
  const period = periods.find((key) => key === params.get('period')) ?? 'today'
  function changePeriod(value: Period) {
    const next = new URLSearchParams(params)
    if (value === 'today') next.delete('period')
    else next.set('period', value)
    setParams(next)
  }

  // The workspace router admits only the demo business. Load its fixtures on demand.
  const dashboard = useQuery({
    queryKey: ['businesses', businessId, 'demo-dashboard'],
    queryFn: () => import('../demo-dashboard'),
    retry: false,
    staleTime: Infinity,
  })

  return (
    <section aria-label={title} className="@container mx-auto max-w-6xl space-y-6">
      <DashboardHeader title={title} lang={lang} period={period} onPeriodChange={changePeriod} />
      {dashboard.isPending ? (
        <LoadingState label={t('loading')} />
      ) : dashboard.isError ? (
        <ErrorState
          title={t('error')}
          description={t('recover')}
          retryLabel={t('retry')}
          onRetry={() => void dashboard.refetch()}
        />
      ) : (
        <BusinessSummary summary={dashboard.data.summaries[period]} />
      )}
    </section>
  )
}
