import { ref } from 'vue'

export const parsePath = pathname => {
  const p = (pathname || '/').replace(/\/+$/, '') || '/'
  if (p === '/vi') return { path: '/', locale: 'vi' }
  if (p.startsWith('/vi/')) return { path: p.slice(3) || '/', locale: 'vi' }
  return { path: p, locale: 'en' }
}

export const initialLocale = () => {
  if (typeof window === 'undefined') return 'en'
  const fromPath = parsePath(window.location.pathname).locale
  if (fromPath === 'vi') return 'vi'
  try {
    const saved = window.localStorage.getItem('preferred-language')
    if (saved === 'vi' || saved === 'en') return saved
  } catch {
    // ignore
  }
  return 'en'
}

export const currentRoute = ref(
  typeof window !== 'undefined' ? parsePath(window.location.pathname).path : '/'
)

export const syncRoute = () => {
  if (typeof window !== 'undefined') {
    currentRoute.value = parsePath(window.location.pathname).path
  }
}

export const localePath = path => {
  const raw = path.startsWith('/') ? path : `/${path}`
  const [beforeHash, ...rest] = raw.split('#')
  const hash = rest.length ? `#${rest.join('#')}` : ''
  const norm = beforeHash.replace(/\/+$/, '') || '/'
  const isVi = typeof document !== 'undefined' && document.documentElement.lang === 'vi'
  if (!isVi) return (norm === '/' ? '/' : norm) + hash
  if (norm === '/') return `/vi/${hash}`
  return `/vi${norm}${hash}`
}

export const switchLocalePath = code => {
  if (typeof window === 'undefined') return
  const { path, locale } = parsePath(window.location.pathname)
  let target
  if (code === 'vi') {
    target = locale === 'vi' ? window.location.pathname : `/vi${path === '/' ? '/' : path}`
  } else {
    target = locale === 'vi' ? (path === '/' ? '/' : path) : window.location.pathname
  }
  window.location.assign(target + window.location.search + window.location.hash)
}
