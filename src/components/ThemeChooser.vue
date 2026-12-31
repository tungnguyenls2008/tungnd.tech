<template>
  <div ref="rootEl" class="theme-chooser">
    <button
      type="button"
      class="theme-chooser__toggle"
      :aria-expanded="open"
      aria-haspopup="true"
      :aria-label="$t('theme.label')"
      :title="$t('theme.label')"
      @click="open = !open"
    >
      <i class="fas fa-palette" aria-hidden="true"></i>
      <span class="theme-chooser__current">{{ $t(currentTheme.nameKey) }}</span>
    </button>

    <div v-if="open" class="theme-chooser__menu" role="menu" :aria-label="$t('theme.label')">
      <button
        v-for="item in availableThemes"
        :key="item.id"
        type="button"
        class="theme-chooser__item"
        :class="{ 'is-active': activeTheme === item.id }"
        role="menuitemradio"
        :aria-checked="activeTheme === item.id"
        @click="select(item.id)"
      >
        <span class="theme-chooser__swatch" :style="swatchStyle(item)"></span>
        <span class="theme-chooser__label">{{ $t(item.nameKey) }}</span>
        <i v-if="activeTheme === item.id" class="fas fa-check" aria-hidden="true"></i>
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { useTheme } from '@/composables/useTheme'

const { availableThemes, activeTheme, currentTheme, changeTheme, swatchStyle } = useTheme()
const open = ref(false)
const rootEl = ref(null)

const select = id => {
  changeTheme(id)
  open.value = false
}

const onDocumentClick = event => {
  if (!open.value) return
  if (rootEl.value && !rootEl.value.contains(event.target)) {
    open.value = false
  }
}

const onKeydown = event => {
  if (event.key === 'Escape') open.value = false
}

onMounted(() => {
  document.addEventListener('click', onDocumentClick)
  document.addEventListener('keydown', onKeydown)
})

onBeforeUnmount(() => {
  document.removeEventListener('click', onDocumentClick)
  document.removeEventListener('keydown', onKeydown)
})
</script>

<style scoped>
.theme-chooser {
  position: relative;
  display: inline-flex;
  align-items: center;
  margin: 0 0.55rem 0 0;
}

.theme-chooser__toggle {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.42rem 0.7rem;
  border-radius: 999px;
  border: 1px solid var(--tc-border, rgba(45, 46, 95, 0.16));
  background: var(--tc-bg, #fff);
  color: var(--tc-ink, #2d2e5f);
  font-weight: 700;
  font-size: 0.78rem;
  line-height: 1;
  cursor: pointer;
  transition:
    border-color 0.2s ease,
    transform 0.2s ease;
}

.theme-chooser__toggle:hover {
  border-color: var(--tc-ink, #2d2e5f);
}

.theme-chooser__menu {
  position: absolute;
  top: calc(100% + 0.5rem);
  right: 0;
  z-index: 1250;
  min-width: 205px;
  padding: 0.4rem;
  background: var(--tc-bg, #fff);
  border: 1px solid var(--tc-border, rgba(45, 46, 95, 0.16));
  border-radius: 14px;
  box-shadow: var(--tc-shadow, 0 10px 30px rgba(45, 46, 95, 0.18));
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.theme-chooser__item {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  width: 100%;
  padding: 0.5rem 0.6rem;
  border: none;
  background: transparent;
  color: var(--tc-ink, #2d2e5f);
  border-radius: 9px;
  font-weight: 600;
  font-size: 0.85rem;
  text-align: left;
  cursor: pointer;
}

.theme-chooser__item:hover {
  background: var(--tc-hover, rgba(73, 194, 223, 0.12));
}

.theme-chooser__item.is-active {
  background: var(--tc-active-bg, linear-gradient(135deg, #49c2df, #2ec774));
  color: var(--tc-active-ink, #fff);
}

.theme-chooser__swatch {
  width: 22px;
  height: 22px;
  border-radius: 6px;
  flex-shrink: 0;
  box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.12);
}

.theme-chooser__item .fa-check {
  margin-left: auto;
  font-size: 0.75rem;
}

@media (max-width: 1180px) {
  .theme-chooser__current {
    display: none;
  }
}

@media (max-width: 768px) {
  .theme-chooser {
    margin-right: 0.4rem;
  }

  .theme-chooser__toggle {
    padding: 0.45rem 0.6rem;
  }

  .theme-chooser__menu {
    right: -2.5rem;
  }
}
</style>
