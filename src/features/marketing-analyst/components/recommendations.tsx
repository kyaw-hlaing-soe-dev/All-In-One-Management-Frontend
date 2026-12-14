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
      <div className="min-w-0 space-y-3">
        <h2 className="type-section">{t('next')}</h2>
        <ol className="analyst-recommendation-list">
          {report.recommendations.map((item, index) => (
            <li key={item.priority}>
              <button
                type="button"
                className="analyst-recommendation"
                aria-pressed={index === selected}
                aria-controls={panelId}
                onClick={() => setSelected(index)}
              >
                <span aria-hidden className="analyst-recommendation-number">
                  {item.priority.toLocaleString(lang)}
                </span>
                <span className="min-w-0 flex-1">{item.action[lang]}</span>
                <ChevronRight size={17} aria-hidden="true" />
              </button>
            </li>
          ))}
        </ol>
      </div>
      <div id={panelId} className="analyst-recommendation-detail">
        <div aria-live="polite" className="space-y-4">
          <p className="analyst-recommendation-title">{action.idea[lang]}</p>
          <div className="space-y-2">
            <p className="text-caption font-semibold text-text-secondary">
              {action.discovery[lang]}
            </p>
            <p className="max-w-prose text-muted-text">{action.why[lang]}</p>
          </div>
        </div>
        <div className="space-y-3">
          <div className="analyst-evidence-heading">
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
