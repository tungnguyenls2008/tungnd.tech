<template>
  <section class="page-section note-article-page">
    <div class="container-fluid">
      <article class="note-article">
        <div class="note-article__top">
          <a :href="localePath('/notes')" class="note-back"><i class="fas fa-arrow-left" aria-hidden="true"></i> {{ $t('notes.backToList') }}</a>
        </div>
        <header class="page-hero note-article__head">
          <div class="note-card__meta">
            <span>{{ note.date }}</span>
            <span>{{ note.readTime }}</span>
          </div>
          <h1 class="page-title">{{ content.title }}</h1>
          <p class="page-lead">{{ content.excerpt }}</p>
          <div class="note-tags">
            <span v-for="tag in note.tags" :key="tag" class="tag">{{ tag }}</span>
          </div>
        </header>

        <div class="note-body">
          <template v-for="(block, index) in content.body" :key="index">
            <h2 v-if="block.type === 'h2'">{{ block.text }}</h2>
            <ul v-else-if="block.type === 'ul'">
              <li v-for="item in block.items" :key="item">{{ item }}</li>
            </ul>
            <p v-else>{{ block.text }}</p>
          </template>
        </div>

        <footer class="note-footer">
          <ShareButtons :title="content.title" />
          <div class="page-actions note-cta">
            <button type="button" class="page-btn page-btn--primary" @click="goToContact('call')">
              <i class="fas fa-calendar-check" aria-hidden="true"></i> {{ $t('growth.bookCall') }}
            </button>
            <a class="page-btn" :href="localePath('/services')">{{ $t('nav.services') }}</a>
          </div>
        </footer>
      </article>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { NOTES } from '@/data/sitePages'
import { parsePath, localePath } from '@/composables/useRouting'
import { usePageMeta } from '@/composables/usePageMeta'
import { goToContact } from '@/composables/useContactNav'
import ShareButtons from '@/components/ShareButtons.vue'

const { locale, t } = useI18n()
const slug = computed(() => {
  const path = typeof window !== 'undefined' ? parsePath(window.location.pathname).path : ''
  return path.replace(/^\/notes\//, '').replace(/\/+$/, '')
})
const note = computed(() => NOTES.find(n => n.slug === slug.value) || NOTES[0])
const content = computed(() => note.value[locale.value] || note.value.en)

usePageMeta({
  title: computed(() => content.value.title + ' | tungnd.tech').value,
  description: computed(() => content.value.excerpt).value,
  path: `/notes/${note.value.slug}`,
  jsonLd: {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: content.value.title,
    description: content.value.excerpt,
    datePublished: note.value.date,
    author: { '@type': 'Person', name: 'Tung Nguyen', url: 'https://tungnd.tech' },
    url: `https://tungnd.tech${locale.value === 'vi' ? '/vi' : ''}/notes/${note.value.slug}`,
    keywords: note.value.tags.join(', '),
  },
})
</script>

<style scoped>
.note-article {
  max-width: 820px;
  margin: 0 auto;
  padding: 1.8rem 2rem 2rem;
  border-radius: var(--t-card-radius, 20px);
  border: 1px solid var(--t-border, rgba(45, 46, 95, 0.12));
  background: var(--t-surface, rgba(255, 255, 255, 0.94));
  box-shadow: var(--t-shadow, 0 14px 36px rgba(45, 46, 95, 0.09));
  color: var(--t-ink, #2d2e5f);
  backdrop-filter: var(--craft-blur, none);
}

.note-back {
  font-size: 0.8rem;
  font-weight: 700;
  color: var(--t-accent, #6b46c1);
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
}

.note-article__head {
  margin-bottom: 1.4rem;
}

.note-card__meta {
  display: flex;
  justify-content: center;
  gap: 0.8rem;
  font-size: 0.72rem;
  color: var(--t-muted, #6c757d);
  text-transform: uppercase;
  letter-spacing: 0.05em;
  margin-bottom: 0.5rem;
}

.note-tags {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.3rem;
}

.note-body {
  font-family: var(--t-body, 'Quicksand', sans-serif);
}

.note-body h2 {
  font-family: var(--t-display, 'Quicksand', sans-serif);
  font-size: 1.25rem;
  font-weight: 700;
  margin: 1.5rem 0 0.5rem;
  color: var(--t-ink, #2d2e5f);
}

.note-body p {
  font-size: 0.95rem;
  line-height: 1.75;
  color: var(--t-ink-2, #4a4a6a);
  margin-bottom: 0.85rem;
}

.note-body ul {
  margin: 0 0 1rem;
  padding-left: 1.2rem;
}

.note-body li {
  font-size: 0.93rem;
  line-height: 1.7;
  color: var(--t-ink-2, #4a4a6a);
  margin-bottom: 0.35rem;
}

.note-footer {
  margin-top: 1.6rem;
  padding-top: 1.1rem;
  border-top: 1px solid var(--t-border, rgba(45, 46, 95, 0.12));
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.8rem;
}

.note-cta {
  justify-content: flex-start;
}

@media (max-width: 576px) {
  .note-article {
    padding: 1.2rem 1.05rem;
  }
}
</style>
