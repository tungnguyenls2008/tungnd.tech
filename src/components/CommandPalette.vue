<template>
  <Teleport to="body">
    <Transition name="palette">
      <div
        v-if="isOpen"
        class="palette-overlay"
        data-lenis-prevent
        @click.self="closePalette"
      >
        <div
          class="palette"
          role="dialog"
          aria-modal="true"
          :aria-label="$t('palette.label')"
          data-lenis-prevent
        >
          <div class="palette-search">
            <i class="fas fa-magnifying-glass" aria-hidden="true"></i>
            <input
              ref="inputEl"
              v-model="query"
              type="text"
              class="palette-input"
              :placeholder="$t('palette.placeholder')"
              :aria-label="$t('palette.placeholder')"
              role="combobox"
              aria-controls="palette-results"
              :aria-expanded="true"
              autocomplete="off"
              spellcheck="false"
              @keydown="onInputKeydown"
            />
            <kbd class="palette-esc">Esc</kbd>
          </div>

          <div id="palette-results" class="palette-results" role="listbox">
            <template v-if="grouped.length">
              <div v-for="group in grouped" :key="group.groupKey" class="palette-group">
                <div class="palette-group__label">{{ $t(group.groupKey) }}</div>
                <button
                  v-for="item in group.items"
                  :key="item.id"
                  type="button"
                  role="option"
                  class="palette-item"
                  :class="{ 'is-active': item.flatIndex === activeIndex }"
                  :aria-selected="item.flatIndex === activeIndex"
                  @mouseenter="activeIndex = item.flatIndex"
                  @click="execute(item.flatIndex)"
                >
                  <span class="palette-item__icon">
                    <i :class="item.icon" aria-hidden="true"></i>
                  </span>
                  <span class="palette-item__body">
                    <span class="palette-item__label">{{ item.label }}</span>
                    <span v-if="item.hint" class="palette-item__hint">{{ item.hint }}</span>
                  </span>
                  <i
                    v-if="item.flatIndex === activeIndex"
                    class="fas fa-arrow-turn-down palette-item__go"
                    aria-hidden="true"
                  ></i>
                </button>
              </div>
            </template>
            <div v-else class="palette-empty">
              <i class="fas fa-ghost" aria-hidden="true"></i>
              <span>{{ $t('palette.empty') }}</span>
            </div>
          </div>

          <div class="palette-footer">
            <span><kbd>↑</kbd><kbd>↓</kbd> {{ $t('palette.hintNav') }}</span>
            <span><kbd>↵</kbd> {{ $t('palette.hintSelect') }}</span>
            <span><kbd>esc</kbd> {{ $t('palette.hintClose') }}</span>
            <span class="palette-footer__brand">{{ $t('palette.brand') }}</span>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
import { ref, computed, watch, onMounted, onBeforeUnmount, nextTick } from 'vue'
import { useI18n } from 'vue-i18n'
import { useTheme } from '@/composables/useTheme'
import { useLanguage } from '@/composables/useLanguage'
import { useMotionPreference } from '@/composables/useMotionPreference'
import { smoothScrollToElement } from '@/composables/useSmoothScroll'

const { t } = useI18n()
const { availableThemes, changeTheme } = useTheme()
const { availableLanguages, changeLanguage } = useLanguage()
const { effectiveReduced, toggleMotion } = useMotionPreference()

const isOpen = ref(false)
const query = ref('')
const activeIndex = ref(0)
const inputEl = ref(null)

const navTargets = [
  { id: 'about', key: 'nav.about', icon: 'fas fa-user' },
  { id: 'experience', key: 'nav.experience', icon: 'fas fa-briefcase' },
  { id: 'skills', key: 'nav.skills', icon: 'fas fa-tools' },
  { id: 'craft', key: 'nav.craft', icon: 'fas fa-layer-group' },
  { id: 'architecture', key: 'nav.architecture', icon: 'fas fa-sitemap' },
  { id: 'domains', key: 'nav.domains', icon: 'fas fa-globe' },
  { id: 'certified', key: 'nav.certified', icon: 'fas fa-trophy' },
  { id: 'contact', key: 'nav.contact', icon: 'fas fa-envelope' },
]

