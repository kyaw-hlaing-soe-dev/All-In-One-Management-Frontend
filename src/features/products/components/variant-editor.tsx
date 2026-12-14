import { ProductForm, type Update } from './product-form'
import { addProduct } from '../utils/demo-inventory'
import type { Product } from '../types/inventory.types'

export function VariantEditor({ update, product }: { update: Update; product?: Product }) {
  return (
    <ProductForm
      action={product ? 'addVariant' : 'addProduct'}
      primary={!product}
      update={update}
      fields={[
        { key: 'name', initial: product?.name },
        { key: 'category', initial: product?.category },
        { key: 'sku' },
        { key: 'barcode' },
        { key: 'size', optional: true },
        { key: 'color', optional: true },
        { key: 'pack', min: 1, initial: String(product?.pack ?? 1) },
        { key: 'reorder', min: 0, initial: String(product?.reorder ?? 5) },
        { key: 'policy', options: ['FIFO', 'FEFO'], initial: product?.policy },
      ]}
      apply={(d, v) =>
        addProduct(d, {
          name: v.name,
          category: v.category,
          sku: v.sku.toUpperCase(),
          barcode: v.barcode.toUpperCase(),
          size: v.size,
          color: v.color,
          pack: Number(v.pack),
          reorder: Number(v.reorder),
          policy: v.policy === 'FEFO' ? 'FEFO' : 'FIFO',
        })
      }
    />
  )
}
