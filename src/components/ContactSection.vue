<template>
  <section id="contact" class="contact-section py-5">
    <div class="container-fluid">
      <div class="row align-items-center justify-content-center">
        <!-- Left Column - Contact Info -->
        <div class="col-lg-5 col-xl-4 pe-lg-5">
          <div class="contact-content">
            <span class="heading__pre-title">{{ $t('contactSection.preTitle') }}</span>
            <h2 class="heading__title mb-4">{{ $t('contactSection.title') }}</h2>
            <p class="lead mb-4">
              {{ $t('contactSection.description') }}
            </p>

            <!-- Language Badges -->
            <div class="language-badges">
              <h6 class="mb-3">{{ $t('contactSection.languagesTitle') }}</h6>
              <div class="d-flex flex-wrap gap-3 justify-content-center justify-content-lg-start">
                <span class="badge lang-badge">
                  <img src="/flags/vn.svg" alt="" class="lang-badge__flag" />
                  {{ $t('contactSection.vietnamese') }}
                </span>
                <span class="badge lang-badge">
                  <img src="/flags/gb.svg" alt="" class="lang-badge__flag" />
                  {{ $t('contactSection.english') }}
                </span>
              </div>
            </div>

            <div class="contact-extra">
              <ShareButtons />
              <a class="contact-vcard" :href="localePath('/tung-nguyen.vcf')" download>
                <i class="fas fa-address-card" aria-hidden="true"></i> {{ $t('resume.saveContact') }}
              </a>
            </div>
          </div>
        </div>

        <!-- Right Column - Contact Links -->
        <div class="col-lg-7 col-xl-6">
          <div class="card border-0 shadow-lg">
            <div class="card-body p-4 p-lg-5">
              <div class="row g-3">
                <div
                  v-for="link in contactLinks"
                  :key="link.id"
                  :class="link.wide ? 'col-12' : 'col-md-6'"
                >
                  <a
                    :href="link.href"
                    :target="link.external ? '_blank' : null"
                    :rel="link.external ? 'noopener' : null"
                    class="contact-card"
                  >
                    <span class="contact-card__icon">
                      <i :class="link.icon"></i>
                    </span>
                    <span class="contact-card__body">
                      <strong>{{ $t(link.label) }}</strong>
                      <span class="contact-card__value">{{ link.value }}</span>
                    </span>
                  </a>
                </div>
              </div>

              <a
                href="/pdf/NGUYEN-DUC-TUNG.pdf"
                target="_blank"
                rel="noopener"
                class="button button--primary w-100 mt-4 text-center"
              >
                <i class="fas fa-download me-2"></i>
                <span>{{ $t('hero.cvButton') }}</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      <!-- Contact form with validation + backend endpoint -->
      <div class="row justify-content-center mt-5">
        <div class="col-lg-10 col-xl-9">
          <div class="contact-form-panel craft-reveal">
            <div class="contact-form-head">
              <div>
                <span class="form-eyebrow">{{ $t('contactForm.eyebrow') }}</span>
                <h4>{{ $t('contactForm.title') }}</h4>
                <p class="form-sub">{{ $t('contactForm.subtitle') }}</p>
              </div>
              <span
                class="form-status-chip"
                :class="{ 'is-ok': state === 'success', 'is-err': state === 'error' }"
              >
                <span class="form-status-dot" aria-hidden="true"></span>
                {{
                  state === 'success'
                    ? $t('contactForm.statusSent')
                    : state === 'error'
                      ? $t('contactForm.statusFailed')
                      : $t('contactForm.statusReady')
                }}
              </span>
            </div>

            <Transition name="form-swap" mode="out-in">
              <form
                v-if="state !== 'success'"
                key="form"
                class="contact-form"
                novalidate
                @submit.prevent="submitForm"
              >
                <div class="row g-3">
                  <div class="col-md-6">
                    <label class="field-label" for="cf-name">{{ $t('contactForm.name') }}</label>
                    <input
                      id="cf-name"
                      v-model.trim="form.name"
                      class="field-input"
                      :class="{ 'has-error': errors.name }"
                      type="text"
                      autocomplete="name"
                      :placeholder="$t('contactForm.namePlaceholder')"
                      :aria-invalid="!!errors.name"
                      aria-describedby="cf-name-err"
                      @blur="touched.name = true; validateField('name')"
                      @input="touched.name && validateField('name')"
                    />
                    <p v-if="errors.name" id="cf-name-err" class="field-error">
                      <i class="fas fa-circle-exclamation" aria-hidden="true"></i>
                      {{ $t(errors.name) }}
                    </p>
                  </div>
                  <div class="col-md-6">
                    <label class="field-label" for="cf-email">{{ $t('contactForm.email') }}</label>
                    <input
                      id="cf-email"
                      v-model.trim="form.email"
                      class="field-input"
                      :class="{ 'has-error': errors.email }"
                      type="email"
                      autocomplete="email"
                      :placeholder="$t('contactForm.emailPlaceholder')"
                      :aria-invalid="!!errors.email"
                      aria-describedby="cf-email-err"
                      @blur="touched.email = true; validateField('email')"
                      @input="touched.email && validateField('email')"
                    />
                    <p v-if="errors.email" id="cf-email-err" class="field-error">
                      <i class="fas fa-circle-exclamation" aria-hidden="true"></i>
                      {{ $t(errors.email) }}
                    </p>
                  </div>
                  <div class="col-md-6">
                    <label class="field-label" for="cf-topic">{{ $t('contactForm.topic') }}</label>
                    <select id="cf-topic" v-model="form.topic" class="field-input">
                      <option value="">{{ $t('contactForm.topicPlaceholder') }}</option>
                      <option value="call">{{ $t('contactForm.topicCall') }}</option>
                      <option value="job">{{ $t('contactForm.topicJob') }}</option>
                      <option value="project">{{ $t('contactForm.topicProject') }}</option>
                      <option value="audit">{{ $t('contactForm.topicAudit') }}</option>
                      <option value="other">{{ $t('contactForm.topicOther') }}</option>
                    </select>
                  </div>
                  <div class="col-md-3 col-6">
                    <label class="field-label" for="cf-date">{{ $t('contactForm.preferredDate') }}</label>
                    <input id="cf-date" v-model="form.preferredDate" class="field-input" type="date" />
                  </div>
                  <div class="col-md-3 col-6">
                    <label class="field-label" for="cf-time">{{ $t('contactForm.preferredTime') }}</label>
                    <input id="cf-time" v-model="form.preferredTime" class="field-input" type="time" />
                  </div>
                  <div class="col-12 time-note-row" v-if="form.topic === 'call'">
                    <p class="time-note">
                      <i class="fas fa-clock" aria-hidden="true"></i>
                      {{ $t('contactForm.timeNote') }}
                    </p>
                  </div>
                  <div class="col-12">
                    <label class="field-label" for="cf-message">{{ $t('contactForm.message') }}</label>
                    <textarea
                      id="cf-message"
                      v-model.trim="form.message"
                      class="field-input field-textarea"
                      :class="{ 'has-error': errors.message }"
                      rows="4"
                      maxlength="5000"
                      :placeholder="$t('contactForm.messagePlaceholder')"
                      :aria-invalid="!!errors.message"
                      aria-describedby="cf-message-err"
                      @blur="touched.message = true; validateField('message')"
                      @input="touched.message && validateField('message')"
                    ></textarea>
                    <div class="field-meta">
                      <p v-if="errors.message" id="cf-message-err" class="field-error">
                        <i class="fas fa-circle-exclamation" aria-hidden="true"></i>
                        {{ $t(errors.message) }}
                      </p>
                      <span class="char-count">{{ form.message.length }}/5000</span>
                    </div>
                  </div>

                  <!-- Honeypot (hidden from humans) -->
                  <div class="hp-field" aria-hidden="true">
                    <label for="cf-company">Company</label>
                    <input id="cf-company" v-model="form.company" type="text" tabindex="-1" autocomplete="off" />
                  </div>

                  <div class="col-12 d-flex flex-wrap gap-3 align-items-center justify-content-between">
                    <p class="form-privacy">
                      <i class="fas fa-lock" aria-hidden="true"></i>
                      {{ $t('contactForm.privacyNote') }}
                    </p>
                    <button
                      type="submit"
                      class="button button--primary form-submit-btn"
                      :disabled="state === 'sending'"
                    >
                      <span v-if="state === 'sending'" class="btn-spinner" aria-hidden="true"></span>
                      <i v-else class="fas fa-paper-plane me-2" aria-hidden="true"></i>
                      {{ state === 'sending' ? $t('contactForm.sending') : $t('contactForm.submit') }}
                    </button>
                  </div>
                </div>

                <div v-if="state === 'error'" class="form-error-banner" role="alert">
                  <i class="fas fa-triangle-exclamation" aria-hidden="true"></i>
                  <div>
                    <strong>{{ $t('contactForm.errorTitle') }}</strong>
                    <p>{{ $t('contactForm.errorBody') }}</p>
                    <div class="form-error-actions">
                      <a class="error-link" :href="mailtoHref">{{ $t('contactForm.mailtoFallback') }}</a>
                      <button type="button" class="error-link" @click="copyDraft">
                        {{ copiedDraft ? $t('contactForm.copied') : $t('contactForm.copyDraft') }}
                      </button>
                    </div>
                  </div>
                </div>
              </form>

              <div v-else key="success" class="form-success" role="status">
                <div class="success-icon">
                  <i class="fas fa-check" aria-hidden="true"></i>
                </div>
                <h4>{{ $t('contactForm.successTitle') }}</h4>
                <p>{{ $t('contactForm.successBody') }}</p>
                <button type="button" class="button button--secondary" @click="resetForm">
                  {{ $t('contactForm.sendAnother') }}
                </button>
              </div>
            </Transition>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { reactive, ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { CONTACT_ENDPOINT, CONTACT_EMAIL } from '@/config'
import { localePath } from '@/composables/useRouting'
import { getAttribution, trackEvent } from '@/composables/useAnalytics'
import ShareButtons from '@/components/ShareButtons.vue'

const contactLinks = [
  {
    id: 'email',
    label: 'contactSection.email',
    value: 'tungnguyenls2008@gmail.com',
    href: 'mailto:tungnguyenls2008@gmail.com',
    icon: 'fas fa-envelope',
    wide: true,
  },
  {
    id: 'phone',
    label: 'contactSection.phone',
    value: '0914 831 089',
    href: 'tel:+84914831089',
    icon: 'fas fa-phone',
  },
  {
    id: 'website',
    label: 'contactSection.website',
    value: 'tungnd.tech',
    href: 'https://tungnd.tech',
    icon: 'fas fa-globe',
    external: true,
  },
  {
    id: 'linkedin',
    label: 'contactSection.linkedin',
    value: 'in/tungnguyen0a280',
    href: 'https://www.linkedin.com/in/tungnguyen0a280/',
    icon: 'fab fa-linkedin',
    external: true,
  },
  {
    id: 'github',
    label: 'contactSection.github',
    value: 'tungnguyenls2008',
    href: 'https://github.com/tungnguyenls2008',
    icon: 'fab fa-github',
    external: true,
  },
]

/* Contact form */
const form = reactive({
  name: '',
  email: '',
  message: '',
  company: '',
  topic: '',
  preferredDate: '',
  preferredTime: '',
  service: '',
})
const errors = reactive({ name: '', email: '', message: '' })
const touched = reactive({ name: false, email: false, message: false })
const state = ref('idle')
const copiedDraft = ref(false)
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

const validateField = field => {
  if (field === 'name') {
    errors.name = !form.name
      ? 'contactForm.errNameRequired'
      : form.name.length > 120
        ? 'contactForm.errNameLong'
        : ''
  } else if (field === 'email') {
    errors.email = !form.email
      ? 'contactForm.errEmailRequired'
      : !EMAIL_RE.test(form.email)
        ? 'contactForm.errEmailInvalid'
        : ''
  } else if (field === 'message') {
    errors.message = !form.message
      ? 'contactForm.errMessageRequired'
      : form.message.length > 5000
        ? 'contactForm.errMessageLong'
        : ''
  }
}

const validateAll = () => {
  ;['name', 'email', 'message'].forEach(field => {
    touched[field] = true
    validateField(field)
  })
  return !errors.name && !errors.email && !errors.message
}

const mailtoHref = computed(() => {
  const subject = `Portfolio contact from ${form.name || 'website'}`
  const body = `${form.message || ''}${form.email ? `\n\nReply to: ${form.email}` : ''}`
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
})

const copyDraft = async () => {
  const text = `To: ${CONTACT_EMAIL}\nFrom: ${form.name} <${form.email}>\n\n${form.message}`
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text)
    } else {
      const area = document.createElement('textarea')
      area.value = text
      area.style.position = 'fixed'
      area.style.opacity = '0'
      document.body.appendChild(area)
      area.select()
      document.execCommand('copy')
      document.body.removeChild(area)
    }
  } catch {
    // best effort
  }
  copiedDraft.value = true
  setTimeout(() => {
    copiedDraft.value = false
  }, 2200)
}

