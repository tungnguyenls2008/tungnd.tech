<template>
  <ScrollProgress />
  <ParticlesBackground />
  <AppHeader />
  <main>
    <HeroSection />
    <AboutSection />
    <ExperienceSection />
    <SkillsSection />
    <CraftSection />
    <DomainsSection />
    <CertificationsSection />
    <ContactSection />
  </main>
  <ScrollToTop />
</template>

<script setup>
import { onMounted, onBeforeUnmount } from 'vue'
import { initSmoothScroll, destroySmoothScroll } from '@/composables/useLenis'
import ScrollProgress from '@/components/ScrollProgress.vue'
import ParticlesBackground from '@/components/ParticlesBackground.vue'
import AppHeader from '@/components/AppHeader.vue'
import HeroSection from '@/components/HeroSection.vue'
import AboutSection from '@/components/AboutSection.vue'
import ExperienceSection from '@/components/ExperienceSection.vue'
import SkillsSection from '@/components/SkillsSection.vue'
import CraftSection from '@/components/CraftSection.vue'
import DomainsSection from '@/components/DomainsSection.vue'
import CertificationsSection from '@/components/CertificationsSection.vue'
import ContactSection from '@/components/ContactSection.vue'
import ScrollToTop from '@/components/ScrollToTop.vue'

onMounted(() => {
  initSmoothScroll()
})

onBeforeUnmount(() => {
  destroySmoothScroll()
})
</script>

<style scoped>
/* Keep all page content above the fixed particle canvas */
main {
  position: relative;
  z-index: 1;
}
</style>
