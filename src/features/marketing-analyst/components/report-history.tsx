import { useState } from 'react'
import { Link } from 'react-router'
import { useForm } from 'react-hook-form'
import { ConfirmDialog } from '@/shared/components/feedback/confirm-dialog'
import { EmptyState } from '@/shared/components/feedback/empty-state'
import { Input } from '@/shared/components/ui/input'
import { Button } from '@/shared/components/ui/button'
import { formatYangonDateTime } from '@/shared/lib/date'
import { useCopy, useReports } from '../hooks/use-analyst'
import { titleSchema } from '../schemas/analysis.schema'
import type { AnalysisReport } from '../types/analysis.types'
import { VideoReferenceCard } from './video-reference-card'

function HistoryRow({ report, compact }: { report: AnalysisReport; compact: boolean }) {
  const { t, lang } = useCopy()
  const { change } = useReports()
  const [mode, setMode] = useState<'rename' | 'delete' | null>(null)
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({ defaultValues: { title: report.title } })
  const close = () => setMode(null)
  return (
    <article className="flex flex-wrap items-center justify-between gap-3 border-b py-4">
      <div className="min-w-0 space-y-1">
        {mode === 'rename' ? (
          <form
            className="flex flex-wrap gap-2"
            onSubmit={handleSubmit(({ title }) =>
              change.mutate({ type: 'rename', id: report.id, title }, { onSuccess: close }),
            )}
          >
            <Input
              aria-label={t('title')}
              maxLength={180}
              aria-invalid={!!errors.title}
              {...register('title', { validate: (s) => titleSchema.safeParse(s).success })}
            />
            {errors.title && <span role="alert">{t('title')} · 1–180</span>}
            <Button disabled={change.isPending}>{t('rename')}</Button>
            <Button type="button" variant="outline" onClick={close}>
              {t('cancel')}
            </Button>
          </form>
        ) : (
          <Link
            className="text-base font-semibold hover:underline"
            to={'?report=' + encodeURIComponent(report.id)}
          >
            {report.title}
          </Link>
        )}
        {compact ? (
          <p>{report.summary[lang]}</p>
        ) : (
          <p>
            {t(report.request.category)} · {report.request.products} · {t(report.request.objective)}
          </p>
        )}
        <p className="text-muted-text">
          {formatYangonDateTime(report.createdAt, lang)} · {t('videos')} {report.videos.length} ·{' '}
          {t('actions')} {report.recommendations.length}
        </p>
      </div>
      <div className="flex flex-wrap gap-1">
        <Button asChild variant="secondary">
          <Link to={'?report=' + encodeURIComponent(report.id)}>{t('open')}</Link>
        </Button>
        {!compact && !mode && (
          <>
            <Button
              variant="ghost"
              onClick={() => {
                reset({ title: report.title })
                setMode('rename')
              }}
            >
              {t('rename')}
            </Button>
            <Button variant="ghost" className="text-danger" onClick={() => setMode('delete')}>
              {t('delete')}
            </Button>
          </>
        )}
      </div>
      <ConfirmDialog
        open={mode === 'delete'}
        onOpenChange={close}
        destructive
        loading={change.isPending}
        title={t('confirm')}
        description={report.title + ' · ' + t('keep')}
        confirmLabel={t('delete')}
        cancelLabel={t('cancel')}
        onConfirm={() => change.mutate({ type: 'delete', id: report.id }, { onSuccess: close })}
      />
    </article>
  )
}

export function ReportHistory({ compact = false }: { compact?: boolean }) {
  const {
    library: { reports },
  } = useReports()
  const { t } = useCopy()
  return (
    <section>
      <h2 className="text-lg font-semibold">{t(compact ? 'recent' : 'history')}</h2>
      {!reports.length && <EmptyState className="mt-4" title={t('noReports')} />}
      {reports.slice(0, compact ? 3 : undefined).map((report) => (
        <HistoryRow key={report.id} report={report} compact={compact} />
      ))}
    </section>
  )
}
export function SavedVideos({ compact = false }: { compact?: boolean }) {
  const {
    library: { saved },
  } = useReports()
  const { t } = useCopy()
  return (
    <section className="space-y-4">
      <h2 className="text-lg font-semibold">{t(compact ? 'inspiration' : 'bookmarks')}</h2>
      {!saved.length && <EmptyState title={t('noVideos')} />}
      <div className="analyst-videos">
        {saved.slice(0, compact ? 2 : undefined).map((s) => (
          <VideoReferenceCard
            variant={compact ? 'compact' : 'full'}
            key={s.reportId + s.video.id}
            {...s}
          />
        ))}
      </div>
    </section>
  )
}