const resetForm = () => {
  form.name = ''
  form.email = ''
  form.message = ''
  form.company = ''
  errors.name = ''
  errors.email = ''
  errors.message = ''
  touched.name = false
  touched.email = false
  touched.message = false
  state.value = 'idle'
}

const submitForm = async () => {
  if (!validateAll()) return
  state.value = 'sending'
  if (form.company) {
    // Honeypot triggered: pretend success for bots.
    state.value = 'success'
    return
  }
  try {
    const attr = getAttribution()
    const response = await fetch(CONTACT_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        kind: 'contact',
        name: form.name,
        email: form.email,
        message: form.message,
        company: form.company,
        topic: form.topic,
        preferredDate: form.preferredDate,
        preferredTime: form.preferredTime,
        service: form.service,
        page: window.location.pathname,
        ...attr,
      }),
    })
    const data = await response.json().catch(() => ({}))
    if (!response.ok || data.ok === false) throw new Error('submit_failed')
    trackEvent('contact_submit', { topic: form.topic || 'general', service: form.service || '' })
    state.value = 'success'
  } catch {
    state.value = 'error'
  }
}

const topicDefaultMessage = topic => {
  if (topic === 'call') return 'Hi Tung, I’d like to book a 15-min call.'
  if (topic === 'job') return 'Hi Tung, I’d like to talk about a role on our team.'
  if (topic === 'project') return 'Hi Tung, I have a project I’d like to discuss.'
  if (topic === 'audit') return 'Hi Tung, I’d like an AWS / architecture review.'
  return ''
}

