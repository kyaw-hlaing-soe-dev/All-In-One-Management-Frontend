import { Ellipsis, Plus } from 'lucide-react'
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

function LibraryHeading({ title, compact }: { title: string; compact: boolean }) {
  const { t } = useCopy()
  return (
    <header className="flex items-center justify-between gap-2">
      <h2 className="type-subsection font-bold">{title}</h2>
      {!compact && (
        <Button asChild className="shrink-0 px-3">
          <Link aria-label={t('start')} to="?view=new">
            <Plus size={16} />
            <span className="max-sm:hidden">{t('start')}</span>
            <span className="sm:hidden">{t('newShort')}</span>
          </Link>
        </Button>
      )}
    </header>
  )
}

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
      <div className="min-w-0 basis-80 grow space-y-1">
        {mode === 'rename' ? (
          <form
            className="flex flex-wrap gap-2"
            onSubmit={handleSubmit(({ title }) =>
              change.mutate({ type: 'rename', id: report.id, title }, { onSuccess: close }),
            )}
          >
            <Input
              autoFocus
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
            className="type-card font-bold hover:underline"
            to={'?report=' + encodeURIComponent(report.id)}
          >
            {report.title}
          </Link>
        )}
        {report.title !== report.request.products && <p>{report.request.products}</p>}
        <p className="type-secondary">
          {report.recommendations[0]?.discovery[lang] ?? report.summary[lang]}
        </p>
        <p className="text-caption text-muted-text">
          {formatYangonDateTime(report.createdAt, lang)} · {t(report.request.category)}
          {!compact && (
            <>
              {' '}
              · {t(report.request.objective)} · {report.videos.length} {t('videosShort')}
            </>
          )}
        </p>
      </div>
      <div className="ml-auto flex flex-wrap gap-1">
        <Button asChild variant="outline">
          <Link to={'?report=' + encodeURIComponent(report.id)}>{t('open')}</Link>
        </Button>
        {!compact && !mode && (
          <details
            className="relative"
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget))
                event.currentTarget.open = false
            }}
            onKeyDown={(event) => {
              if (event.key === 'Escape') {
                event.currentTarget.open = false
                event.currentTarget.querySelector('summary')?.focus()
              }
            }}
          >
            <summary
              aria-label={t('reportActions') + ' · ' + report.title}
              className="grid size-control list-none place-items-center rounded-ds-md hover:bg-row-hover"
            >
              <Ellipsis size={18} />
            </summary>
            <div className="absolute right-0 z-10 grid w-44 rounded-ds-md border bg-surface p-1 shadow-panel">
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
            </div>
          </details>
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
    <section className="mx-auto max-w-3xl">
      <LibraryHeading title={t(compact ? 'recent' : 'history')} compact={compact} />
      {!reports.length && (
        <EmptyState className="mt-4" title={t('noReports')} description={t('emptyHistory')} />
      )}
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
    <section className="mx-auto max-w-5xl space-y-4">
      <LibraryHeading title={t(compact ? 'inspiration' : 'bookmarks')} compact={compact} />
      {!saved.length && <EmptyState title={t('noVideos')} />}
      <div className={compact ? 'analyst-evidence' : 'analyst-videos'}>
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
