import { LoadingState } from '@/shared/components/feedback/loading-state'
import { useCopy } from '../hooks/use-analyst'
import { analystApi } from '../api/marketing-analyst.api'

export function AnalysisProgress({ step }: { step: number }) {
  const { t } = useCopy()
  const current = Math.min(step, 3)
  return (
    <div className="mx-auto max-w-xl space-y-6 py-8">
      {analystApi.mode === 'demo' && <p className="text-center font-medium">{t('simulating')}</p>}
      <LoadingState label={t('step' + current)} />
      <progress className="w-full" aria-label={t('step' + current)} value={current + 1} max={4} />
      <div aria-hidden className="grid grid-cols-3 gap-3 motion-safe:animate-pulse">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-20 rounded-ds-md bg-surface-shell" />
        ))}
      </div>
    </div>
  )
}
