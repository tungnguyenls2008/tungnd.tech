<template>
  <div class="share-buttons" role="group" :aria-label="$t('share.label')">
    <span class="share-label">{{ $t('share.label') }}</span>
    <button type="button" class="share-btn" :title="$t('share.linkedin')" :aria-label="$t('share.linkedin')" @click="share('linkedin')">
      <i class="fab fa-linkedin-in" aria-hidden="true"></i>
    </button>
    <button type="button" class="share-btn" :title="$t('share.x')" :aria-label="$t('share.x')" @click="share('x')">
      <i class="fab fa-x-twitter" aria-hidden="true"></i>
    </button>
    <button type="button" class="share-btn" :title="$t('share.facebook')" :aria-label="$t('share.facebook')" @click="share('facebook')">
      <i class="fab fa-facebook-f" aria-hidden="true"></i>
    </button>
    <button type="button" class="share-btn" :title="$t('share.email')" :aria-label="$t('share.email')" @click="share('email')">
      <i class="fas fa-envelope" aria-hidden="true"></i>
    </button>
    <button type="button" class="share-btn" :title="$t('share.copy')" :aria-label="$t('share.copy')" @click="share('copy')">
      <i class="fas" :class="copied ? 'fa-check' : 'fa-link'" aria-hidden="true"></i>
    </button>
    <button v-if="canNativeShare" type="button" class="share-btn" :title="$t('share.more')" :aria-label="$t('share.more')" @click="share('native')">
      <i class="fas fa-share-nodes" aria-hidden="true"></i>
    </button>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { trackEvent } from '@/composables/useAnalytics'

const props = defineProps({
  title: { type: String, default: '' },
  url: { type: String, default: '' },
})

const copied = ref(false)
const canNativeShare = ref(false)

onMounted(() => {
  canNativeShare.value = typeof navigator !== 'undefined' && typeof navigator.share === 'function'
})

const getUrl = () => props.url || (typeof window !== 'undefined' ? window.location.href : 'https://tungnd.tech')
const getTitle = () => props.title || (typeof document !== 'undefined' ? document.title : 'Tung Nguyen — tungnd.tech')

const share = async network => {
  const url = getUrl()
  const title = getTitle()
  trackEvent('share', { network })
  try {
    if (network === 'linkedin') {
      window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`, '_blank', 'noopener,width=640,height=560')
    } else if (network === 'x') {
      window.open(`https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`, '_blank', 'noopener,width=600,height=480')
    } else if (network === 'facebook') {
      window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`, '_blank', 'noopener,width=640,height=560')
    } else if (network === 'email') {
      window.location.href = `mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(url)}`
    } else if (network === 'copy') {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(url)
      } else {
        const area = document.createElement('textarea')
        area.value = url
        area.style.position = 'fixed'
        area.style.opacity = '0'
        document.body.appendChild(area)
        area.select()
        try { document.execCommand('copy') } catch {}
        document.body.removeChild(area)
      }
      copied.value = true
      setTimeout(() => { copied.value = false }, 2000)
    } else if (network === 'native' && navigator.share) {
      await navigator.share({ title, url })
    }
  } catch {
    // ignore user cancel / popup block
  }
}
</script>

<style scoped>
.share-buttons {
  display: inline-flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.4rem;
}

.share-label {
  font-size: 0.74rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--t-muted, #6c757d);
  margin-right: 0.2rem;
}

.share-btn {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: 1px solid var(--t-border, rgba(45, 46, 95, 0.16));
  background: var(--t-surface, rgba(255, 255, 255, 0.9));
  color: var(--t-ink-2, #4a4a6a);
  font-size: 0.78rem;
  cursor: pointer;
  transition:
    background 0.2s ease,
    color 0.2s ease,
    border-color 0.2s ease,
    transform 0.2s ease;
}

.share-btn:hover {
  background: var(--t-accent, #6b46c1);
  border-color: var(--t-accent, #6b46c1);
  color: var(--t-on-accent, #ffffff);
  transform: translateY(-2px);
}

.share-btn:active {
  transform: scale(0.94);
}
</style>