const copyEmailText = () => {
  const email = 'tungnguyenls2008@gmail.com'
  if (navigator.clipboard && navigator.clipboard.writeText) {
    return navigator.clipboard.writeText(email).catch(() => fallbackCopy(email))
  }
  return Promise.resolve(fallbackCopy(email))
}

const fallbackCopy = text => {
  try {
    const area = document.createElement('textarea')
    area.value = text
    area.style.position = 'fixed'
    area.style.opacity = '0'
    document.body.appendChild(area)
    area.select()
    document.execCommand('copy')
    document.body.removeChild(area)
  } catch {
    // best effort
  }
}

const showToast = message => {
  window.dispatchEvent(new CustomEvent('craft:toast', { detail: { message } }))
}

const commands = computed(() => {
  const list = []
  navTargets.forEach(target => {
    list.push({
      id: `nav-${target.id}`,
      groupKey: 'palette.groupNavigate',
      label: t(target.key),
      icon: target.icon,
      keywords: `go navigate section ${target.id}`,
      run: () => goSection(target.id),
    })
  })
  availableThemes.forEach(theme => {
    list.push({
      id: `theme-${theme.id}`,
      groupKey: 'palette.groupTheme',
      label: t(theme.nameKey),
      hint: t('palette.themeHint'),
      icon: 'fas fa-palette',
      keywords: `theme appearance ${theme.id}`,
      run: () => changeTheme(theme.id),
    })
  })
  availableLanguages.forEach(lang => {
    list.push({
      id: `lang-${lang.code}`,
      groupKey: 'palette.groupLanguage',
      label: lang.nativeName,
      hint: lang.code.toUpperCase(),
      icon: 'fas fa-language',
      keywords: `language locale ${lang.code}`,
      run: () => changeLanguage(lang.code),
    })
  })
  list.push({
    id: 'action-motion',
    groupKey: 'palette.groupActions',
    label: t('motion.label'),
    hint: effectiveReduced.value ? t('motion.reduced') : t('motion.full'),
    icon: effectiveReduced.value ? 'fas fa-person-walking' : 'fas fa-wand-magic-sparkles',
    keywords: 'motion animation reduce accessibility lenis',
    run: () => {
      toggleMotion()
      showToast(effectiveReduced.value ? t('motion.reduced') : t('motion.full'))
    },
  })
  list.push({
    id: 'action-copy-email',
    groupKey: 'palette.groupActions',
    label: t('craft.copyEmail'),
    hint: 'tungnguyenls2008@gmail.com',
    icon: 'fas fa-copy',
    keywords: 'copy email contact clipboard',
    run: () => {
      copyEmailText()
      showToast(t('craft.copiedToast'))
    },
  })
  list.push({
    id: 'action-cv',
    groupKey: 'palette.groupActions',
    label: t('hero.cvButton'),
    hint: 'PDF',
    icon: 'fas fa-file-pdf',
    keywords: 'cv resume pdf download',
    run: () => window.open('/pdf/NGUYEN-DUC-TUNG.pdf', '_blank', 'noopener'),
  })
  ;[
    { key: 'payment', labelKey: 'craft.study1Title', icon: 'fas fa-credit-card' },
    { key: 'platform', labelKey: 'craft.study2Title', icon: 'fas fa-cubes' },
    { key: 'ai', labelKey: 'craft.study3Title', icon: 'fas fa-robot' },
  ].forEach(study => {
    list.push({
      id: `study-${study.key}`,
      groupKey: 'palette.groupActions',
      label: t(study.labelKey),
      hint: t('craft.openStudy'),
      icon: study.icon,
      keywords: `case study open ${study.key}`,
      run: () => window.dispatchEvent(new CustomEvent('craft:open-study', { detail: { key: study.key } })),
    })
  })
  list.push({
    id: 'action-github',
    groupKey: 'palette.groupLinks',
    label: 'GitHub — tungnguyenls2008',
    icon: 'fab fa-github',
    keywords: 'github source code repo',
    run: () => window.open('https://github.com/tungnguyenls2008', '_blank', 'noopener'),
  })
  list.push({
    id: 'action-linkedin',
    groupKey: 'palette.groupLinks',
    label: 'LinkedIn — Tung Nguyen',
    icon: 'fab fa-linkedin',
    keywords: 'linkedin work profile',
    run: () => window.open('https://www.linkedin.com/in/tungnguyen0a280/', '_blank', 'noopener'),
  })
  return list
})

