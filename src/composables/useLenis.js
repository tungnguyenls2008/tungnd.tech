// Inertial smooth scrolling via vendored Lenis (MIT, 1.3.32).
// Runs for everyone; under prefers-reduced-motion it uses a snappier lerp
// (short, gentle glide) so the page still feels smooth rather than abrupt.

let lenisInstance = null
let rafId = null

export const getLenis = () => lenisInstance

export const initSmoothScroll = () => {
  if (typeof window === 'undefined' || lenisInstance) return lenisInstance
  const LenisCtor = typeof globalThis !== 'undefined' ? globalThis.Lenis : null
  if (!LenisCtor) {
    console.log('[ui-design] motion mode: CSS fallback · lenis not loaded')
    return null
  }
  const prefersReduced =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  lenisInstance = new LenisCtor({
    lerp: prefersReduced ? 0.16 : 0.09,
    wheelMultiplier: 1,
    touchMultiplier: 1.4,
    smoothWheel: true,
    syncTouch: false,
  })

  const raf = time => {
    if (lenisInstance) lenisInstance.raf(time)
    rafId = requestAnimationFrame(raf)
  }
  rafId = requestAnimationFrame(raf)

  window.__lenis = lenisInstance
  console.log(
    `[ui-design] motion mode: ${prefersReduced ? 'reduced (gentle smooth scroll)' : 'full'} · lenis smooth scroll`
  )
  return lenisInstance
}

export const destroySmoothScroll = () => {
  if (rafId) cancelAnimationFrame(rafId)
  rafId = null
  if (lenisInstance) {
    try {
      lenisInstance.destroy()
    } catch {
      // ignore
    }
  }
  lenisInstance = null
  if (typeof window !== 'undefined') delete window.__lenis
}