const applyTopicPrefill = (topic, service = '') => {
  if (!topic) return
  form.topic = ['call', 'job', 'project', 'audit', 'other'].includes(topic) ? topic : 'other'
  if (service) form.service = service
  if (!form.message) form.message = topicDefaultMessage(form.topic)
  if (form.topic === 'project' && service && !form.message) {
    form.message = `Hi Tung, I’m interested in the "${service}" service.`
  }
}

const onPrefillEvent = event => {
  const { topic, service } = event.detail || {}
  applyTopicPrefill(topic, service)
}

const onQueryPrefill = () => {
  if (typeof window === 'undefined') return
  const params = new URLSearchParams(window.location.search)
  const topic = params.get('topic')
  const service = params.get('service')
  if (topic || service) applyTopicPrefill(topic, service || '')
}

onMounted(() => {
  onQueryPrefill()
  window.addEventListener('contact:prefill', onPrefillEvent)
})

onBeforeUnmount(() => {
  window.removeEventListener('contact:prefill', onPrefillEvent)
})
</script>

<style lang="scss" scoped>
.contact-section {
  background: linear-gradient(
    135deg,
    rgba(102, 126, 234, 0.12) 0%,
    rgba(73, 194, 223, 0.14) 50%,
    rgba(46, 199, 116, 0.12) 100%
  );
}

