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
      <label className="font-medium" htmlFor="analyst-products">
        {t('products')}
      </label>
      <div className="relative">
        <Input
          id="analyst-products"
          className="h-12 aria-invalid:border-danger"
          maxLength={180}
          required
          {...register('products')}
          placeholder={example ? '' : t('hint')}
          aria-invalid={!!errors.products}
          aria-describedby={errors.products ? 'analyst-product-error' : undefined}
        />
        {example && (
          <button
            type="button"
            title={t('chooseExample')}
            className="absolute inset-y-1 right-1 flex max-w-[80%] items-center gap-1 rounded-ds-sm bg-surface-shell px-3 text-[13px] text-muted-text hover:bg-brand-soft hover:text-brand"
            onClick={() => add(example)}
          >
            <Plus size={14} className="shrink-0" />
            <span className="truncate">{example}</span>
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
