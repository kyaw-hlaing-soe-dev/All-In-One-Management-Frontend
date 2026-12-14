import { useFormContext } from 'react-hook-form'
import { Input } from '@/shared/components/ui/input'
import { Button } from '@/shared/components/ui/button'
import { useCopy } from '../hooks/use-analyst'
import type { AnalysisRequest, ShopDefaults } from '../types/analysis.types'

export function ProductInput({ products = [] }: ShopDefaults) {
  const { t } = useCopy()
  const {
    register,
    getValues,
    setValue,
    setFocus,
    formState: { errors },
  } = useFormContext<AnalysisRequest>()
  function add(name: string) {
    const current = getValues('products')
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
    <div className="min-w-0">
      <label className="block font-semibold" htmlFor="analyst-products">
        {t('products')}
      </label>
      <Input
        id="analyst-products"
        className="mt-2 min-h-12"
        maxLength={180}
        required
        {...register('products')}
        placeholder={t('productRequired')}
        aria-invalid={!!errors.products}
        aria-describedby={errors.products ? 'analyst-product-error' : undefined}
      />
      {errors.products && (
        <p id="analyst-product-error" role="alert" className="mt-2 text-danger">
          {t('productRequired')}
        </p>
      )}
      {products.length > 1 && (
        <details className="mt-1">
          <summary className="text-muted-text">{t('shopProducts')}</summary>
          <div className="flex flex-wrap gap-2">
            {products.map((name) => (
              <Button type="button" variant="secondary" key={name} onClick={() => add(name)}>
                {name}
              </Button>
            ))}
          </div>
        </details>
      )}
    </div>
  )
}