.contact-content {
  .heading__pre-title {
    font-size: 1rem;
    color: #6b46c1;
    text-transform: uppercase;
    letter-spacing: 1px;
    font-weight: 700;
  }

  .heading__title {
    font-size: 2.5rem;
    font-weight: 700;
    color: #2d2e5f;
    line-height: 1.2;

    @media (max-width: 768px) {
      font-size: 2rem;
    }
  }
}

.contact-card {
  display: flex;
  align-items: center;
  gap: 0.85rem;
  height: 100%;
  padding: 0.95rem 1.1rem;
  border: 2px solid #e9ecef;
  border-radius: 12px;
  text-decoration: none;
  color: #343a40;
  background: #fff;
  transition: all 0.3s ease;

  &:hover {
    border-color: #6b46c1;
    transform: translateY(-3px);
    box-shadow: 0 10px 25px rgba(107, 70, 193, 0.18);
  }

  &__icon {
    width: 48px;
    height: 48px;
    flex-shrink: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 12px;
    background: linear-gradient(135deg, #6b46c1 0%, #49c2df 100%);
    color: #fff;
    font-size: 1.2rem;
  }

  &__body {
    display: flex;
    flex-direction: column;
    min-width: 0;

    strong {
      font-weight: 600;
      margin-bottom: 2px;
      color: #2d2e5f;
    }
  }

  &__value {
    font-size: 0.9rem;
    color: #5a5d8a;
    overflow-wrap: anywhere;
  }
}

.language-badges {
  h6 {
    color: #2d2e5f;
    font-weight: 600;
    margin-bottom: 0.75rem;
  }

  .lang-badge {
    display: inline-flex;
    align-items: center;
    gap: 0.45rem;
    font-size: 0.85rem;
    padding: 0.5rem 0.85rem;
    border-radius: 999px;
    font-weight: 600;
    background: linear-gradient(135deg, #6b46c1 0%, #49c2df 100%);
    color: #fff;
  }

  .lang-badge__flag {
    width: 18px;
    height: 13px;
    border-radius: 2px;
    object-fit: cover;
  }
}

@media (max-width: 991px) {
  .contact-content {
    margin-bottom: 2rem;
    text-align: center;

    .language-badges .d-flex {
      justify-content: center;
    }
  }
}

/* Contact form */
.contact-form-panel {
  padding: 1.5rem 1.6rem;
  border-radius: var(--t-card-radius, 18px);
  border: 1px solid var(--t-border, rgba(45, 46, 95, 0.12));
  background: var(--t-surface, rgba(255, 255, 255, 0.94));
  box-shadow: var(--t-shadow, 0 14px 36px rgba(45, 46, 95, 0.1));
  color: var(--t-ink, #2d2e5f);
  backdrop-filter: var(--craft-blur, none);
}

.contact-form-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 0.9rem;
  margin-bottom: 1rem;
}

.form-eyebrow {
  display: inline-block;
  font-size: 0.72rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--t-accent, #6b46c1);
  margin-bottom: 0.25rem;
}

.contact-form-head h4 {
  font-family: var(--t-display, 'Quicksand', sans-serif);
  font-weight: 700;
  font-size: 1.25rem;
  margin: 0 0 0.25rem;
  color: var(--t-ink, #2d2e5f);
}

.form-sub {
  margin: 0;
  font-size: 0.88rem;
  color: var(--t-ink-2, #4a4a6a);
}

.form-status-chip {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.3rem 0.65rem;
  border-radius: 999px;
  border: 1px solid var(--t-border, rgba(45, 46, 95, 0.16));
  background: var(--t-badge-bg, rgba(107, 70, 193, 0.08));
  color: var(--t-ink-2, #4a4a6a);
  font-size: 0.72rem;
  font-weight: 600;
  white-space: nowrap;
}

.form-status-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--t-accent, #6b46c1);
}

.form-status-chip.is-ok {
  border-color: #2ec774;
  color: #2ec774;
}

.form-status-chip.is-ok .form-status-dot {
  background: #2ec774;
}

.form-status-chip.is-err {
  border-color: #e63946;
  color: #e63946;
}

.form-status-chip.is-err .form-status-dot {
  background: #e63946;
}

.contact-form {
  margin-top: 0.4rem;
}

.field-label {
  display: block;
  font-size: 0.78rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--t-ink-2, #4a4a6a);
  margin-bottom: 0.35rem;
}

.field-input {
  width: 100%;
  padding: 0.7rem 0.85rem;
  border-radius: calc(var(--t-card-radius, 16px) - 10px);
  border: 1.5px solid var(--t-border, rgba(45, 46, 95, 0.18));
  background: var(--t-surface-2, rgba(45, 46, 95, 0.04));
  color: var(--t-ink, #2d2e5f);
  font-family: var(--t-body, 'Quicksand', sans-serif);
  font-size: 0.92rem;
  transition:
    border-color 0.2s ease,
    box-shadow 0.2s ease,
    background 0.2s ease;
}

.field-input::placeholder {
  color: var(--t-muted, #6c757d);
  opacity: 0.8;
}

.field-input:focus {
  outline: none;
  border-color: var(--t-accent, #6b46c1);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--t-accent, #6b46c1) 22%, transparent);
}

.field-input.has-error {
  border-color: #e63946;
}

.field-textarea {
  resize: vertical;
  min-height: 112px;
}

.field-error {
  display: flex;
  align-items: center;
  gap: 0.35rem;
  margin: 0.35rem 0 0;
  font-size: 0.78rem;
  font-weight: 600;
  color: #e63946;
}

.field-meta {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 0.6rem;
}

.char-count {
  margin-left: auto;
  font-size: 0.72rem;
  color: var(--t-muted, #6c757d);
  white-space: nowrap;
}

.hp-field {
  position: absolute;
  left: -9999px;
  width: 1px;
  height: 1px;
  overflow: hidden;
}

.form-privacy {
  margin: 0;
  font-size: 0.78rem;
  color: var(--t-muted, #6c757d);
}

.form-privacy i {
  color: var(--t-accent, #6b46c1);
  margin-right: 0.3rem;
}

.form-submit-btn {
  margin: 0;
  padding: 0.8rem 1.6rem !important;
  font-size: 0.92rem !important;
}

.form-submit-btn:disabled {
  opacity: 0.75;
  cursor: progress;
}

.btn-spinner {
  width: 15px;
  height: 15px;
  border-radius: 50%;
  border: 2px solid rgba(255, 255, 255, 0.45);
  border-top-color: #ffffff;
  display: inline-block;
  margin-right: 0.5rem;
  animation: formSpin 0.8s linear infinite;
}

@keyframes formSpin {
  to {
    transform: rotate(360deg);
  }
}

.form-error-banner {
  display: flex;
  gap: 0.7rem;
  margin-top: 1rem;
  padding: 0.85rem 1rem;
  border-radius: calc(var(--t-card-radius, 16px) - 8px);
  border: 1px solid rgba(230, 57, 70, 0.4);
  background: rgba(230, 57, 70, 0.08);
  color: var(--t-ink, #2d2e5f);
  font-size: 0.84rem;
}

.form-error-banner > i {
  color: #e63946;
  margin-top: 0.15rem;
}

.form-error-banner strong {
  display: block;
  margin-bottom: 0.15rem;
}

.form-error-banner p {
  margin: 0 0 0.45rem;
  color: var(--t-ink-2, #4a4a6a);
}

.form-error-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}

.error-link {
  background: transparent;
  border: none;
  padding: 0;
  font: inherit;
  font-size: 0.8rem;
  font-weight: 700;
  color: var(--t-accent, #6b46c1);
  text-decoration: underline;
  cursor: pointer;
}

.form-success {
  text-align: center;
  padding: 1.2rem 0.5rem 0.5rem;
}

.success-icon {
  width: 54px;
  height: 54px;
  margin: 0 auto 0.8rem;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #2ec774;
  color: #ffffff;
  font-size: 1.3rem;
  animation: successPop 0.35s cubic-bezier(0.22, 1, 0.36, 1);
}

@keyframes successPop {
  from {
    transform: scale(0.7);
    opacity: 0;
  }
}

.form-success h4 {
  font-family: var(--t-display, 'Quicksand', sans-serif);
  font-weight: 700;
  color: var(--t-ink, #2d2e5f);
  margin-bottom: 0.4rem;
}

.form-success p {
  font-size: 0.9rem;
  color: var(--t-ink-2, #4a4a6a);
  margin-bottom: 1rem;
}

.form-swap-enter-active,
.form-swap-leave-active {
  transition:
    opacity 0.22s ease,
    transform 0.22s ease;
}

.form-swap-enter-from,
.form-swap-leave-to {
  opacity: 0;
  transform: translateY(8px);
}

@media (max-width: 576px) {
  .contact-form-panel {
    padding: 1.1rem;
  }

  .contact-form-head {
    flex-direction: column;
    align-items: flex-start;
  }
}

html[data-motion='reduced'] .field-input,
html[data-motion='reduced'] .form-swap-enter-active,
html[data-motion='reduced'] .form-swap-leave-active {
  transition-duration: 0.16s;
}

html[data-motion='reduced'] .btn-spinner {
  animation-duration: 1.6s;
}

html[data-motion='reduced'] .success-icon {
  animation: none;
}

.contact-extra {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.75rem;
  margin-top: 1.1rem;
}

.contact-vcard {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  font-size: 0.8rem;
  font-weight: 700;
  color: var(--t-accent, #6b46c1);
  text-decoration: none;
  padding: 0.4rem 0.75rem;
  border-radius: 999px;
  border: 1px solid var(--t-border, rgba(45, 46, 95, 0.16));
  transition:
    border-color 0.2s ease,
    transform 0.2s ease;
}

.contact-vcard:hover {
  border-color: var(--t-accent, #6b46c1);
  transform: translateY(-1px);
}

select.field-input {
  appearance: none;
  background-image: linear-gradient(45deg, transparent 50%, var(--t-muted, #6c757d) 50%),
    linear-gradient(135deg, var(--t-muted, #6c757d) 50%, transparent 50%);
  background-position:
    calc(100% - 16px) 50%,
    calc(100% - 11px) 50%;
  background-size:
    5px 5px,
    5px 5px;
  background-repeat: no-repeat;
  padding-right: 2rem;
}

.time-note-row {
  margin-top: -0.25rem;
}

.time-note {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  margin: 0;
  font-size: 0.76rem;
  color: var(--t-muted, #6c757d);
}

.time-note i {
  color: var(--t-accent, #6b46c1);
}
</style>
