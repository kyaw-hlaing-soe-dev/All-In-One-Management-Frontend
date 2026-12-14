import { useState } from 'react'
import { Card } from '@/shared/components/ui/card'
import { Button } from '@/shared/components/ui/button'
import { useCopy } from '../hooks/use-analyst'
import type { MarketingRecommendation } from '../types/analysis.types'
import type { ReportProps } from './report-insights'
import { Evidence } from './evidence'

function RecommendationItem({
  report,
  item,
  findings,
}: ReportProps & { item: MarketingRecommendation; findings: string[] }) {
  const { t, lang } = useCopy()
  const hasEvidence = item.evidence.length > 0
  return (
    <li>
      <Card role="article" aria-label={item.action[lang]} className="shadow-sm">
        <div className="space-y-3 p-panel sm:p-6">
          <header className="space-y-1">
            <h4 className="type-subsection font-bold">
              {item.priority.toLocaleString(lang)}. {item.action[lang]}
            </h4>
            {item.basis === 'hypothesis' && (
              <p className="text-caption text-warning">{t('suggestion')}</p>
            )}
            <p className="max-w-prose font-light text-text-secondary">
              {!findings.includes(item.discovery[lang]) && item.discovery[lang] + ' '}
              {item.why[lang]}
            </p>
          </header>
          <p className="max-w-prose">
            <strong className="block text-sm text-text-primary">{t('idea')}</strong>
            {item.idea[lang]}
          </p>
        </div>
        {hasEvidence && (
          <div className="space-y-3 border-t p-panel sm:px-6">
            <p className="text-caption font-semibold text-text-secondary">
              {t(report.source === 'demo' ? 'demoVideos' : 'evidence')}
            </p>
            <Evidence report={report} ids={item.evidence} featured />
          </div>
        )}
        <span className="sr-only">{t(item.effort)}</span>
      </Card>
    </li>
  )
}
export function Recommendations({ report }: ReportProps) {
  const { t, lang } = useCopy()
  const [expanded, setExpanded] = useState(false)
  const findings = [
    ...new Set(
      report.recommendations
        .filter((item) => item.basis !== 'hypothesis')
        .map((item) => item.discovery[lang]),
    ),
  ].slice(0, 3)

  return (
    <div className="space-y-7 pt-3">
      <Card className="space-y-2 border-0 bg-surface-shell p-panel sm:px-6">
        <h3 className="type-card font-bold">{t('discovery')}</h3>
        {findings.length > 0 && (
          <ul className="list-disc space-y-1 pl-5">
            {findings.map((finding) => (
              <li key={finding}>{finding}</li>
            ))}
          </ul>
        )}
        {(!findings.length || report.source !== 'demo') && <p>{report.summary[lang]}</p>}
      </Card>
      {!!report.recommendations.length && (
        <section className="space-y-4">
          <h3 className="type-section font-bold">{t('next')}</h3>
          <ol className="space-y-5">
            {report.recommendations.slice(0, expanded ? undefined : 3).map((item) => (
              <RecommendationItem
                key={item.priority}
                item={item}
                report={report}
                findings={findings}
              />
            ))}
          </ol>
          {report.recommendations.length > 3 && (
            <Button variant="link" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>
              {t(expanded ? 'fewerActions' : 'moreActions')}
            </Button>
          )}
        </section>
      )}
    </div>
  )
}
