<template>
  <section class="page-section services-page">
    <div class="container-fluid">
      <div class="page-hero">
        <span class="page-eyebrow"><i class="fas fa-briefcase" aria-hidden="true"></i> {{ page.eyebrow }}</span>
        <h1 class="page-title">{{ page.title }}</h1>
        <p class="page-lead">{{ page.intro }}</p>
        <div class="page-actions">
          <button type="button" class="page-btn page-btn--primary" @click="goToContact('call')">
            <i class="fas fa-calendar-check" aria-hidden="true"></i> {{ page.ctaCall }}
          </button>
          <button type="button" class="page-btn" @click="goToContact('project', 'general')">
            <i class="fas fa-paper-plane" aria-hidden="true"></i> {{ page.ctaProposal }}
          </button>
          <ShareButtons :title="page.metaTitle" />
        </div>
      </div>

      <div class="page-facts">
        <div v-for="fact in facts" :key="fact.label" class="page-fact">
          <strong>{{ fact.value }}</strong>
          <span>{{ fact.label }}</span>
        </div>
      </div>

      <h2 class="page-section-title text-center">{{ page.packagesTitle }}</h2>
      <div class="row g-4 justify-content-center">
        <div v-for="pkg in page.packages" :key="pkg.slug" class="col-lg-6">
          <article class="service-card">
            <div class="service-card__top">
              <span class="service-card__icon"><i :class="pkg.icon" aria-hidden="true"></i></span>
              <div>
                <h3>{{ pkg.title }}</h3>
                <p class="service-card__tagline">{{ pkg.tagline }}</p>
              </div>
            </div>
            <ul class="service-card__features">
              <li v-for="f in pkg.features" :key="f"><i class="fas fa-check" aria-hidden="true"></i><span>{{ f }}</span></li>
            </ul>
            <dl class="service-card__meta">
              <div><dt>{{ $t('services.bestFor') }}</dt><dd>{{ pkg.bestFor }}</dd></div>
              <div><dt>{{ $t('services.engagement') }}</dt><dd>{{ pkg.engagement }}</dd></div>
            </dl>
            <button type="button" class="page-btn page-btn--primary service-card__cta" @click="goToContact('project', pkg.slug)">
              {{ pkg.cta }} <i class="fas fa-arrow-right" aria-hidden="true"></i>
            </button>
          </article>
        </div>
      </div>

      <h2 class="page-section-title text-center mt-5">{{ page.processTitle }}</h2>
      <div class="process-grid">
        <div v-for="step in page.process" :key="step.step" class="process-step">
          <span class="process-step__num">{{ step.step }}</span>
          <h3>{{ step.title }}</h3>
          <p>{{ step.desc }}</p>
        </div>
      </div>

      <div class="row justify-content-center mt-5">
        <div class="col-lg-9">
          <div class="page-panel">
            <h2 class="page-section-title text-center">{{ page.faqTitle }}</h2>
            <div class="services-faq">
              <details v-for="(item, i) in page.faq" :key="i" class="services-faq__item">
                <summary>{{ item.q }}</summary>
                <p>{{ item.a }}</p>
              </details>
            </div>
          </div>
        </div>
      </div>

      <div class="page-cta">
        <h3>{{ page.ctaTitle }}</h3>
        <p>{{ page.ctaText }}</p>
        <div class="page-actions">
          <button type="button" class="page-btn page-btn--primary" @click="goToContact('call')">
            <i class="fas fa-calendar-check" aria-hidden="true"></i> {{ page.ctaCall }}
          </button>
          <button type="button" class="page-btn" @click="goToContact('project', 'general')">
            {{ page.ctaProposal }}
          </button>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { SERVICES_PAGE, IMPACT_FACTS } from '@/data/sitePages'
import { usePageMeta } from '@/composables/usePageMeta'
import { goToContact } from '@/composables/useContactNav'
import ShareButtons from '@/components/ShareButtons.vue'

const { locale, t } = useI18n()
const page = computed(() => SERVICES_PAGE[locale.value] || SERVICES_PAGE.en)
const facts = computed(() => IMPACT_FACTS[locale.value] || IMPACT_FACTS.en)

usePageMeta({
  title: computed(() => page.value.metaTitle).value,
  description: computed(() => page.value.metaDescription).value,
  path: '/services',
  jsonLd: {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ItemList',
        name: 'Services by Tung Nguyen',
        itemListElement: (SERVICES_PAGE.en.packages || []).map((pkg, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          item: {
            '@type': 'Service',
            name: pkg.title,
            description: pkg.tagline,
            provider: {
              '@type': 'Person',
              name: 'Tung Nguyen',
              url: 'https://tungnd.tech',
            },
            areaServed: 'Worldwide (remote)',
            url: 'https://tungnd.tech/services',
          },
        })),
      },
    ],
  },
})
</script>

