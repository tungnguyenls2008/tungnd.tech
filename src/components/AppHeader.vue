<template>
  <header
    ref="headerRef"
    class="header header--front"
    :class="{ 'mobile-menu-active': isMobileMenuOpen }"
  >
    <div class="container-fluid">
      <div class="row no-gutters justify-content-between align-items-center">
        <div class="col-auto d-flex align-items-center">
          <div class="header-logo">
            <a class="header-logo__link" :href="isHome ? '#top' : localePath('/')" @click="scrollToTop">
              <span class="header-logo__text">{{ $t('brand.name') }}</span>
            </a>
          </div>
          <!-- Contact Information next to logo -->
          <div class="header-contact ml-3 gap-2">
            <div class="contact-item">
              <i class="fas fa-envelope"></i>
              <a href="mailto:tungnguyenls2008@gmail.com" class="contact-link">
                tungnguyenls2008@gmail.com
              </a>
            </div>
            <div class="contact-item">
              <i class="fas fa-phone"></i>
              <a href="tel:+84914831089" class="contact-link"> 0914 831 089 </a>
            </div>
          </div>
        </div>

        <div class="col-auto">
          <nav class="desktop-nav d-none d-md-block">
            <ul class="main-menu">
              <li v-for="item in navItems" :key="item.id" class="main-menu__item">
                <a
                  class="main-menu__link"
                  :class="{ 'is-current': activeSection === item.id }"
                  :href="isHome ? `#${item.id}` : localePath(`/#${item.id}`)"
                  :aria-current="activeSection === item.id ? 'location' : null"
                  @click="smoothScroll"
                >
                  <span>{{ $t(item.label) }}</span>
                </a>
              </li>
            </ul>
          </nav>
        </div>

        <div class="col-auto d-flex align-items-center">
          <ThemeChooser />
          <div class="lang-toggle" role="group" aria-label="Language switch">
            <button
              v-for="language in availableLanguages"
              :key="language.code"
              type="button"
              class="lang-toggle__btn"
              :class="{ 'is-active': currentLanguage.code === language.code }"
              :aria-pressed="currentLanguage.code === language.code"
              :title="language.nativeName"
              @click="changeLanguage(language.code)"
            >
              <img :src="language.flagSrc" :alt="language.nativeName" class="lang-toggle__flag" />
              <span class="lang-toggle__code">{{ language.code.toUpperCase() }}</span>
            </button>
          </div>
          <div class="dropdown-trigger d-md-none" @click="toggleMobileMenu">
            <div class="dropdown-trigger__item"></div>
          </div>
          <a
            class="button button--squared d-none d-lg-inline-block header-cta"
            :href="localePath('/?topic=call#contact')"
            @click="onBookCall"
          >
            <span>{{ $t('growth.bookCall') }}</span>
          </a>
        </div>
      </div>
    </div>
  </header>

  <!-- Mobile Sidebar Menu -->
  <div class="mobile-sidebar-overlay" :class="{ active: isMobileMenuOpen }" @click="closeMobileMenu">
    <div class="mobile-sidebar" :class="{ open: isMobileMenuOpen }" @click.stop>
      <div class="mobile-sidebar-header">
        <button class="close-btn" @click="closeMobileMenu"><span>&times;</span></button>
      </div>

      <div class="mobile-sidebar-content">
        <div class="mobile-nav-section">
          <h3>{{ $t('mobile.navigation') }}</h3>
          <ul class="mobile-nav-list">
            <li v-for="item in navItems" :key="item.id">
              <a
                :href="isHome ? `#${item.id}` : localePath(`/#${item.id}`)"
                :class="{ 'is-current': activeSection === item.id }"
                @click="smoothScroll"
                ><i :class="item.icon" class="me-2" aria-hidden="true"></i>{{ $t(item.label) }}</a
              >
            </li>
          </ul>
        </div>

        <div class="mobile-nav-section">
          <h3>{{ $t('footer.pagesTitle') }}</h3>
          <ul class="mobile-nav-list">
            <li><a :href="localePath('/services')"><i class="fas fa-briefcase me-2" aria-hidden="true"></i>{{ $t('nav.services') }}</a></li>
            <li><a :href="localePath('/notes')"><i class="fas fa-pen-nib me-2" aria-hidden="true"></i>{{ $t('nav.notes') }}</a></li>
            <li><a :href="localePath('/resume')"><i class="fas fa-id-card me-2" aria-hidden="true"></i>{{ $t('nav.resume') }}</a></li>
            <li><a :href="localePath('/hire/laravel-developer-vietnam')"><i class="fas fa-user-tie me-2" aria-hidden="true"></i>{{ $t('nav.hire') }}</a></li>
          </ul>
        </div>

        <div class="mobile-nav-section">
          <h3>{{ $t('languagesTitle') }}</h3>
          <ul class="mobile-nav-list">
            <li v-for="language in availableLanguages" :key="language.code">
              <a
                href="#"
                class="mobile-lang-link"
                :class="{ 'is-active': currentLanguage.code === language.code }"
                @click.prevent="changeLanguage(language.code)"
              >
                <img :src="language.flagSrc" :alt="language.nativeName" class="mobile-lang-flag" />
                {{ language.nativeName }}
              </a>
            </li>
          </ul>
        </div>

        <div class="mobile-nav-section">
          <h3>{{ $t('theme.label') }}</h3>
          <ul class="mobile-nav-list theme-mobile-list">
            <li v-for="item in availableThemes" :key="item.id">
              <a
                href="#"
                :class="{ 'is-active': activeTheme === item.id }"
                @click.prevent="selectTheme(item.id)"
              >
                <span class="theme-mobile-swatch" :style="swatchStyle(item)"></span>
                <span>{{ $t(item.nameKey) }}</span>
                <i v-if="activeTheme === item.id" class="fas fa-check ms-auto" aria-hidden="true"></i>
              </a>
            </li>
          </ul>
        </div>

        <div class="mobile-nav-section contact-section">
          <h3>{{ $t('mobile.getInTouch') }}</h3>
          <div class="contact-info">
            <a href="https://tungnd.tech" target="_blank" class="contact-link">
              <span class="icon"><i class="fas fa-globe" aria-hidden="true"></i></span>
              <span>tungnd.tech</span>
            </a>
            <a href="mailto:tungnguyenls2008@gmail.com" class="contact-link">
              <span class="icon"><i class="fas fa-envelope" aria-hidden="true"></i></span>
              <span>tungnguyenls2008@gmail.com</span>
            </a>
            <a href="tel:+84914831089" class="contact-link">
              <span class="icon"><i class="fas fa-mobile-alt" aria-hidden="true"></i></span>
              <span>0914 831 089</span>
            </a>
            <a href="/pdf/NGUYEN-DUC-TUNG.pdf" target="_blank" class="contact-link">
              <span class="icon"><i class="fas fa-file-alt" aria-hidden="true"></i></span>
              <span>{{ $t('hero.cvButton') }}</span>
            </a>
            <a :href="localePath('/?topic=call#contact')" class="contact-link" @click="onBookCall">
              <span class="icon"><i class="fas fa-calendar-check" aria-hidden="true"></i></span>
              <span>{{ $t('growth.bookCall') }}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { useLanguage } from '@/composables/useLanguage'
