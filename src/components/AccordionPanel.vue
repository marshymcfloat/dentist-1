<template>
  <Transition :css="false" @enter="open" @leave="close" @after-enter="$emit('opened')">
    <div v-show="expanded" v-bind="$attrs" class="accordion-panel" :inert="!expanded">
      <div class="accordion-panel__content"><slot /></div>
    </div>
  </Transition>
</template>

<script setup>
import { onBeforeUnmount } from 'vue'
import gsap from 'gsap'

defineOptions({ inheritAttrs: false })
defineProps({ expanded: Boolean })
defineEmits(['opened'])

const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
let tween

function resize(el, expanding, done) {
  tween?.kill()
  function finish() {
    el.style.removeProperty('height')
    done()
  }
  if (reduced.matches) return finish()

  // A direction change starts at the last painted height, even midway through closing.
  const height = el.style.height ? parseFloat(el.style.height) : expanding ? 0 : el.offsetHeight
  tween = gsap.fromTo(el, { height }, {
    height: expanding ? el.firstElementChild.offsetHeight : 0,
    duration: .28,
    ease: 'power2.out',
    onComplete: finish
  })
}

function open(el, done) { resize(el, true, done) }
function close(el, done) { resize(el, false, done) }

onBeforeUnmount(() => tween?.kill())
</script>

<style scoped>
.accordion-panel {
  overflow: hidden;
}

.accordion-panel__content {
  display: flow-root;
}
</style>
