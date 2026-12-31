<template>
  <section class="page-section resume-page">
    <div class="container-fluid">
      <div class="resume-toolbar no-print">
        <button type="button" class="page-btn page-btn--primary" @click="printResume">
          <i class="fas fa-print" aria-hidden="true"></i> {{ $t('resume.print') }}
        </button>
        <a class="page-btn" :href="localePath('/pdf/NGUYEN-DUC-TUNG.pdf')" target="_blank" rel="noopener" @click="trackEvent('cv_download', { source: 'resume_page' })">
          <i class="fas fa-file-pdf" aria-hidden="true"></i> {{ $t('resume.downloadPdf') }}
        </a>
        <a class="page-btn" :href="localePath('/resume.txt')" download>
          <i class="fas fa-file-lines" aria-hidden="true"></i> {{ $t('resume.downloadTxt') }}
        </a>
        <a class="page-btn" :href="localePath('/resume.json')" download>
          <i class="fas fa-file-code" aria-hidden="true"></i> {{ $t('resume.downloadJson') }}
        </a>
        <a class="page-btn" :href="localePath('/tung-nguyen.vcf')" download>
          <i class="fas fa-address-card" aria-hidden="true"></i> {{ $t('resume.saveContact') }}
        </a>
        <ShareButtons :title="$t('resume.metaTitle')" />
      </div>

      <article class="resume-sheet">
        <header class="resume-header">
          <div>
            <div class="page-eyebrow">{{ $t('resume.eyebrow') }}</div>
            <h1 class="page-title">{{ $t('resume.name') }}</h1>
            <p class="resume-role">{{ $t('resume.subtitle') }}</p>
          </div>
          <div class="resume-contact">
            <a href="mailto:tungnguyenls2008@gmail.com"><i class="fas fa-envelope" aria-hidden="true"></i> tungnguyenls2008@gmail.com</a>
            <a href="tel:+84914831089"><i class="fas fa-phone" aria-hidden="true"></i> +84 914 831 089</a>
            <span><i class="fas fa-location-dot" aria-hidden="true"></i> {{ $t('resume.location') }}</span>
            <a href="https://tungnd.tech"><i class="fas fa-globe" aria-hidden="true"></i> tungnd.tech</a>
            <a :href="PROFILE.linkedin" target="_blank" rel="noopener"><i class="fab fa-linkedin" aria-hidden="true"></i> LinkedIn</a>
            <a :href="PROFILE.github" target="_blank" rel="noopener"><i class="fab fa-github" aria-hidden="true"></i> GitHub</a>
          </div>
        </header>

        <section class="resume-block">
          <h2>{{ $t('resume.summaryTitle') }}</h2>
          <p>{{ $t('resume.summary') }}</p>
        </section>

        <div class="resume-columns">
          <div>
            <section class="resume-block">
              <h2>{{ $t('resume.experienceTitle') }}</h2>
              <div v-for="job in PROFILE.experience" :key="job.company" class="resume-job">
                <h3>{{ job.company }}</h3>
                <span class="resume-job-role">{{ $t(`experience.${jobKey(job.company)}.position`) }}</span>
                <ul>
                  <li v-for="(b, i) in job.bullets" :key="i">{{ $t(`experience.${jobKey(job.company)}.achievement${i + 1}`) }}</li>
                </ul>
              </div>
            </section>

            <section class="resume-block">
              <h2>{{ $t('resume.certsTitle') }}</h2>
              <ul class="resume-certs">
                <li v-for="cert in PROFILE.certifications" :key="cert.name">
                  <strong>{{ $t(`certifications.${certKey(cert.name)}`) }}</strong> — {{ cert.issuer }}
                </li>
              </ul>
            </section>
          </div>

          <aside>
            <section class="resume-block">
              <h2>{{ $t('resume.skillsTitle') }}</h2>
              <div class="resume-skills">
                <span v-for="skill in PROFILE.skills" :key="skill" class="resume-skill">{{ skill }}</span>
              </div>
            </section>

            <section class="resume-block">
              <h2>{{ $t('resume.languagesTitle') }}</h2>
              <ul class="resume-list">
                <li>{{ $t('contactSection.vietnamese') }}</li>
                <li>{{ $t('contactSection.english') }}</li>
              </ul>
            </section>

            <section class="resume-block">
              <h2>{{ $t('resume.availabilityTitle') }}</h2>
              <p>{{ $t('resume.availabilityText') }}</p>
            </section>
          </aside>
        </div>
      </article>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { PROFILE } from '@/composables/useContentData'
import { localePath } from '@/composables/useRouting'
import { usePageMeta } from '@/composables/usePageMeta'
import { trackEvent } from '@/composables/useAnalytics'
import ShareButtons from '@/components/ShareButtons.vue'

const { t, locale } = useI18n()

const jobKey = company => {
  if (company.includes('Mitsui')) return 'mitsui'
  if (company.includes('FPT')) return 'fpt'
  return 'nexttech'
}
const certKey = name => {
  if (name.includes('AWS')) return 'awsCloudArchitect'
  if (name.includes('PHP')) return 'certifiedPhpDeveloper'
  return 'securityNetworkProfessional'
}

