import { LoadingState } from '@/shared/components/feedback/loading-state'
import { useCopy } from '../hooks/use-analyst'
import { analystApi } from '../api/marketing-analyst.api'

export function AnalysisProgress({ step }: { step: number }) {
  const { t } = useCopy()
  const current = Math.min(step, 3)
  return (
    <div className="mx-auto max-w-md space-y-3 py-12 text-center">
      <h2 className="type-section">{t('researching')}</h2>
      <LoadingState
        className="min-h-24 border-0 motion-reduce:[&_svg]:animate-none"
        label={t('step' + current)}
      />
      <progress
        className="w-full h-2"
        aria-label={t('step' + current)}
        value={current + 1}
        max={4}
      />
      {analystApi.mode === 'demo' && <p className="type-secondary">{t('simulating')}</p>}
    </div>
  )
}
