import { LoadingState } from '@/shared/components/feedback/loading-state'
import { useCopy } from '../hooks/use-analyst'
import { analystApi } from '../api/marketing-analyst.api'

export function AnalysisProgress({ step }: { step: number }) {
  const { t } = useCopy()
  const current = Math.min(step, 3)
  return (
    <div className="mx-auto max-w-xl space-y-6 py-8">
      {analystApi.mode === 'demo' && <p className="text-center font-medium">{t('simulating')}</p>}
      <LoadingState
        className="min-h-24 border-0 motion-reduce:[&_svg]:animate-none"
        label={t('step' + current)}
      />
      <progress className="w-full" aria-label={t('step' + current)} value={current + 1} max={4} />
    </div>
  )
}
