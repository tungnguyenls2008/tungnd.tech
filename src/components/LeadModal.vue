<template>
  <Teleport to="body">
    <Transition name="leadmodal">
      <div v-if="isOpen" class="lead-backdrop" data-lenis-prevent @click.self="close">
        <div class="lead-card" role="dialog" aria-modal="true" :aria-label="$t('lead.title')" data-lenis-prevent>
          <button type="button" class="lead-close" :aria-label="$t('lead.close')" @click="close">
            <i class="fas fa-times" aria-hidden="true"></i>
          </button>
          <template v-if="state !== 'success'">
            <span class="lead-eyebrow"><i class="fas fa-gift" aria-hidden="true"></i> {{ $t('lead.eyebrow') }}</span>
            <h3>{{ $t('lead.title') }}</h3>
            <p class="lead-text">{{ $t('lead.text') }}</p>
            <form class="lead-form" novalidate @submit.prevent="submit">
              <label class="lead-label" for="lead-email">{{ $t('lead.emailLabel') }}</label>
              <input
                id="lead-email"
                v-model.trim="email"
                type="email"
                class="lead-input"
                :class="{ 'has-error': error }"
                :placeholder="$t('lead.emailPlaceholder')"
                autocomplete="email"
                :aria-invalid="!!error"
              />
              <p v-if="error" class="lead-error">{{ error }}</p>
              <button type="submit" class="lead-submit" :disabled="state === 'sending'">
                <span v-if="state === 'sending'" class="lead-spinner" aria-hidden="true"></span>
                <i v-else class="fas fa-paper-plane" aria-hidden="true"></i>
                {{ state === 'sending' ? $t('lead.sending') : $t('lead.submit') }}
              </button>
              <p class="lead-privacy">{{ $t('lead.privacy') }}</p>
            </form>
          </template>
          <template v-else>
            <div class="lead-success">
              <div class="lead-success-icon"><i class="fas fa-check" aria-hidden="true"></i></div>
              <h3>{{ $t('lead.successTitle') }}</h3>
              <p class="lead-text">{{ $t('lead.successText') }}</p>
              <a class="lead-submit" :href="localePath('/pdf/NGUYEN-DUC-TUNG.pdf')" target="_blank" rel="noopener" @click="trackEvent('cv_download', { source: 'lead_modal' })">
                <i class="fas fa-file-pdf" aria-hidden="true"></i>
                {{ $t('lead.downloadCv') }}
              </a>
              <a class="lead-secondary" :href="localePath('/resume/')" @click="close">{{ $t('lead.viewResume') }}</a>
            </div>
          </template>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { CONTACT_ENDPOINT } from '@/config'
import { localePath } from '@/composables/useRouting'
import { getAttribution, trackEvent } from '@/composables/useAnalytics'

const SHOWN_KEY = 'tungnd_lead_modal_shown'
const isOpen = ref(false)
const email = ref('')
const error = ref('')
const state = ref('idle')
let fired = false
let intentDelay = null

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

const contactNear = () => {
  // True when the contact form is on screen OR close enough below the fold
  // (prevents the prompt from interrupting a smooth-scroll / jump to #contact,
  // or a visitor who is clearly on their way to the form).
  const el = document.querySelector('.contact-form-panel')
  if (!el) return false
  const rect = el.getBoundingClientRect()
  return rect.top < window.innerHeight * 2.1 && rect.bottom > 0
}

const canShow = () => {
  if (isOpen.value || state.value === 'success') return false
  try {
    if (sessionStorage.getItem(SHOWN_KEY) === '1') return false
  } catch {}
  return !document.querySelector('.study-modal, .palette, .node-popover, .node-sheet, .study-modal-backdrop')
}

const open = reason => {
  // Do not interrupt someone who is already looking at / filling the contact form
  if (reason !== 'exit-intent' && (contactNear() || window.location.hash === '#contact')) return
  if (!canShow()) return
  fired = true
  try { sessionStorage.setItem(SHOWN_KEY, '1') } catch {}
  isOpen.value = true
  trackEvent('lead_modal_open', { reason })
  if (window.__lenis) window.__lenis.stop()
}

const close = () => {
  isOpen.value = false
  error.value = ''
  if (window.__lenis) window.__lenis.start()
}

const submit = async () => {
  error.value = ''
  if (!EMAIL_RE.test(email.value)) {
    error.value = 'Please enter a valid email address.'
    return
  }
  state.value = 'sending'
  trackEvent('lead_submit', { kind: 'cv_request' })
  try {
    const attr = getAttribution()
    const response = await fetch(CONTACT_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        kind: 'cv_request',
        email: email.value,
        name: '',
        message: 'Requested 1-page CV + case studies pack',
        ...attr,
      }),
    })
    const data = await response.json().catch(() => ({}))
    if (!response.ok || data.ok === false) throw new Error('fail')
    state.value = 'success'
  } catch {
    state.value = 'idle'
    error.value = 'Could not send right now — please try again or email tungnguyenls2008@gmail.com.'
  }
}

const onScroll = () => {
  if (fired) return
  const doc = document.documentElement
  const max = doc.scrollHeight - window.innerHeight
  if (max > 400 && window.scrollY / max >= 0.74) open('scroll')
}

const onMouseOut = event => {
  if (fired) return
  if (!event.relatedTarget && event.clientY <= 0) open('exit-intent')
}

const onKeydown = event => {
  if (event.key === 'Escape' && isOpen.value) close()
}

const onVisibility = () => {
  if (!fired && document.visibilityState === 'visible') { /* noop */ }
}

