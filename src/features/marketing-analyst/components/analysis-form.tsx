import { useState } from 'react'
import { FormProvider, useForm, useWatch } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { ChevronDown, ChevronRight } from 'lucide-react'
import { Button } from '@/shared/components/ui/button'
import { categories, objectives, requestSchema } from '../schemas/analysis.schema'
import { useCopy } from '../hooks/use-analyst'
import type { AnalysisRequest, ShopDefaults } from '../types/analysis.types'
import { ProductInput } from './product-input'
import { AnalysisOptions } from './analysis-options'

interface FormProps {
  focused?: boolean
  shop?: ShopDefaults
  initial?: AnalysisRequest
  submit: (input: AnalysisRequest) => void
}
export function AnalysisForm({ shop, initial, submit, focused = false }: FormProps) {
  const { t } = useCopy()
  const [choosing, setChoosing] = useState(focused && !(initial?.category ?? shop?.category))
  const form = useForm<AnalysisRequest>({
    resolver: zodResolver(requestSchema),
    defaultValues: initial ?? {
      category: shop?.category,
      products: shop?.products?.length === 1 ? shop.products[0] : '',
      objective: 'all',
      period: '30',
      notes: '',
      urls: '',
      profiles: '',
      keywords: '',
    },
  })
  const {
    control,
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = form
  const category = useWatch({ control, name: 'category' })
  function choose(key: AnalysisRequest['category']) {
    setValue('category', key, { shouldDirty: true })
    setChoosing(false)
    requestAnimationFrame(() => form.setFocus('products'))
  }
  return (
    <FormProvider {...form}>
      <form
        aria-label={t('quick')}
        className="space-y-4"
        onSubmit={handleSubmit(submit)}
        noValidate
      >
        {focused && (
          <h2 className="type-section font-bold">{t(choosing ? 'selling' : 'productQuestion')}</h2>
        )}
        {choosing ? (
          <div className="divide-y">
            {categories.map((key) => (
              <Button
                type="button"
                variant="ghost"
                key={key}
                className="w-full justify-between rounded-none py-4 text-base"
                autoFocus={category === key}
                aria-pressed={category === key}
                onClick={() => choose(key)}
              >
                {t(key)}
                <ChevronRight size={16} />
              </Button>
            ))}
          </div>
        ) : (
          <>
            <div className={focused ? 'space-y-4' : 'analyst-fields'}>
              {focused && category ? (
                <div className="flex items-center justify-between border-b">
                  <span>{t(category)}</span>
                  <Button type="button" variant="link" onClick={() => setChoosing(true)}>
                    {t('change')}
                  </Button>
                </div>
              ) : (
                <div className="min-w-0">
                  <label className="block font-semibold" htmlFor="analyst-category">
                    {t('category')}
                  </label>
                  <div className="relative mt-2">
                    <select
                      id="analyst-category"
                      className="field-control block min-h-12 appearance-none pr-10 invalid:text-placeholder forced-colors:appearance-auto"
                      required
                      aria-invalid={!!errors.category}
                      aria-describedby={errors.category ? 'category-error' : undefined}
                      {...register('category')}
                    >
                      <option value="">{t('choose')}</option>
                      {categories.map((key) => (
                        <option key={key} value={key}>
                          {t(key)}
                        </option>
                      ))}
                    </select>
                    <ChevronDown
                      aria-hidden
                      size={16}
                      className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-text-secondary forced-colors:hidden"
                    />
                  </div>
                  {errors.category && (
                    <p id="category-error" role="alert" className="mt-2 text-danger">
                      {t('choose')}
                    </p>
                  )}
                </div>
              )}
              <ProductInput products={shop?.products} />
            </div>
            <fieldset className="min-w-0">
              <legend className="font-semibold">{t('goal')}</legend>
              <div className="grid auto-rows-fr overflow-hidden rounded-ds-md border border-border-card sm:grid-cols-2 sm:gap-x-4 sm:gap-y-2 sm:overflow-visible sm:rounded-none sm:border-0">
                {objectives.map((key) => (
                  <label
                    key={key}
                    className="flex min-h-control cursor-pointer items-center gap-3 border-border-card px-3 py-2 font-normal text-text-secondary hover:bg-row-hover has-checked:bg-surface-shell has-checked:font-semibold has-checked:text-text-primary max-sm:not-last:border-b sm:min-h-12 sm:rounded-ds-md sm:border sm:has-checked:border-brand"
                  >
                    <input
                      type="radio"
                      className="size-4 shrink-0"
                      value={key}
                      {...register('objective')}
                    />
                    {t('focus_' + key)}
                  </label>
                ))}
              </div>
            </fieldset>
            <AnalysisOptions />
            <Button className="w-full" size="lg" type="submit" disabled={isSubmitting}>
              {t('analyze')}
            </Button>
          </>
        )}
      </form>
    </FormProvider>
  )
}
