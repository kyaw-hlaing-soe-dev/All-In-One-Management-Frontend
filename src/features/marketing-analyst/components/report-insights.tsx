import { Card } from '@/shared/components/ui/card'
import { useCopy } from '../hooks/use-analyst'
import type { AnalysisReport } from '../types/analysis.types'
import { MessageCircle, UserRound } from 'lucide-react'
import { EngagementHelp } from './video-preview'
import { compactCount, percent } from '../utils/engagement'
import { Evidence } from './evidence'

export interface ReportProps {
  report: AnalysisReport
}
export function PopularContent({ report }: ReportProps) {
  const { t, lang } = useCopy()
  const max = Math.max(1, ...report.trends.map((x) => x.engagement ?? 0))
  return (
    <section className="space-y-4">
      <h2 className="type-subsection">{t('average')}</h2>
      <p className="type-secondary">
        {t('formula')} <EngagementHelp />
      </p>
      <div className="space-y-3 rounded-ds-lg bg-surface-shell p-4">
        {report.trends.map((row) => (
          <div
            key={row.format.en}
            className="grid items-center gap-2 sm:grid-cols-[minmax(10rem,1fr)_3fr]"
          >
            <span>{row.format[lang]}</span>
            <div className="flex items-center gap-3">
              <div aria-hidden className="h-2 flex-1 rounded-full bg-brand-soft">
                <div
                  className="h-full rounded-full bg-brand"
                  style={{ width: (100 * (row.engagement ?? 0)) / max + '%' }}
                />
              </div>
              <strong className="w-14 tabular-nums">{percent(row.engagement)}</strong>
            </div>
          </div>
        ))}
      </div>
      <div className="analyst-grid">
        {report.trends.map((row) => (
          <Card key={row.format.en} className="space-y-3 p-4">
            <h3 className="type-card">{row.format[lang]}</h3>
            <p className="type-secondary">
              {t('videos')} · {row.evidence.length} / {percent(row.engagement)} {t('engagement')}
            </p>
            <p>{row.why[lang]}</p>
            <details>
              <summary className="text-brand">{t('idea')}</summary>
              <p>{row.action[lang]}</p>
            </details>
            <Evidence report={report} ids={row.evidence} />
          </Card>
        ))}
      </div>
    </section>
  )
}

export function CustomerInsights({ report }: ReportProps) {
  const { t, lang } = useCopy()
  return (
    <div className="analyst-insight-list">
      {report.customers.map((row) => (
        <Card key={row.discovery.en} className="analyst-insight-card">
          <div className="type-caption text-muted-text">
            {t('comments')} · {row.comments}
          </div>
          <h3 className="type-card">{row.discovery[lang]}</h3>
          {row.examples.map((example) => (
            <blockquote lang="my" className="analyst-customer-question" key={example}>
              <MessageCircle size={16} aria-hidden="true" />
              <span>“{example}”</span>
            </blockquote>
          ))}
          <p className="text-muted-text">{row.why[lang]}</p>
          <p className="analyst-insight-action">
            <span>{t('idea')}</span>
            {row.action[lang]}
          </p>
          <Evidence report={report} ids={row.evidence} />
        </Card>
      ))}
    </div>
  )
}

export function Competitors({ report }: ReportProps) {
  const { t, lang } = useCopy()
  return (
    <div className="analyst-insight-list">
      {report.competitors.map((shop) => (
        <Card key={shop.name} className="analyst-insight-card analyst-competitor-card">
          <div className="analyst-competitor-heading">
            <span className="analyst-competitor-icon">
              <UserRound size={20} aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <h3 className="type-card">{shop.name}</h3>
              {shop.profile && (
                <a
                  className="text-sm text-brand underline underline-offset-4"
                  target="_blank"
                  rel="noopener noreferrer"
                  href={shop.profile}
                >
                  {t('profile')}
                </a>
              )}
            </div>
          </div>
          <dl className="analyst-competitor-metrics">
            <div>
              <dt>{t('engagement')}</dt>
              <dd>{percent(shop.engagement)}</dd>
            </div>
            <div>
              <dt>{t('typical')}</dt>
              <dd>{compactCount(averageViews(report, shop.evidence))}</dd>
            </div>
            <div>
              <dt>{t('videos')}</dt>
              <dd>{shop.evidence.length}</dd>
            </div>
          </dl>
          <p className="text-caption text-muted-text">
            {shop.formats.map((f) => f[lang]).join(' / ')}
          </p>
          <div className="analyst-competitor-findings">
            <p>
              <span>{t('strength')}</span>
              {shop.discovery[lang]}
            </p>
            <p>
              <span>{t('response')}</span>
              {shop.response[lang]} {shop.why[lang]}
            </p>
            <p className="analyst-insight-action">
              <span>{t('different')}</span>
              {shop.action[lang]}
            </p>
          </div>
          <Evidence report={report} ids={shop.evidence} />
        </Card>
      ))}
    </div>
  )
}

function averageViews(report: AnalysisReport, ids: string[]) {
  const views = report.videos
    .filter((v) => ids.includes(v.id))
    .map((v) => v.metrics.views)
    .filter((v) => v !== null)
  return views.length ? Math.round(views.reduce((a, b) => a + b, 0) / views.length) : null
}