const printResume = () => window.print()

usePageMeta({
  title: computed(() => t('resume.metaTitle')).value,
  description: computed(() => t('resume.metaDescription')).value,
  path: '/resume',
  jsonLd: {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfilePage',
        name: 'Resume — Tung Nguyen',
        url: `https://tungnd.tech${locale.value === 'vi' ? '/vi' : ''}/resume`,
        mainEntity: {
          '@type': 'Person',
          name: PROFILE.name,
          alternateName: PROFILE.displayName,
          jobTitle: PROFILE.title,
          email: `mailto:${PROFILE.email}`,
          telephone: PROFILE.phone,
          url: PROFILE.website,
          sameAs: [PROFILE.linkedin, PROFILE.github],
          knowsAbout: PROFILE.skills,
        },
      },
    ],
  },
})
</script>

<style scoped>
.resume-toolbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  margin-bottom: 1.3rem;
}

.resume-sheet {
  max-width: 980px;
  margin: 0 auto;
  padding: 2rem 2.1rem;
  border-radius: var(--t-card-radius, 20px);
  border: 1px solid var(--t-border, rgba(45, 46, 95, 0.12));
  background: var(--t-surface, rgba(255, 255, 255, 0.95));
  box-shadow: var(--t-shadow, 0 14px 36px rgba(45, 46, 95, 0.1));
  color: var(--t-ink, #2d2e5f);
  font-family: var(--t-body, 'Quicksand', sans-serif);
  backdrop-filter: var(--craft-blur, none);
}

.resume-header {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 1rem;
  padding-bottom: 1.2rem;
  border-bottom: 1px solid var(--t-border, rgba(45, 46, 95, 0.12));
  margin-bottom: 1.3rem;
}

.resume-role {
  font-size: 1.02rem;
  font-weight: 600;
  color: var(--t-accent, #6b46c1);
  margin: 0;
}

.resume-contact {
  display: flex;
  flex-direction: column;
  gap: 0.32rem;
  font-size: 0.82rem;
}

.resume-contact a,
.resume-contact span {
  color: var(--t-ink-2, #4a4a6a);
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
}

.resume-contact a:hover {
  color: var(--t-accent, #6b46c1);
}

.resume-contact i {
  width: 14px;
  text-align: center;
  color: var(--t-accent, #6b46c1);
}

.resume-columns {
  display: grid;
  grid-template-columns: 1.55fr 1fr;
  gap: 1.8rem;
}

.resume-block {
  margin-bottom: 1.25rem;
}

.resume-block h2 {
  font-family: var(--t-display, 'Quicksand', sans-serif);
  font-size: 0.84rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--t-accent, #6b46c1);
  margin-bottom: 0.6rem;
}

.resume-block p {
  font-size: 0.9rem;
  line-height: 1.65;
  color: var(--t-ink-2, #4a4a6a);
  margin: 0;
}

.resume-job {
  margin-bottom: 0.95rem;
}

.resume-job h3 {
  font-family: var(--t-display, 'Quicksand', sans-serif);
  font-size: 1rem;
  font-weight: 700;
  margin: 0 0 0.1rem;
}

.resume-job-role {
  display: block;
  font-size: 0.82rem;
  color: var(--t-muted, #6c757d);
  margin-bottom: 0.35rem;
}

.resume-job ul,
.resume-certs,
.resume-list {
  margin: 0;
  padding-left: 1.1rem;
  font-size: 0.86rem;
  line-height: 1.6;
  color: var(--t-ink-2, #4a4a6a);
}

.resume-job li,
.resume-certs li,
.resume-list li {
  margin-bottom: 0.25rem;
}

.resume-skills {
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem;
}

.resume-skill {
  padding: 0.24rem 0.6rem;
  border-radius: 999px;
  border: 1px solid var(--t-border, rgba(45, 46, 95, 0.14));
  background: var(--t-badge-bg, rgba(107, 70, 193, 0.07));
  color: var(--t-ink-2, #4a4a6a);
  font-size: 0.74rem;
  font-weight: 600;
}

@media (max-width: 767px) {
  .resume-sheet {
    padding: 1.3rem 1.15rem;
  }

  .resume-columns {
    grid-template-columns: 1fr;
  }
}

@media print {
  :global(.header),
  :global(.particles-bg),
  :global(.scroll-progress),
  :global(.utility-dock),
  :global(.floating-btn),
  :global(.craft-toast),
  :global(.hire-bar),
  :global(#contact),
  :global(.skip-link) {
    display: none !important;
  }

  :global(body) {
    background: #ffffff !important;
    color: #111111 !important;
  }

  :global(#app) {
    overflow: visible !important;
  }

  .no-print {
    display: none !important;
  }

  .page-section {
    padding: 0 !important;
  }

  .resume-sheet {
    max-width: 100%;
    padding: 0;
    border: none;
    box-shadow: none;
    background: #ffffff !important;
    color: #111111 !important;
    backdrop-filter: none !important;
  }

  .resume-block h2,
  .resume-role,
  .resume-contact i {
    color: #111111 !important;
  }
}
</style>
