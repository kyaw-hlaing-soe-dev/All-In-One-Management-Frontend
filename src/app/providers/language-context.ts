import { createContext, useContext } from 'react'
import type { Language } from '@/shared/types/common.types'

export interface LanguageContextValue {
  lang: Language
  setLanguage: (language: Language) => void
  toggleLanguage: () => void
}

export const LanguageContext = createContext<LanguageContextValue | null>(null)

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext)
  if (!ctx) {
    throw new Error('useLanguage must be used within ThemeProvider')
  }
  return ctx
}
