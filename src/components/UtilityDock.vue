<template>
  <div class="utility-dock" role="group" :aria-label="$t('dock.label')">
    <button
      type="button"
      class="dock-btn dock-btn--palette"
      :title="$t('palette.trigger')"
      :aria-label="$t('palette.trigger')"
      @click="openPalette"
    >
      <i class="fas fa-magnifying-glass" aria-hidden="true"></i>
      <span class="dock-btn__label">{{ $t('palette.short') }}</span>
      <kbd class="dock-kbd">⌘K</kbd>
    </button>
    <button
      type="button"
      class="dock-btn dock-btn--motion"
      :aria-pressed="isReduced"
      :title="isReduced ? $t('motion.switchToFull') : $t('motion.switchToReduced')"
      :aria-label="isReduced ? $t('motion.switchToFull') : $t('motion.switchToReduced')"
      @click="toggleMotion"
    >
      <i class="fas" :class="isReduced ? 'fa-person-walking' : 'fa-wand-magic-sparkles'" aria-hidden="true"></i>
      <span class="dock-btn__label">
        {{ $t('motion.label') }}: {{ isReduced ? $t('motion.reduced') : $t('motion.full') }}
      </span>
    </button>
    <span class="dock-clock" :title="$t('clock.hint')">
      <i class="fas fa-clock" aria-hidden="true"></i>
      <span>{{ $t('clock.label') }} {{ localTime }}</span>
    </span>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { useI18n } from 'vue-i18n'
import { useMotionPreference } from '@/composables/useMotionPreference'

const { t } = useI18n()
const { effectiveReduced, toggleMotion } = useMotionPreference()
const isReduced = computed(() => effectiveReduced.value)

const localTime = ref('')
let clockTimer = null

const updateClock = () => {
  try {
    localTime.value = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Ho_Chi_Minh',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(new Date())
  } catch {
    localTime.value = new Date().toTimeString().slice(0, 5)
  }
}

const openPalette = () => {
  window.dispatchEvent(new CustomEvent('palette:open'))
}

onMounted(() => {
  updateClock()
  clockTimer = setInterval(updateClock, 30000)
})

onBeforeUnmount(() => {
  if (clockTimer) clearInterval(clockTimer)
})
</script>

<style scoped>
.utility-dock {
  position: fixed;
  left: 16px;
  bottom: 20px;
  z-index: 1050;
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  padding: 0.3rem;
  border-radius: 999px;
  background: var(--t-surface, rgba(255, 255, 255, 0.95));
  border: 1px solid var(--t-border, rgba(45, 46, 95, 0.14));
  box-shadow: var(--t-shadow, 0 8px 24px rgba(45, 46, 95, 0.16));
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  color: var(--t-ink, #2d2e5f);
  max-width: calc(100vw - 90px);
}

.dock-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  border: 1px solid transparent;
  background: transparent;
  color: var(--t-ink, #2d2e5f);
  font-family: var(--t-body, 'Quicksand', sans-serif);
  font-size: 0.76rem;
  font-weight: 700;
  padding: 0.42rem 0.65rem;
  border-radius: 999px;
  cursor: pointer;
  white-space: nowrap;
  transition:
    background 0.22s ease,
    color 0.22s ease,
    transform 0.22s cubic-bezier(0.22, 1, 0.36, 1);
}

.dock-btn:hover {
  background: var(--t-hover, rgba(73, 194, 223, 0.12));
  color: var(--t-accent, #2d2e5f);
}

.dock-btn:active {
  transform: scale(0.96);
}

.dock-btn--palette {
  background: var(--t-badge-bg, rgba(107, 70, 193, 0.08));
  border-color: var(--t-border, rgba(45, 46, 95, 0.12));
}

.dock-kbd {
  font-family: 'JetBrains Mono', ui-monospace, monospace;
  font-size: 0.66rem;
  padding: 0.12rem 0.35rem;
  border-radius: 5px;
  border: 1px solid var(--t-border, rgba(45, 46, 95, 0.18));
  color: var(--t-muted, #6c757d);
  background: transparent;
}

.dock-clock {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  font-size: 0.72rem;
  font-weight: 600;
  color: var(--t-muted, #6c757d);
  padding: 0 0.6rem 0 0.35rem;
  white-space: nowrap;
  border-left: 1px solid var(--t-border, rgba(45, 46, 95, 0.14));
}

@media (max-width: 991px) {
  .utility-dock {
    left: 10px;
    bottom: 14px;
  }

  .dock-clock {
    display: none;
  }
}

@media (max-width: 576px) {
  .dock-btn__label,
  .dock-kbd {
    display: none;
  }

  .dock-btn {
    padding: 0.45rem 0.55rem;
  }
}
</style>
