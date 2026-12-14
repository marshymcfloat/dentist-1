import { nextTick, onBeforeUnmount, watch } from 'vue'
import gsap from 'gsap'

// Start each move at the visible position, including partway through a previous move.
export function useSelectionMotion(source, container, selector) {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
  let move
  watch(source, async () => {
    if (reducedMotion.matches) return
    const from = container.value.querySelector(selector).getBoundingClientRect()
    move?.revert()
    if (!from.height) return

    await nextTick()
    const indicator = container.value?.querySelector(selector)
    if (!indicator || reducedMotion.matches) return
    const to = indicator.getBoundingClientRect()
    if (!to.height) return

    move = gsap.from(indicator, {
      x: from.left - to.left,
      y: from.top - to.top,
      scaleY: from.height / to.height,
      transformOrigin: 'top left',
      duration: .32,
      ease: 'power3.out',
      clearProps: 'transform,transformOrigin'
    })
  })
  onBeforeUnmount(() => move?.kill())
}
