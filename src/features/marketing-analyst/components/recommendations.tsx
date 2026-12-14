import { useId, useState } from 'react'
import { ChevronRight } from 'lucide-react'
import { useCopy } from '../hooks/use-analyst'
import type { ReportProps } from './report-insights'
import { Evidence } from './evidence'

export function Recommendations({ report }: ReportProps) {
  const { t, lang } = useCopy()
  const [selected, setSelected] = useState(0)
  const panelId = useId()
  const action = report.recommendations[selected]
  if (!action) return <p>{report.summary[lang]}</p>
  return (
    <section className="analyst-recommendations">
      <div className="space-y-3">
        <h2 className="text-xl font-bold">{t('next')}</h2>
        <ol className="space-y-1">
          {report.recommendations.map((item, index) => (
            <li key={item.priority}>
              <button
                type="button"
                className="flex w-full items-center gap-3 rounded-ds-md px-3 py-3 text-left hover:bg-surface-shell"
                aria-pressed={index === selected}
                aria-controls={panelId}
                onClick={() => setSelected(index)}
              >
                <span aria-hidden className="text-sm tabular-nums text-muted-text">
                  {item.priority.toLocaleString(lang)}
                </span>
                <span className="flex-1">{item.action[lang]}</span>
                <ChevronRight
                  size={17}
                  className={index === selected ? 'text-text-body' : 'text-muted-text'}
                />
              </button>
            </li>
          ))}
        </ol>
      </div>
      <div id={panelId} className="min-w-0 space-y-4">
        <div aria-live="polite" className="space-y-2">
          <p className="text-base font-semibold">{action.idea[lang]}</p>
          <details className="text-muted-text" key={action.priority}>
            <summary className="text-sm">{action.discovery[lang]}</summary>
            <p className="mt-1">{action.why[lang]}</p>
          </details>
        </div>
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2 text-[13px] text-muted-text">
            <span>
              {action.evidence.length
                ? t(report.source === 'demo' ? 'demoVideos' : 'evidence')
                : t('suggestion')}
            </span>
            <span>{t(action.effort)}</span>
          </div>
          {action.basis === 'hypothesis' && action.evidence.length > 0 && (
            <span>{t('suggestion')}</span>
          )}
          {action.evidence.length > 0 && (
            <Evidence report={report} ids={action.evidence} featured />
          )}
        </div>
      </div>
    </section>
  )
}