import { useTheme } from '@/composables/useTheme'
import { smoothScrollTo, smoothScrollToElement } from '@/composables/useSmoothScroll'
import { currentRoute, localePath } from '@/composables/useRouting'
import { goToContact } from '@/composables/useContactNav'
import ThemeChooser from '@/components/ThemeChooser.vue'

const headerRef = ref(null)
const isMobileMenuOpen = ref(false)
const activeSection = ref('')
const isHome = computed(() => currentRoute.value === '/')
let spyTicking = false

const updateActiveSection = () => {
  spyTicking = false
  if (typeof document === 'undefined') return
  if (!isHome.value) {
    activeSection.value = ''
    return
  }
  const headerHeight = headerRef.value ? headerRef.value.offsetHeight : 80
  const probe = window.scrollY + headerHeight + 140
  let current = ''
  navItems.forEach(item => {
    const el = document.getElementById(item.id)
    if (el && el.offsetTop <= probe) current = item.id
  })
  activeSection.value = current
}

const onScrollSpy = () => {
  if (!spyTicking) {
    spyTicking = true
    requestAnimationFrame(updateActiveSection)
  }
}

const { availableLanguages, currentLanguage, changeLanguage: setLanguage } = useLanguage()
const { availableThemes, activeTheme, changeTheme, swatchStyle } = useTheme()

const selectTheme = id => {
  changeTheme(id)
  closeMobileMenu()
}

const navItems = [
  { id: 'about', label: 'nav.about', icon: 'fas fa-user' },
  { id: 'experience', label: 'nav.experience', icon: 'fas fa-briefcase' },
  { id: 'skills', label: 'nav.skills', icon: 'fas fa-tools' },
  { id: 'craft', label: 'nav.craft', icon: 'fas fa-layer-group' },
  { id: 'architecture', label: 'nav.architecture', icon: 'fas fa-sitemap' },
  { id: 'domains', label: 'nav.domains', icon: 'fas fa-globe' },
  { id: 'certified', label: 'nav.certified', icon: 'fas fa-trophy' },
  { id: 'contact', label: 'nav.contact', icon: 'fas fa-envelope' },
]

