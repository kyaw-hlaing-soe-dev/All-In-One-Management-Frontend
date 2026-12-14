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
      <h2 className="text-lg font-semibold">{t('average')}</h2>
      <p className="text-muted-text">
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
            <h3 className="font-semibold text-base">{row.format[lang]}</h3>
            <p className="text-muted-text">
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
    <div className="analyst-grid">
      {report.customers.map((row) => (
        <Card key={row.discovery.en} className="space-y-3 p-5">
          <div className="text-muted-text">
            {t('comments')} · {row.comments}
          </div>
          <h3 className="text-base font-semibold">{row.discovery[lang]}</h3>
          {row.examples.map((example) => (
            <blockquote
              lang="my"
              className="flex items-start gap-2 rounded-ds-lg rounded-tl-none bg-surface-shell p-3 leading-7"
              key={example}
            >
              <MessageCircle size={16} className="mt-1.5 shrink-0 text-muted-text" />“{example}”
            </blockquote>
          ))}
          <details>
            <summary>{t('why')}</summary>
            <p>{row.why[lang]}</p>
          </details>
          <p>
            <strong>{t('idea')}</strong> · {row.action[lang]}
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
    <div className="analyst-grid">
      {report.competitors.map((shop) => (
        <Card key={shop.name} className="space-y-4 p-5">
          <h3 className="flex items-center gap-3 text-lg font-semibold">
            <span className="rounded-full bg-brand-soft p-2 text-brand">
              <UserRound size={21} />
            </span>
            {shop.name}
          </h3>
          {shop.profile && (
            <a className="underline" target="_blank" rel="noopener noreferrer" href={shop.profile}>
              {t('profile')}
            </a>
          )}
          <p>
            {t('videos')} · {shop.evidence.length}
            <br />
            {shop.formats.map((f) => f[lang]).join(' / ')}
            <br />
            {t('average')} · {percent(shop.engagement)} <EngagementHelp />
            <br />
            {t('typical')} · {compactCount(averageViews(report, shop.evidence))}
          </p>
          <details>
            <summary className="text-brand">{t('details')}</summary>
            <dl className="space-y-2 pt-3">
              <dt className="font-semibold">{t('strength')}</dt>
              <dd>{shop.discovery[lang]}</dd>
              <dt className="font-semibold">{t('response')}</dt>
              <dd>
                {shop.response[lang]} {shop.why[lang]}
              </dd>
              <dt className="font-semibold">{t('different')}</dt>
              <dd>{shop.action[lang]}</dd>
            </dl>
          </details>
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
