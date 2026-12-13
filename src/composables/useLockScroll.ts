import { onBeforeUnmount } from 'vue'
import { setSmoothScrollPaused } from '../utils/smoothScroll.js'

let lockCount = 0
let previousOverflow = ''

export function useLockScroll() {
  let locked = false

  function lockScroll() {
    if (locked) return
    locked = true
    lockCount += 1
    if (lockCount > 1) return

    previousOverflow = document.body.style.overflow
    setSmoothScrollPaused(true)
    document.body.style.overflow = 'hidden'
  }

  function unlockScroll() {
    if (!locked) return
    locked = false
    lockCount -= 1
    if (lockCount > 0) return

    document.body.style.overflow = previousOverflow
    setSmoothScrollPaused(false)
  }

  onBeforeUnmount(unlockScroll)
  return { lockScroll, unlockScroll }
}
