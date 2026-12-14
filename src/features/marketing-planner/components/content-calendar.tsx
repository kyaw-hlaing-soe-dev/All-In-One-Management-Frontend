import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router'
import { useTranslation } from 'react-i18next'
import type { TFunction } from 'i18next'
import { Check, ChevronLeft, ChevronRight, Eye, Pencil } from 'lucide-react'
import { PageHeader } from '@/shared/components/common/page-header'
import { EmptyState } from '@/shared/components/feedback/empty-state'
import { Badge } from '@/shared/components/ui/badge'
import { Button } from '@/shared/components/ui/button'
import { Card, CardContent } from '@/shared/components/ui/card'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/shared/components/ui/dialog'
import { marketingContentEditSchema } from '../schemas/marketing-planner.schema'
import type { MarketingContent, MarketingPlan } from '../types/marketing-planner.types'

interface ContentCalendarProps {
  plans: MarketingPlan[]
  onBack: () => void
  onOpenPlan: (planId: string) => void
  onUpdateContent: (planId: string, contentId: string, update: Partial<MarketingContent>) => void
  onMarkPosted: (planId: string, contentId: string) => void
}

interface CalendarEntry {
  plan: MarketingPlan
  item: MarketingContent
}

const dateKey = (date: Date) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`

function mondayOf(date: Date) {
  const start = new Date(date.getFullYear(), date.getMonth(), date.getDate())
  start.setDate(start.getDate() - ((start.getDay() + 6) % 7))
  return start
}

function dateLabel(date: Date, language: string) {
  return new Intl.DateTimeFormat(language, {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  }).format(date)
}

export function ContentCalendar({
  plans,
  onBack,
  onOpenPlan,
  onUpdateContent,
  onMarkPosted,
}: ContentCalendarProps) {
  const { t, i18n } = useTranslation('marketingPlanner')
  const language = i18n.language === 'my' ? 'my' : 'en'
  const [searchParams, setSearchParams] = useSearchParams()
  const view = searchParams.get('calendarView') === 'month' ? 'month' : 'week'
  const [anchor, setAnchor] = useState(() => new Date())
  const [active, setActive] = useState<CalendarEntry | null>(null)
  const [editing, setEditing] = useState(false)
  const [editError, setEditError] = useState('')

  const entries = useMemo(
    () =>
      plans.flatMap((plan) =>
        plan.status === 'scheduled'
          ? plan.content
              .filter((item) => item.status === 'scheduled' || item.status === 'posted')
              .map((item) => ({ plan, item }))
          : [],
      ),
    [plans],
  )

  const firstVisible =
    view === 'week'
      ? mondayOf(anchor)
      : mondayOf(new Date(anchor.getFullYear(), anchor.getMonth(), 1))
  const dates = useMemo(() => {
    if (view === 'week') {
      return Array.from({ length: 7 }, (_, index) => {
        const date = new Date(firstVisible)
        date.setDate(date.getDate() + index)
        return date
      })
    }
    const lastDay = new Date(anchor.getFullYear(), anchor.getMonth() + 1, 0)
    const totalDays = Math.ceil((lastDay.getDate() + ((firstVisible.getDay() + 6) % 7)) / 7) * 7
    return Array.from({ length: totalDays }, (_, index) => {
      const date = new Date(firstVisible)
      date.setDate(date.getDate() + index)
      return date
    })
  }, [anchor, firstVisible, view])

  const currentTitle =
    view === 'month'
      ? new Intl.DateTimeFormat(language, { month: 'long', year: 'numeric' }).format(anchor)
      : `${dateLabel(dates[0], language)} – ${dateLabel(dates[dates.length - 1], language)}`

  const stepPeriod = (amount: number) => {
    setAnchor((current) => {
      const next = new Date(current)
      if (view === 'month') {
        next.setDate(1)
        next.setMonth(next.getMonth() + amount)
      } else {
        next.setDate(next.getDate() + amount * 7)
      }
      return next
    })
  }

  const setView = (nextView: 'week' | 'month') => {
    setSearchParams({ view: 'calendar', calendarView: nextView })
  }

  const saveContentEdit = () => {
    if (!active) return
    const parsed = marketingContentEditSchema.safeParse({
      idea: active.item.idea[language],
      contentType: active.item.contentType[language],
      caption: active.item.caption[language],
      hashtags: active.item.hashtags.join(' '),
      scheduledAt: active.item.scheduledAt,
    })
    if (!parsed.success) {
      setEditError(t(parsed.error.issues[0]?.message ?? 'fieldRequired'))
      return
    }
    onUpdateContent(active.plan.id, active.item.id, active.item)
    setEditing(false)
    setActive(null)
    setEditError('')
  }

  const updateActive = (
    key: 'idea' | 'contentType' | 'caption' | 'hashtags' | 'scheduledAt',
    value: string,
  ) => {
    if (!active) return
    const item = active.item
    const nextItem: MarketingContent =
      key === 'hashtags'
        ? { ...item, hashtags: value.split(/\s+/).filter(Boolean) }
        : key === 'scheduledAt'
          ? { ...item, scheduledAt: value }
          : { ...item, [key]: { ...item[key], [language]: value } }
    setActive({ ...active, item: nextItem })
  }

  const openItem = (entry: CalendarEntry, edit = false) => {
    setActive({ plan: entry.plan, item: { ...entry.item } })
    setEditing(edit)
    setEditError('')
  }

  return (
    <div className="mx-auto w-full max-w-[1320px] space-y-5 pb-10">
      <PageHeader
        title={t('calendarTitle')}
        description={t('calendarDescription')}
        actions={
          <Button type="button" variant="outline" onClick={onBack}>
            {t('backToPlans')}
          </Button>
        }
      />

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2">
          <Button
            type="button"
            variant="outline"
            size="icon"
            onClick={() => stepPeriod(-1)}
            aria-label={t('previousPeriod')}
          >
            <ChevronLeft className="size-4" aria-hidden="true" />
          </Button>
          <h2 className="min-w-36 text-center type-subsection">{currentTitle}</h2>
          <Button
            type="button"
            variant="outline"
            size="icon"
            onClick={() => stepPeriod(1)}
            aria-label={t('nextPeriod')}
          >
            <ChevronRight className="size-4" aria-hidden="true" />
          </Button>
        </div>
        <div
          className="inline-flex w-fit rounded-ds-md border border-[var(--color-border-control)] p-1"
          aria-label={t('calendarView')}
        >
          {(['week', 'month'] as const).map((option) => (
            <Button
              key={option}
              type="button"
              size="sm"
              variant={view === option ? 'default' : 'ghost'}
              aria-pressed={view === option}
              onClick={() => setView(option)}
            >
              {t(option)}
            </Button>
          ))}
        </div>
      </div>

      {entries.length === 0 ? (
        <EmptyState title={t('noScheduledContent')} description={t('confirmToCalendar')} />
      ) : view === 'week' ? (
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {dates.map((date) => (
            <DayColumn
              key={dateKey(date)}
              date={date}
              entries={entries.filter(
                (entry) => entry.item.scheduledAt.slice(0, 10) === dateKey(date),
              )}
              language={language}
              onOpen={openItem}
              onMarkPosted={onMarkPosted}
              t={t}
            />
          ))}
        </div>
      ) : (
        <div className="overflow-x-auto rounded-ds-lg border border-[var(--color-border-card)] bg-[var(--color-surface)]">
          <div className="grid min-w-[720px] grid-cols-7 border-b border-[var(--color-border-card)] bg-[var(--color-surface-shell)]">
            {['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'].map((day) => (
              <div key={day} className="px-2 py-3 text-center text-sm font-medium">
                {t(day)}
              </div>
            ))}
          </div>
          <div className="grid min-w-[720px] grid-cols-7">
            {dates.map((date) => {
              const dayEntries = entries.filter(
                (entry) => entry.item.scheduledAt.slice(0, 10) === dateKey(date),
              )
              const sameMonth = date.getMonth() === anchor.getMonth()
              return (
                <div
                  key={dateKey(date)}
                  className={`min-h-32 border-b border-r border-[var(--color-border-card)] p-2 ${sameMonth ? '' : 'bg-[var(--color-surface-shell)] text-[var(--color-muted-text)]'}`}
                >
                  <p className="mb-2 text-sm font-semibold tabular-nums">{date.getDate()}</p>
                  <div className="space-y-1.5">
                    {dayEntries.map((entry) => (
                      <CalendarItem
                        key={entry.item.id}
                        entry={entry}
                        language={language}
                        onOpen={openItem}
                        onMarkPosted={onMarkPosted}
                        compact
                        t={t}
                      />
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}

      <p className="type-secondary">{t('calendarPlanHint')}</p>

      <Dialog open={Boolean(active)} onOpenChange={(open) => !open && setActive(null)}>
        {active && (
          <DialogContent className="w-[min(94vw,42rem)]">
            <DialogHeader>
              <DialogTitle>{t(editing ? 'editContent' : 'contentDetails')}</DialogTitle>
              <DialogDescription>
                {active.plan.name[language]} · {t(active.item.platform)}
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <ContentField
                label={t('contentIdea')}
                value={active.item.idea[language]}
                editable={editing}
                onChange={(value) => updateActive('idea', value)}
              />
              <ContentField
                label={t('contentType')}
                value={active.item.contentType[language]}
                editable={editing}
                onChange={(value) => updateActive('contentType', value)}
              />
              <ContentField
                label={t('caption')}
                value={active.item.caption[language]}
                editable={editing}
                onChange={(value) => updateActive('caption', value)}
              />
              <label className="block space-y-1.5">
                <span className="text-sm font-medium">{t('hashtags')}</span>
                <input
                  className="field-control"
                  value={active.item.hashtags.join(' ')}
                  disabled={!editing}
                  onChange={(event) => updateActive('hashtags', event.target.value)}
                />
              </label>
              <label className="block space-y-1.5">
                <span className="text-sm font-medium">{t('postingDateTime')}</span>
                <input
                  type="datetime-local"
                  className="field-control"
                  value={active.item.scheduledAt}
                  disabled={!editing}
                  onChange={(event) => updateActive('scheduledAt', event.target.value)}
                />
              </label>
              {editError && (
                <p role="alert" className="text-sm text-[var(--color-danger)]">
                  {editError}
                </p>
              )}
              <div className="flex flex-wrap justify-between gap-2">
                <Button type="button" variant="outline" onClick={() => onOpenPlan(active.plan.id)}>
                  {t('openPlan')}
                </Button>
                {!editing && (
                  <Button type="button" onClick={() => setEditing(true)}>
                    <Pencil className="size-4" aria-hidden="true" />
                    {t('editContent')}
                  </Button>
                )}
                {editing && (
                  <Button type="button" onClick={saveContentEdit}>
                    {t('saveChanges')}
                  </Button>
                )}
              </div>
            </div>
          </DialogContent>
        )}
      </Dialog>
    </div>
  )
}

function DayColumn({
  date,
  entries,
  language,
  onOpen,
  onMarkPosted,
  t,
}: {
  date: Date
  entries: CalendarEntry[]
  language: 'en' | 'my'
  onOpen: (entry: CalendarEntry, edit?: boolean) => void
  onMarkPosted: (planId: string, contentId: string) => void
  t: TFunction<'marketingPlanner'>
}) {
  return (
    <Card>
      <CardContent className="space-y-3 pt-panel">
        <h3 className="type-card">{dateLabel(date, language)}</h3>
        {entries.length ? (
          <div className="space-y-2">
            {entries.map((entry) => (
              <CalendarItem
                key={entry.item.id}
                entry={entry}
                language={language}
                onOpen={onOpen}
                onMarkPosted={onMarkPosted}
                t={t}
              />
            ))}
          </div>
        ) : (
          <p className="text-sm text-[var(--color-muted-text)]">{t('noContentThisDay')}</p>
        )}
      </CardContent>
    </Card>
  )
}

function CalendarItem({
  entry,
  language,
  onOpen,
  onMarkPosted,
  compact = false,
  t,
}: {
  entry: CalendarEntry
  language: 'en' | 'my'
  onOpen: (entry: CalendarEntry, edit?: boolean) => void
  onMarkPosted: (planId: string, contentId: string) => void
  compact?: boolean
  t: TFunction<'marketingPlanner'>
}) {
  const { plan, item } = entry
  return (
    <article
      className={`rounded-ds-md border border-[var(--color-border-card)] bg-[var(--color-surface)] ${compact ? 'p-2' : 'p-3'}`}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="truncate text-sm font-medium">{item.idea[language]}</p>
          <p className="mt-1 text-xs text-[var(--color-muted-text)]">
            {t(item.platform)} · {item.scheduledAt.slice(11, 16)}
          </p>
        </div>
        <Badge variant={item.status === 'posted' ? 'success' : 'info'}>{t(item.status)}</Badge>
      </div>
      {!compact && (
        <p className="mt-1 text-xs text-[var(--color-muted-text)]">{plan.name[language]}</p>
      )}
      <div className={`mt-2 grid gap-1.5 ${compact ? 'grid-cols-3' : 'grid-cols-2'}`}>
        <Button
          type="button"
          size="sm"
          variant="ghost"
          aria-label={t('view')}
          title={compact ? t('view') : undefined}
          onClick={() => onOpen(entry)}
        >
          <Eye className="size-3.5" aria-hidden="true" />
          {!compact && t('view')}
        </Button>
        <Button
          type="button"
          size="sm"
          variant="ghost"
          aria-label={t('edit')}
          title={compact ? t('edit') : undefined}
          onClick={() => onOpen(entry, true)}
        >
          <Pencil className="size-3.5" aria-hidden="true" />
          {!compact && t('edit')}
        </Button>
        {item.status === 'scheduled' ? (
          <Button
            type="button"
            size="sm"
            variant={compact ? 'ghost' : 'outline'}
            aria-label={t('markPosted')}
            title={compact ? t('markPosted') : undefined}
            onClick={() => onMarkPosted(plan.id, item.id)}
          >
            {compact ? <Check className="size-3.5" aria-hidden="true" /> : t('markPosted')}
          </Button>
        ) : (
          <span className="flex items-center justify-center text-xs text-[var(--color-success)]">
            {t('posted')}
          </span>
        )}
      </div>
    </article>
  )
}

function ContentField({
  label,
  value,
  editable,
  onChange,
}: {
  label: string
  value: string
  editable: boolean
  onChange: (value: string) => void
}) {
  return (
    <label className="block space-y-1.5">
      <span className="text-sm font-medium">{label}</span>
      {editable ? (
        <textarea
          className="field-control min-h-20 resize-y"
          value={value}
          onChange={(event) => onChange(event.target.value)}
        />
      ) : (
        <p className="rounded-ds-md border border-[var(--color-border-card)] bg-[var(--color-surface-shell)] p-3 text-sm">
          {value}
        </p>
      )}
    </label>
  )
}
