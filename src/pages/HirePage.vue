<template>
  <section class="page-section hire-page">
    <div class="container-fluid">
      <div class="page-hero">
        <span class="page-eyebrow"><i class="fas fa-user-tie" aria-hidden="true"></i> {{ role.eyebrow }}</span>
        <h1 class="page-title">{{ role.title }}</h1>
        <p class="page-lead">{{ role.intro }}</p>
        <div class="page-actions">
          <button type="button" class="page-btn page-btn--primary" @click="goToContact('job', roleData.slug)">
            <i class="fas fa-calendar-check" aria-hidden="true"></i> {{ shared.ctaCall }}
          </button>
          <a class="page-btn" :href="localePath('/pdf/NGUYEN-DUC-TUNG.pdf')" target="_blank" rel="noopener" @click="trackEvent('cv_download', { source: 'hire_page' })">
            <i class="fas fa-file-pdf" aria-hidden="true"></i> {{ shared.ctaCv }}
          </a>
          <a class="page-btn" :href="localePath('/resume')">
            <i class="fas fa-id-card" aria-hidden="true"></i> {{ shared.ctaResume }}
          </a>
          <ShareButtons :title="role.metaTitle" />
        </div>
      </div>

      <div class="page-facts">
        <div v-for="fact in facts" :key="fact.label" class="page-fact">
          <strong>{{ fact.value }}</strong>
          <span>{{ fact.label }}</span>
        </div>
      </div>

      <div class="row g-4 justify-content-center">
        <div class="col-lg-7">
          <div class="page-panel h-100">
            <h2 class="page-section-title">{{ shared.whyTitle }}</h2>
            <ul class="hire-bullets">
              <li v-for="b in role.bullets" :key="b">
                <i class="fas fa-check-circle" aria-hidden="true"></i>
                <span>{{ b }}</span>
              </li>
            </ul>

            <h2 class="page-section-title mt-4">{{ shared.experienceTitle }}</h2>
            <div v-for="job in experienceJobs" :key="job.company" class="hire-job">
              <h3>{{ $t(`experience.${job.key}.company`) }}</h3>
              <span>{{ $t(`experience.${job.key}.position`) }}</span>
              <ul>
                <li>{{ $t(`experience.${job.key}.achievement1`) }}</li>
                <li>{{ $t(`experience.${job.key}.achievement3`) }}</li>
              </ul>
            </div>
          </div>
        </div>
        <div class="col-lg-5">
          <div class="page-panel h-100">
            <h2 class="page-section-title">{{ shared.quickFactsTitle }}</h2>
            <dl class="hire-facts">
              <div v-for="f in shared.facts" :key="f.label">
                <dt>{{ f.label }}</dt>
                <dd>{{ f.value }}</dd>
              </div>
            </dl>

            <h2 class="page-section-title mt-4">{{ shared.rolesTitle }}</h2>
            <div class="hire-links">
              <a
                v-for="other in otherRoles"
                :key="other.data.slug"
                :href="localePath(`/hire/${other.data.slug}`)"
                class="hire-link"
              >
                <span>{{ other.data.title }}</span>
                <i class="fas fa-arrow-right" aria-hidden="true"></i>
              </a>
              <a :href="localePath('/services')" class="hire-link">
                <span>{{ $t('nav.services') }}</span>
                <i class="fas fa-arrow-right" aria-hidden="true"></i>
              </a>
              <a :href="localePath('/notes')" class="hire-link">
                <span>{{ $t('nav.notes') }}</span>
                <i class="fas fa-arrow-right" aria-hidden="true"></i>
              </a>
            </div>
          </div>
        </div>
      </div>

      <div class="page-cta">
        <h3>{{ shared.ctaTitle }}</h3>
        <p>{{ shared.ctaText }}</p>
        <div class="page-actions">
          <button type="button" class="page-btn page-btn--primary" @click="goToContact('job', roleData.slug)">
            <i class="fas fa-calendar-check" aria-hidden="true"></i> {{ shared.ctaCall }}
          </button>
          <a class="page-btn" :href="localePath('/pdf/NGUYEN-DUC-TUNG.pdf')" target="_blank" rel="noopener">
            {{ shared.ctaCv }}
          </a>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { HIRE_ROLES, HIRE_SHARED, IMPACT_FACTS } from '@/data/sitePages'
