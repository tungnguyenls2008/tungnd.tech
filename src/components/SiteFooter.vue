<template>
  <footer class="site-footer">
    <div class="container-fluid">
      <div class="site-footer__grid">
        <div class="site-footer__brand">
          <span class="site-footer__logo" @click="goHome">{{ $t('brand.name') }}</span>
          <p>{{ $t('footer.tagline') }}</p>
          <div class="site-footer__actions">
            <button type="button" class="footer-btn footer-btn--primary" @click="goToContact('call')">
              <i class="fas fa-calendar-check" aria-hidden="true"></i> {{ $t('growth.bookCall') }}
            </button>
            <a class="footer-btn" :href="localePath('/pdf/NGUYEN-DUC-TUNG.pdf')" target="_blank" rel="noopener">{{ $t('growth.downloadCv') }}</a>
          </div>
        </div>

        <div class="site-footer__col">
          <h4>{{ $t('footer.pagesTitle') }}</h4>
          <ul>
            <li><a :href="localePath('/services')">{{ $t('nav.services') }}</a></li>
            <li v-for="role in hireLinks" :key="role.slug">
              <a :href="localePath(`/hire/${role.slug}`)">{{ role.title }}</a>
            </li>
            <li><a :href="localePath('/notes')">{{ $t('nav.notes') }}</a></li>
            <li><a :href="localePath('/resume')">{{ $t('nav.resume') }}</a></li>
          </ul>
        </div>

        <div class="site-footer__col">
          <h4>{{ $t('footer.sectionsTitle') }}</h4>
          <ul>
            <li v-for="item in sections" :key="item.id">
              <a :href="localePath(`/#${item.id}`)">{{ $t(item.label) }}</a>
            </li>
          </ul>
        </div>

        <div class="site-footer__col">
          <h4>{{ $t('footer.connectTitle') }}</h4>
          <ul>
            <li><a href="mailto:tungnguyenls2008@gmail.com">tungnguyenls2008@gmail.com</a></li>
            <li><a href="tel:+84914831089">+84 914 831 089</a></li>
            <li><a href="https://github.com/tungnguyenls2008" target="_blank" rel="noopener">GitHub</a></li>
            <li><a href="https://www.linkedin.com/in/tungnguyen0a280/" target="_blank" rel="noopener">LinkedIn</a></li>
            <li><a :href="localePath('/tung-nguyen.vcf')" download>{{ $t('resume.saveContact') }}</a></li>
            <li><a :href="localePath('/sitemap.xml')">sitemap.xml</a></li>
          </ul>
        </div>
      </div>

      <div class="site-footer__bottom">
        <span>© {{ year }} Tung Nguyen · tungnd.tech</span>
        <ShareButtons />
      </div>
    </div>
  </footer>
</template>

<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { HIRE_ROLES } from '@/data/sitePages'
import { localePath, currentRoute } from '@/composables/useRouting'
import { goToContact } from '@/composables/useContactNav'
import ShareButtons from '@/components/ShareButtons.vue'

const { locale } = useI18n()
const year = new Date().getFullYear()
const sections = [
  { id: 'about', label: 'nav.about' },
  { id: 'experience', label: 'nav.experience' },
  { id: 'skills', label: 'nav.skills' },
  { id: 'craft', label: 'nav.craft' },
  { id: 'architecture', label: 'nav.architecture' },
  { id: 'contact', label: 'nav.contact' },
]
const hireLinks = computed(() =>
  HIRE_ROLES.map(r => ({ slug: r.slug, title: (r[locale.value] || r.en).title.replace(/^Hire (a|an) /, '') }))
)
const goHome = () => {
  window.location.assign(localePath('/'))
}
</script>

<style scoped>
.site-footer {
  position: relative;
  z-index: 1;
  margin-top: 2rem;
  padding: 2.2rem 0 1.4rem;
  border-top: 1px solid var(--t-border, rgba(45, 46, 95, 0.12));
  background: var(--t-surface, rgba(255, 255, 255, 0.72));
  color: var(--t-ink, #2d2e5f);
  font-family: var(--t-body, 'Quicksand', sans-serif);
  backdrop-filter: blur(12px);
}

.site-footer__grid {
  display: grid;
  grid-template-columns: 1.4fr 1.3fr 0.8fr 1.1fr;
  gap: 1.6rem;
  max-width: 1200px;
  margin: 0 auto 1.4rem;
}

.site-footer__logo {
  font-family: var(--t-display, 'Quicksand', sans-serif);
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--t-accent, #6b46c1);
  cursor: pointer;
  display: inline-block;
  margin-bottom: 0.4rem;
}

.site-footer__brand p {
  font-size: 0.84rem;
  line-height: 1.55;
  color: var(--t-ink-2, #4a4a6a);
  margin: 0 0 0.75rem;
  max-width: 320px;
}

.site-footer__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
}

.footer-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.42rem 0.75rem;
  border-radius: 999px;
  border: 1px solid var(--t-border, rgba(45, 46, 95, 0.16));
  background: transparent;
  color: var(--t-ink, #2d2e5f);
  font: inherit;
  font-size: 0.74rem;
  font-weight: 700;
  text-decoration: none;
  cursor: pointer;
}

.footer-btn--primary {
  background: linear-gradient(135deg, #6b46c1, #49c2df);
  border-color: transparent;
  color: #ffffff;
}

.site-footer__col h4 {
  font-size: 0.7rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--t-muted, #6c757d);
  margin-bottom: 0.55rem;
}

.site-footer__col ul {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 0.32rem;
}

.site-footer__col a {
  font-size: 0.8rem;
  color: var(--t-ink-2, #4a4a6a);
  text-decoration: none;
}

.site-footer__col a:hover {
  color: var(--t-accent, #6b46c1);
}

.site-footer__bottom {
  max-width: 1200px;
  margin: 0 auto;
  padding-top: 1rem;
  border-top: 1px solid var(--t-border, rgba(45, 46, 95, 0.1));
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.6rem;
  font-size: 0.75rem;
  color: var(--t-muted, #6c757d);
}

@media (max-width: 991px) {
  .site-footer__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 576px) {
  .site-footer__grid {
    grid-template-columns: 1fr;
  }
}

@media print {
  .site-footer {
    display: none !important;
  }
}
</style>
