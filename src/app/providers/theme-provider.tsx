import { useCallback, useEffect, useState, type ReactNode } from 'react'
import i18n, { persistLanguage, readStoredLanguage } from '@/locales/i18n'
import type { Language } from '@/shared/types/common.types'
import { LanguageContext } from './language-context'

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Language>(readStoredLanguage)

  useEffect(() => {
    persistLanguage(lang)
    if (i18n.language !== lang) {
      void i18n.changeLanguage(lang)
    }
  }, [lang])

  const setLanguage = useCallback((nextLang: Language) => {
    setLang(nextLang)
  }, [])

  const toggleLanguage = useCallback(() => {
    setLang((current) => (current === 'my' ? 'en' : 'my'))
  }, [])

  return (
    <LanguageContext.Provider value={{ lang, setLanguage, toggleLanguage }}>
      {children}
    </LanguageContext.Provider>
  )
}