const filtered = computed(() => {
  const q = query.value.trim().toLowerCase()
  if (!q) return commands.value
  return commands.value.filter(cmd => {
    const haystack = `${cmd.label} ${cmd.hint || ''} ${t(cmd.groupKey)} ${cmd.keywords || ''}`.toLowerCase()
    return q.split(/\s+/).every(part => haystack.includes(part))
  })
})

const grouped = computed(() => {
  const groups = new Map()
  filtered.value.forEach((cmd, index) => {
    if (!groups.has(cmd.groupKey)) groups.set(cmd.groupKey, [])
    groups.get(cmd.groupKey).push({ ...cmd, flatIndex: index })
  })
  return [...groups.entries()].map(([groupKey, items]) => ({ groupKey, items }))
})

watch(filtered, () => {
  activeIndex.value = 0
})

const goSection = id => {
  const el = document.getElementById(id)
  if (!el) return
  const headerHeight = document.querySelector('.header')?.offsetHeight || 80
  smoothScrollToElement(el, headerHeight + 110)
}

const openPalette = () => {
  if (isOpen.value) return
  isOpen.value = true
  query.value = ''
  activeIndex.value = 0
  if (window.__lenis) window.__lenis.stop()
  nextTick(() => inputEl.value?.focus())
}

const closePalette = () => {
  if (!isOpen.value) return
  isOpen.value = false
  if (window.__lenis) window.__lenis.start()
}

const execute = index => {
  const cmd = filtered.value[index]
  if (!cmd) return
  closePalette()
  cmd.run()
}

const moveSelection = delta => {
  const total = filtered.value.length
  if (!total) return
  activeIndex.value = (activeIndex.value + delta + total) % total
}

const onInputKeydown = event => {
  if (event.key === 'ArrowDown') {
    event.preventDefault()
    moveSelection(1)
  } else if (event.key === 'ArrowUp') {
    event.preventDefault()
    moveSelection(-1)
  } else if (event.key === 'Enter') {
    event.preventDefault()
    execute(activeIndex.value)
  } else if (event.key === 'Escape') {
    event.preventDefault()
    closePalette()
  } else if (event.key === 'Home') {
    event.preventDefault()
    activeIndex.value = 0
  } else if (event.key === 'End') {
    event.preventDefault()
    activeIndex.value = Math.max(0, filtered.value.length - 1)
  }
}

const onGlobalKeydown = event => {
  const key = event.key.toLowerCase()
  if ((event.metaKey || event.ctrlKey) && key === 'k') {
    event.preventDefault()
    if (isOpen.value) closePalette()
    else openPalette()
    return
  }
  if (isOpen.value && event.key === 'Escape') {
    event.preventDefault()
    closePalette()
    return
  }
  // "?" opens the palette when not typing in a field
  if (!isOpen.value && event.key === '?' && !event.metaKey && !event.ctrlKey && !event.altKey) {
    const tag = (event.target && event.target.tagName ? event.target.tagName.toLowerCase() : '') || ''
    const editable = tag === 'input' || tag === 'textarea' || tag === 'select' || (event.target && event.target.isContentEditable)
    if (!editable) {
      event.preventDefault()
      openPalette()
    }
  }
}

const onOpenEvent = () => openPalette()

onMounted(() => {
  window.addEventListener('keydown', onGlobalKeydown)
  window.addEventListener('palette:open', onOpenEvent)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onGlobalKeydown)
  window.removeEventListener('palette:open', onOpenEvent)
  if (isOpen.value && window.__lenis) window.__lenis.start()
})
</script>

<style scoped>
.palette-overlay {
  position: fixed;
  inset: 0;
  z-index: 2600;
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding: 12vh 1rem 1rem;
  background: rgba(18, 12, 38, 0.55);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
}

