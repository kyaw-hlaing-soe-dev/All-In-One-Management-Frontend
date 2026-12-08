import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import enCommon from './en/common.json'
import enAuth from './en/auth.json'
import enProducts from './en/products.json'
import enOrders from './en/orders.json'
import myCommon from './my/common.json'
import myAuth from './my/auth.json'
import myProducts from './my/products.json'
import myOrders from './my/orders.json'

export type AppLanguage = 'my' | 'en'

const STORAGE_KEY = 'landing-language'

export function readStoredLanguage(): AppLanguage {
  if (typeof window === 'undefined') return 'my'
  try {
    return window.localStorage.getItem(STORAGE_KEY) === 'en' ? 'en' : 'my'
  } catch {
    return 'my'
  }
}

export function persistLanguage(language: AppLanguage): void {
  if (typeof document !== 'undefined') {
    document.documentElement.lang = language
  }
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(STORAGE_KEY, language)
    } catch {
      // Language switching works even when storage is restricted.
    }
  }
}

const initialLanguage = readStoredLanguage()

if (!i18n.isInitialized) {
  void i18n.use(initReactI18next).init({
    resources: {
      en: {
        common: enCommon,
        auth: enAuth,
        products: enProducts,
        orders: enOrders,
      },
      my: {
        common: myCommon,
        auth: myAuth,
        products: myProducts,
        orders: myOrders,
      },
    },
    lng: initialLanguage,
    fallbackLng: 'my',
    defaultNS: 'common',
    interpolation: {
      escapeValue: false,
    },
  })
}

export default i18n