const scrollToSection = sectionId => {
  const element = typeof document !== 'undefined' ? document.getElementById(sectionId) : null
  if (element) {
    const headerHeight = headerRef.value ? headerRef.value.offsetHeight : 80
    // Extra offset so the large script section headings (which have a negative top margin)
    // are not hidden behind the sticky header after an anchor jump.
    smoothScrollToElement(element, headerHeight + 110)
  }
}

const smoothScroll = event => {
  if (!isHome.value) {
    closeMobileMenu()
    return
  }
  event.preventDefault()
  closeMobileMenu()
  const href = event.currentTarget.getAttribute('href')
  const sectionId = href.split('#')[1]
  scrollToSection(sectionId)
}

const scrollToTop = event => {
  if (!isHome.value) {
    closeMobileMenu()
    return
  }
  event.preventDefault()
  closeMobileMenu()
  smoothScrollTo(0)
}

const onBookCall = event => {
  event.preventDefault()
  closeMobileMenu()
  goToContact('call')
}

const changeLanguage = code => {
  setLanguage(code)
  closeMobileMenu()
}

const toggleMobileMenu = () => {
  isMobileMenuOpen.value = !isMobileMenuOpen.value
}

const closeMobileMenu = () => {
  isMobileMenuOpen.value = false
}

onMounted(() => {
  updateActiveSection()
  window.addEventListener('scroll', onScrollSpy, { passive: true })
  window.addEventListener('resize', onScrollSpy, { passive: true })
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScrollSpy)
  window.removeEventListener('resize', onScrollSpy)
})
</script>

<style scoped>
@import '@/assets/styles/handwritten-hero.scss';

.header {
  background: #fff;
  position: sticky;
  top: 0;
  z-index: 1100;
  width: 100%;
  box-sizing: border-box;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.container-fluid {
  width: 100%;
  max-width: 100%;
  padding: 0.5rem 1rem;
  margin: 0 auto;
  box-sizing: border-box;
}

/* Logo */
.header-logo__text {
  font-family:
    'Storytella', 'Dancing Script', 'Kalam', 'Caveat', 'Noto Sans', 'Permanent Marker', cursive;
  font-size: 3rem;
  font-weight: 700;
  color: #2d2e5f;
  letter-spacing: 1px;
  background: linear-gradient(135deg, #2d2e5f 0%, #4a4a8a 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  transition: all 0.3s ease;
  transform: rotate(-1deg);
  display: inline-block;
}

.header-logo__link {
  text-decoration: none;
  display: inline-block;
  transition: transform 0.3s ease;
}

.header-logo__link:hover {
  transform: scale(1.05);
}

/* Desktop nav */
.main-menu {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  list-style: none;
  margin: 0;
  padding: 0;
}

.main-menu__link {
  display: block;
  padding: 0.5rem 0.85rem;
  text-decoration: none;
  border-radius: 8px;
  transition: all 0.2s ease;
}

.main-menu__link span {
  color: #2d2e5f;
  font-weight: 600;
  font-family: 'Quicksand', sans-serif;
}

.main-menu__link:hover {
  background: rgba(73, 194, 223, 0.12);
}

/* Language flag toggle */
.lang-toggle {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  margin: 0 0.6rem 0 0;
  padding: 3px;
  background: #eef1fb;
  border-radius: 999px;
}

.lang-toggle__btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  border: none;
  background: transparent;
  border-radius: 999px;
  padding: 5px 10px;
  cursor: pointer;
  color: #8a8fa3;
  font-weight: 700;
  font-size: 0.78rem;
  line-height: 1;
  transition: all 0.25s ease;
}

.lang-toggle__btn:hover {
  color: #2d2e5f;
}

.lang-toggle__btn.is-active {
  background: #fff;
  color: #2d2e5f;
  box-shadow: 0 2px 6px rgba(45, 46, 95, 0.18);
}

.lang-toggle__flag {
  width: 22px;
  height: 16px;
  border-radius: 3px;
  object-fit: cover;
  display: block;
  box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.08);
  transition:
    filter 0.25s ease,
    opacity 0.25s ease;
}

.lang-toggle__btn:not(.is-active) .lang-toggle__flag {
  filter: grayscale(0.7);
  opacity: 0.75;
}

/* Mobile language links */
.mobile-lang-link {
  display: flex;
  align-items: center;
  gap: 0.6rem;
}

.mobile-lang-link.is-active {
  color: #2d2e5f;
  font-weight: 700;
}

.mobile-lang-flag {
  width: 24px;
  height: 17px;
  border-radius: 3px;
  object-fit: cover;
  box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.08);
}

