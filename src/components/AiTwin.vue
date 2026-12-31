<template>
  <div class="twin-widget">
    <Transition name="twin-panel">
      <section v-if="open" class="twin-panel" role="dialog" :aria-label="$t('twin.title')" data-lenis-prevent>
        <header class="twin-head">
          <div class="twin-head__avatar"><i class="fas fa-robot" aria-hidden="true"></i></div>
          <div class="twin-head__text">
            <strong>{{ $t('twin.title') }}</strong>
            <span><i class="fas fa-circle twin-online" aria-hidden="true"></i> {{ $t('twin.status') }}</span>
          </div>
          <button type="button" class="twin-close" :aria-label="$t('twin.close')" @click="open = false">
            <i class="fas fa-times" aria-hidden="true"></i>
          </button>
        </header>

        <div ref="scrollEl" class="twin-messages">
          <div v-for="(msg, i) in messages" :key="i" class="twin-msg" :class="'is-' + msg.role">
            <span v-if="msg.role === 'bot'" class="twin-msg__avatar"><i class="fas fa-robot" aria-hidden="true"></i></span>
            <div class="twin-bubble" v-html="msg.html"></div>
          </div>
          <div v-if="typing" class="twin-msg is-bot">
            <span class="twin-msg__avatar"><i class="fas fa-robot" aria-hidden="true"></i></span>
            <div class="twin-bubble twin-typing"><span></span><span></span><span></span></div>
          </div>
        </div>

        <div class="twin-chips">
          <button v-for="chip in chips" :key="chip.key" type="button" class="twin-chip" @click="ask(chip.question)">
            {{ chip.label }}
          </button>
        </div>

        <form class="twin-form" @submit.prevent="ask(input)">
          <input
            v-model="input"
            type="text"
            class="twin-input"
            :placeholder="$t('twin.placeholder')"
            :aria-label="$t('twin.placeholder')"
            maxlength="300"
          />
          <button type="submit" class="twin-send" :aria-label="$t('twin.send')">
            <i class="fas fa-paper-plane" aria-hidden="true"></i>
          </button>
        </form>

        <div class="twin-cta">
          <button type="button" class="twin-cta__btn twin-cta__btn--primary" @click="bookCall">
            <i class="fas fa-calendar-check" aria-hidden="true"></i> {{ $t('growth.bookCall') }}
          </button>
          <a class="twin-cta__btn" :href="localePath('/pdf/NGUYEN-DUC-TUNG.pdf')" target="_blank" rel="noopener" @click="trackEvent('cv_download', { source: 'ai_twin' })">
            {{ $t('growth.downloadCv') }}
          </a>
        </div>
      </section>
    </Transition>

    <button
      type="button"
      class="twin-bubble-btn"
      :aria-label="$t('twin.label')"
      :title="$t('twin.label')"
      @click="toggleOpen"
    >
      <i class="fas" :class="open ? 'fa-times' : 'fa-comments'" aria-hidden="true"></i>
      <span v-if="!open" class="twin-ping" aria-hidden="true"></span>
    </button>
  </div>
</template>

