import { nextTick, onBeforeUnmount, ref } from 'vue'
import gsap from 'gsap'
import { useLockScroll } from './useLockScroll.ts'

export function useLightbox(onDismiss) {
  const { lockScroll, unlockScroll } = useLockScroll()
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
  const dialog = ref(null)
  const panel = ref(null)
  const content = ref(null)
  let trigger
  let motion
  let swap
  let closing = false
  let exitFrame

  function playEntrance() {
    gsap.ticker.remove(playEntrance)
    motion.play()
  }

  async function open(source) {
    if (dialog.value.open) return
    trigger = source
    await nextTick()
    if (!dialog.value || dialog.value.open) return
    lockScroll()
    dialog.value.showModal()
    dialog.value.scrollTop = 0
    if (reduced.matches) return
    motion = gsap.timeline({ paused: true })
      .fromTo(dialog.value, { opacity: 0 }, { opacity: 1, duration: .19, clearProps: 'opacity' })
      .fromTo(panel.value, { y: 14, scale: .985 }, {
        y: 0, scale: 1, duration: .28, ease: 'power3.out', clearProps: 'transform'
      }, 0)
    // Native dialog focus and layout can take a frame on phones. Start the clock after that work.
    gsap.ticker.add(playEntrance)
  }

  function close(afterClose) {
    if (closing || !dialog.value.open) return
    closing = true
    gsap.ticker.remove(playEntrance)
    motion?.kill()
    swap?.kill()
    onDismiss?.()
    function finish() {
      dialog.value.close()
      unlockScroll()
      gsap.set([dialog.value, panel.value, content.value], { clearProps: 'opacity,transform' })
      closing = false
      trigger?.focus({ preventScroll: true })
      afterClose?.()
    }
    if (reduced.matches) return finish()
    // Paint the final transparent frame before closing the dialog and restoring page focus.
    motion = gsap.timeline({ onComplete: () => { exitFrame = requestAnimationFrame(finish) } })
      .to(dialog.value, { opacity: 0, duration: .19, ease: 'power2.in' })
      .to(panel.value, { y: 10, duration: .19, ease: 'power2.in' }, 0)
  }

  function animateChange(step) {
    swap?.revert()
    if (reduced.matches) return
    swap = gsap.fromTo(content.value, { opacity: .35, x: 10 * step }, {
      opacity: 1, x: 0, duration: .27, ease: 'power2.out', clearProps: 'opacity,transform'
    })
  }

  onBeforeUnmount(() => {
    gsap.ticker.remove(playEntrance)
    cancelAnimationFrame(exitFrame)
    motion?.kill()
    swap?.kill()
    onDismiss?.()
    dialog.value?.close()
  })

  return { dialog, panel, content, open, close, animateChange, isClosing: () => closing, reduced }
}
