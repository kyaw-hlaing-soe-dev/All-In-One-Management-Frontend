import type { ReactNode } from 'react'
import { Card } from '@/shared/components/ui/card'
import { useCopy, useReports } from '../hooks/use-analyst'
import { ReportHistory, SavedVideos } from '../components/report-history'
import { Evidence } from '../components/evidence'

export function AnalystHome({ children }: { children: ReactNode }) {
  const { t } = useCopy()
  const { library } = useReports()
  const latest = library.reports[0]
  const clips = latest?.recommendations.flatMap((item) => item.evidence.slice(0, 1)).slice(0, 3)
  return (
    <div className="mx-auto max-w-2xl space-y-6 sm:pt-4">
      <Card className="shadow-sm">
        <header className="space-y-2 px-panel pt-5 sm:px-7 sm:pt-7">
          <h2 className="type-section font-bold">{t('heading')}</h2>
          <p className="font-light text-text-secondary">{t('intro')}</p>
        </header>
        <div className="p-panel sm:p-7">{children}</div>
        <details className="rounded-b-ds-lg border-t bg-surface-shell px-panel py-1 text-text-secondary sm:px-7">
          <summary className="font-medium">{t('discover')}</summary>
          <ul className="list-disc space-y-1 pb-4 pl-5 text-sm">
            {[1, 2, 3].map((n) => (
              <li key={n}>{t('explain' + n)}</li>
            ))}
          </ul>
        </details>
      </Card>
      {latest && (
        <Card className="p-panel sm:p-6">
          <ReportHistory compact />
          {!!clips?.length && (
            <details>
              <summary>
                {t('latest')} · {t('videosShort')}
              </summary>
              <Evidence report={latest} ids={clips} />
            </details>
          )}
        </Card>
      )}
      {!!library.saved.length && (
        <Card className="p-panel sm:p-6">
          <SavedVideos compact />
        </Card>
      )}
    </div>
  )
}
