import { useFormContext, useWatch } from 'react-hook-form'
import { ChevronDown } from 'lucide-react'
import { periods } from '../schemas/analysis.schema'
import { useCopy } from '../hooks/use-analyst'
import type { AnalysisRequest } from '../types/analysis.types'

const fields = [
  ['urls', 4000],
  ['profiles', 4000],
  ['keywords', 240],
  ['notes', 1000],
] as const

export function AnalysisOptions() {
  const { t } = useCopy()
  const {
    control,
    register,
    formState: { errors },
  } = useFormContext<AnalysisRequest>()
  const period = useWatch({ control, name: 'period' })
  return (
    <details
      className="group border-t pt-1 text-muted-text"
      ref={(element) => {
        if (element && (errors.urls || errors.profiles)) element.open = true
      }}
    >
      <summary className="flex min-h-control list-none items-center justify-between gap-2 py-1 font-medium">
        {t('optional')}
        <span className="flex items-center gap-2 text-caption">
          {t('dates', { days: period })}
          <ChevronDown size={16} className="group-open:rotate-180" />
        </span>
      </summary>
      <div className="mt-3 grid gap-4 text-label sm:grid-cols-2">
        <p className="text-caption text-muted-text sm:col-span-2">{t('one')}</p>
        {fields.map(([key, maxLength]) => (
          <div key={key}>
            <label className="font-medium" htmlFor={'analyst-' + key}>
              {t(key)}
            </label>
            <textarea
              id={'analyst-' + key}
              className="field-control mt-2 block"
              rows={2}
              maxLength={maxLength}
              {...register(key)}
              aria-invalid={!!errors[key]}
              aria-describedby={errors[key] ? key + '-error' : undefined}
            />
            {errors[key] && (
              <p id={key + '-error'} className="text-danger" role="alert">
                {t('invalidLink')}
              </p>
            )}
          </div>
        ))}
        <label>
          {t('period')}
          <select className="field-control mt-2 block" {...register('period')}>
            {periods.map((days) => (
              <option key={days} value={days}>
                {t('days', { days })}
              </option>
            ))}
          </select>
        </label>
      </div>
    </details>
  )
}
