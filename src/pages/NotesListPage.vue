<template>
  <section class="page-section notes-page">
    <div class="container-fluid">
      <div class="page-hero">
        <span class="page-eyebrow"><i class="fas fa-pen-nib" aria-hidden="true"></i> {{ $t('notes.eyebrow') }}</span>
        <h1 class="page-title">{{ $t('notes.title') }}</h1>
        <p class="page-lead">{{ $t('notes.lead') }}</p>
      </div>
      <div class="row g-4 justify-content-center">
        <div v-for="note in notes" :key="note.slug" class="col-lg-5">
          <article class="note-card">
            <div class="note-card__meta">
              <span>{{ note.date }}</span>
              <span>{{ note.readTime }}</span>
            </div>
            <h2><a :href="localePath(`/notes/${note.slug}`)">{{ note.content.title }}</a></h2>
            <p>{{ note.content.excerpt }}</p>
            <div class="note-card__tags">
              <span v-for="tag in note.tags" :key="tag" class="tag">{{ tag }}</span>
            </div>
            <a class="note-card__link" :href="localePath(`/notes/${note.slug}`)">
              {{ $t('notes.readMore') }} <i class="fas fa-arrow-right" aria-hidden="true"></i>
            </a>
          </article>
        </div>
      </div>
      <div class="page-cta">
        <h3>{{ $t('notes.ctaTitle') }}</h3>
        <p>{{ $t('notes.ctaText') }}</p>
        <div class="page-actions">
          <button type="button" class="page-btn page-btn--primary" @click="goToContact('call')">
            <i class="fas fa-calendar-check" aria-hidden="true"></i> {{ $t('growth.bookCall') }}
          </button>
          <a class="page-btn" :href="localePath('/services')">{{ $t('nav.services') }}</a>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { NOTES } from '@/data/sitePages'
import { localePath } from '@/composables/useRouting'
import { usePageMeta } from '@/composables/usePageMeta'
import { goToContact } from '@/composables/useContactNav'

const { locale, t } = useI18n()
const notes = computed(() =>
  NOTES.map(note => ({ ...note, content: note[locale.value] || note.en }))
)

usePageMeta({
  title: computed(() => t('notes.metaTitle')).value,
  description: computed(() => t('notes.metaDescription')).value,
  path: '/notes',
  jsonLd: {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: 'Tung Nguyen — Notes',
    url: `https://tungnd.tech${locale.value === 'vi' ? '/vi' : ''}/notes`,
    blogPost: NOTES.map(n => ({
      '@type': 'BlogPosting',
      headline: (n[locale.value] || n.en).title,
      datePublished: n.date,
      url: `https://tungnd.tech${locale.value === 'vi' ? '/vi' : ''}/notes/${n.slug}`,
    })),
  },
})
</script>

<style scoped>
.note-card {
  height: 100%;
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  padding: 1.4rem 1.5rem;
  border-radius: var(--t-card-radius, 18px);
  border: 1px solid var(--t-border, rgba(45, 46, 95, 0.12));
  background: var(--t-surface, rgba(255, 255, 255, 0.94));
  box-shadow: var(--t-shadow, 0 12px 30px rgba(45, 46, 95, 0.08));
  color: var(--t-ink, #2d2e5f);
  transition:
    transform 0.25s cubic-bezier(0.22, 1, 0.36, 1),
    border-color 0.25s ease;
}

.note-card:hover {
  transform: translateY(-4px);
  border-color: var(--t-accent, #6b46c1);
}

.note-card__meta {
  display: flex;
  gap: 0.8rem;
  font-size: 0.72rem;
  color: var(--t-muted, #6c757d);
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.note-card h2 {
  font-family: var(--t-display, 'Quicksand', sans-serif);
  font-size: 1.15rem;
  font-weight: 700;
  line-height: 1.3;
  margin: 0;
}

.note-card h2 a {
  color: inherit;
  text-decoration: none;
}

.note-card h2 a:hover {
  color: var(--t-accent, #6b46c1);
}

.note-card p {
  font-size: 0.88rem;
  line-height: 1.6;
  color: var(--t-ink-2, #4a4a6a);
  margin: 0;
}

.note-card__tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.3rem;
}

.note-card__link {
  margin-top: auto;
  font-size: 0.82rem;
  font-weight: 700;
  color: var(--t-accent, #6b46c1);
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
}

.note-card__link:hover {
  gap: 0.55rem;
}
</style>
