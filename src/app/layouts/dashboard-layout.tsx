import { useEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { useLocation, useParams } from 'react-router'
import { X } from 'lucide-react'
import { NotFoundPage } from '@/app/errors/not-found-page'
import { useLanguage } from '@/app/providers/language-context'
import { findDestination } from '@/app/router/navigation'
import { WorkspaceModulePage } from '@/features/dashboard'
import { OrdersPage } from '@/features/orders'
import { appConfig } from '@/app/config/app.config'
import { cn } from '@/shared/lib/utils'
import { useUiStore } from '@/shared/stores/ui.store'
import { AppHeader } from './components/app-header'
import { AppSidebar } from './components/app-sidebar'

export function DashboardLayout() {
  const { businessId, module } = useParams()
  const { lang, toggleLanguage } = useLanguage()
  const { t } = useTranslation('common')
  const { key } = useLocation()

  const collapsed = useUiStore((state) => state.sidebarCollapsed)
  const toggleSidebar = useUiStore((state) => state.toggleSidebar)

  const drawerRef = useRef<HTMLDialogElement>(null)
  const openerRef = useRef<HTMLButtonElement>(null)

  const page = findDestination(module)
  const isValidWorkspace = Boolean(page && businessId === appConfig.demoBusinessId)

  useEffect(() => {
    drawerRef.current?.close?.()
    if (isValidWorkspace && page) {
      document.title = `${page[lang]} · All in One`
    }
  }, [key, lang, page, isValidWorkspace])

  useEffect(() => {
    const breakpoint = window.matchMedia('(min-width: 768px)')
    const onResize = () => {
      if (breakpoint.matches) {
        drawerRef.current?.close?.()
      }
    }
    breakpoint.addEventListener('change', onResize)
    return () => breakpoint.removeEventListener('change', onResize)
  }, [])

  if (!isValidWorkspace || !page || !businessId) {
    return <NotFoundPage />
  }

  return (
    <div
      className={cn(
        'grid min-h-dvh grid-cols-[minmax(0,1fr)] grid-rows-[auto_1fr] bg-[var(--color-surface-subtle)] text-sm text-[var(--color-text-body)]',
        collapsed ? 'md:grid-cols-[68px_minmax(0,1fr)]' : 'md:grid-cols-[224px_minmax(0,1fr)]',
      )}
    >
      <AppHeader
        businessId={businessId}
        lang={lang}
        collapsed={collapsed}
        onToggleCollapse={toggleSidebar}
        onOpenMobileDrawer={() => drawerRef.current?.showModal?.()}
        onToggleLanguage={toggleLanguage}
        mobileTriggerRef={openerRef}
      />

      <aside
        id="desktop-nav"
        className={cn(
          'group sticky top-[60px] hidden h-[calc(100dvh-60px)] self-start border-r border-[var(--color-border-card)] bg-[var(--color-surface-shell)] md:block',
          collapsed && 'focus-within:z-10 focus-within:w-[224px]',
        )}
      >
        <AppSidebar businessId={businessId} lang={lang} collapsed={collapsed} />
      </aside>

      <dialog
        ref={drawerRef}
        aria-label={t('workspaceNav')}
        onClose={() => openerRef.current?.focus()}
        onClick={(event) => {
          if (event.target === drawerRef.current) {
            const box = drawerRef.current.getBoundingClientRect()
            if (
              event.clientX >= box.right ||
              event.clientX < box.left ||
              event.clientY < box.top ||
              event.clientY >= box.bottom
            ) {
              drawerRef.current.close()
            }
          }
        }}
        className="fixed inset-[0_auto_0_0] m-0 h-dvh max-h-none w-[min(280px,85vw)] border-0 bg-[var(--color-surface-shell)] p-0 text-inherit backdrop:bg-[#142b46]/42"
      >
        <button
          type="button"
          aria-label={t('closeNav')}
          onClick={() => drawerRef.current?.close?.()}
          className="mt-3 mr-3 ml-auto grid min-h-9 min-w-9 place-items-center rounded-ds-md border border-[var(--color-border-card)] bg-[var(--color-surface)] hover:bg-[var(--pale)]"
        >
          <X className="h-[18px] w-[18px]" aria-hidden="true" />
        </button>
        <AppSidebar
          businessId={businessId}
          lang={lang}
          onSelect={() => drawerRef.current?.close?.()}
        />
      </dialog>

      <main className="p-4 md:p-6">
        {module === 'orders' ? (
          <OrdersPage businessId={businessId} />
        ) : (
          <WorkspaceModulePage title={page[lang]} />
        )}
      </main>
    </div>
  )
}
