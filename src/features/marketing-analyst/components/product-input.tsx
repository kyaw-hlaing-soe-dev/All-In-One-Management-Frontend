import { useFormContext, useWatch } from 'react-hook-form'
import { Plus } from 'lucide-react'
import { Input } from '@/shared/components/ui/input'
import { Button } from '@/shared/components/ui/button'
import { useCopy } from '../hooks/use-analyst'
import type { AnalysisRequest, ShopDefaults } from '../types/analysis.types'

export function ProductInput({ products = [] }: ShopDefaults) {
  const { t } = useCopy()
  const {
    register,
    control,
    setValue,
    setFocus,
    formState: { errors },
  } = useFormContext<AnalysisRequest>()
  const [category, value] = useWatch({ control, name: ['category', 'products'] })
  const example = category && !products.length && !value ? t('example_' + category) : null
  function add(name: string) {
    const current = value
      .split(/[,၊]/)
      .map((s) => s.trim())
      .filter(Boolean)
    setValue('products', [...new Set([...current, name])].join(', '), {
      shouldValidate: true,
      shouldDirty: true,
    })
    setFocus('products')
  }
  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-baseline">
        <label className="font-semibold" htmlFor="analyst-products">
          {t('products')}
        </label>{' '}
        <span className="ml-2 text-caption font-normal text-muted-text">{t('required')}</span>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <Input
          id="analyst-products"
          className="min-h-12 min-w-[min(100%,12rem)] flex-1"
          maxLength={180}
          required
          {...register('products')}
          placeholder={example ?? t('hint')}
          aria-invalid={!!errors.products}
          aria-describedby={errors.products ? 'analyst-product-error' : undefined}
        />
        {example && (
          <button
            type="button"
            title={t('chooseExample')}
            className="flex min-h-control max-w-full items-center gap-1 rounded-ds-sm bg-surface-shell px-3 text-caption text-muted-text hover:bg-brand-soft hover:text-brand"
            onClick={() => add(example)}
          >
            <Plus size={14} className="shrink-0" />
            <span className="text-left">{example}</span>
          </button>
        )}
      </div>
      {products.length > 1 && (
        <div className="flex flex-wrap gap-2">
          {products.map((name) => (
            <Button type="button" variant="secondary" key={name} onClick={() => add(name)}>
              {name}
            </Button>
          ))}
        </div>
      )}
      {errors.products && (
        <p id="analyst-product-error" role="alert" className="text-danger">
          {t('productRequired')}
        </p>
      )}
    </div>
  )
}
