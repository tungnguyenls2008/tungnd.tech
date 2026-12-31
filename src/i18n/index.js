import { createI18n } from 'vue-i18n'
import { initialLocale } from '@/composables/useRouting'

import en from './locales/en.json'
import vi from './locales/vi.json'

const messages = { en, vi }

const i18n = createI18n({
  legacy: false,
  locale: initialLocale(),
  fallbackLocale: 'en',
  messages,
  globalInjection: true,
})

export default i18n
