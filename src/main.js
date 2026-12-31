import { createApp } from 'vue'
import App from './App.vue'
import i18n from './i18n'

// Global styles (handwritten theme + Bootstrap grid/utilities + FontAwesome icons)
import 'bootstrap/dist/css/bootstrap.min.css'
import '@fortawesome/fontawesome-free/css/all.min.css'
import './assets/styles/unicode-fonts.css'
import './assets/styles/main.scss'
import './assets/styles/themes.css'
import { initTheme } from './composables/useTheme'

// Apply saved language direction and theme on first load
const saved =
  (typeof localStorage !== 'undefined' ? localStorage.getItem('preferred-language') : null) || 'en'
initTheme()
if (typeof document !== 'undefined') {
  document.documentElement.lang = saved
  document.documentElement.dir = saved === 'ar' ? 'rtl' : 'ltr'
}

createApp(App).use(i18n).mount('#app')
