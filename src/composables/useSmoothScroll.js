// rAF-based smooth scrolling that works even when the OS has
// "reduce motion" enabled (which disables native CSS smooth scrolling).

const easeInOutCubic = t => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)

let activeAnimation = 0

export const smoothScrollTo = (targetY, duration) => {
  if (typeof window === 'undefined') return

  const startY = window.scrollY || window.pageYOffset
  const maxY = Math.max(0, document.documentElement.scrollHeight - window.innerHeight)
  const destination = Math.min(Math.max(targetY, 0), maxY)
  const distance = destination - startY

  if (Math.abs(distance) < 2) {
    window.scrollTo({ top: destination, behavior: 'instant' })
    return
  }

  // Scale duration with distance so short hops feel snappy and long ones stay smooth
  const computedDuration =
    duration ?? Math.min(1100, Math.max(450, Math.abs(distance) * 0.5))

  // Prefer the inertial Lenis instance when it is running so anchor jumps share
  // the same smooth feel as wheel scrolling.
  const lenis = typeof window !== 'undefined' ? window.__lenis : null
  if (lenis && typeof lenis.scrollTo === 'function') {
    activeAnimation++
    lenis.scrollTo(destination, {
      duration: Math.min(1.2, Math.max(0.45, computedDuration / 1000)),
      easing: easeInOutCubic,
      force: true,
    })
    return
  }

  const animationId = ++activeAnimation
  let startTime = null

  const step = now => {
    if (animationId !== activeAnimation) return // a newer scroll superseded this one
    if (startTime === null) startTime = now
    const elapsed = now - startTime
    const progress = Math.min(elapsed / computedDuration, 1)
    const y = startY + distance * easeInOutCubic(progress)
    window.scrollTo({ top: y, behavior: 'instant' })
    if (progress < 1) {
      requestAnimationFrame(step)
    }
  }

  requestAnimationFrame(step)
}

export const smoothScrollToElement = (element, offset = 0) => {
  if (typeof window === 'undefined' || !element) return
  const top = element.getBoundingClientRect().top + window.scrollY - offset
  smoothScrollTo(top)
}

export const useSmoothScroll = () => ({ smoothScrollTo, smoothScrollToElement })
