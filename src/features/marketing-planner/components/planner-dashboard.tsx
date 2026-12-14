import { CalendarDays, Clock3, FileText, Pencil, Plus, Sparkles, Eye, Trash2 } from 'lucide-react'
import { useState } from 'react'
import { useSearchParams } from 'react-router'
import { useTranslation } from 'react-i18next'
import { PageHeader } from '@/shared/components/common/page-header'
import { Badge } from '@/shared/components/ui/badge'
import { Button } from '@/shared/components/ui/button'
import { Card, CardContent } from '@/shared/components/ui/card'
import { EmptyState } from '@/shared/components/feedback/empty-state'
import { ConfirmDialog } from '@/shared/components/feedback/confirm-dialog'
import type { MarketingPlan } from '../types/marketing-planner.types'

interface PlannerDashboardProps {
  plans: MarketingPlan[]
  onDeletePlan: (planId: string) => void
  onClearPlans: () => void
}

const summaryCards = [
  { key: 'savedPlans', icon: FileText, destination: 'saved' },
  { key: 'draftPlans', icon: Clock3, destination: 'draft' },
  { key: 'scheduledContent', icon: CalendarDays, destination: 'calendar' },
] as const

export function PlannerDashboard({ plans, onDeletePlan, onClearPlans }: PlannerDashboardProps) {
  const { t, i18n } = useTranslation('marketingPlanner')
  const language = i18n.language === 'my' ? 'my' : 'en'
  const [searchParams, setSearchParams] = useSearchParams()
  const [deletePlanId, setDeletePlanId] = useState<string | null>(null)
  const [confirmClear, setConfirmClear] = useState(false)
  const filter = searchParams.get('filter') === 'draft' ? 'draft' : 'saved'
  const savedCount = plans.length
  const draftCount = plans.filter((plan) => plan.status === 'draft').length
  const scheduledContentCount = plans.reduce(
    (count, plan) => count + plan.content.filter((item) => item.status === 'scheduled').length,
    0,
  )
  const visiblePlans = filter === 'draft' ? plans.filter((plan) => plan.status === 'draft') : plans

  const goTo = (view: string, extra: Record<string, string> = {}) => {
    setSearchParams({ view, ...extra })
  }

  return (
    <div className="mx-auto w-full max-w-[1320px] space-y-6 pb-10">
      <PageHeader
        title={t('title')}
        description={t('description')}
        actions={
          <div className="flex flex-wrap gap-2">
            <Button
              type="button"
              variant="outline"
              disabled={!plans.length}
              onClick={() => setConfirmClear(true)}
            >
              <Trash2 className="size-4" aria-hidden="true" />
              {t('clearDemoData')}
            </Button>
            <Button type="button" onClick={() => goTo('create')}>
              <Plus className="size-4" aria-hidden="true" />
              {t('createPlan')}
            </Button>
          </div>
        }
      />

      <section aria-label={t('summary')} className="grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
        {summaryCards.map(({ key, icon: Icon, destination }) => {
          const value =
            key === 'savedPlans'
              ? savedCount
              : key === 'draftPlans'
                ? draftCount
                : scheduledContentCount
          const active =
            destination === 'calendar'
              ? searchParams.get('view') === 'calendar'
              : searchParams.get('filter') === destination
          return (
            <button
              key={key}
              type="button"
              onClick={() =>
                destination === 'calendar'
                  ? goTo('calendar', { calendarView: 'week' })
                  : goTo('dashboard', { filter: destination })
              }
              aria-current={active ? 'page' : undefined}
              className="group rounded-ds-lg text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              <Card
                className={`h-full transition-colors group-hover:bg-[var(--color-row-hover)] ${active ? 'border-[var(--color-text-body)]' : ''}`}
              >
                <CardContent className="flex min-h-28 items-center gap-4 pt-panel">
                  <div className="grid size-11 shrink-0 place-items-center rounded-ds-lg bg-[var(--color-surface-shell)] text-[var(--color-text-body)]">
                    <Icon className="size-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="type-secondary">{t(key)}</p>
                    <p className="mt-1 text-2xl font-semibold tabular-nums text-[var(--color-text-body)]">
                      {value}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </button>
          )
        })}
      </section>

      <section aria-label={t('recentPlans')} className="space-y-3">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className="type-section">
              {filter === 'draft' ? t('draftPlans') : t('recentPlans')}
            </h2>
            <p className="mt-1 type-secondary">
              {filter === 'draft' ? t('draftDescription') : t('recentDescription')}
            </p>
          </div>
          <span className="type-secondary">{t('planCount', { count: visiblePlans.length })}</span>
        </div>

        {visiblePlans.length === 0 ? (
          <EmptyState title={t('noPlans')} description={t('noDraftsHelp')} />
        ) : (
          <div className="grid gap-3">
            {visiblePlans.map((plan) => (
              <Card key={plan.id} aria-label={plan.name[language]} role="article">
                <CardContent className="flex flex-col gap-4 pt-panel md:flex-row md:items-center md:justify-between">
                  <div className="min-w-0 space-y-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="type-card">{plan.name[language]}</h3>
                      <Badge variant={plan.status === 'draft' ? 'warning' : 'success'}>
                        {t(plan.status)}
                      </Badge>
                    </div>
                    <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-[var(--color-muted-text)]">
                      <span className="inline-flex items-center gap-2">
                        <CalendarDays className="size-4 shrink-0" aria-hidden="true" />
                        {t('duration', { count: plan.durationDays })}
                      </span>
                      <span className="inline-flex items-center gap-2">
                        <Sparkles className="size-4 shrink-0" aria-hidden="true" />
                        {t(plan.platform)}
                      </span>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-2 md:flex">
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => goTo('plan', { id: plan.id, mode: 'view' })}
                    >
                      <Eye className="size-4" aria-hidden="true" />
                      {t('view')}
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => goTo('plan', { id: plan.id, mode: 'edit' })}
                    >
                      <Pencil className="size-4" aria-hidden="true" />
                      {t('edit')}
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      aria-label={`${t('deletePlan')} ${plan.name[language]}`}
                      onClick={() => setDeletePlanId(plan.id)}
                    >
                      <Trash2 className="size-4" aria-hidden="true" />
                      <span className="hidden sm:inline">{t('deletePlan')}</span>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </section>

      <ConfirmDialog
        open={deletePlanId !== null}
        onOpenChange={(open) => !open && setDeletePlanId(null)}
        title={t('deletePlanConfirmTitle')}
        description={t('deletePlanConfirmDescription')}
        confirmLabel={t('delete')}
        cancelLabel={t('cancel')}
        destructive
        onConfirm={() => {
          if (deletePlanId) onDeletePlan(deletePlanId)
          setDeletePlanId(null)
        }}
      />
      <ConfirmDialog
        open={confirmClear}
        onOpenChange={setConfirmClear}
        title={t('clearDemoConfirmTitle')}
        description={t('clearDemoConfirmDescription')}
        confirmLabel={t('clearDemoData')}
        cancelLabel={t('cancel')}
        destructive
        onConfirm={() => {
          onClearPlans()
          setConfirmClear(false)
        }}
      />
    </div>
  )
}
