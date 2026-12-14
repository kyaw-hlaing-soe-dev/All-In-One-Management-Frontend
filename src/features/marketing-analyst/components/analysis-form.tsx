import { useRef, useState } from 'react'
import { useForm, useWatch } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Shirt, Sparkles, Utensils, Smartphone, Armchair, Shapes, Search } from 'lucide-react'
import { Button } from '@/shared/components/ui/button'
import { Input } from '@/shared/components/ui/input'
import { categories, objectives, periods, requestSchema } from '../schemas/analysis.schema'
import type { AnalysisRequest, ShopDefaults } from '../types/analysis.types'
import { useCopy } from '../hooks/use-analyst'

const icons = {
  fashion: Shirt,
  beauty: Sparkles,
  food: Utensils,
  electronics: Smartphone,
  home: Armchair,
  other: Shapes,
}
interface FormProps {
  focused?: boolean
  shop?: ShopDefaults
  initial?: AnalysisRequest
  submit: (input: AnalysisRequest) => void
}
export function AnalysisForm({ shop, initial, submit, focused = false }: FormProps) {
  const { t } = useCopy()
  const [choosing, setChoosing] = useState(!shop?.category)
  const heading = useRef<HTMLHeadingElement>(null)
  const {
    register,
    control,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<AnalysisRequest>({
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
  const category = useWatch({ control, name: 'category' })
  const products = useWatch({ control, name: 'products' })
  const period = useWatch({ control, name: 'period' })
  function addProduct(name: string) {
    const selected = products
      .split(/[,၊]/)
      .map((value) => value.trim())
      .filter(Boolean)
    const next = [...new Set([...selected, name])].join(', ')
    setValue('products', next, { shouldValidate: true })
  }
  const examples = shop?.products?.length
    ? shop.products
    : category
      ? [t('example_' + category)]
      : []
  return (
    <form aria-label={t('quick')} className="space-y-4" onSubmit={handleSubmit(submit)} noValidate>
      {focused && (
        <h2 className="text-center text-2xl font-semibold outline-none" tabIndex={-1} ref={heading}>
          {t(choosing ? 'selling' : 'productQuestion')}
        </h2>
      )}
      <fieldset hidden={focused && !choosing}>
        <legend className={focused ? 'sr-only' : undefined}>{t('category')}</legend>
        <div
          className={
            (focused ? 'analyst-picker' : 'analyst-categories') + ' grid grid-cols-3 gap-2'
          }
        >
          {categories.map((key) => {
            const Icon = icons[key]
            if (focused)
              return (
                <button
                  type="button"
                  key={key}
                  className="analyst-choice hover:border-brand"
                  onClick={() => {
                    setValue('category', key, { shouldValidate: true })
                    setChoosing(false)
                    heading.current?.focus()
                  }}
                >
                  <Icon size={28} strokeWidth={1.6} />
                  {t(key)}
                </button>
              )
            return (
              <label className="analyst-choice" key={key}>
                <input
                  className="sr-only"
                  type="radio"
                  {...register('category')}
                  value={key}
                  required
                />
                <Icon size={23} />
                {t(key)}
              </label>
            )
          })}
        </div>
      </fieldset>
      {focused && choosing ? null : (
        <>
          {focused && category && (
            <div className="flex items-center justify-between rounded-ds-md bg-surface-shell px-3 py-1">
              <span className="font-medium">{t(category)}</span>
              <Button
                variant="link"
                type="button"
                onClick={() => {
                  setChoosing(true)
                  heading.current?.focus()
                }}
              >
                {t('change')}
              </Button>
            </div>
          )}
          <div className="space-y-1">
            <label className="font-semibold" htmlFor="analyst-products">
              {t('products')}
            </label>
            <Input
              id="analyst-products"
              className="h-11"
              maxLength={180}
              placeholder={category ? t('example_' + category) : t('hint')}
              {...register('products')}
              required
              aria-invalid={!!errors.products}
            />
            {!!examples.length && (!products || shop?.products?.length) && (
              <div className="flex flex-wrap items-center gap-2 text-[13px] text-muted-text">
                {!shop?.products?.length && t('chooseExample')}
                {examples.map((name) => (
                  <Button
                    type="button"
                    variant="secondary"
                    key={name}
                    onClick={() => addProduct(name)}
                  >
                    {name}
                  </Button>
                ))}
              </div>
            )}
            {(errors.products || errors.category) && (
              <p role="alert" className="text-danger">
                {t('invalid')}
              </p>
            )}
          </div>
          <label className="block font-medium">
            {t(focused ? 'goal' : 'objective')}
            <select className="analyst-field font-normal" {...register('objective')}>
              {objectives.map((key) => (
                <option value={key} key={key}>
                  {t(key)}
                </option>
              ))}
            </select>
          </label>
          <details className="text-muted-text">
            <summary className="cursor-pointer font-medium">
              {t('optional')} · {t('dates', { days: period })}
            </summary>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <p className="text-muted-text sm:col-span-2">{t('one')}</p>
              {(['urls', 'profiles', 'keywords', 'notes'] as const).map((key) => (
                <label key={key}>
                  {t(key)}
                  <textarea
                    rows={2}
                    className="analyst-field"
                    maxLength={key === 'keywords' ? 240 : key === 'notes' ? 1000 : 4000}
                    {...register(key)}
                    aria-invalid={!!errors[key]}
                  />
                </label>
              ))}
              <label>
                {t('period')}
                <select className="analyst-field" {...register('period')}>
                  {periods.map((days) => (
                    <option key={days} value={days}>
                      {t('days', { days })}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          </details>
          {(errors.urls || errors.profiles) && (
            <p className="text-danger" role="alert">
              {t('invalidLink')}
            </p>
          )}
          <Button className="w-full" size="lg" type="submit">
            <Search size={17} />
            {t('analyze')}
          </Button>
        </>
      )}
    </form>
  )
}