onMounted(() => {
  try {
    if (sessionStorage.getItem(SHOWN_KEY) === '1') fired = true
  } catch {}
  const scheduleTimer = delay => {
    intentDelay = setTimeout(() => {
      if (fired) return
      if (contactNear()) {
        scheduleTimer(12000)
        return
      }
      open('timer')
    }, delay)
  }
  if (!fired) {
    scheduleTimer(window.innerWidth < 768 ? 22000 : 16000)
    window.addEventListener('scroll', onScroll, { passive: true })
    document.addEventListener('mouseout', onMouseOut)
  }
  window.addEventListener('keydown', onKeydown)
})

onBeforeUnmount(() => {
  if (intentDelay) clearTimeout(intentDelay)
  window.removeEventListener('scroll', onScroll)
  document.removeEventListener('mouseout', onMouseOut)
  window.removeEventListener('keydown', onKeydown)
  if (isOpen.value && window.__lenis) window.__lenis.start()
})
</script>

<style scoped>
.lead-backdrop {
  position: fixed;
  inset: 0;
  z-index: 2550;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1rem;
  background: rgba(18, 12, 38, 0.55);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
}

.lead-card {
  position: relative;
  width: min(460px, 100%);
  padding: 1.6rem 1.5rem 1.4rem;
  border-radius: var(--t-card-radius, 20px);
  border: 1px solid var(--t-border, rgba(45, 46, 95, 0.14));
  background: var(--t-surface, #ffffff);
  color: var(--t-ink, #2d2e5f);
  box-shadow: 0 26px 70px rgba(15, 10, 35, 0.4);
  font-family: var(--t-body, 'Quicksand', sans-serif);
}

.lead-close {
  position: absolute;
  top: 0.7rem;
  right: 0.7rem;
  width: 30px;
  height: 30px;
  border-radius: 50%;
  border: 1px solid var(--t-border, rgba(45, 46, 95, 0.14));
  background: var(--t-surface-2, rgba(45, 46, 95, 0.05));
  color: var(--t-ink, #2d2e5f);
  cursor: pointer;
  font-size: 0.75rem;
}

.lead-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--t-accent, #6b46c1);
  margin-bottom: 0.45rem;
}

.lead-card h3 {
  font-family: var(--t-display, 'Quicksand', sans-serif);
  font-size: 1.35rem;
  font-weight: 700;
  line-height: 1.2;
  margin-bottom: 0.5rem;
  padding-right: 1.4rem;
}

.lead-text {
  font-size: 0.9rem;
  line-height: 1.55;
  color: var(--t-ink-2, #4a4a6a);
  margin-bottom: 1rem;
}

.lead-label {
  display: block;
  font-size: 0.72rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--t-ink-2, #4a4a6a);
  margin-bottom: 0.35rem;
}

.lead-input {
  width: 100%;
  padding: 0.7rem 0.85rem;
  border-radius: calc(var(--t-card-radius, 18px) - 8px);
  border: 1.5px solid var(--t-border, rgba(45, 46, 95, 0.18));
  background: var(--t-surface-2, rgba(45, 46, 95, 0.04));
  color: var(--t-ink, #2d2e5f);
  font: inherit;
  font-size: 0.92rem;
  margin-bottom: 0.6rem;
}

.lead-input:focus {
  outline: none;
  border-color: var(--t-accent, #6b46c1);
}

.lead-input.has-error {
  border-color: #e63946;
}

.lead-error {
  color: #e63946;
  font-size: 0.78rem;
  font-weight: 600;
  margin: -0.3rem 0 0.6rem;
}

.lead-submit {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.45rem;
  width: 100%;
  padding: 0.78rem 1rem;
  border: none;
  border-radius: 999px;
  background: linear-gradient(135deg, #6b46c1, #49c2df);
  color: #ffffff;
  font: inherit;
  font-weight: 700;
  font-size: 0.92rem;
  text-decoration: none;
  cursor: pointer;
  transition: transform 0.22s ease, filter 0.22s ease;
}

.lead-submit:hover {
  filter: brightness(1.06);
  transform: translateY(-1px);
}

.lead-submit:disabled {
  opacity: 0.75;
  cursor: progress;
}

.lead-spinner {
  width: 15px;
  height: 15px;
  border-radius: 50%;
  border: 2px solid rgba(255, 255, 255, 0.4);
  border-top-color: #fff;
  animation: leadSpin 0.8s linear infinite;
}

@keyframes leadSpin {
  to { transform: rotate(360deg); }
}

.lead-privacy {
  margin: 0.65rem 0 0;
  font-size: 0.72rem;
  color: var(--t-muted, #6c757d);
  text-align: center;
}

.lead-success {
  text-align: center;
}

.lead-success-icon {
  width: 52px;
  height: 52px;
  margin: 0.3rem auto 0.7rem;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #2ec774;
  color: #fff;
  font-size: 1.25rem;
}

.lead-secondary {
  display: inline-block;
  margin-top: 0.7rem;
  font-size: 0.82rem;
  font-weight: 600;
  color: var(--t-accent, #6b46c1);
  text-decoration: underline;
}

.leadmodal-enter-active,
.leadmodal-leave-active {
  transition: opacity 0.24s ease;
}

.leadmodal-enter-active .lead-card,
.leadmodal-leave-active .lead-card {
  transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1);
}

.leadmodal-enter-from,
.leadmodal-leave-to {
  opacity: 0;
}

.leadmodal-enter-from .lead-card,
.leadmodal-leave-to .lead-card {
  transform: translateY(18px) scale(0.96);
}

html[data-motion='reduced'] .leadmodal-enter-active,
html[data-motion='reduced'] .leadmodal-leave-active,
html[data-motion='reduced'] .leadmodal-enter-active .lead-card,
html[data-motion='reduced'] .leadmodal-leave-active .lead-card {
  transition-duration: 0.18s;
}
</style>
