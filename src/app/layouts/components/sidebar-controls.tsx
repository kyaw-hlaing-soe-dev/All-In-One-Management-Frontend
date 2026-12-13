import type { Language } from '@/shared/types/common.types'
import { BusinessSwitcher } from './business-switcher'
import { UserMenu } from './user-menu'

interface SidebarControlsProps {
  businessId: string
  lang: Language
  onToggleLanguage: () => void
}
export function SidebarControls({ businessId, lang, onToggleLanguage }: SidebarControlsProps) {
  return (
    <div className="w-[272px] max-md:w-full shrink-0 border-t border-border-card px-4 py-3">
      <div className="flex items-center gap-4">
        <UserMenu />
        <button
          type="button"
          onClick={onToggleLanguage}
          lang={lang === 'en' ? 'my' : 'en'}
          className="ml-auto inline-grid min-h-9 min-w-9 place-items-center rounded-ds-md border border-[var(--color-border-card)] bg-[var(--color-surface)] px-2.5 text-sm hover:bg-[var(--pale)]"
        >
          {lang === 'en' ? 'မြန်မာ' : 'English'}
        </button>
      </div>
      <div className="mt-2 pl-2 [&_span]:ml-5">
        <BusinessSwitcher businessId={businessId} />
      </div>
    </div>
  )
}
