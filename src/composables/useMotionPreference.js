import { ref, computed } from 'vue'

const STORAGE_KEY = 'preferred-motion'

const readStored = () => {
  if (typeof window === 'undefined') return null
  try {
    const value = window.localStorage.getItem(STORAGE_KEY)
    if (value === 'full' || value === 'reduce') return value
  } catch {
    // ignore storage errors
  }
  return null
}

const storedMode = ref(readStored())
const systemReduced = ref(false)

if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
  const media = window.matchMedia('(prefers-reduced-motion: reduce)')
  systemReduced.value = media.matches
  const onChange = event => {
    systemReduced.value = event.matches
    applyMotionPreference()
  }
  if (typeof media.addEventListener === 'function') {
    media.addEventListener('change', onChange)
  } else if (typeof media.addListener === 'function') {
    media.addListener(onChange)
  }
}

export const effectiveReduced = computed(() =>
  storedMode.value ? storedMode.value === 'reduce' : systemReduced.value
)

export const isMotionReduced = () => effectiveReduced.value

export const applyMotionPreference = () => {
  if (typeof document === 'undefined') return
  document.documentElement.setAttribute('data-motion', effectiveReduced.value ? 'reduced' : 'full')
}

export const initMotionPreference = () => {
  applyMotionPreference()
}

export const useMotionPreference = () => {
  const setMotion = mode => {
    if (mode !== 'full' && mode !== 'reduce') return
    storedMode.value = mode
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.setItem(STORAGE_KEY, mode)
      } catch {
        // ignore
      }
    }
    applyMotionPreference()
  }

  const toggleMotion = () => {
    setMotion(effectiveReduced.value ? 'full' : 'reduce')
  }

  return { effectiveReduced, storedMode, setMotion, toggleMotion, applyMotionPreference }
}
