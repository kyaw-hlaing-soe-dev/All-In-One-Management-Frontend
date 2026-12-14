import { zodResolver } from '@hookform/resolvers/zod'
import type { ReactNode } from 'react'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { PageHeader } from '@/shared/components/common/page-header'
import { Button } from '@/shared/components/ui/button'
import {
  marketingPlanRequestSchema,
  type MarketingPlanFormValues,
} from '../schemas/marketing-planner.schema'
import { marketingProducts } from '../mocks/marketing-products.mock'
import type { MarketingPlanRequest } from '../types/marketing-planner.types'

interface MarketingPlanFormProps {
  onBack: () => void
  onGenerate: (request: MarketingPlanRequest) => void
}

export function MarketingPlanForm({ onBack, onGenerate }: MarketingPlanFormProps) {
  const { t, i18n } = useTranslation('marketingPlanner')
  const language = i18n.language === 'my' ? 'my' : 'en'
  const form = useForm<MarketingPlanFormValues, unknown, MarketingPlanRequest>({
    resolver: zodResolver(marketingPlanRequestSchema),
    defaultValues: { goal: 'increase-sales', productId: '', platform: 'both', durationDays: 7 },
  })

  return (
    <div className="mx-auto w-full max-w-3xl space-y-6 pb-10">
      <PageHeader
        title={t('createTitle')}
        description={t('createDescription')}
        actions={
          <Button type="button" variant="outline" onClick={onBack}>
            {t('backToPlans')}
          </Button>
        }
      />
      <form
        className="space-y-5 rounded-ds-lg border border-[var(--color-border-card)] bg-[var(--color-surface)] p-panel md:p-6"
        onSubmit={form.handleSubmit((values) => onGenerate(values))}
        noValidate
      >
        <Field label={t('goal')} id="planner-goal" error={form.formState.errors.goal?.message}>
          <select id="planner-goal" className="field-control" {...form.register('goal')}>
            <option value="increase-sales">{t('goalIncreaseSales')}</option>
            <option value="promote-new-product">{t('goalPromoteProduct')}</option>
            <option value="clear-old-stock">{t('goalClearStock')}</option>
            <option value="increase-brand-awareness">{t('goalBrandAwareness')}</option>
          </select>
        </Field>
        <Field
          label={t('product')}
          id="planner-product"
          error={form.formState.errors.productId?.message}
        >
          <select id="planner-product" className="field-control" {...form.register('productId')}>
            <option value="">{t('chooseProduct')}</option>
            {marketingProducts.map((product) => (
              <option key={product.id} value={product.id}>
                {product.name[language]}
              </option>
            ))}
          </select>
        </Field>
        <Field
          label={t('platform')}
          id="planner-platform"
          error={form.formState.errors.platform?.message}
        >
          <select id="planner-platform" className="field-control" {...form.register('platform')}>
            <option value="tiktok">TikTok</option>
            <option value="facebook">Facebook</option>
            <option value="both">{t('bothPlatforms')}</option>
          </select>
        </Field>
        <Field
          label={t('durationLabel')}
          id="planner-duration"
          error={form.formState.errors.durationDays?.message}
        >
          <select
            id="planner-duration"
            className="field-control"
            {...form.register('durationDays')}
          >
            <option value={7}>{t('duration', { count: 7 })}</option>
            <option value={14}>{t('duration', { count: 14 })}</option>
            <option value={30}>{t('duration', { count: 30 })}</option>
          </select>
        </Field>
        <p className="type-secondary">{t('mockGenerationNote')}</p>
        <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <Button type="button" variant="outline" onClick={onBack}>
            {t('cancel')}
          </Button>
          <Button type="submit">{t('generatePlan')}</Button>
        </div>
      </form>
    </div>
  )
}

function Field({
  label,
  id,
  error,
  children,
}: {
  label: string
  id: string
  error?: string
  children: ReactNode
}) {
  const { t } = useTranslation('marketingPlanner')
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="block text-sm font-medium text-[var(--color-label)]">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} role="alert" className="text-sm text-[var(--color-danger)]">
          {t(error)}
        </p>
      )}
    </div>
  )
}
