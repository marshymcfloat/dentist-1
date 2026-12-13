import { onBeforeUnmount, onMounted } from 'vue'
import gsap from 'gsap'

const sessionKey = 'morrowline-intro'
const revealRatio = .2
let visited = false

function shouldPlayIntro(reloaded) {
  if (visited) return false
  visited = true
  try {
    if (!reloaded && sessionStorage.getItem(sessionKey)) return false
    sessionStorage.setItem(sessionKey, '1')
  } catch {
    // The in-memory flag still covers route changes when storage is blocked.
  }
  return true
}

function landingTimeline(compact) {
  const photo = compact
    ? { opacity: .55, duration: .95 }
    : { opacity: .55, scale: 1.055, duration: 1.35, ease: 'power2.out' }

  const timeline = gsap.timeline({
    paused: true,
    defaults: { duration: .65, ease: 'power3.out', lazy: false }
  })

  timeline.from('.hero__photo img', photo, 0)
  // Keep the navbar's scroll transform independent of its entrance.
  if (compact) timeline.from('.site-navbar', { opacity: 0 }, .04)
  else timeline.from('.site-navbar__inner > *', { y: -12, opacity: 0, stagger: .06 }, .04)

  return timeline
    .from('.hero__location', { y: 12, opacity: 0 }, .14)
    .from('.hero__line > *', { yPercent: 120, duration: .78, stagger: .09 }, .2)
    .from('.hero__aside .section-copy, .hero__actions .button', {
      opacity: 0,
      ...(compact ? {} : { y: 16 }),
      stagger: .085
    }, .38)
}

export function usePageIntro() {
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
  let context
  let observer
  let frame
  let fallback
  let landing

  function playLanding() {
    clearTimeout(fallback)
    if (landing?.paused()) landing.play()
  }

  function finishLanding() {
    cancelAnimationFrame(frame)
    clearTimeout(fallback)
    // Restore all original styles together instead of recalculating each transform in turn.
    landing?.revert()
    landing = null
    document.removeEventListener('focusin', finishLanding)
  }

  function showFocusedContent(event) {
    const target = event.target.closest('[data-reveal]')
    if (!target) return
    observer.unobserve(target)
    gsap.getTweensOf(target, true).forEach(tween => tween.progress(1))
    target.style.removeProperty('opacity')
  }

  function dispose() {
    finishLanding()
    observer?.disconnect()
    document.removeEventListener('focusin', showFocusedContent)
    context?.revert()
    motion.removeEventListener('change', dispose)
  }

  onMounted(() => {
    // Navigation Timing reports both regular and cache-bypassing refreshes as reloads.
    const reloaded = performance.getEntriesByType('navigation')[0]?.type === 'reload'
    if (!shouldPlayIntro(reloaded) || motion.matches) return

    const page = document.getElementById('app')
    const compact = window.matchMedia('(max-width: 47.99rem)')
    motion.addEventListener('change', dispose, { once: true })
    context = gsap.context(self => {
      if ((reloaded || !window.scrollY) && (!location.hash || location.hash === '#home')) {
        landing = landingTimeline(compact.matches).eventCallback('onComplete', finishLanding)
        // Give the photo and type a chance to settle, with a cap for slow connections.
        frame = requestAnimationFrame(() => {
          fallback = setTimeout(playLanding, 400)
          const photo = page.querySelector('.hero__photo img')
          Promise.allSettled([document.fonts.ready, photo?.decode()]).then(playLanding)
        })
        document.addEventListener('focusin', finishLanding, { once: true })
      }

      if (!('IntersectionObserver' in window)) return

      const blocks = page.querySelectorAll('[data-reveal]')
      // Set only opacity here so the observer measures the final layout.
      gsap.set(blocks, { opacity: 0 })

      self.add('reveal', entries => {
        const targets = []
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          const { target, boundingClientRect, intersectionRatio } = entry
          // A tall panel may never reach the ratio on a short screen.
          if (intersectionRatio < revealRatio && boundingClientRect.height <= window.innerHeight) continue
          observer.unobserve(target)
          if (boundingClientRect.top < 0 || target.contains(document.activeElement)) {
            target.style.removeProperty('opacity')
          } else {
            targets.push(target)
          }
        }
        if (!targets.length) return
        gsap.fromTo(targets, { y: compact.matches ? 14 : 24 }, {
          y: 0,
          opacity: 1,
          duration: compact.matches ? .7 : .8,
          ease: 'power2.out',
          stagger: Math.min(.09, .3 / Math.max(1, targets.length - 1)),
          clearProps: 'opacity,transform'
        })
      })

      observer = new IntersectionObserver(self.reveal, {
        rootMargin: '0px 0px -56px',
        threshold: [0, revealRatio]
      })
      blocks.forEach(block => observer.observe(block))
      document.addEventListener('focusin', showFocusedContent)
    }, page)
  })

  onBeforeUnmount(dispose)
}
