import { CalendarClock, Check, Clock3, Pencil, Save, Trash2 } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { PageHeader } from '@/shared/components/common/page-header'
import { Button } from '@/shared/components/ui/button'
import { Badge } from '@/shared/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/components/ui/card'
import { Input } from '@/shared/components/ui/input'
import { ConfirmDialog } from '@/shared/components/feedback/confirm-dialog'
import { formatYangonDateTime } from '@/shared/lib/date'
import { regenerateMarketingContent, regenerateMarketingPlan } from '../mocks/marketing-plans.mock'
import type { MarketingPlan } from '../types/marketing-planner.types'
import { PlannerTextField } from './planner-text-field'

interface MarketingPlanEditorProps {
  plan: MarketingPlan
  editable: boolean
  isSaved: boolean
  onBack: () => void
  onEdit?: () => void
  onSave: (plan: MarketingPlan) => void
  onDeletePlan?: () => void
  onConfirmSchedule?: (plan: MarketingPlan) => void
  onOpenCalendar?: () => void
}

export function MarketingPlanEditor({
  plan: initialPlan,
  editable,
  isSaved,
  onBack,
  onEdit,
  onSave,
  onDeletePlan,
  onConfirmSchedule,
  onOpenCalendar,
}: MarketingPlanEditorProps) {
  const { t, i18n } = useTranslation('marketingPlanner')
  const language = i18n.language === 'my' ? 'my' : 'en'
  const [plan, setPlan] = useState(() => structuredClone(initialPlan))
  const [confirmDelete, setConfirmDelete] = useState(false)

  const updateCopy = (key: 'name' | 'strategy' | 'targetAudience', value: string) => {
    setPlan((current) => ({ ...current, [key]: { ...current[key], [language]: value } }))
  }

  const updateContent = (item: MarketingPlan['content'][number]) => {
    setPlan((current) => ({
      ...current,
      content: current.content.map((content) => (content.id === item.id ? item : content)),
    }))
  }

  const deleteContent = (id: string) => {
    setPlan((current) => ({
      ...current,
      content: current.content.filter((content) => content.id !== id),
    }))
  }

  return (
    <div className="mx-auto w-full max-w-4xl space-y-5 pb-10">
      <PageHeader
        title={isSaved ? plan.name[language] : t('generatedTitle')}
        description={t('reviewDescription')}
        titleClassName="xl:whitespace-nowrap"
        contentClassName="!max-w-[1400px]"
        actions={
          <div className="flex flex-wrap gap-2 xl:flex-nowrap">
            <Button
              type="button"
              variant="outline"
              className="shrink-0 whitespace-nowrap [overflow-wrap:normal]"
              onClick={onBack}
            >
              {t('backToPlans')}
            </Button>
            {!editable && onEdit && (
              <Button
                type="button"
                className="shrink-0 whitespace-nowrap [overflow-wrap:normal]"
                onClick={onEdit}
              >
                <Pencil className="size-4" aria-hidden="true" />
                {t('editPlan')}
              </Button>
            )}
            {isSaved && editable && onDeletePlan && (
              <Button
                type="button"
                variant="destructive"
                className="shrink-0 whitespace-nowrap [overflow-wrap:normal]"
                onClick={() => setConfirmDelete(true)}
              >
                <Trash2 className="size-4" aria-hidden="true" />
                {t('deletePlan')}
              </Button>
            )}
            {plan.status === 'scheduled' && onOpenCalendar && (
              <Button
                type="button"
                variant="outline"
                className="shrink-0 whitespace-nowrap [overflow-wrap:normal]"
                onClick={onOpenCalendar}
              >
                <CalendarClock className="size-4" aria-hidden="true" />
                {t('openCalendar')}
              </Button>
            )}
          </div>
        }
      />

      <Card>
        <CardHeader className="flex-row items-start justify-between">
          <div className="min-w-0 flex-1 space-y-3">
            {editable ? (
              <label className="block space-y-1.5">
                <span className="text-sm font-medium">{t('planName')}</span>
                <Input
                  className="field-control"
                  value={plan.name[language]}
                  onChange={(event) => updateCopy('name', event.target.value)}
                  aria-label={t('planName')}
                />
              </label>
            ) : (
              <CardTitle>{plan.name[language]}</CardTitle>
            )}
            <div className="flex flex-wrap gap-2">
              <Badge variant={plan.status === 'draft' ? 'warning' : 'success'}>
                {t(isSaved ? plan.status : 'unsaved')}
              </Badge>
              <Badge variant="neutral">{t(plan.goal)}</Badge>
              <Badge variant="neutral">{t('duration', { count: plan.durationDays })}</Badge>
              <Badge variant="neutral">{t(plan.platform)}</Badge>
            </div>
            <p className="type-secondary">
              {t('product')}: {plan.productName[language]}
            </p>
          </div>
        </CardHeader>
        <CardContent className="space-y-5">
          <PlannerTextField
            id="plan-strategy"
            label={t('strategy')}
            value={plan.strategy[language]}
            editable={editable}
            onChange={(value) => updateCopy('strategy', value)}
          />
          <PlannerTextField
            id="plan-audience"
            label={t('targetAudience')}
            value={plan.targetAudience[language]}
            editable={editable}
            onChange={(value) => updateCopy('targetAudience', value)}
          />
          <section className="space-y-2">
            <h2 className="type-subsection">{t('recommendedTypes')}</h2>
            <ul className="flex flex-wrap gap-2">
              {plan.recommendedContentTypes.map((type, index) => (
                <li key={`${index}-${type.en}`}>
                  <Badge variant="neutral">{type[language]}</Badge>
                </li>
              ))}
            </ul>
          </section>
        </CardContent>
      </Card>

      <section className="space-y-3">
        <div>
          <h2 className="type-section">{t('contentIdeas')}</h2>
          <p className="mt-1 type-secondary">{t('contentIdeasHelp')}</p>
        </div>
        {plan.content.length === 0 ? (
          <Card>
            <CardContent className="pt-panel type-secondary">{t('noContentItems')}</CardContent>
          </Card>
        ) : null}
        {plan.content.map((item, index) => (
          <MarketingContentCard
            key={item.id}
            item={item}
            index={index}
            language={language}
            deletable={editable}
            isSaved={isSaved}
            onUpdate={updateContent}
            onDelete={() => deleteContent(item.id)}
            onSave={() => onSave(plan)}
          />
        ))}
      </section>

      <div className="sticky bottom-2 z-10 flex flex-col gap-2 rounded-ds-lg border border-[var(--color-border-card)] bg-[var(--color-surface)]/95 p-3 shadow-panel sm:flex-row sm:justify-end">
        {editable && plan.status === 'draft' && (
          <>
            <Button
              type="button"
              variant="outline"
              onClick={() => setPlan(regenerateMarketingPlan(plan))}
            >
              {t('regeneratePlan')}
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => setPlan(regenerateMarketingContent(plan))}
            >
              {t('regenerateContent')}
            </Button>
          </>
        )}
        {editable && (
          <Button type="button" onClick={() => onSave(plan)}>
            <Save className="size-4" aria-hidden="true" />
            {t(isSaved ? 'saveChanges' : 'savePlan')}
          </Button>
        )}
        {isSaved && plan.status === 'draft' && onConfirmSchedule && (
          <Button type="button" variant="outline" onClick={() => onConfirmSchedule(plan)}>
            <Check className="size-4" aria-hidden="true" />
            {t('confirmSchedule')}
          </Button>
        )}
      </div>

      <ConfirmDialog
        open={confirmDelete}
        onOpenChange={setConfirmDelete}
        title={t('deletePlanConfirmTitle')}
        description={t('deletePlanConfirmDescription')}
        confirmLabel={t('delete')}
        cancelLabel={t('cancel')}
        destructive
        onConfirm={() => {
          onDeletePlan?.()
          setConfirmDelete(false)
        }}
      />
    </div>
  )
}

