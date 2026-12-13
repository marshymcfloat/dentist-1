import Lenis from 'lenis'

let lenis
let animationFrame

export function initSmoothScroll() {
  if (lenis || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

  lenis = new Lenis({
    stopInertiaOnNavigate: true,
    lerp: 0.11,
    smoothWheel: true,
    syncTouch: false
  })

  const animate = (time) => {
    lenis?.raf(time)
    animationFrame = requestAnimationFrame(animate)
  }

  animationFrame = requestAnimationFrame(animate)
}

export function setSmoothScrollPaused(isPaused) {
  if (isPaused) lenis?.stop()
  else lenis?.start()
}

export function scrollToPageTop({ smooth = false } = {}) {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  if (!lenis) {
    window.scrollTo({ top: 0, left: 0, behavior: smooth && !reduceMotion ? 'smooth' : 'auto' })
    return
  }

  // Stop first to discard any wheel momentum carried over from the previous route.
  lenis.stop()

  if (smooth && !reduceMotion) {
    lenis.start()
    lenis.scrollTo(0, { duration: 0.7, force: true })
    return
  }

  lenis.scrollTo(0, { immediate: true, force: true })
  window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
  lenis.start()
}

export function destroySmoothScroll() {
  cancelAnimationFrame(animationFrame)
  lenis?.destroy()
  lenis = undefined
  animationFrame = undefined
}
