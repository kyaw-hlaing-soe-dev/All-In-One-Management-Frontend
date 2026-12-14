import { useState } from 'react'
import { FormProvider, useForm, useWatch } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import {
  Armchair,
  Check,
  CookingPot,
  LayoutGrid,
  Search,
  Shirt,
  Smartphone,
  SprayCan,
} from 'lucide-react'
import { Button } from '@/shared/components/ui/button'
import { categories, objectives, requestSchema } from '../schemas/analysis.schema'
import { useCopy } from '../hooks/use-analyst'
import type { AnalysisRequest, ShopDefaults } from '../types/analysis.types'
import { ProductInput } from './product-input'
import { AnalysisOptions } from './analysis-options'

const icons = {
  fashion: Shirt,
  beauty: SprayCan,
  food: CookingPot,
  electronics: Smartphone,
  home: Armchair,
  other: LayoutGrid,
}
function CategoryIcon({ category, size }: { category: AnalysisRequest['category']; size: number }) {
  const Icon = icons[category]
  return <Icon size={size} strokeWidth={1.7} />
}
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
          <div className="space-y-4">
            <div className="flex gap-1" aria-hidden>
              <span className="h-1 flex-1 rounded bg-brand" />
              <span className={'h-1 flex-1 rounded ' + (choosing ? 'bg-brand-soft' : 'bg-brand')} />
            </div>
            <h2 className="type-section">{t(choosing ? 'selling' : 'productQuestion')}</h2>
          </div>
        )}
        {(!focused || choosing) && (
          <fieldset className="min-w-0">
            <legend className={focused ? 'sr-only' : undefined}>
              {t('category')}{' '}
              {!focused && (
                <span className="ml-2 text-caption font-normal text-muted-text">
                  {t('required')}
                </span>
              )}
            </legend>
            <div
              className={
                (focused ? 'analyst-picker' : 'analyst-categories') + ' grid grid-cols-3 gap-2'
              }
            >
              {categories.map((key) => {
                const label = (
                  <>
                    <CategoryIcon category={key} size={focused ? 26 : 22} />
                    {t(key)}
                    {category === key && (
                      <Check className="absolute top-2 right-2 text-brand" size={14} />
                    )}
                  </>
                )
                return focused ? (
                  <button
                    key={key}
                    className="analyst-choice"
                    type="button"
                    autoFocus={category === key}
                    aria-pressed={category === key}
                    onClick={() => choose(key)}
                  >
                    {label}
                  </button>
                ) : (
                  <label key={key} className="analyst-choice">
                    <input
                      className="sr-only"
                      type="radio"
                      {...register('category')}
                      value={key}
                      required
                      aria-invalid={!!errors.category}
                      aria-describedby={errors.category ? 'category-error' : undefined}
                    />
                    {label}
                  </label>
                )
              })}
            </div>
            {errors.category && (
              <p id="category-error" role="alert" className="mt-2 text-danger">
                {t('choose')}
              </p>
            )}
          </fieldset>
        )}
        {!choosing && (
          <>
            {focused && category && (
              <div className="flex items-center gap-2 rounded-ds-md bg-surface-shell pl-3">
                <CategoryIcon category={category} size={18} />
                {t(category)}
                <Button
                  variant="link"
                  type="button"
                  className="ml-auto"
                  onClick={() => setChoosing(true)}
                >
                  {t('change')}
                </Button>
              </div>
            )}
            <ProductInput products={shop?.products} />
            <label className="block font-semibold">
              {t(focused ? 'goal' : 'objective')}
              <select required className="field-control mt-2 block" {...register('objective')}>
                {objectives.map((key) => (
                  <option value={key} key={key}>
                    {t(key)}
                  </option>
                ))}
              </select>
            </label>
            <AnalysisOptions />
            <Button className="w-full" size="lg" type="submit" disabled={isSubmitting}>
              <Search size={16} />
              {t('analyze')}
            </Button>
          </>
        )}
      </form>
    </FormProvider>
  )
}
