import { localePath } from './useRouting'

const setMeta = (attr, key, content) => {
  if (typeof document === 'undefined') return
  let el = document.head.querySelector(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content || '')
}

const setAlternate = (hreflang, href) => {
  if (typeof document === 'undefined') return
  let el = document.head.querySelector(`link[rel="alternate"][hreflang="${hreflang}"]`)
  if (!el) {
    el = document.createElement('link')
    el.setAttribute('rel', 'alternate')
    el.setAttribute('hreflang', hreflang)
    document.head.appendChild(el)
  }
  el.setAttribute('href', href)
}

const setLink = (rel, href) => {
  if (typeof document === 'undefined') return
  let el = document.head.querySelector(`link[rel="${rel}"]`)
  if (!el) {
    el = document.createElement('link')
    el.setAttribute('rel', rel)
    document.head.appendChild(el)
  }
  el.setAttribute('href', href)
}

export const usePageMeta = ({ title, description, path = '/', image = '/og-image.png', jsonLd = null }) => {
  if (typeof document === 'undefined') return
  const canonicalPath = localePath(path)
  const url = `https://tungnd.tech${canonicalPath}`
  const imageUrl = image.startsWith('http') ? image : `https://tungnd.tech${image}`
  const clean = path.replace(/\/+$/, '') || '/'
  const enUrl = `https://tungnd.tech${clean === '/' ? '/' : clean}`
  const viUrl = `https://tungnd.tech${clean === '/' ? '/vi/' : `/vi${clean}`}`
  document.title = title
  setMeta('name', 'description', description)
  setLink('canonical', url)
  setAlternate('en', enUrl)
  setAlternate('vi', viUrl)
  setAlternate('x-default', enUrl)
  setMeta('property', 'og:title', title)
  setMeta('property', 'og:description', description)
  setMeta('property', 'og:url', url)
  setMeta('property', 'og:image', imageUrl)
  setMeta('name', 'twitter:title', title)
  setMeta('name', 'twitter:description', description)
  setMeta('name', 'twitter:image', imageUrl)

  let script = document.getElementById('page-jsonld')
  if (!script) {
    script = document.createElement('script')
    script.id = 'page-jsonld'
    script.type = 'application/ld+json'
    document.head.appendChild(script)
  }
  if (jsonLd) script.textContent = JSON.stringify(jsonLd)
  else script.remove()
}
