<template>
  <ParticlesBackground />
  <AppHeader />
  <main>
    <HeroSection />
    <AboutSection />
    <ExperienceSection />
    <SkillsSection />
    <DomainsSection />
    <CertificationsSection />
    <ContactSection />
  </main>
  <ScrollToTop />
</template>

<script setup>
import ParticlesBackground from '@/components/ParticlesBackground.vue'
import AppHeader from '@/components/AppHeader.vue'
import HeroSection from '@/components/HeroSection.vue'
import AboutSection from '@/components/AboutSection.vue'
import ExperienceSection from '@/components/ExperienceSection.vue'
import SkillsSection from '@/components/SkillsSection.vue'
import DomainsSection from '@/components/DomainsSection.vue'
import CertificationsSection from '@/components/CertificationsSection.vue'
import ContactSection from '@/components/ContactSection.vue'
import ScrollToTop from '@/components/ScrollToTop.vue'
</script>

<style scoped>
/* Keep all page content above the fixed particle canvas */
main {
  position: relative;
  z-index: 1;
}
</style>
