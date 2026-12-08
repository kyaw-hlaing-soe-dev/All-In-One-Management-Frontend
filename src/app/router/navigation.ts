import {
  ChartColumn,
  CreditCard,
  LayoutDashboard,
  Monitor,
  Package,
  Receipt,
  Send,
  Settings,
  ShoppingBag,
  Users,
  Wallet,
  Warehouse,
  type LucideIcon,
} from 'lucide-react'
import type { Language } from '@/shared/types/common.types'

export interface WorkspaceDestination {
  path: string
  icon: LucideIcon
  en: string
  my: string
}

export const WORKSPACE_DESTINATIONS: readonly WorkspaceDestination[] = [
  { path: 'dashboard', icon: LayoutDashboard, en: 'Dashboard', my: 'ခြုံငုံသုံးသပ်ချက်' },
  { path: 'pos', icon: Monitor, en: 'Point of sale', my: 'အရောင်းကောင်တာ' },
  { path: 'products', icon: Package, en: 'Products', my: 'ကုန်ပစ္စည်းများ' },
  { path: 'inventory', icon: Warehouse, en: 'Inventory', my: 'ကုန်လက်ကျန်' },
  { path: 'orders', icon: ShoppingBag, en: 'Orders', my: 'အော်ဒါများ' },
  { path: 'payments', icon: CreditCard, en: 'Payments', my: 'ငွေပေးချေမှုများ' },
  { path: 'expenses', icon: Receipt, en: 'Expenses', my: 'အသုံးစရိတ်များ' },
  { path: 'reports', icon: ChartColumn, en: 'Reports', my: 'အစီရင်ခံစာများ' },
  { path: 'employees', icon: Users, en: 'Employees', my: 'ဝန်ထမ်းများ' },
  { path: 'telegram', icon: Send, en: 'Telegram', my: 'Telegram' },
  { path: 'subscription', icon: Wallet, en: 'Subscription', my: 'အဖွဲ့ဝင်အစီအစဉ်' },
  { path: 'settings', icon: Settings, en: 'Settings', my: 'ဆက်တင်များ' },
]

export function findDestination(modulePath?: string): WorkspaceDestination | undefined {
  return WORKSPACE_DESTINATIONS.find((item) => item.path === modulePath)
}

export function getDestinationTitle(destination: WorkspaceDestination, lang: Language): string {
  return destination[lang]
}
