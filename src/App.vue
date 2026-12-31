<template>
  <a class="skip-link" href="#main-content">{{ $t('a11y.skip') }}</a>
  <ScrollProgress />
  <ParticlesBackground />
  <AppHeader />
  <main id="main-content" tabindex="-1">
    <template v-if="isHome">
      <HeroSection />
      <AboutSection />
      <ExperienceSection />
      <SkillsSection />
      <CraftSection />
      <ArchitectureSection />
      <DomainsSection />
      <CertificationsSection />
      <ContactSection />
    </template>
    <template v-else>
      <component :is="pageComponent" />
      <ContactSection />
    </template>
  </main>
  <SiteFooter />
  <ScrollToTop />
  <UtilityDock />
  <CommandPalette />
  <HireBar />
  <LeadModal />
  <AiTwin />
</template>

<script setup>
import { computed, onMounted, onBeforeUnmount, watch, nextTick } from 'vue'
import { useI18n } from 'vue-i18n'
import { initSmoothScroll, destroySmoothScroll, restartSmoothScroll } from '@/composables/useLenis'
import { smoothScrollToElement } from '@/composables/useSmoothScroll'
import { effectiveReduced, applyMotionPreference } from '@/composables/useMotionPreference'
import { currentRoute, syncRoute, localePath } from '@/composables/useRouting'
import { usePageMeta } from '@/composables/usePageMeta'
import { initAnalytics } from '@/composables/useAnalytics'
import { IMPACT_FACTS } from '@/data/sitePages'
import ScrollProgress from '@/components/ScrollProgress.vue'
import ParticlesBackground from '@/components/ParticlesBackground.vue'
import AppHeader from '@/components/AppHeader.vue'
import HeroSection from '@/components/HeroSection.vue'
import AboutSection from '@/components/AboutSection.vue'
import ExperienceSection from '@/components/ExperienceSection.vue'
import SkillsSection from '@/components/SkillsSection.vue'
import CraftSection from '@/components/CraftSection.vue'
import ArchitectureSection from '@/components/ArchitectureSection.vue'
import DomainsSection from '@/components/DomainsSection.vue'
import CertificationsSection from '@/components/CertificationsSection.vue'
import ContactSection from '@/components/ContactSection.vue'
import SiteFooter from '@/components/SiteFooter.vue'
import ScrollToTop from '@/components/ScrollToTop.vue'
import UtilityDock from '@/components/UtilityDock.vue'
import CommandPalette from '@/components/CommandPalette.vue'
import HireBar from '@/components/HireBar.vue'
import LeadModal from '@/components/LeadModal.vue'
import AiTwin from '@/components/AiTwin.vue'
import ResumePage from '@/pages/ResumePage.vue'
import ServicesPage from '@/pages/ServicesPage.vue'
import HirePage from '@/pages/HirePage.vue'
import NotesListPage from '@/pages/NotesListPage.vue'
import NoteArticlePage from '@/pages/NoteArticlePage.vue'

const { t, locale } = useI18n()

const pageComponent = computed(() => {
  const p = currentRoute.value
  if (p === '/resume') return ResumePage
  if (p === '/services') return ServicesPage
  if (p.startsWith('/hire/')) return HirePage
  if (p === '/notes') return NotesListPage
  if (p.startsWith('/notes/')) return NoteArticlePage
  return null
})
const isHome = computed(() => !pageComponent.value)

// Home page metadata + rich schema (sub-pages override this from their own setup)
usePageMeta({
  title: t('seo.homeTitle'),
  description: t('seo.homeDescription'),
  path: '/',
  jsonLd: {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        name: 'tungnd.tech',
        url: 'https://tungnd.tech',
        inLanguage: ['en', 'vi'],
        potentialAction: {
          '@type': 'SearchAction',
          target: 'https://tungnd.tech/?s={search_term_string}',
          'query-input': 'required name=search_term_string',
        },
      },
      {
        '@type': 'ProfilePage',
        name: 'Tung Nguyen — Senior Web Developer & Solution Architect',
        url: `https://tungnd.tech${locale.value === 'vi' ? '/vi/' : '/'}`,
        mainEntity: {
          '@type': 'Person',
          name: 'Nguyen Duc Tung',
          alternateName: 'Tung Nguyen',
          jobTitle: 'Senior Web Developer & Solution Architect',
          url: 'https://tungnd.tech',
          image: 'https://tungnd.tech/images/profile.png',
          email: 'mailto:tungnguyenls2008@gmail.com',
          telephone: '+84914831089',
          address: { '@type': 'PostalAddress', addressLocality: 'Ho Chi Minh City', addressCountry: 'VN' },
          sameAs: ['https://www.linkedin.com/in/tungnguyen0a280/', 'https://github.com/tungnguyenls2008'],
          knowsAbout: ['PHP', 'Laravel', 'Vue.js', 'AWS', 'Docker', 'AI Tooling'],
        },
      },
      {
        '@type': 'FAQPage',
        mainEntity: [
          { '@type': 'Question', name: t('craft.faq1Q'), acceptedAnswer: { '@type': 'Answer', text: t('craft.faq1A') } },
          { '@type': 'Question', name: t('craft.faq2Q'), acceptedAnswer: { '@type': 'Answer', text: t('craft.faq2A') } },
          { '@type': 'Question', name: t('craft.faq3Q'), acceptedAnswer: { '@type': 'Answer', text: t('craft.faq3A') } },
        ],
      },
    ],
  },
})

const scrollToInitialHash = () => {
  if (typeof window === 'undefined' || !window.location.hash) return
  const id = decodeURIComponent(window.location.hash.slice(1))
  if (!id) return
  nextTick(() => {
    setTimeout(() => {
      const el = document.getElementById(id)
      if (!el) return
      const header = document.querySelector('.header')
      smoothScrollToElement(el, (header?.offsetHeight || 80) + 110)
    }, 350)
  })
}

watch(effectiveReduced, () => {
  applyMotionPreference()
  restartSmoothScroll()
})

onMounted(() => {
  applyMotionPreference()
  initSmoothScroll()
  initAnalytics()
  window.addEventListener('popstate', syncRoute)
  scrollToInitialHash()
})

onBeforeUnmount(() => {
  window.removeEventListener('popstate', syncRoute)
  destroySmoothScroll()
})
</script>

<style scoped>
main {
  position: relative;
  z-index: 1;
}
</style>
