import type { ReactNode } from 'react'

interface PageHeaderProps {
  title: string
  menuButton?: ReactNode
  actions: ReactNode
}

export function PageHeader({ title, menuButton, actions }: PageHeaderProps) {
  return (
    <div
      role="group"
      aria-label={title}
      className="@container border-b border-border-card bg-surface px-panel py-3 md:px-6"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-2 @3xl:flex-row @3xl:items-center @3xl:justify-between @3xl:gap-5">
        <div className="flex min-h-control items-center gap-3 [&>button]:size-control">
          {menuButton}
          <h1 className="type-page text-section @3xl:text-page">{title}</h1>
        </div>
        <div className="flex min-h-control items-center justify-between gap-2 @3xl:gap-5">
          {actions}
        </div>
      </div>
    </div>
  )
}
