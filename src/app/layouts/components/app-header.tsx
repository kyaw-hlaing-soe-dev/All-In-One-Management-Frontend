import type { RefObject } from 'react'
import { Menu, PanelLeftClose, PanelLeftOpen } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import type { Language } from '@/shared/types/common.types'
import { BusinessSwitcher } from './business-switcher'
import { UserMenu } from './user-menu'

interface AppHeaderProps {
  businessId: string
  lang: Language
  collapsed: boolean
  onToggleCollapse: () => void
  onOpenMobileDrawer: () => void
  onToggleLanguage: () => void
  mobileTriggerRef: RefObject<HTMLButtonElement | null>
}

export function AppHeader({
  businessId,
  lang,
  collapsed,
  onToggleCollapse,
  onOpenMobileDrawer,
  onToggleLanguage,
  mobileTriggerRef,
}: AppHeaderProps) {
  const { t } = useTranslation('common')
  const CollapseIcon = collapsed ? PanelLeftOpen : PanelLeftClose

  return (
    <header className="sticky top-0 z-20 col-span-full flex h-[60px] items-center gap-[7px] border-b border-[var(--color-border-card)] bg-[var(--color-surface)] px-3 md:gap-3 md:px-6">
      <button
        type="button"
        aria-label={t('workspaceNav')}
        aria-expanded={!collapsed}
        aria-controls="desktop-nav"
        onClick={onToggleCollapse}
        className="hidden min-h-9 min-w-9 place-items-center rounded-ds-md border border-[var(--color-border-card)] bg-[var(--color-surface)] hover:bg-[var(--pale)] md:inline-grid"
      >
        <CollapseIcon className="h-[18px] w-[18px]" aria-hidden="true" />
      </button>

      <button
        ref={mobileTriggerRef}
        type="button"
        aria-label={t('workspaceNav')}
        aria-haspopup="dialog"
        onClick={onOpenMobileDrawer}
        className="inline-grid min-h-9 min-w-9 place-items-center rounded-ds-md border border-[var(--color-border-card)] bg-[var(--color-surface)] hover:bg-[var(--pale)] md:hidden"
      >
        <Menu className="h-[18px] w-[18px]" aria-hidden="true" />
      </button>

      <BusinessSwitcher businessId={businessId} />

      <button
        type="button"
        onClick={onToggleLanguage}
        lang={lang === 'en' ? 'my' : 'en'}
        className="ml-auto inline-grid min-h-9 min-w-9 place-items-center rounded-ds-md border border-[var(--color-border-card)] bg-[var(--color-surface)] px-2.5 text-sm hover:bg-[var(--pale)]"
      >
        {lang === 'en' ? 'မြန်မာ' : 'English'}
      </button>

      <UserMenu />
    </header>
  )
}
