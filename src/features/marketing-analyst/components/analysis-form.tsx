import { useState } from 'react'
import { FormProvider, useForm, useWatch } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { ChevronRight } from 'lucide-react'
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
        {focused && <h2 className="type-section">{t(choosing ? 'selling' : 'productQuestion')}</h2>}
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
                <div>
                  <label className="block font-semibold" htmlFor="analyst-category">
                    {t('category')}
                  </label>
                  <select
                    id="analyst-category"
                    className="field-control mt-2 block min-h-12"
                    required
                    aria-invalid={!!errors.category}
                    aria-describedby={errors.category ? 'category-error' : undefined}
                    {...register('category')}
                  >
                    <option value="" disabled>
                      {t('choose')}
                    </option>
                    {categories.map((key) => (
                      <option key={key} value={key}>
                        {t(key)}
                      </option>
                    ))}
                  </select>
                  {errors.category && (
                    <p id="category-error" role="alert" className="mt-2 text-danger">
                      {t('choose')}
                    </p>
                  )}
                </div>
              )}
              <ProductInput products={shop?.products} />
            </div>
            <label className="block font-semibold">
              {t('goal')}
              <select
                required
                className="field-control mt-2 block min-h-12"
                {...register('objective')}
              >
                {objectives.map((key) => (
                  <option value={key} key={key}>
                    {t(key)}
                  </option>
                ))}
              </select>
            </label>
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
