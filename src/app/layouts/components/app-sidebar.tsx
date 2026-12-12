import { NavLink } from 'react-router'
import { useTranslation } from 'react-i18next'
import { WORKSPACE_GROUPS } from '@/app/router/navigation'
import { APP_PATHS } from '@/app/router/paths'
import { OrdexaLogo } from '@/shared/components/ordexa-logo'
import { cn } from '@/shared/lib/utils'
import type { Language } from '@/shared/types/common.types'

interface AppSidebarProps {
  businessId: string
  lang: Language
  collapsed?: boolean
  onSelect?: () => void
}

export function AppSidebar({ businessId, lang, collapsed = false, onSelect }: AppSidebarProps) {
  const { t } = useTranslation('common')

  const labelClass = collapsed ? 'sr-only group-focus-within:not-sr-only' : undefined
  return (
    <nav className="h-full overflow-y-auto px-3" aria-label={t('workspaceNav')}>
      <div className="flex items-center gap-2.5 py-4 max-md:pr-10">
        <OrdexaLogo />
        <div className={labelClass}>
          <strong className="text-lg tracking-tight">Ordexa</strong>
          <p className="text-xs leading-5 text-muted-text">
            {lang === 'en' ? 'Sales & Marketing Workspace' : 'အရောင်းနှင့် စျေးကွက်ရှာဖွေရေး'}
          </p>
        </div>
      </div>
      {WORKSPACE_GROUPS.map((group) => (
        <div key={group.en} className="space-y-0.5 border-t border-border-card py-3">
          <h2
            className={cn(
              'px-2.5 pb-1 text-xs font-medium leading-6 text-muted-text uppercase',
              labelClass,
            )}
          >
            {group[lang]}
          </h2>
          {group.items.map(({ path, icon: Icon, ...names }) => (
            <NavLink
              key={path}
              end
              to={APP_PATHS.appModule(businessId, path)}
              onClick={onSelect}
              title={names[lang]}
              className={({ isActive }) =>
                cn(
                  'flex min-h-10 items-center gap-3 rounded-ds-sm px-2.5 py-1.5 leading-[1.8] text-[var(--color-label)] transition-colors hover:bg-[var(--color-row-hover)]',
                  collapsed && 'justify-center group-focus-within:justify-start',
                  isActive && 'bg-brand font-semibold text-on-brand hover:bg-brand-hover',
                )
              }
            >
              <Icon className="h-[19px] w-[19px] shrink-0" aria-hidden="true" />
              <span className={labelClass}>{names[lang]}</span>
            </NavLink>
          ))}
        </div>
      ))}
    </nav>
  )
}