<script setup>
import { ref, nextTick, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { localePath } from '@/composables/useRouting'
import { goToContact } from '@/composables/useContactNav'
import { trackEvent } from '@/composables/useAnalytics'

const { t, locale } = useI18n()
const open = ref(false)
const input = ref('')
const typing = ref(false)
const scrollEl = ref(null)

const answers = {
  en: {
    intro: 'Hi! I’m Tung’s AI twin (a lightweight scripted assistant). Ask me about his experience, skills, availability, projects or how to get in touch.',
    experience:
      'Tung has <strong>7+ years</strong> in web engineering: Solution Architect / Technical Leader at <strong>Mitsui & Co.</strong>, Technical Leader at <strong>FPT Software</strong>, and Senior Developer on a fintech payment gateway at <strong>NEXTTECH</strong> (50k+ daily transactions, 99.8% success rate).',
    skills:
      'Core stack: <strong>PHP · Laravel · MySQL · Redis · Vue.js · JavaScript/TypeScript · AWS</strong> (S3, CloudFront, Route53, Lambda, DynamoDB, SES) · Docker & CI/CD · AI tooling &amp; prompt engineering. He can share a full capabilities matrix and resume.',
    availability:
      'He is <strong>open to senior engineering / architect roles and freelance projects</strong> — remote or hybrid from Ho Chi Minh City (UTC+7), English (TOEIC 804) &amp; Vietnamese. You can pick a date/time for a 15-min call in the contact form.',
    location:
      'Based in <strong>Ho Chi Minh City, Vietnam (UTC+7)</strong>, remote-friendly and open to hybrid/relocation. Languages: Vietnamese (native) and English (TOEIC 804).',
    projects:
      'Highlights: a secure <strong>payment gateway</strong> processing 50,000+ daily transactions with 99.8% success and &lt;200ms API; a <strong>microservice platform</strong> at Mitsui (social network + marketplace + OMS, 10+ vendors); and AI-augmented delivery with custom AI tools and prompt pipelines. See the Craft &amp; Stack sections or /services.',
    ai:
      'Tung uses AI daily — <strong>GitHub Copilot, Cursor and Claude Code</strong> — plus custom AI tools and prompt-optimised pipelines. He keeps architecture and verification human: tests, runtime checks and review decide what ships.',
    contact:
      'Best ways to reach him: use the contact form on this site (pick a topic and a preferred date/time for a call), email <strong>tungnguyenls2008@gmail.com</strong>, or copy his email from the bottom-left dock. He replies within one business day.',
    services:
      'Productized services: <strong>Laravel API builds, Vue 3 interface/design systems, AI integration &amp; workflow automation, and AWS cost/performance reviews</strong>. Fixed scope, clear milestones, documented handover — see the Services page.',
    fallback:
      'Good question! I’m a lightweight assistant, so I know the highlights: 7+ years in PHP/Laravel/Vue/AWS, fintech &amp; enterprise platforms, AI-augmented delivery, open to senior roles &amp; freelance. Try asking about experience, skills, availability or services — or book a 15-min call.',
  },
  vi: {
    intro: 'Xin chào! Tôi là AI twin của Tung (trợ lý kịch bản gọn nhẹ). Hãy hỏi về kinh nghiệm, kỹ năng, lịch rảnh, dự án hoặc cách liên hệ.',
    experience:
      'Tung có <strong>hơn 7 năm</strong> kinh nghiệm web: Solution Architect / Technical Leader tại <strong>Mitsui &amp; Co.</strong>, Technical Leader tại <strong>FPT Software</strong>, và Senior Developer cho cổng thanh toán fintech tại <strong>NEXTTECH</strong> (50.000+ giao dịch/ngày, tỷ lệ thành công 99,8%).',
    skills:
      'Stack chính: <strong>PHP · Laravel · MySQL · Redis · Vue.js · JavaScript/TypeScript · AWS</strong> (S3, CloudFront, Route53, Lambda, DynamoDB, SES) · Docker &amp; CI/CD · công cụ AI &amp; prompt engineering. Có thể xem CV và bảng năng lực đầy đủ.',
    availability:
      'Anh ấy <strong>sẵn sàng cho vị trí senior / architect và dự án freelance</strong> — remote hoặc hybrid từ TP. Hồ Chí Minh (UTC+7), tiếng Anh (TOEIC 804) &amp; tiếng Việt. Bạn có thể chọn ngày/giờ cho buổi trao đổi 15 phút trong form liên hệ.',
    location:
      'Ở <strong>TP. Hồ Chí Minh, Việt Nam (UTC+7)</strong>, làm remote tốt và sẵn sàng hybrid/chuyển chỗ ở. Ngôn ngữ: tiếng Việt (bản ngữ) và tiếng Anh (TOEIC 804).',
    projects:
      'Điểm nổi bật: <strong>cổng thanh toán</strong> 50.000+ giao dịch/ngày, tỷ lệ thành công 99,8%, API &lt;200ms; <strong>nền tảng microservice</strong> tại Mitsui (mạng xã hội + sàn TMĐT + OMS, 10+ vendor); và quy trình phát triển cùng AI với công cụ/prompt tự xây. Xem mục Craft &amp; Stack hoặc /services.',
    ai:
      'Tung dùng AI hằng ngày — <strong>GitHub Copilot, Cursor và Claude Code</strong> — cùng công cụ AI và pipeline tối ưu prompt tự xây. Kiến trúc và kiểm chứng vẫn do con người: test, runtime và review quyết định cái gì được ship.',
    contact:
      'Cách liên hệ tốt nhất: dùng form liên hệ trên site (chọn chủ đề và ngày/giờ mong muốn cho cuộc gọi), email <strong>tungnguyenls2008@gmail.com</strong>, hoặc copy email ở thanh góc dưới bên trái. Phản hồi trong vòng một ngày làm việc.',
    services:
      'Dịch vụ đóng gói: <strong>xây API Laravel, giao diện Vue 3 &amp; design system, tích hợp AI &amp; tự động hoá, đánh giá chi phí/hiệu năng AWS</strong>. Phạm vi rõ ràng, mốc bàn giao rõ ràng, có tài liệu bàn giao — xem trang Dịch vụ.',
    fallback:
      'Câu hỏi hay! Tôi là trợ lý gọn nhẹ nên nắm các ý chính: hơn 7 năm PHP/Laravel/Vue/AWS, nền tảng fintech &amp; doanh nghiệp, phát triển cùng AI, sẵn sàng vị trí cấp cao &amp; freelance. Hãy hỏi về kinh nghiệm, kỹ năng, lịch rảnh hoặc dịch vụ — hoặc đặt lịch gọi 15 phút.',
  },
}

const chips = computed(() => {
  const isEn = locale.value !== 'vi'
  return [
    { key: 'experience', label: isEn ? 'Experience' : 'Kinh nghiệm', question: isEn ? 'What is your experience?' : 'Kinh nghiệm của bạn?' },
    { key: 'skills', label: isEn ? 'Skills & stack' : 'Kỹ năng & stack', question: isEn ? 'What is your tech stack?' : 'Stack kỹ thuật của bạn?' },
    { key: 'availability', label: isEn ? 'Availability' : 'Lịch rảnh', question: isEn ? 'Are you available for hire?' : 'Bạn có sẵn sàng nhận việc không?' },
    { key: 'services', label: isEn ? 'Services' : 'Dịch vụ', question: isEn ? 'What services do you offer?' : 'Bạn cung cấp dịch vụ gì?' },
    { key: 'contact', label: isEn ? 'Contact' : 'Liên hệ', question: isEn ? 'How can I contact you?' : 'Làm sao để liên hệ?' },
  ]
})

const messages = ref([{ role: 'bot', html: answers[locale.value !== 'vi' ? 'en' : 'vi'].intro }])

const scrollBottom = async () => {
  await nextTick()
  if (scrollEl.value) scrollEl.value.scrollTop = scrollEl.value.scrollHeight
}

const answerFor = question => {
  const lang = locale.value === 'vi' ? 'vi' : 'en'
  const bank = answers[lang]
  const q = question.toLowerCase()
  if (/(experien|work|job|company|mitsui|fpt|nexttech|kinh nghiệm|công ty|làm việc)/.test(q)) return bank.experience
  if (/(skill|stack|tech|php|laravel|vue|aws|docker|kỹ năng|công nghệ)/.test(q)) return bank.skills
  if (/(avail|hire|open|freelance|start|date|time|lịch|rảnh|tuyển|nhận việc|freelance)/.test(q)) return bank.availability
  if (/(where|location|remote|city|country|language|english|vietnam|ở đâu|địa điểm|ngôn ngữ)/.test(q)) return bank.location
  if (/(project|payment|fintech|platform|achievement|case|dự án|thành tựu)/.test(q)) return bank.projects
  if (/(ai|copilot|cursor|claude|prompt|llm)/.test(q)) return bank.ai
  if (/(service|consult|audit|price|rate|quote|dịch vụ|báo giá|tư vấn)/.test(q)) return bank.services
  if (/(contact|email|call|book|reach|liên hệ|gọi|đặt lịch)/.test(q)) return bank.contact
  return bank.fallback
}

const ask = question => {
  const text = (question || '').trim()
  if (!text) return
  messages.value.push({ role: 'user', html: escapeHtml(text) })
  input.value = ''
  typing.value = true
  trackEvent('ai_twin_message', { length: text.length })
  scrollBottom()
  setTimeout(() => {
    typing.value = false
    messages.value.push({ role: 'bot', html: answerFor(text) })
    scrollBottom()
  }, 420)
}

const escapeHtml = str =>
  str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

const toggleOpen = () => {
  open.value = !open.value
  if (open.value) {
    trackEvent('ai_twin_open')
    scrollBottom()
  }
}

const bookCall = () => {
  open.value = false
  goToContact('call')
}
</script>

<style scoped>
.twin-widget {
  position: fixed;
  right: 20px;
  bottom: 92px;
  z-index: 1080;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 0.6rem;
}

.twin-bubble-btn {
  position: relative;
  width: 54px;
  height: 54px;
  border-radius: 50%;
  border: 1px solid var(--t-border, rgba(255, 255, 255, 0.25));
  background: linear-gradient(135deg, #6b46c1, #49c2df);
  color: #ffffff;
  font-size: 1.15rem;
  cursor: pointer;
  box-shadow: 0 12px 30px rgba(45, 46, 95, 0.35);
  transition:
    transform 0.22s cubic-bezier(0.22, 1, 0.36, 1),
    box-shadow 0.22s ease;
}

.twin-bubble-btn:hover {
  transform: translateY(-3px) scale(1.03);
}

.twin-bubble-btn:active {
  transform: scale(0.96);
}

.twin-ping {
  position: absolute;
  top: 4px;
  right: 4px;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: #2ec774;
  box-shadow: 0 0 0 3px rgba(46, 199, 116, 0.3);
}

.twin-panel {
  width: min(360px, calc(100vw - 24px));
  max-height: min(76vh, 560px);
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border-radius: calc(var(--t-card-radius, 18px) + 2px);
  border: 1px solid var(--t-border, rgba(45, 46, 95, 0.14));
  background: var(--t-surface, #ffffff);
  color: var(--t-ink, #2d2e5f);
  box-shadow: 0 24px 60px rgba(15, 10, 35, 0.35);
  backdrop-filter: blur(18px);
  -webkit-backdrop-filter: blur(18px);
  font-family: var(--t-body, 'Quicksand', sans-serif);
}

.twin-head {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  padding: 0.8rem 0.9rem;
  background: linear-gradient(135deg, #6b46c1, #49c2df);
  color: #ffffff;
}

.twin-head__avatar {
  width: 34px;
  height: 34px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.2);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 0.9rem;
}

.twin-head__text {
  flex: 1;
  display: flex;
  flex-direction: column;
  line-height: 1.25;
}

.twin-head__text strong {
  font-size: 0.9rem;
}

.twin-head__text span {
  font-size: 0.7rem;
  opacity: 0.9;
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
}

.twin-online {
  color: #7ef2b0;
  font-size: 0.5rem;
}

.twin-close {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  border: none;
  background: rgba(255, 255, 255, 0.16);
  color: #ffffff;
  cursor: pointer;
  font-size: 0.72rem;
}

.twin-messages {
  flex: 1;
  overflow-y: auto;
  padding: 0.85rem;
  display: flex;
  flex-direction: column;
  gap: 0.55rem;
  min-height: 170px;
  background: var(--t-surface-2, rgba(45, 46, 95, 0.03));
}

.twin-msg {
  display: flex;
  gap: 0.4rem;
  align-items: flex-end;
  max-width: 92%;
}

.twin-msg.is-user {
  align-self: flex-end;
  flex-direction: row-reverse;
}

.twin-msg__avatar {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: var(--t-badge-bg, rgba(107, 70, 193, 0.1));
  color: var(--t-accent, #6b46c1);
  font-size: 0.62rem;
}

.twin-bubble {
  padding: 0.55rem 0.7rem;
  border-radius: 14px 14px 14px 4px;
  font-size: 0.83rem;
  line-height: 1.5;
  background: var(--t-surface, #ffffff);
  border: 1px solid var(--t-border, rgba(45, 46, 95, 0.1));
  color: var(--t-ink-2, #4a4a6a);
}

.twin-bubble strong {
  color: var(--t-ink, #2d2e5f);
}

.twin-msg.is-user .twin-bubble {
  background: linear-gradient(135deg, #6b46c1, #49c2df);
  border-color: transparent;
  border-radius: 14px 14px 4px 14px;
  color: #ffffff;
}

.twin-typing {
  display: inline-flex;
  gap: 4px;
  padding: 0.65rem 0.75rem;
}

.twin-typing span {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--t-muted, #6c757d);
  opacity: 0.45;
  animation: twinBounce 1s ease-in-out infinite;
}

.twin-typing span:nth-child(2) { animation-delay: 0.15s; }
.twin-typing span:nth-child(3) { animation-delay: 0.3s; }

@keyframes twinBounce {
  0%, 60%, 100% { transform: translateY(0); opacity: 0.45; }
  30% { transform: translateY(-4px); opacity: 0.9; }
}

.twin-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 0.3rem;
  padding: 0.5rem 0.7rem 0.35rem;
  border-top: 1px solid var(--t-border, rgba(45, 46, 95, 0.08));
}

.twin-chip {
  border: 1px solid var(--t-border, rgba(45, 46, 95, 0.16));
  background: transparent;
  color: var(--t-ink-2, #4a4a6a);
  border-radius: 999px;
  padding: 0.24rem 0.55rem;
  font: inherit;
  font-size: 0.68rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.18s ease;
}

.twin-chip:hover {
  border-color: var(--t-accent, #6b46c1);
  color: var(--t-accent, #6b46c1);
}

.twin-form {
  display: flex;
  gap: 0.4rem;
  padding: 0.45rem 0.7rem 0.5rem;
}

.twin-input {
  flex: 1;
  border: 1px solid var(--t-border, rgba(45, 46, 95, 0.16));
  background: var(--t-surface-2, rgba(45, 46, 95, 0.04));
  color: var(--t-ink, #2d2e5f);
  border-radius: 999px;
  padding: 0.45rem 0.75rem;
  font: inherit;
  font-size: 0.8rem;
  outline: none;
}

.twin-input:focus {
  border-color: var(--t-accent, #6b46c1);
}

.twin-send {
  width: 34px;
  height: 34px;
  flex-shrink: 0;
  border-radius: 50%;
  border: none;
  background: linear-gradient(135deg, #6b46c1, #49c2df);
  color: #fff;
  cursor: pointer;
  font-size: 0.78rem;
}

.twin-cta {
  display: flex;
  gap: 0.4rem;
  padding: 0.5rem 0.7rem 0.65rem;
  border-top: 1px solid var(--t-border, rgba(45, 46, 95, 0.08));
}

.twin-cta__btn {
  flex: 1;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.35rem;
  padding: 0.48rem 0.5rem;
  border-radius: 999px;
  border: 1px solid var(--t-border, rgba(45, 46, 95, 0.16));
  background: transparent;
  color: var(--t-ink, #2d2e5f);
  font: inherit;
  font-size: 0.72rem;
  font-weight: 700;
  text-decoration: none;
  cursor: pointer;
}

.twin-cta__btn--primary {
  background: linear-gradient(135deg, #6b46c1, #49c2df);
  border-color: transparent;
  color: #fff;
}

.twin-panel-enter-active,
.twin-panel-leave-active {
  transition:
    opacity 0.22s ease,
    transform 0.26s cubic-bezier(0.22, 1, 0.36, 1);
}

.twin-panel-enter-from,
.twin-panel-leave-to {
  opacity: 0;
  transform: translateY(14px) scale(0.97);
}

@media (max-width: 576px) {
  .twin-widget {
    right: 12px;
    bottom: 84px;
  }

  .twin-bubble-btn {
    width: 48px;
    height: 48px;
  }
}

@media print {
  .twin-widget {
    display: none !important;
  }
}

html[data-motion='reduced'] .twin-typing span {
  animation: none;
  opacity: 0.7;
}

html[data-motion='reduced'] .twin-panel-enter-active,
html[data-motion='reduced'] .twin-panel-leave-active {
  transition-duration: 0.18s;
}
</style>
