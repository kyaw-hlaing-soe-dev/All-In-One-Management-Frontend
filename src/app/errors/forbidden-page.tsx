import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'

export function ForbiddenPage() {
  const { t } = useTranslation('common')

  useEffect(() => {
    document.title = `${t('forbiddenTitle')} · All in One`
  }, [t])

  return (
    <main className="p-6 text-[var(--color-text-body)]">
      <h1 className="text-xl font-semibold">{t('forbiddenTitle')}</h1>
      <p className="mt-2 text-sm text-[var(--color-muted-text)]">{t('forbiddenDescription')}</p>
      <Link to="/" className="mt-3 inline-block text-sm text-[var(--blue-ink)] underline">
        {t('backHome')}
      </Link>
    </main>
  )
}
