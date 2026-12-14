import { WorkspaceCard } from '@/shared/components/common/workspace-card'
import { EmptyState } from '@/shared/components/feedback/empty-state'
import { useCopy } from '../hooks/use-analyst'
import type { AnalysisReport } from '../types/analysis.types'
import { MessageCircle } from 'lucide-react'

import { compactCount, percent } from '../utils/engagement'
import { Evidence } from './evidence'

export interface ReportProps {
  report: AnalysisReport
}
export function PopularContent({ report }: ReportProps) {
  const { t, lang } = useCopy()
  const ranked = [...report.trends].sort((a, b) => (b.engagement ?? -1) - (a.engagement ?? -1))
  if (!report.trends.length) return <EmptyState title={t('noInsights')} />
  return (
    <section>
      <h3 className="type-subsection font-bold pt-3">{t('benefit1')}</h3>
      <details className="text-muted-text">
        <summary>{t('rank')}</summary>
        <p className="type-secondary">{t('formula')}</p>
      </details>
      <div className="analyst-insight-list">
        {ranked.map((row, index) => {
          const example = report.videos.find((v) => row.evidence.includes(v.id))
          return (
            <WorkspaceCard
              role="article"
              key={row.format.en}
              contentClassName="analyst-insight-card"
            >
              <div className="space-y-2">
                <h4 className="type-card font-bold">
                  {row.engagement !== null && (
                    <span className="mr-2 text-muted-text">
                      {(index + 1).toLocaleString(lang)}.
                    </span>
                  )}
                  {row.format[lang]}
                </h4>
                {example?.presentation && (
                  <p className="font-light text-text-secondary">{example.presentation[lang]}</p>
                )}
                <p>
                  {row.discovery[lang]} {row.why[lang]}
                </p>
                <p className="analyst-insight-action">
                  <span>{t('idea')}</span>
                  {row.action[lang]}
                </p>
              </div>
              <div className="min-w-0 space-y-2">
                <p className="text-caption text-muted-text">
                  {row.evidence.length} {t('videosShort')} · {t('average')}{' '}
                  {percent(row.engagement)}
                </p>
                <Evidence report={report} ids={row.evidence} />
              </div>
            </WorkspaceCard>
          )
        })}
      </div>
    </section>
  )
}

export function CustomerInsights({ report }: ReportProps) {
  const { t, lang } = useCopy()
  if (!report.customers.length) return <EmptyState title={t('noInsights')} />
  return (
    <section>
      <h3 className="type-subsection font-bold pt-3">{t('benefit2')}</h3>
      <div className="analyst-insight-list">
        {report.customers.map((row) => (
          <WorkspaceCard
            role="article"
            key={row.discovery.en}
            contentClassName="analyst-insight-card"
          >
            <div className="space-y-2">
              <h4 className="type-card font-bold">{row.discovery[lang]}</h4>
              <p className="text-caption text-muted-text">
                {t(report.source === 'demo' ? 'demoComments' : 'comments')} ·{' '}
                {row.comments.toLocaleString(lang)}
              </p>
              {row.examples.map((example) => (
                <blockquote lang="my" className="analyst-customer-question" key={example}>
                  <MessageCircle size={16} aria-hidden />
                  <span>“{example}”</span>
                </blockquote>
              ))}
            </div>
            <div className="min-w-0 space-y-1">
              <p className="analyst-insight-action">
                <span>{t('idea')}</span>
                {row.action[lang]}
              </p>
              <details>
                <summary>
                  {t('examples')} ({row.evidence.length})
                </summary>
                <p className="type-secondary mb-3">{row.why[lang]}</p>
                <Evidence report={report} ids={row.evidence} />
              </details>
            </div>
          </WorkspaceCard>
        ))}
      </div>
    </section>
  )
}

export function Competitors({ report }: ReportProps) {
  const { t, lang } = useCopy()
  if (!report.competitors.length) return <EmptyState title={t('noInsights')} />
  return (
    <div className="analyst-insight-list">
      {report.competitors.map((shop) => (
        <WorkspaceCard role="article" key={shop.name} contentClassName="analyst-insight-card">
          <div className="space-y-3">
            <div className="min-w-0">
              <h3 className="type-card font-bold">{shop.name}</h3>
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
          </div>
          <div className="min-w-0 space-y-3">
            <Evidence report={report} ids={shop.evidence} />
            <details>
              <summary>{t('metrics')}</summary>{' '}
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
            </details>
          </div>
        </WorkspaceCard>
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
