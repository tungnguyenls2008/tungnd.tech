import { useI18n } from 'vue-i18n'
import { computed } from 'vue'
import { parsePath, switchLocalePath } from './useRouting'

export const useLanguage = () => {
  const { locale, t } = useI18n()

  // Portfolio static site: English + Vietnamese only
  const availableLanguages = [
    { code: 'en', name: 'English', nativeName: 'English', flag: '🇬🇧', flagSrc: '/flags/gb.svg' },
    { code: 'vi', name: 'Vietnamese', nativeName: 'Tiếng Việt', flag: '🇻🇳', flagSrc: '/flags/vn.svg' },
  ]

  const currentLanguage = computed(() => {
    return availableLanguages.find(lang => lang.code === locale.value) || availableLanguages[0]
  })

  const changeLanguage = languageCode => {
    locale.value = languageCode
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem('preferred-language', languageCode)
    }
    if (typeof document !== 'undefined') {
      document.documentElement.dir = 'ltr'
      document.documentElement.lang = languageCode
    }
    if (typeof window !== 'undefined') {
      const pathLocale = parsePath(window.location.pathname).locale
      if (pathLocale !== languageCode) {
        switchLocalePath(languageCode)
      }
    }
  }

  return {
    locale,
    availableLanguages,
    currentLanguage,
    changeLanguage,
    t,
  }
}
