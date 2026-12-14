<template>
  <div class="comparison__canvas" :style="{ '--split': position + '%' }">
    <img class="comparison__after" :src="item.afterImage" :alt="'After simulation. ' + item.after" loading="lazy" decoding="async" />
    <img class="comparison__before" :src="item.beforeImage" :alt="'Before simulation. ' + item.before" loading="lazy" decoding="async" />
    <div class="comparison__labels" aria-hidden="true">
      <span :style="{ visibility: position === 0 ? 'hidden' : 'visible' }">Before</span>
      <span :style="{ visibility: position === 100 ? 'hidden' : 'visible' }">After</span>
    </div>
    <div class="comparison__divider" aria-hidden="true"></div>
    <button
      v-if="expandable"
      type="button"
      class="comparison__open"
      :aria-label="'Open ' + item.title + ' comparison'"
      aria-haspopup="dialog"
      @click="$emit('open', $event.currentTarget)"
    >
      <span class="comparison__expand"><SiteIcon name="expand" /></span>
    </button>
    <input
      v-model.number="position"
      class="comparison__control"
      type="range"
      min="0"
      max="100"
      :aria-label="item.title + ' before and after comparison'"
      :aria-valuetext="position + ' percent before, ' + (100 - position) + ' percent after'"
      @pointerdown="$emit('interact')"
      @keydown="$emit('interact')"
    />
    <span class="comparison__handle" aria-hidden="true"><SiteIcon name="compare" /></span>
  </div>
</template>

<script setup>
import SiteIcon from './SiteIcon.vue'

defineProps({
  item: { type: Object, required: true },
  expandable: Boolean
})
defineEmits(['open', 'interact'])
const position = defineModel({ type: Number, default: 50 })
</script>

<style scoped>
.comparison__canvas {
  --handle-size: clamp(2.75rem, 4vw, 3.5rem);
  --handle-inset: calc(var(--handle-size) / 2 + .375rem);

  position: relative;
  aspect-ratio: var(--comparison-ratio, 4 / 3);
  overflow: hidden;
  border-radius: clamp(.75rem, 1.6vw, 1.65rem);
  background: var(--brand-deep);
  box-shadow: 0 .65rem 2rem color-mix(in srgb, var(--brand-deep) 16%, transparent);
  isolation: isolate;
}

.comparison__before, .comparison__after, .comparison__control, .comparison__open {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}

.comparison__before, .comparison__after {
  object-fit: cover;
}

.comparison__before {
  clip-path: inset(0 calc(100% - var(--split)) 0 0);
}

.comparison__after {
  z-index: -1;
}

.comparison__labels {
  position: absolute;
  inset: auto 0 0;
  display: flex;
  justify-content: space-between;
  padding: 2rem clamp(.8rem, 2vw, 1.5rem) clamp(.65rem, 1.4vw, 1.1rem);
  background: linear-gradient(to top, color-mix(in srgb, var(--brand-deep) 84%, transparent), transparent);
  color: var(--on-brand);
  font-size: .875rem;
  font-weight: 600;
  pointer-events: none;
}

.comparison__divider {
  position: absolute;
  inset: 0 auto 0 var(--split);
  width: 2px;
  background: var(--on-brand);
  box-shadow: 0 0 0 1px color-mix(in srgb, var(--brand-deep) 45%, transparent);
  pointer-events: none;
  transform: translateX(-50%);
}

.comparison__handle {
  position: absolute;
  top: var(--handle-top, 50%);
  left: clamp(var(--handle-inset), var(--split), calc(100% - var(--handle-inset)));
  display: grid;
  width: var(--handle-size);
  height: var(--handle-size);
  place-items: center;
  border: 1px solid color-mix(in srgb, var(--brand-deep) 32%, transparent);
  border-radius: 50%;
  background: var(--on-brand);
  color: var(--brand-deep);
  box-shadow: 0 0 0 .22rem color-mix(in srgb, var(--brand-deep) 24%, transparent);
  pointer-events: none;
  transform: translate(-50%, -50%);
}

.comparison__control {
  margin: 0;
  opacity: 0;
  cursor: ew-resize;
  touch-action: pan-y;
}

.comparison__open {
  cursor: zoom-in;
}

.comparison__open:focus-visible {
  outline: 3px solid var(--on-brand);
  outline-offset: -5px;
  border-radius: inherit;
}

.comparison__expand {
  position: absolute;
  inset: .75rem .75rem auto auto;
  display: grid;
  place-items: center;
  width: 2.75rem;
  height: 2.75rem;
  background: color-mix(in srgb, var(--brand-deep) 74%, transparent);
  color: var(--on-brand);
  border-radius: 50%;
}

.comparison__open:is(:hover, :focus-visible) .comparison__expand {
  background: var(--brand);
}

/* Keep the expand button reachable even when the divider is at the far right. */
.comparison__open + .comparison__control {
  --center: clamp(var(--handle-inset), var(--split), calc(100% - var(--handle-inset)));
  clip-path: inset(3.5rem calc(100% - var(--center) - 1.5rem) 0 calc(var(--center) - 1.5rem));
}

.comparison__control:focus-visible + .comparison__handle {
  outline: 2px solid var(--on-brand);
  outline-offset: 3px;
  box-shadow: 0 0 0 .45rem var(--brand-deep);
}

@media (min-width: 48rem) {
  .comparison__canvas {
    aspect-ratio: var(--comparison-ratio, 2.065);
  }
}
</style>
