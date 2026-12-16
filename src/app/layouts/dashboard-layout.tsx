import { BusinessProfilePage, useBusinessProfile } from '@/features/business-profile'
import { lazy, Suspense, useEffect, useRef } from 'react'
import { LoadingState } from '@/shared/components/feedback/loading-state'
import { useTranslation } from 'react-i18next'
import { Navigate, useLocation, useParams } from 'react-router'
import { Menu, X } from 'lucide-react'
import { NotFoundPage } from '@/app/errors/not-found-page'
import { useLanguage } from '@/app/providers/language-context'
import { APP_PATHS } from '@/app/router/paths'
import { findDestination } from '@/app/router/navigation'
import { useAppSession } from '../providers/session-context'
import { ShopDirectory } from '@/features/products'
import { ShopDashboard, DashboardPage, WorkspaceModulePage } from '@/features/dashboard'
import { appConfig } from '@/app/config/app.config'
import { SidebarControls } from './components/sidebar-controls'
import { AppSidebar } from './components/app-sidebar'
import { EmployeesPage } from '@/features/employees'

const InventoryPage = lazy(async () => ({
  default: (await import('@/features/products')).InventoryPage,
}))

const PerformancePage = lazy(async () => ({
  default: (await import('@/features/performance-analytics')).PerformancePage,
}))

const MarketingAnalystPage = lazy(async () => ({
  default: (await import('@/features/marketing-analyst')).MarketingAnalystPage,
}))

const MarketingPlannerPage = lazy(async () => ({
  default: (await import('@/features/marketing-planner')).MarketingPlannerPage,
}))

const OrdersPage = lazy(async () => ({
  default: (await import('@/features/orders')).OrdersPage,
}))

const SalesAssistantPage = lazy(async () => ({
  default: (await import('@/features/sales-assistant')).SalesAssistantPage,
}))

