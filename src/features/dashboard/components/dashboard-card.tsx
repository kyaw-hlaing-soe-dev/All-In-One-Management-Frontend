import type { ReactNode } from 'react'
import type { LucideIcon } from 'lucide-react'
import { Card } from '@/shared/components/ui/card'

interface DashboardCardProps {
  title: string
  icon: LucideIcon
  children: ReactNode
}

export function DashboardCard({ title, icon: Icon, children }: DashboardCardProps) {
  return (
    <Card className="p-panel only:col-span-full @4xl:p-5">
      <h2 className="type-subsection mb-3 flex items-center gap-2">
        <Icon aria-hidden size={20} className="shrink-0 text-text-secondary" />
        {title}
      </h2>
      {children}
    </Card>
  )
}
