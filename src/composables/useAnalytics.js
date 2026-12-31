import { CONTACT_ENDPOINT } from '@/config'

const ATTR_KEY = 'tungnd_attribution'

export const getAttribution = () => {
  if (typeof window === 'undefined') return {}
  try {
    const raw = window.localStorage.getItem(ATTR_KEY)
    if (raw) return JSON.parse(raw)
  } catch {
    // ignore
  }
  return {}
}

export const captureAttribution = () => {
  if (typeof window === 'undefined') return {}
  const params = new URLSearchParams(window.location.search)
  const fresh = {}
  const keys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'ref']
  keys.forEach(key => {
    const value = params.get(key)
    if (value) fresh[key] = value.slice(0, 120)
  })
  if (Object.keys(fresh).length) {
    try {
      window.localStorage.setItem(ATTR_KEY, JSON.stringify(fresh))
    } catch {
      // ignore
    }
    return fresh
  }
  return getAttribution()
}

export const trackEvent = (event, payload = {}) => {
  if (typeof window === 'undefined') return
  try {
    const body = JSON.stringify({
      kind: 'event',
      event,
      path: window.location.pathname,
      title: document.title,
      lang: document.documentElement.lang || 'en',
      theme: document.documentElement.getAttribute('data-theme') || 'classic',
      ref: getAttribution().ref || '',
      attribution: getAttribution(),
      ...payload,
      ts: new Date().toISOString(),
    })
    fetch(CONTACT_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body,
      keepalive: true,
      mode: 'cors',
    }).catch(() => {})
  } catch {
    // ignore analytics failures
  }
}

let pageviewSent = false
export const initAnalytics = () => {
  if (typeof window === 'undefined' || pageviewSent) return
  pageviewSent = true
  captureAttribution()
  const referrer = document.referrer || ''
  trackEvent('pageview', { referrer: referrer.slice(0, 200) })
}
