<template>
  <section id="results" class="section results" aria-labelledby="results-title" tabindex="-1">
    <div class="container">
      <header class="section-heading" data-reveal>
        <div>
          <p class="eyebrow">Results · Simulated case</p>
          <h2 id="results-title" class="display">Small changes,<br /><em>side by side.</em></h2>
        </div>
        <p>Drag the handle or use your arrow keys to explore the two sides of this example.</p>
      </header>

      <figure class="comparison" data-reveal>
        <div class="comparison__canvas" :style="{ '--split': position + '%' }">
          <img
            class="comparison__before"
            src="/images/results/whitening-before.jpg"
            alt="Before whitening and edge bonding, with warm ivory teeth and a small notch on one front tooth"
            width="1808"
            height="870"
            loading="lazy"
            decoding="async"
          />
          <img
            class="comparison__after"
            src="/images/results/whitening-after.jpg"
            alt="After simulated treatment, with slightly brighter teeth and a smoother edge on the front tooth"
            width="1808"
            height="870"
            loading="lazy"
            decoding="async"
          />
          <div class="comparison__labels" aria-hidden="true">
            <span>Before</span>
            <span>After</span>
          </div>
          <div class="comparison__divider" aria-hidden="true"></div>
          <input
            v-model.number="position"
            class="comparison__control"
            type="range"
            min="0"
            max="100"
            aria-label="Before and after comparison"
            :aria-valuetext="position + ' percent before, ' + (100 - position) + ' percent after'"
          />
          <span class="comparison__handle" aria-hidden="true"><SiteIcon name="compare" /></span>
        </div>
      </figure>

      <dl class="results__details">
        <div v-for="detail in details" :key="detail.label" data-reveal>
          <dt>
            <SiteIcon :name="detail.icon" class="results__detail-icon" />
            {{ detail.label }}
          </dt>
          <dd>{{ detail.value }}</dd>
        </div>
      </dl>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import { formatFee } from '../../dentalContent.js'
import SiteIcon from '../SiteIcon.vue'

const position = ref(50)
const details = [
  { label: 'Treatment', icon: 'tooth-repair', value: 'Whitening and edge bonding' },
  { label: 'Appointments', icon: 'calendar-check', value: 'Two visits over six weeks' },
  { label: 'Fee', icon: 'receipt', value: formatFee(920) },
  { label: 'Clinician', icon: 'stethoscope', value: 'Dr. Nina Moreno' }
]
</script>

<style scoped>
.results__details {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1.3rem 1rem;
  max-width: 72rem;
  margin-block-start: clamp(1.75rem, 3.5vw, 3.5rem);
  margin-inline: auto;
  text-align: center;
}

.results__details > div {
  display: grid;
  align-content: start;
  gap: .5rem;
  padding-block-start: 1rem;
  border-block-start: 1px solid var(--edge);
}

.results__details dt {
  display: grid;
  justify-items: center;
  gap: .5rem;
  color: var(--muted);
  font-size: .875rem;
}

.results__detail-icon {
  width: 1.65rem;
  height: 1.65rem;
  color: var(--accent);
}

.results__details dd {
  font-size: clamp(1rem, 1.4vw, 1.25rem);
  font-weight: 600;
  letter-spacing: -.025em;
  line-height: 1.3;
  text-wrap: balance;
}

.comparison__canvas {
  --handle-size: clamp(2.75rem, 4vw, 3.5rem);
  --handle-inset: calc(var(--handle-size) / 2 + .375rem);

  position: relative;
  aspect-ratio: 4 / 3;
  overflow: hidden;
  border-radius: clamp(.75rem, 1.6vw, 1.65rem);
  background: var(--brand-deep);
  box-shadow: 0 .65rem 2rem color-mix(in srgb, var(--brand-deep) 16%, transparent);
  isolation: isolate;
}

.comparison__before, .comparison__after, .comparison__control {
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
  top: 50%;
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

.comparison__control:focus-visible + .comparison__handle {
  outline: 2px solid var(--on-brand);
  outline-offset: 3px;
  box-shadow: 0 0 0 .45rem var(--brand-deep);
}

@media (min-width: 48rem) {
  .results__details {
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 1.5rem;
  }

  .comparison__canvas {
    aspect-ratio: 2.065;
  }
}
</style>
