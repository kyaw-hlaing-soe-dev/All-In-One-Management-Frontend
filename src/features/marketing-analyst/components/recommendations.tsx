import { useId, useState } from 'react'
import { ChevronRight } from 'lucide-react'
import { useCopy } from '../hooks/use-analyst'
import type { ReportProps } from './report-insights'
import { Evidence } from './evidence'

export function Recommendations({ report }: ReportProps) {
  const { t, lang } = useCopy()
  const [expanded, setExpanded] = useState(false)
  const [selected, setSelected] = useState(0)
  const panelId = useId()
  const action = report.recommendations[selected]
  const findings = [
    ...new Set(
      report.recommendations
        .filter((item) => item.basis !== 'hypothesis')
        .map((item) => item.discovery[lang]),
    ),
  ].slice(0, 3)
  const finding = (
    <header className="space-y-1 py-3">
      <h3 className="text-sm text-muted-text">{t('discovery')}</h3>
      {findings.length ? (
        <ul className="analyst-findings">
          {findings.map((finding) => (
            <li key={finding}>{finding}</li>
          ))}
        </ul>
      ) : (
        <p className="type-card">{report.summary[lang]}</p>
      )}
      {findings.length > 0 && report.source !== 'demo' && <p>{report.summary[lang]}</p>}
    </header>
  )
  if (!action) return finding
  return (
    <section>
      {finding}
      <div className="analyst-recommendations">
        <div className="min-w-0 space-y-3">
          <h3 className="type-subsection">{t('next')}</h3>
          <ol className="analyst-recommendation-list">
            {report.recommendations.slice(0, expanded ? undefined : 3).map((item, index) => (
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
          {report.recommendations.length > 3 && (
            <button
              className="min-h-control underline"
              aria-expanded={expanded}
              onClick={() => {
                if (selected >= 3) setSelected(0)
                setExpanded(!expanded)
              }}
            >
              {t('moreActions')}
            </button>
          )}
        </div>
        <div id={panelId} className="analyst-recommendation-detail">
          <div aria-live="polite" className="space-y-4">
            <div className="space-y-1">
              <h4 className="text-sm text-muted-text">{t('idea')}</h4>
              <p className="type-card max-w-prose">{action.idea[lang]}</p>
            </div>
            <div className="space-y-1">
              <h4 className="text-sm text-muted-text">{t('why')}</h4>
              <p className="max-w-prose">
                {!findings.includes(action.discovery[lang]) && action.discovery[lang] + ' '}
                {action.why[lang]}
              </p>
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
      </div>
    </section>
  )
}
