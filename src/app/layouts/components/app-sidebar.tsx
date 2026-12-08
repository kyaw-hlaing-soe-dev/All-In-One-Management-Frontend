import { NavLink } from 'react-router'
import { useTranslation } from 'react-i18next'
import { WORKSPACE_DESTINATIONS } from '@/app/router/navigation'
import { APP_PATHS } from '@/app/router/paths'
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

  return (
    <nav className="grid gap-0.5 overflow-y-auto p-3" aria-label={t('workspaceNav')}>
      {WORKSPACE_DESTINATIONS.map(({ path, icon: Icon, ...names }) => (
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
              isActive &&
                'bg-[var(--pale)] font-semibold text-[var(--blue-ink)] shadow-[inset_3px_0_var(--brand)]',
            )
          }
        >
          <Icon className="h-[19px] w-[19px] shrink-0" aria-hidden="true" />
          <span className={cn(collapsed && 'sr-only group-focus-within:not-sr-only')}>
            {names[lang]}
          </span>
        </NavLink>
      ))}
    </nav>
  )
}
