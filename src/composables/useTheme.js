import { ref, computed } from 'vue'

export const THEMES = [
  {
    id: 'classic',
    nameKey: 'theme.classic',
    swatches: ['#6b46c1', '#49c2df', '#2ec774', '#f8ac3a'],
  },
  {
    id: 'digital',
    nameKey: 'theme.digital',
    swatches: ['#05080f', '#22d3ee', '#34d399', '#a78bfa'],
  },
  {
    id: 'designer',
    nameKey: 'theme.designer',
    swatches: ['#f5f0e6', '#9a3d2e', '#24473b', '#1e1b18'],
  },
  {
    id: 'sketch',
    nameKey: 'theme.sketch',
    swatches: ['#fbfaf5', '#2b4c7e', '#c0392b', '#1f2a44'],
  },
  {
    id: 'print',
    nameKey: 'theme.print',
    swatches: ['#f4f1ea', '#111111', '#e63924', '#7a7a7a'],
  },
  {
    id: 'sunset',
    nameKey: 'theme.sunset',
    swatches: ['#1b1035', '#ffb86b', '#ff7eb6', '#c084fc'],
  },
]

const VALID_IDS = new Set(THEMES.map(t => t.id))

const readInitialTheme = () => {
  if (typeof window === 'undefined') return 'classic'
  try {
    const saved = window.localStorage.getItem('preferred-theme')
    if (saved && VALID_IDS.has(saved)) return saved
  } catch {
    // localStorage can be unavailable in private mode
  }
  return 'classic'
}

const activeTheme = ref(readInitialTheme())

export const applyTheme = id => {
  const next = VALID_IDS.has(id) ? id : 'classic'
  activeTheme.value = next
  if (typeof document !== 'undefined') {
    document.documentElement.setAttribute('data-theme', next)
    const metaTheme = {
      classic: '#2d2e5f',
      digital: '#05080f',
      designer: '#f5f0e6',
      sketch: '#fbfaf5',
      print: '#f4f1ea',
      sunset: '#1b1035',
    }[next]
    const meta = document.querySelector('meta[name="theme-color"]')
    if (meta && metaTheme) meta.setAttribute('content', metaTheme)
  }
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem('preferred-theme', next)
    } catch {
      // ignore storage errors
    }
  }
}

export const initTheme = () => {
  const id = readInitialTheme()
  activeTheme.value = id
  if (typeof document !== 'undefined') {
    document.documentElement.setAttribute('data-theme', id)
  }
}

export const useTheme = () => {
  const currentTheme = computed(
    () => THEMES.find(theme => theme.id === activeTheme.value) || THEMES[0]
  )

  const changeTheme = id => {
    applyTheme(id)
  }

  const swatchStyle = item => ({
    background: `linear-gradient(135deg, ${item.swatches[0]} 0 25%, ${item.swatches[1]} 25% 50%, ${item.swatches[2]} 50% 75%, ${item.swatches[3]} 75% 100%)`,
  })

  return {
    availableThemes: THEMES,
    activeTheme,
    currentTheme,
    changeTheme,
    swatchStyle,
  }
}
