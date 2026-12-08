import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'

export function NotFoundPage() {
  const { t } = useTranslation('common')

  useEffect(() => {
    document.title = `${t('notFoundTitle')} · All in One`
  }, [t])

  return (
    <main className="p-6 text-[var(--color-text-body)]">
      <h1 className="text-xl font-semibold">{t('notFoundTitle')}</h1>
      <Link to="/" className="mt-3 inline-block text-sm text-[var(--blue-ink)] underline">
        {t('backHome')}
      </Link>
    </main>
  )
}
