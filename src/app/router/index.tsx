import { Route, Routes } from 'react-router'
import { NotFoundPage } from '@/app/errors/not-found-page'
import { AuthLayout } from '@/app/layouts/auth-layout'
import { DashboardLayout } from '@/app/layouts/dashboard-layout'
import { useLanguage } from '@/app/providers/language-context'
import { LoginPage, RegisterPage } from '@/features/auth'
import { LandingPage } from '@/features/landing'
import { APP_PATHS } from './paths'

export function AppRouter() {
  const { lang, toggleLanguage } = useLanguage()

  return (
    <Routes>
      <Route
        path={APP_PATHS.home}
        element={<LandingPage lang={lang} onToggleLanguage={toggleLanguage} />}
      />
      <Route
        path={APP_PATHS.login}
        element={
          <AuthLayout>
            <LoginPage />
          </AuthLayout>
        }
      />
      <Route
        path={APP_PATHS.register}
        element={
          <AuthLayout>
            <RegisterPage />
          </AuthLayout>
        }
      />
      <Route path="/app/:businessId/:module" element={<DashboardLayout />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}
