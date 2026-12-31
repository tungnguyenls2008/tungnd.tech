import { createI18n } from 'vue-i18n'

import en from './locales/en.json'
import vi from './locales/vi.json'

const messages = { en, vi }

const savedLanguage =
  (typeof localStorage !== 'undefined' ? localStorage.getItem('preferred-language') : null) || 'en'

const i18n = createI18n({
  legacy: false,
  locale: ['en', 'vi'].includes(savedLanguage) ? savedLanguage : 'en',
  fallbackLocale: 'en',
  messages,
  globalInjection: true,
})

export default i18n
