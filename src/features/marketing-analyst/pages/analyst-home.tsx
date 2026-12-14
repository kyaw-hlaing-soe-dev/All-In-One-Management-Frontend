import type { ReactNode } from 'react'
import { WorkspaceCard } from '@/shared/components/common/workspace-card'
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
      <WorkspaceCard
        contentClassName="space-y-4"
        footer={
          <details className="py-1 text-text-secondary">
            <summary className="font-medium">{t('discover')}</summary>
            <ul className="list-disc space-y-1 pb-4 pl-5 text-sm">
              {[1, 2, 3].map((n) => (
                <li key={n}>{t('explain' + n)}</li>
              ))}
            </ul>
          </details>
        }
      >
        <h2 className="type-section font-bold">{t('heading')}</h2>
        {children}
      </WorkspaceCard>
      {latest && (
        <WorkspaceCard>
          <ReportHistory compact />
          {!!clips?.length && (
            <details>
              <summary>
                {t('latest')} · {t('videosShort')}
              </summary>
              <Evidence report={latest} ids={clips} />
            </details>
          )}
        </WorkspaceCard>
      )}
      {!!library.saved.length && (
        <WorkspaceCard>
          <SavedVideos compact />
        </WorkspaceCard>
      )}
    </div>
  )
}
