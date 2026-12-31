import { createApp } from 'vue'
import App from './App.vue'
import i18n from './i18n'

// Global styles (handwritten theme + Bootstrap grid/utilities + FontAwesome icons)
import 'bootstrap/dist/css/bootstrap.min.css'
import '@fortawesome/fontawesome-free/css/all.min.css'
import './assets/styles/unicode-fonts.css'
import './assets/styles/main.scss'
import './assets/styles/themes.css'
import './assets/styles/pages.css'
import { initTheme } from './composables/useTheme'
import { initialLocale } from './composables/useRouting'

// Apply initial language (from /vi URL prefix or saved preference) and theme
const saved = initialLocale()
initTheme()
if (typeof document !== 'undefined') {
  document.documentElement.lang = saved
  document.documentElement.dir = 'ltr'
}

createApp(App).use(i18n).mount('#app')