function MarketingContentCard({
  item,
  index,
  language,
  deletable,
  isSaved,
  onUpdate,
  onDelete,
  onSave,
}: {
  item: MarketingPlan['content'][number]
  index: number
  language: 'en' | 'my'
  deletable: boolean
  isSaved: boolean
  onUpdate: (item: MarketingPlan['content'][number]) => void
  onDelete: () => void
  onSave: () => void
}) {
  const { t } = useTranslation('marketingPlanner')
  const [editing, setEditing] = useState(false)
  const [originalItem, setOriginalItem] = useState(item)

  const updateCopy = (
    key: 'idea' | 'contentType' | 'whyThisPost' | 'caption' | 'callToAction',
    value: string,
  ) => onUpdate({ ...item, [key]: { ...item[key], [language]: value } })

  const updateList = (
    key: 'creationSteps' | 'suggestedStructure' | 'practicalTips',
    value: string,
  ) =>
    onUpdate({
      ...item,
      [key]: value
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean)
        .map((line, index) => ({ ...item[key][index], [language]: line })),
    })

  const startEditing = () => {
    setOriginalItem(structuredClone(item))
    setEditing(true)
  }

  const cancelEditing = () => {
    onUpdate(originalItem)
    setEditing(false)
  }

  const saveEditing = () => {
    if (isSaved) onSave()
    setEditing(false)
  }

  const formattedDate = Number.isNaN(new Date(item.scheduledAt).getTime())
    ? item.scheduledAt
    : formatYangonDateTime(item.scheduledAt, language)

  return (
    <Card>
      <CardContent className="space-y-4 pt-panel">
        <div className="flex flex-col gap-3 border-b border-[var(--color-border-card)] pb-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="min-w-0 space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="type-card">{t('contentItem', { count: index + 1 })}</h3>
              <Badge variant="neutral">{t(item.platform)}</Badge>
              <Badge variant={item.status === 'proposed' ? 'warning' : 'success'}>
                {t(item.status)}
              </Badge>
            </div>
          </div>
          <div className="flex shrink-0 flex-wrap gap-2">
            {!editing ? (
              <Button
                type="button"
                size="sm"
                variant="outline"
                aria-label={`${t('editContent')} ${index + 1}`}
                onClick={startEditing}
              >
                <Pencil className="size-4" aria-hidden="true" />
                {t('editContent')}
              </Button>
            ) : (
              <>
                <Button type="button" size="sm" variant="outline" onClick={cancelEditing}>
                  {t('cancelEdit')}
                </Button>
                <Button type="button" size="sm" onClick={saveEditing}>
                  <Save className="size-4" aria-hidden="true" />
                  {t('saveContent')}
                </Button>
              </>
            )}
            {deletable && (
              <Button
                type="button"
                size="sm"
                variant="destructive"
                aria-label={`${t('deleteContent')} ${index + 1}`}
                onClick={onDelete}
              >
                <Trash2 className="size-4" aria-hidden="true" />
                {t('deleteContent')}
              </Button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
          <DetailSection title={t('contentIdea')}>
            <PlannerTextField
              label={t('contentIdea')}
              value={item.idea[language]}
              editable={editing}
              showLabel={false}
              displayStyle="plain"
              inputClassName="min-h-16 text-sm"
              ariaLabel={`${t('contentIdea')} ${index + 1}`}
              onChange={(value) => updateCopy('idea', value)}
            />
          </DetailSection>
          <DetailSection title={t('contentType')}>
            <PlannerTextField
              label={t('contentType')}
              value={item.contentType[language]}
              editable={editing}
              showLabel={false}
              displayStyle="plain"
              inputClassName="min-h-16 text-sm"
              ariaLabel={`${t('contentType')} ${index + 1}`}
              onChange={(value) => updateCopy('contentType', value)}
            />
          </DetailSection>
          <DetailSection title={t('whyThisPost')}>
            <PlannerTextField
              label={t('whyThisPost')}
              value={item.whyThisPost[language]}
              editable={editing}
              showLabel={false}
              displayStyle="plain"
              inputClassName="min-h-16 text-sm"
              ariaLabel={`${t('whyThisPost')} ${index + 1}`}
              onChange={(value) => updateCopy('whyThisPost', value)}
            />
          </DetailSection>
          <DetailSection title={t('howToCreate')}>
            <EditableList
              ariaLabel={`${t('howToCreate')} ${index + 1}`}
              value={item.creationSteps.map((step) => step[language])}
              editable={editing}
              onChange={(value) => updateList('creationSteps', value)}
            />
          </DetailSection>
          <DetailSection title={t('suggestedStructure')}>
            <EditableList
              ariaLabel={`${t('suggestedStructure')} ${index + 1}`}
              value={item.suggestedStructure.map((step) => step[language])}
              editable={editing}
              onChange={(value) => updateList('suggestedStructure', value)}
            />
          </DetailSection>
          <DetailSection title={t('practicalTips')}>
            <EditableList
              ariaLabel={`${t('practicalTips')} ${index + 1}`}
              value={item.practicalTips.map((tip) => tip[language])}
              editable={editing}
              onChange={(value) => updateList('practicalTips', value)}
            />
          </DetailSection>
          <DetailSection title={t('caption')}>
            <PlannerTextField
              label={t('caption')}
              value={item.caption[language]}
              editable={editing}
              showLabel={false}
              displayStyle="plain"
              inputClassName="min-h-16 text-sm"
              ariaLabel={`${t('caption')} ${index + 1}`}
              onChange={(value) => updateCopy('caption', value)}
            />
          </DetailSection>
          <DetailSection title={t('hashtags')}>
            {editing ? (
              <Input
                className="h-10"
                value={item.hashtags.join(' ')}
                onChange={(event) =>
                  onUpdate({
                    ...item,
                    hashtags: event.target.value.split(/\s+/).filter(Boolean),
                  })
                }
                aria-label={`${t('hashtags')} ${index + 1}`}
              />
            ) : (
              <div className="flex flex-wrap gap-1.5">
                {item.hashtags.map((hashtag) => (
                  <Badge key={hashtag} variant="neutral">
                    {hashtag}
                  </Badge>
                ))}
              </div>
            )}
          </DetailSection>
          <DetailSection title={t('callToAction')}>
            <PlannerTextField
              label={t('callToAction')}
              value={item.callToAction[language]}
              editable={editing}
              showLabel={false}
              displayStyle="plain"
              inputClassName="min-h-16 text-sm"
              ariaLabel={`${t('callToAction')} ${index + 1}`}
              onChange={(value) => updateCopy('callToAction', value)}
            />
          </DetailSection>
          <DetailSection title={t('suggestedPostingTime')}>
            {editing ? (
              <Input
                className="h-10"
                type="datetime-local"
                value={item.scheduledAt}
                onChange={(event) => onUpdate({ ...item, scheduledAt: event.target.value })}
                aria-label={`${t('postingDateTime')} ${index + 1}`}
              />
            ) : (
              <p className="flex items-center gap-2 text-sm leading-relaxed">
                <Clock3
                  className="size-4 shrink-0 text-[var(--color-muted-text)]"
                  aria-hidden="true"
                />
                <time dateTime={item.scheduledAt}>{formattedDate}</time>
              </p>
            )}
          </DetailSection>
        </div>
      </CardContent>
    </Card>
  )
}

function DetailSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="min-w-0 rounded-ds-md border border-[var(--color-border-card)] bg-[var(--color-surface-shell)] p-3">
      <h4 className="mb-2 text-sm font-semibold">{title}</h4>
      {children}
    </section>
  )
}

function EditableList({
  ariaLabel,
  value,
  editable,
  onChange,
}: {
  ariaLabel: string
  value: string[]
  editable: boolean
  onChange: (value: string) => void
}) {
  return editable ? (
    <textarea
      className="field-control min-h-20 resize-y text-sm"
      value={value.join('\n')}
      onChange={(event) => onChange(event.target.value)}
      aria-label={ariaLabel}
    />
  ) : (
    <ol className="space-y-1.5 text-sm leading-relaxed">
      {value.map((line, index) => (
        <li key={`${index}-${line}`} className="flex gap-2">
          <span className="font-semibold text-[var(--color-muted-text)]">{index + 1}.</span>
          <span>{line}</span>
        </li>
      ))}
    </ol>
  )
}
