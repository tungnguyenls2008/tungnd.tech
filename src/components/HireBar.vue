<template>
  <Transition name="hirebar">
    <div v-if="visible" class="hire-bar" role="region" :aria-label="$t('growth.hireBarLabel')">
      <span class="hire-bar__pulse" aria-hidden="true"></span>
      <span class="hire-bar__text">{{ $t('growth.hireBarText') }}</span>
      <button type="button" class="hire-bar__btn hire-bar__btn--primary" @click="bookCall">
        <i class="fas fa-calendar-check" aria-hidden="true"></i>
        {{ $t('growth.bookCall') }}
      </button>
      <a class="hire-bar__btn" :href="localePath('/pdf/NGUYEN-DUC-TUNG.pdf')" target="_blank" rel="noopener" @click="trackEvent('cv_download', { source: 'hire_bar' })">
        <i class="fas fa-file-pdf" aria-hidden="true"></i>
        {{ $t('growth.downloadCv') }}
      </a>
      <button type="button" class="hire-bar__btn" @click="copyEmail">
        <i class="fas" :class="copied ? 'fa-check' : 'fa-copy'" aria-hidden="true"></i>
        {{ copied ? $t('growth.copied') : $t('growth.copyEmail') }}
      </button>
      <button type="button" class="hire-bar__close" :aria-label="$t('growth.dismiss')" @click="dismiss">
        <i class="fas fa-times" aria-hidden="true"></i>
      </button>
    </div>
  </Transition>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { localePath } from '@/composables/useRouting'
import { goToContact } from '@/composables/useContactNav'
import { trackEvent } from '@/composables/useAnalytics'

const KEY = 'tungnd_hirebar_dismissed'
const visible = ref(false)
const copied = ref(false)

const dismiss = () => {
  visible.value = false
  try { localStorage.setItem(KEY, '1') } catch {}
  trackEvent('hire_bar_dismiss')
}

const bookCall = () => {
  trackEvent('hire_bar_book_call')
  visible.value = false
  goToContact('call')
}

const copyEmail = async () => {
  const email = 'tungnguyenls2008@gmail.com'
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) await navigator.clipboard.writeText(email)
    else {
      const a = document.createElement('textarea')
      a.value = email; a.style.position = 'fixed'; a.style.opacity = '0'
      document.body.appendChild(a); a.select(); document.execCommand('copy'); document.body.removeChild(a)
    }
  } catch {}
  copied.value = true
  trackEvent('copy_email', { source: 'hire_bar' })
  setTimeout(() => { copied.value = false }, 2200)
}

let timer = null
onMounted(() => {
  let dismissed = false
  try { dismissed = localStorage.getItem(KEY) === '1' } catch {}
  if (dismissed) return
  timer = setTimeout(() => { visible.value = true }, 2600)
})
onBeforeUnmount(() => { if (timer) clearTimeout(timer) })
</script>

<style scoped>
.hire-bar {
  position: fixed;
  left: 50%;
  bottom: 22px;
  transform: translateX(-50%);
  z-index: 1060;
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.4rem 0.45rem 0.4rem 0.8rem;
  border-radius: 999px;
  border: 1px solid var(--t-border, rgba(45, 46, 95, 0.16));
  background: var(--t-surface, rgba(255, 255, 255, 0.96));
  box-shadow: 0 16px 40px rgba(15, 10, 35, 0.22);
  backdrop-filter: blur(18px);
  -webkit-backdrop-filter: blur(18px);
  color: var(--t-ink, #2d2e5f);
  font-family: var(--t-body, 'Quicksand', sans-serif);
  max-width: calc(100vw - 40px);
  white-space: nowrap;
}

.hire-bar__pulse {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #2ec774;
  flex-shrink: 0;
  animation: hirePulse 1.8s ease-in-out infinite;
}

@keyframes hirePulse {
  0%, 100% { box-shadow: 0 0 0 0 rgba(46, 199, 116, 0.5); }
  50% { box-shadow: 0 0 0 5px rgba(46, 199, 116, 0); }
}

.hire-bar__text {
  font-size: 0.78rem;
  font-weight: 700;
  margin-right: 0.15rem;
}

.hire-bar__btn {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.42rem 0.72rem;
  border-radius: 999px;
  border: 1px solid var(--t-border, rgba(45, 46, 95, 0.16));
  background: transparent;
  color: var(--t-ink, #2d2e5f);
  font: inherit;
  font-size: 0.74rem;
  font-weight: 700;
  text-decoration: none;
  cursor: pointer;
  transition:
    background 0.22s ease,
    color 0.22s ease,
    transform 0.22s ease;
}

.hire-bar__btn:hover {
  border-color: var(--t-accent, #6b46c1);
  color: var(--t-accent, #6b46c1);
}

.hire-bar__btn:active {
  transform: scale(0.96);
}

.hire-bar__btn--primary {
  background: linear-gradient(135deg, #6b46c1, #49c2df);
  border-color: transparent;
  color: #ffffff;
}

.hire-bar__btn--primary:hover {
  color: #ffffff;
  filter: brightness(1.06);
  transform: translateY(-1px);
}

.hire-bar__close {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  border: none;
  background: transparent;
  color: var(--t-muted, #6c757d);
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 0.7rem;
}

.hire-bar__close:hover {
  background: var(--t-hover, rgba(107, 70, 193, 0.1));
  color: var(--t-ink, #2d2e5f);
}

.hirebar-enter-active,
.hirebar-leave-active {
  transition:
    opacity 0.3s ease,
    transform 0.32s cubic-bezier(0.22, 1, 0.36, 1);
}

.hirebar-enter-from,
.hirebar-leave-to {
  opacity: 0;
  transform: translate(-50%, 24px);
}

@media (max-width: 991px) {
  .hire-bar {
    display: none;
  }
}

html[data-motion='reduced'] .hire-bar__pulse {
  animation: none;
}
</style>