.palette {
  width: min(640px, 100%);
  max-height: 72vh;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border-radius: var(--t-card-radius, 18px);
  background: var(--t-surface, #ffffff);
  border: 1px solid var(--t-border, rgba(45, 46, 95, 0.14));
  box-shadow: 0 28px 70px rgba(15, 10, 35, 0.45);
  color: var(--t-ink, #2d2e5f);
  backdrop-filter: blur(18px);
  -webkit-backdrop-filter: blur(18px);
}

.palette-search {
  display: flex;
  align-items: center;
  gap: 0.7rem;
  padding: 0.9rem 1rem;
  border-bottom: 1px solid var(--t-border, rgba(45, 46, 95, 0.12));
}

.palette-search > i {
  color: var(--t-accent, #6b46c1);
  font-size: 0.95rem;
}

.palette-input {
  flex: 1;
  border: none;
  outline: none;
  background: transparent;
  color: var(--t-ink, #2d2e5f);
  font-family: var(--t-body, 'Quicksand', sans-serif);
  font-size: 1rem;
  font-weight: 500;
}

.palette-input::placeholder {
  color: var(--t-muted, #6c757d);
}

.palette-esc,
.palette-footer kbd {
  font-family: 'JetBrains Mono', ui-monospace, monospace;
  font-size: 0.68rem;
  padding: 0.15rem 0.4rem;
  border-radius: 5px;
  border: 1px solid var(--t-border, rgba(45, 46, 95, 0.18));
  color: var(--t-muted, #6c757d);
  background: var(--t-surface-2, rgba(45, 46, 95, 0.05));
}

.palette-results {
  overflow-y: auto;
  padding: 0.5rem;
}

.palette-group + .palette-group {
  margin-top: 0.45rem;
  padding-top: 0.45rem;
  border-top: 1px solid var(--t-border, rgba(45, 46, 95, 0.08));
}

.palette-group__label {
  padding: 0.3rem 0.6rem;
  font-size: 0.68rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--t-muted, #6c757d);
}

.palette-item {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 0.7rem;
  padding: 0.55rem 0.65rem;
  border: none;
  border-radius: calc(var(--t-card-radius, 18px) - 10px);
  background: transparent;
  color: var(--t-ink, #2d2e5f);
  font-family: var(--t-body, 'Quicksand', sans-serif);
  text-align: left;
  cursor: pointer;
  transition:
    background 0.16s ease,
    transform 0.16s cubic-bezier(0.22, 1, 0.36, 1);
}

.palette-item.is-active {
  background: var(--t-hover, rgba(107, 70, 193, 0.1));
}

.palette-item:active {
  transform: scale(0.99);
}

.palette-item__icon {
  width: 30px;
  height: 30px;
  border-radius: 8px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  background: var(--t-badge-bg, rgba(107, 70, 193, 0.08));
  color: var(--t-accent, #6b46c1);
  font-size: 0.82rem;
}

.palette-item.is-active .palette-item__icon {
  background: var(--t-accent, #6b46c1);
  color: var(--t-on-accent, #ffffff);
}

.palette-item__body {
  flex: 1;
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.palette-item__label {
  font-weight: 600;
  font-size: 0.9rem;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.palette-item__hint {
  font-size: 0.72rem;
  color: var(--t-muted, #6c757d);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.palette-item__go {
  font-size: 0.7rem;
  color: var(--t-accent, #6b46c1);
  transform: rotate(90deg);
}

.palette-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  padding: 2rem 1rem;
  color: var(--t-muted, #6c757d);
  font-size: 0.88rem;
}

.palette-empty i {
  font-size: 1.4rem;
  opacity: 0.6;
}

.palette-footer {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.85rem;
  padding: 0.6rem 1rem;
  border-top: 1px solid var(--t-border, rgba(45, 46, 95, 0.12));
  font-size: 0.72rem;
  color: var(--t-muted, #6c757d);
  background: var(--t-surface-2, rgba(45, 46, 95, 0.03));
}

.palette-footer span {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
}

.palette-footer__brand {
  margin-left: auto;
  font-weight: 700;
  color: var(--t-accent, #6b46c1);
}

.palette-enter-active,
.palette-leave-active {
  transition: opacity 0.22s ease;
}

.palette-enter-active .palette,
.palette-leave-active .palette {
  transition:
    transform 0.26s cubic-bezier(0.22, 1, 0.36, 1),
    opacity 0.22s ease;
}

.palette-enter-from,
.palette-leave-to {
  opacity: 0;
}

.palette-enter-from .palette,
.palette-leave-to .palette {
  transform: translateY(-14px) scale(0.97);
  opacity: 0;
}

@media (max-width: 576px) {
  .palette-overlay {
    padding: 8vh 0.6rem 0.6rem;
  }

  .palette-footer__brand {
    display: none;
  }
}
</style>
