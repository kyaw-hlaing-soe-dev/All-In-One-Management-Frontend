import { useLayoutEffect, type ReactNode } from 'react'
import {
  ClerkProvider,
  SignIn,
  SignUp,
  CreateOrganization,
  OrganizationSwitcher,
  UserButton,
  useAuth,
} from '@clerk/react'
import { Navigate, useLocation } from 'react-router'
import { useQuery } from '@tanstack/react-query'
import { SessionContext } from './session-context'
import { useLanguage } from './language-context'
import { AuthLayout } from '../layouts/auth-layout'
import { clearSessionQueries } from '@/shared/api/query-client'
import { installSession } from '@/shared/api/client'
import { authApi } from '@/features/auth'
import { LoadingState } from '@/shared/components/feedback/loading-state'
import { ErrorState } from '@/shared/components/feedback/error-state'

export default function ClerkWorkspace({ children }: { children: ReactNode }) {
  const key = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY
  const { lang } = useLanguage()
  if (!key)
    return (
      <AuthLayout>
        <p role="alert">
          {lang === 'my' ? 'အကောင့်ဝင်ရန် အဆင်သင့်မဖြစ်သေးပါ။' : 'Sign-in is unavailable at the moment.'}
        </p>
      </AuthLayout>
    )
  return (
    <ClerkProvider
      publishableKey={key}
      signInUrl="/login"
      signUpUrl="/register"
      signInFallbackRedirectUrl="/onboarding"
      signUpFallbackRedirectUrl="/onboarding"
      afterSignOutUrl="/"
    >
      <Access>{children}</Access>
    </ClerkProvider>
  )
}
function Access({ children }: { children: ReactNode }) {
  const { isLoaded, isSignedIn, orgId, userId, getToken } = useAuth()
  const { pathname } = useLocation()
  const { lang } = useLanguage()
  const my = lang === 'my'
  const account = userId ? userId + '/' + (orgId ?? '') : ''
  useLayoutEffect(() => {
    if (!account) return
    const remove = installSession(() => getToken())
    return () => {
      remove()
      void clearSessionQueries()
    }
  }, [account, getToken])
  const q = useQuery({
    queryKey: ['session', account],
    enabled: !!isSignedIn,
    queryFn: authApi.sync,
    retry: false,
    refetchOnWindowFocus: true,
  })
  if (!isLoaded) return <LoadingState label="Ordexa" />
  if (!isSignedIn)
    return (
      <AuthLayout>
        {pathname === '/register' ? <SignUp routing="hash" /> : <SignIn routing="hash" />}
      </AuthLayout>
    )
  if (q.isPending) return <LoadingState label="Ordexa" />
  const controls = (
    <div className="flex flex-wrap items-center justify-end gap-4 border-b p-2">
      <OrganizationSwitcher
        hidePersonal
        afterSelectOrganizationUrl="/onboarding"
        afterCreateOrganizationUrl="/onboarding"
      />
      <UserButton />
    </div>
  )
  if (q.isError)
    return (
      <>
        {controls}
        <ErrorState
          title={my ? 'ဆိုင်ကို ဖွင့်မရပါ' : 'Unable to open workspace'}
          description={my ? 'အကောင့်နှင့် ဆိုင်ခွင့်ပြုချက် စစ်ပါ။' : 'Check your account and shop access.'}
          retryLabel={my ? 'ပြန်ကြိုးစားမယ်' : 'Retry'}
          onRetry={() => void q.refetch()}
        />
      </>
    )
  const shop = q.data.businesses[0]
  if (!pathname.startsWith('/admin')) {
    if (!orgId)
      return (
        <>
          {controls}
          <AuthLayout>
            <CreateOrganization afterCreateOrganizationUrl="/onboarding" />
          </AuthLayout>
        </>
      )
    if (!shop)
      return (
        <>
          {controls}
          <p className="p-panel">{my ? 'ဆိုင်သုံးခွင့် မရှိပါ' : 'Shop access unavailable'}</p>
        </>
      )
    if (!pathname.startsWith('/app/'))
      return <Navigate replace to={'/app/' + shop.id + '/dashboard'} />
  }
  return (
    <SessionContext.Provider
      value={{
        session: q.data,
        isLoading: false,
        activeBusinessId: shop?.id ?? null,
        clearSession: clearSessionQueries,
        switchBusiness: async () => {
          location.assign('/onboarding')
        },
      }}
    >
      {controls}
      {children}
    </SessionContext.Provider>
  )
}