/* Header contact */
.header-contact {
  margin-left: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}

.header-contact .contact-item {
  display: flex;
  align-items: center;
  font-size: 0.95rem;
  color: #666;
}

.header-contact .contact-item i {
  margin-right: 0.5rem;
  color: #2d2e5f;
  font-size: 0.8rem;
  width: 14px;
  text-align: center;
}

.header-contact .contact-link {
  color: #666;
  text-decoration: none;
  transition: color 0.2s ease;
}

.header-contact .contact-link:hover {
  color: #2d2e5f;
}

.button--squared {
  border-radius: 0 !important;
  padding: 0.6rem 1.4rem;
  font-size: 0.95rem;
}

/* Hamburger */
.dropdown-trigger {
  cursor: pointer;
  padding: 0.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
}

.dropdown-trigger__item {
  width: 24px;
  height: 3px;
  background-color: #2d2e5f;
  position: relative;
  transition: all 0.3s ease;
}

.dropdown-trigger__item::before,
.dropdown-trigger__item::after {
  content: '';
  position: absolute;
  width: 24px;
  height: 3px;
  background-color: #2d2e5f;
  transition: all 0.3s ease;
}

.dropdown-trigger__item::before {
  top: -8px;
}

.dropdown-trigger__item::after {
  top: 8px;
}

/* Mobile sidebar */
.mobile-sidebar-overlay {
  position: fixed;
  inset: 0;
  background-color: rgba(0, 0, 0, 0.5);
  z-index: 9999;
  opacity: 0;
  visibility: hidden;
  transition: all 0.3s ease;
}

.mobile-sidebar-overlay.active {
  opacity: 1;
  visibility: visible;
}

.mobile-sidebar {
  position: fixed;
  top: 0;
  right: 0;
  width: 320px;
  max-width: 85vw;
  height: 100%;
  background: #fff;
  transform: translateX(100%);
  transition: transform 0.3s ease;
  overflow-y: auto;
  box-shadow: -4px 0 20px rgba(0, 0, 0, 0.15);
  z-index: 10000;
}

.mobile-sidebar.open {
  transform: translateX(0);
}

.mobile-sidebar-header {
  padding: 1rem;
  border-bottom: 1px solid #e9ecef;
  display: flex;
  justify-content: flex-end;
}

.close-btn {
  background: none;
  border: none;
  font-size: 2rem;
  color: #666;
  cursor: pointer;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  transition: all 0.2s ease;
}

.close-btn:hover {
  background-color: #f8f9fa;
  color: #000;
}

.mobile-nav-section {
  padding: 1.5rem 1rem;
  border-bottom: 1px solid #f0f0f0;
}

.mobile-nav-section:last-child {
  border-bottom: none;
}

.mobile-nav-section h3 {
  color: #2d2e5f;
  font-size: 1.1rem;
  font-weight: 600;
  margin-bottom: 1rem;
  font-family: 'Quicksand', sans-serif;
}

.mobile-nav-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.mobile-nav-list li {
  margin-bottom: 0.5rem;
}

.mobile-nav-list a {
  display: flex;
  align-items: center;
  padding: 0.6rem 0.5rem;
  color: #333;
  text-decoration: none;
  font-size: 1rem;
  transition: all 0.2s ease;
  border-radius: 8px;
}

.mobile-nav-list a:hover {
  background-color: #f8f9fa;
  color: #2d2e5f;
  padding-left: 1rem;
}

.contact-info {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.contact-info .contact-link {
  display: flex;
  align-items: center;
  padding: 0.75rem;
  background: #f8f9fa;
  border-radius: 8px;
  text-decoration: none;
  color: #333;
  transition: all 0.2s ease;
}

.contact-info .contact-link:hover {
  background: #e9ecef;
  transform: translateY(-1px);
  color: #2d2e5f;
}

.contact-info .icon {
  margin-right: 0.75rem;
  font-size: 1.2rem;
}

/* Responsive */
@media (max-width: 991px) {
  .header-contact {
    margin-left: 1rem;
    gap: 0.3rem;
  }

  .header-contact .contact-item {
    font-size: 0.75rem;
  }
}

@media (max-width: 768px) {
  .header-logo__text {
    font-size: 1.8rem;
  }

  /* Contact info lives in the mobile sidebar menu, so keep the top bar
     to a single clean row: logo … [lang toggle] [hamburger]. */
  .header-contact {
    display: none;
  }

  .row.no-gutters {
    flex-wrap: nowrap;
  }

  .lang-toggle {
    margin-right: 0.4rem;
  }
}

@media (max-width: 576px) {
  .header-logo__text {
    font-size: 1.5rem;
  }
}
</style>