<style scoped>
.service-card {
  height: 100%;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: 1.35rem 1.4rem;
  border-radius: var(--t-card-radius, 18px);
  border: 1px solid var(--t-border, rgba(45, 46, 95, 0.12));
  background: var(--t-surface, rgba(255, 255, 255, 0.94));
  box-shadow: var(--t-shadow, 0 12px 30px rgba(45, 46, 95, 0.08));
  color: var(--t-ink, #2d2e5f);
  transition:
    transform 0.25s cubic-bezier(0.22, 1, 0.36, 1),
    border-color 0.25s ease;
}

.service-card:hover {
  transform: translateY(-4px);
  border-color: var(--t-accent, #6b46c1);
}

.service-card__top {
  display: flex;
  gap: 0.8rem;
  align-items: flex-start;
}

.service-card__icon {
  width: 42px;
  height: 42px;
  flex-shrink: 0;
  border-radius: 11px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: var(--t-accent, #6b46c1);
  color: var(--t-on-accent, #ffffff);
  font-size: 1.05rem;
}

.service-card h3 {
  font-family: var(--t-display, 'Quicksand', sans-serif);
  font-size: 1.08rem;
  font-weight: 700;
  margin: 0 0 0.25rem;
}

.service-card__tagline {
  margin: 0;
  font-size: 0.86rem;
  line-height: 1.5;
  color: var(--t-ink-2, #4a4a6a);
}

.service-card__features {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 0.4rem;
}

.service-card__features li {
  display: flex;
  gap: 0.5rem;
  font-size: 0.85rem;
  line-height: 1.45;
  color: var(--t-ink-2, #4a4a6a);
}

.service-card__features i {
  color: var(--t-accent, #2ec774);
  margin-top: 0.2rem;
  font-size: 0.75rem;
}

.service-card__meta {
  margin: 0;
  display: grid;
  gap: 0.4rem;
  padding-top: 0.7rem;
  border-top: 1px solid var(--t-border, rgba(45, 46, 95, 0.1));
}

.service-card__meta dt {
  font-size: 0.68rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.07em;
  color: var(--t-muted, #6c757d);
}

.service-card__meta dd {
  margin: 0.1rem 0 0;
  font-size: 0.82rem;
  color: var(--t-ink-2, #4a4a6a);
}

.service-card__cta {
  margin-top: auto;
  align-self: flex-start;
}

.process-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 0.8rem;
}

.process-step {
  padding: 1.1rem 1rem;
  border-radius: calc(var(--t-card-radius, 18px) - 4px);
  border: 1px solid var(--t-border, rgba(45, 46, 95, 0.12));
  background: var(--t-surface, rgba(255, 255, 255, 0.94));
  color: var(--t-ink, #2d2e5f);
}

.process-step__num {
  display: inline-block;
  font-family: 'JetBrains Mono', ui-monospace, monospace;
  font-size: 0.78rem;
  font-weight: 700;
  color: var(--t-accent, #6b46c1);
  margin-bottom: 0.4rem;
}

.process-step h3 {
  font-family: var(--t-display, 'Quicksand', sans-serif);
  font-size: 0.98rem;
  font-weight: 700;
  margin: 0 0 0.3rem;
}

.process-step p {
  margin: 0;
  font-size: 0.82rem;
  line-height: 1.5;
  color: var(--t-ink-2, #4a4a6a);
}

.services-faq {
  display: grid;
  gap: 0.5rem;
}

.services-faq__item {
  border: 1px solid var(--t-border, rgba(45, 46, 95, 0.12));
  border-radius: calc(var(--t-card-radius, 18px) - 8px);
  padding: 0.7rem 0.9rem;
  background: var(--t-surface-2, rgba(45, 46, 95, 0.03));
}

.services-faq__item summary {
  cursor: pointer;
  font-weight: 700;
  font-size: 0.9rem;
  color: var(--t-ink, #2d2e5f);
}

.services-faq__item p {
  margin: 0.5rem 0 0;
  font-size: 0.86rem;
  line-height: 1.55;
  color: var(--t-ink-2, #4a4a6a);
}

@media (max-width: 991px) {
  .process-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 576px) {
  .process-grid {
    grid-template-columns: 1fr;
  }
}
</style>