import { parsePath, localePath } from '@/composables/useRouting'
import { usePageMeta } from '@/composables/usePageMeta'
import { goToContact } from '@/composables/useContactNav'
import { trackEvent } from '@/composables/useAnalytics'
import ShareButtons from '@/components/ShareButtons.vue'

const { locale } = useI18n()
const lang = computed(() => (locale.value === 'vi' ? 'vi' : 'en'))
const slug = computed(() => {
  const path = typeof window !== 'undefined' ? parsePath(window.location.pathname).path : ''
  return path.replace(/^\/hire\//, '').replace(/\/+$/, '')
})
const roleData = computed(() => HIRE_ROLES.find(r => r.slug === slug.value) || HIRE_ROLES[0])
const role = computed(() => roleData.value[lang.value] || roleData.value.en)
const shared = computed(() => HIRE_SHARED[lang.value] || HIRE_SHARED.en)
const facts = computed(() => IMPACT_FACTS[lang.value] || IMPACT_FACTS.en)
const otherRoles = computed(() =>
  HIRE_ROLES.filter(r => r.slug !== roleData.value.slug).map(r => ({
    data: { slug: r.slug, title: (r[lang.value] || r.en).title },
  }))
)
const experienceJobs = [
  { key: 'mitsui', company: 'Mitsui & Co., Ltd' },
  { key: 'fpt', company: 'FPT Software' },
  { key: 'nexttech', company: 'NEXTTECH' },
]

usePageMeta({
  title: computed(() => role.value.metaTitle).value,
  description: computed(() => role.value.metaDescription).value,
  path: `/hire/${roleData.value.slug}`,
  jsonLd: {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfilePage',
        name: role.value.title,
        url: `https://tungnd.tech${locale.value === 'vi' ? '/vi' : ''}/hire/${roleData.value.slug}`,
        mainEntity: {
          '@type': 'Person',
          name: 'Nguyen Duc Tung',
          alternateName: 'Tung Nguyen',
          jobTitle: 'Senior Web Developer & Solution Architect',
          email: 'mailto:tungnguyenls2008@gmail.com',
          url: 'https://tungnd.tech',
          sameAs: ['https://www.linkedin.com/in/tungnguyen0a280/', 'https://github.com/tungnguyenls2008'],
          knowsAbout: ['PHP', 'Laravel', 'Vue.js', 'AWS', 'Docker', 'AI tooling'],
        },
      },
    ],
  },
})
</script>

<style scoped>
.hire-bullets {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 0.65rem;
}

.hire-bullets li {
  display: flex;
  gap: 0.6rem;
  font-size: 0.9rem;
  line-height: 1.55;
  color: var(--t-ink-2, #4a4a6a);
}

.hire-bullets i {
  color: var(--t-accent, #2ec774);
  margin-top: 0.25rem;
}

.hire-job {
  margin-bottom: 0.85rem;
}

.hire-job h3 {
  font-family: var(--t-display, 'Quicksand', sans-serif);
  font-size: 0.96rem;
  font-weight: 700;
  margin: 0 0 0.1rem;
}

.hire-job span {
  display: block;
  font-size: 0.8rem;
  color: var(--t-muted, #6c757d);
  margin-bottom: 0.3rem;
}

.hire-job ul {
  margin: 0;
  padding-left: 1.1rem;
  font-size: 0.84rem;
  line-height: 1.55;
  color: var(--t-ink-2, #4a4a6a);
}

.hire-facts {
  margin: 0;
  display: grid;
  gap: 0.65rem;
}

.hire-facts dt {
  font-size: 0.68rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.07em;
  color: var(--t-muted, #6c757d);
}

.hire-facts dd {
  margin: 0.15rem 0 0;
  font-size: 0.88rem;
  color: var(--t-ink, #2d2e5f);
  font-weight: 600;
}

.hire-links {
  display: grid;
  gap: 0.45rem;
}

.hire-link {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.6rem;
  padding: 0.6rem 0.8rem;
  border-radius: calc(var(--t-card-radius, 18px) - 8px);
  border: 1px solid var(--t-border, rgba(45, 46, 95, 0.12));
  background: var(--t-surface-2, rgba(45, 46, 95, 0.03));
  color: var(--t-ink, #2d2e5f);
  font-size: 0.84rem;
  font-weight: 600;
  text-decoration: none;
  transition:
    border-color 0.2s ease,
    color 0.2s ease,
    transform 0.2s ease;
}

.hire-link:hover {
  border-color: var(--t-accent, #6b46c1);
  color: var(--t-accent, #6b46c1);
  transform: translateX(2px);
}
</style>
