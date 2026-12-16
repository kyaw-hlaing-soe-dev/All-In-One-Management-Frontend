import {
  createCustomer,
  deleteCustomer,
  downloadCustomerExport,
  listCustomers,
  updateCustomer,
} from './customers.api'
import { adjustInventory, createProduct, listProducts } from './products.api'
export type { ProductRow } from './products.api'
export type { CustomerRow } from './customers.api'
export async function directory(id: string, kind: 'products' | 'customers', search = '', page = 1) {
  if (kind === 'products') return listProducts(id)
  return listCustomers(id, search, page)
}
export async function persist(
  id: string,
  kind: 'products' | 'customers',
  values: FormData,
  variant?: string,
) {
  const input = Object.fromEntries(values)
  if (variant && kind === 'products')
    return adjustInventory(id, {
      variantId: variant,
      delta: Number(input.delta),
      reason: String(input.reason),
      warehouseId: input.warehouseId ? String(input.warehouseId) : undefined,
    })
  if (variant && kind === 'customers')
    return updateCustomer(id, variant, {
      name: input.name ? String(input.name) : undefined,
      phone: input.phone === '' ? null : String(input.phone),
      address: input.address === '' ? null : String(input.address),
    })
  if (kind === 'products')
    return createProduct(id, {
      name: String(input.name),
      sku: String(input.sku),
      label: input.label ? String(input.label) : undefined,
      price: String(input.price),
      stock: Number(input.stock),
      reorder: Number(input.reorder),
    })
  return createCustomer(id, {
    name: String(input.name),
    phone: input.phone ? String(input.phone) : undefined,
    address: input.address ? String(input.address) : undefined,
  })
}

export { deleteCustomer, downloadCustomerExport }
