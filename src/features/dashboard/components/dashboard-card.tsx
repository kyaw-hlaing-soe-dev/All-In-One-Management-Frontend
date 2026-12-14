import type { ReactNode } from 'react'
import type { LucideIcon } from 'lucide-react'
import { WorkspaceCard } from '@/shared/components/common/workspace-card'

interface DashboardCardProps {
  title: string
  icon: LucideIcon
  children: ReactNode
}

export function DashboardCard({ title, icon: Icon, children }: DashboardCardProps) {
  return (
    <WorkspaceCard className="only:col-span-full">
      <h2 className="type-subsection mb-3 font-bold flex items-center gap-2">
        <Icon aria-hidden size={20} className="shrink-0 text-text-secondary" />
        {title}
      </h2>
      {children}
    </WorkspaceCard>
  )
}
