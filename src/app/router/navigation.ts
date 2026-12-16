import {
  Bot,
  Building2,
  CalendarDays,
  ChartBar,
  ChartNoAxesCombined,
  CreditCard,
  LayoutDashboard,
  Package,
  Receipt,
  Send,
  Settings,
  ShoppingCart,
  Users,
  Wallet,
  type LucideIcon,
} from 'lucide-react'
import type { Language } from '@/shared/types/common.types'

export interface WorkspaceDestination {
  path: string
  icon: LucideIcon
  en: string
  my: string
}

interface WorkspaceGroup {
  en: string
  my: string
  items: readonly WorkspaceDestination[]
}

export const WORKSPACE_GROUPS: readonly WorkspaceGroup[] = [
  {
    en: 'Overview',
    my: 'အနှစ်ချုပ်',
    items: [{ path: 'dashboard', icon: LayoutDashboard, en: 'Dashboard', my: 'ခြုံငုံသုံးသပ်ချက်' }],
  },
  {
    en: 'Sales & Operations',
    my: 'အရောင်းနှင့် လုပ်ငန်းများ',
    items: [
      { path: 'orders', icon: ShoppingCart, en: 'Orders', my: 'အော်ဒါများ' },
      { path: 'products', icon: Package, en: 'Products & Inventory', my: 'ကုန်ပစ္စည်းနှင့် လက်ကျန်' },
      { path: 'customers', icon: Users, en: 'Customers', my: 'ဖောက်သည်များ' },
      { path: 'ai-sales-assistant', icon: Bot, en: 'AI Sales Assistant', my: 'AI အရောင်းလက်ထောက်' },
    ],
  },
  {
    en: 'Telegram',
    my: 'Telegram',
    items: [{ path: 'telegram', icon: Send, en: 'Telegram Bot', my: 'Telegram ဘော့တ်' }],
  },
  {
    en: 'Marketing',
    my: 'စျေးကွက်ရှာဖွေရေး',
    items: [
      {
        path: 'ai-marketing-analyst',
        icon: ChartNoAxesCombined,
        en: 'AI Marketing Analyst',
        my: 'AI စျေးကွက်ဆန်းစစ်သူ',
      },
      {
        path: 'ai-marketing-planner',
        icon: CalendarDays,
        en: 'AI Marketing Planner',
        my: 'AI စျေးကွက်စီမံသူ',
      },
      {
        path: 'performance-analytics',
        icon: ChartBar,
        en: 'Performance Analytics',
        my: 'စွမ်းဆောင်ရည် ဆန်းစစ်ချက်',
      },
    ],
  },
  {
    en: 'Management',
    my: 'စီမံခန့်ခွဲရေး',
    items: [
      { path: 'business-profile', icon: Building2, en: 'Business Profile', my: 'လုပ်ငန်းအချက်အလက်' },
      { path: 'employees', icon: Users, en: 'Employees', my: 'ဝန်ထမ်းများ' },
      { path: 'settings', icon: Settings, en: 'Settings', my: 'ဆက်တင်များ' },
    ],
  },
]

// Preserve bookmarked modules outside the current sidebar.
const destinations: readonly WorkspaceDestination[] = [
  ...WORKSPACE_GROUPS.flatMap((group) => group.items),
  { path: 'payments', icon: CreditCard, en: 'Payments', my: 'ငွေပေးချေမှုများ' },
  { path: 'expenses', icon: Receipt, en: 'Expenses', my: 'အသုံးစရိတ်များ' },
  { path: 'reports', icon: ChartBar, en: 'Reports', my: 'အစီရင်ခံစာများ' },
  { path: 'subscription', icon: Wallet, en: 'Subscription', my: 'အဖွဲ့ဝင်အစီအစဉ်' },
]

export function findDestination(modulePath?: string): WorkspaceDestination | undefined {
  return destinations.find((item) => item.path === modulePath)
}

export function getDestinationTitle(destination: WorkspaceDestination, lang: Language): string {
  return destination[lang]
}
