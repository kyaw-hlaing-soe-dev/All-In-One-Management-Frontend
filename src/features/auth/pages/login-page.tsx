import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { LoginForm } from '../components/login-form'

export function LoginPage() {
  const { t } = useTranslation('auth')

  useEffect(() => {
    document.title = `${t('signIn')} · All in One`
  }, [t])

  return <LoginForm />
}
