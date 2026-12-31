<template>
  <a class="skip-link" href="#main-content">{{ $t('a11y.skip') }}</a>
  <ScrollProgress />
  <ParticlesBackground />
  <AppHeader />
  <main id="main-content" tabindex="-1">
    <HeroSection />
    <AboutSection />
    <ExperienceSection />
    <SkillsSection />
    <CraftSection />
    <ArchitectureSection />
    <DomainsSection />
    <CertificationsSection />
    <ContactSection />
  </main>
  <ScrollToTop />
  <UtilityDock />
  <CommandPalette />
</template>

<script setup>
import { onMounted, onBeforeUnmount, watch } from 'vue'
import { initSmoothScroll, destroySmoothScroll, restartSmoothScroll } from '@/composables/useLenis'
import { effectiveReduced, applyMotionPreference } from '@/composables/useMotionPreference'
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
import ScrollToTop from '@/components/ScrollToTop.vue'
import UtilityDock from '@/components/UtilityDock.vue'
import CommandPalette from '@/components/CommandPalette.vue'

watch(effectiveReduced, () => {
  applyMotionPreference()
  restartSmoothScroll()
})

onMounted(() => {
  applyMotionPreference()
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