export function DashboardLayout() {
  const { businessId, module } = useParams()
  const { lang, toggleLanguage } = useLanguage()
  const { t } = useTranslation('common')
  const { key, search, hash } = useLocation()

  const drawerRef = useRef<HTMLDialogElement>(null)
  const openerRef = useRef<HTMLButtonElement>(null)

  const page = findDestination(module)
  const { session } = useAppSession()
  const live = session?.businesses.find((b) => b.id === businessId)
  const isValidWorkspace = Boolean(page && (businessId === appConfig.demoBusinessId || live))

  const profile = useBusinessProfile(
    businessId ?? '',
    isValidWorkspace && !live && (module === 'ai-marketing-analyst' || module === 'dashboard'),
  )
  const shop = profile.data

  useEffect(() => {
    drawerRef.current?.close?.()
    if (isValidWorkspace && page) {
      document.title = `${page[lang]} · Ordexa`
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

  if (businessId === appConfig.demoBusinessId && module === 'inventory') {
    return (
      <Navigate
        replace
        to={{ pathname: APP_PATHS.appModule(businessId, 'products'), search, hash }}
      />
    )
  }

  if (!isValidWorkspace || !page || !businessId) {
    return <NotFoundPage />
  }

  const hasPageHeader =
    module === 'products' ||
    module === 'orders' ||
    module === 'business-profile' ||
    module === 'performance-analytics' ||
    module === 'dashboard' ||
    module === 'ai-marketing-analyst' ||
    module === 'telegram' ||
    module === 'ai-sales-assistant'
  const menuButton = (
    <button
      ref={openerRef}
      type="button"
      aria-label={t('workspaceNav')}
      aria-haspopup="dialog"
      onClick={() => drawerRef.current?.showModal?.()}
      className="relative z-[1] inline-grid min-h-9 min-w-9 shrink-0 place-items-center rounded-ds-md border border-[var(--color-border-card)] bg-[var(--color-surface)] hover:bg-[var(--pale)] md:hidden"
    >
      <Menu className="h-[18px] w-[18px]" aria-hidden="true" />
    </button>
  )

  return (
    <div className="dashboard-layout grid min-h-dvh grid-cols-[minmax(0,1fr)] bg-[var(--color-surface-subtle)] text-body text-text-body md:grid-cols-[68px_minmax(0,1fr)] md:[@media(hover:none)]:grid-cols-[272px_minmax(0,1fr)]">
      <aside className="group sticky top-0 z-10 hidden h-dvh w-[68px] self-start overflow-hidden border-r border-border-card bg-[var(--color-surface-shell)] motion-safe:transition-[width] duration-200 hover:w-[272px] has-[:focus-visible]:w-[272px] [@media(hover:none)]:w-[272px] md:flex md:flex-col">
        <AppSidebar collapsed businessId={businessId} lang={lang} />
        <SidebarControls lang={lang} onToggleLanguage={toggleLanguage} />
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
        className="fixed inset-[0_auto_0_0] m-0 flex-col open:flex h-dvh max-h-none w-[min(300px,90vw)] border-0 bg-[var(--color-surface-shell)] p-0 text-inherit backdrop:bg-black/40"
      >
        <button
          type="button"
          aria-label={t('closeNav')}
          onClick={() => drawerRef.current?.close?.()}
          className="absolute top-2 right-2 grid min-h-9 min-w-9 place-items-center rounded-ds-md border border-[var(--color-border-card)] bg-[var(--color-surface)] hover:bg-[var(--pale)]"
        >
          <X className="h-[18px] w-[18px]" aria-hidden="true" />
        </button>
        <AppSidebar
          businessId={businessId}
          lang={lang}
          onSelect={() => drawerRef.current?.close?.()}
        />
        <SidebarControls lang={lang} onToggleLanguage={toggleLanguage} />
      </dialog>

      <main className={hasPageHeader ? 'min-w-0 bg-surface-shell' : 'min-w-0 p-panel md:p-6'}>
        {!hasPageHeader && <div className="mb-3 md:hidden">{menuButton}</div>}
        {live &&
        module !== 'business-profile' &&
        module !== 'orders' &&
        module !== 'performance-analytics' &&
        module !== 'telegram' &&
        module !== 'ai-sales-assistant' &&
        module !== 'ai-marketing-analyst' &&
        module !== 'ai-marketing-planner' ? (
          module === 'dashboard' ? (
            <ShopDashboard
              businessId={live.id}
              shop={{ name: live.name, logo: '' }}
              title={page[lang]}
              menuButton={menuButton}
              lang={lang}
            />
          ) : module === 'products' || module === 'customers' ? (
            <ShopDirectory
              key={live.id + module}
              kind={module}
              businessId={live.id}
              title={page[lang]}
              menuButton={menuButton}
            />
          ) : module === 'employees' ? (
            <EmployeesPage
              businessId={live.id}
              currentUserId={session?.user.id}
              title={page[lang]}
              menuButton={menuButton}
            />
          ) : (
            <WorkspaceModulePage title={page[lang]} />
          )
        ) : module === 'dashboard' ? (
          <DashboardPage
            shop={shop ?? undefined}
            title={page[lang]}
            menuButton={menuButton}
            lang={lang}
          />
        ) : module === 'products' ? (
          <Suspense fallback={<LoadingState label={page[lang]} />}>
            <InventoryPage title={page[lang]} menuButton={menuButton} />
          </Suspense>
        ) : module === 'business-profile' ? (
          <BusinessProfilePage
            key={businessId}
            title={page[lang]}
            menuButton={menuButton}
            businessId={businessId}
            canEdit={!live || live.role === 'OWNER'}
          />
        ) : module === 'performance-analytics' ? (
          <Suspense fallback={<LoadingState label={page[lang]} />}>
            <PerformancePage
              key={businessId}
              businessId={businessId}
              title={page[lang]}
              menuButton={menuButton}
              lang={lang}
            />
          </Suspense>
        ) : module === 'telegram' || module === 'ai-sales-assistant' ? (
          <Suspense fallback={<LoadingState label={page[lang]} />}>
            <SalesAssistantPage
              businessId={businessId}
              title={page[lang]}
              menuButton={menuButton}
            />
          </Suspense>
        ) : module === 'ai-marketing-analyst' ? (
          <Suspense fallback={<LoadingState label={page[lang]} />}>
            {profile.isPending ? (
              <LoadingState label={page[lang]} />
            ) : (
              <MarketingAnalystPage
                shop={
                  shop
                    ? { category: shop.category, products: shop.products.map((item) => item.name) }
                    : undefined
                }
                menuButton={menuButton}
                key={businessId}
                businessId={businessId}
              />
            )}
          </Suspense>
        ) : module === 'ai-marketing-planner' ? (
          <Suspense fallback={<LoadingState label={page[lang]} />}>
            <MarketingPlannerPage key={businessId} businessId={businessId} />
          </Suspense>
        ) : module === 'orders' ? (
          <Suspense fallback={<LoadingState label={page[lang]} />}>
            <OrdersPage menuButton={menuButton} key={businessId} businessId={businessId} />
          </Suspense>
        ) : (
          <WorkspaceModulePage title={page[lang]} />
        )}
      </main>
    </div>
  )
}
