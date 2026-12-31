import { parsePath, localePath } from './useRouting'
import { smoothScrollToElement } from './useSmoothScroll'
import { trackEvent } from './useAnalytics'

export const prefillContactTopic = (topic = 'call', service = '') => {
  window.dispatchEvent(new CustomEvent('contact:prefill', { detail: { topic, service } }))
}

export const goToContact = (topic = 'call', service = '') => {
  trackEvent('book_call_click', { topic, service })
  if (typeof window === 'undefined') return
  const route = parsePath(window.location.pathname).path
  if (route === '/') {
    const el = document.getElementById('contact')
    if (el) {
      if (window.__lenis && window.__lenis.isStopped) window.__lenis.start()
      const header = document.querySelector('.header')
      smoothScrollToElement(el, (header?.offsetHeight || 80) + 110)
      prefillContactTopic(topic, service)
      return
    }
  }
  const query = new URLSearchParams({ topic })
  if (service) query.set('service', service)
  window.location.assign(`${localePath('/')}?${query.toString()}#contact`)
}
