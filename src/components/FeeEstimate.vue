<template>
  <div class="fees__receipt on-brand" :style="{ '--coverage': insurance + '%' }">
    <p id="estimate-label" class="fees__receipt-label">Estimated patient share</p>
    <output aria-labelledby="estimate-label" class="fees__total" aria-live="polite">
      <span ref="amount">{{ priceRange(estimate) }}</span>
    </output>
    <p class="fees__fine-print fees__description">
      <span ref="description">{{ priceRange(treatment.fee) }} typical fee for {{ treatment.title.toLowerCase() }}</span>
    </p>

    <div class="fees__split" aria-hidden="true">
      <div class="fees__bar"></div>
      <div><span>Insurance {{ insurance }}%</span><span>You {{ 100 - insurance }}%</span></div>
    </div>

    <div class="fees__coverage">
      <label for="insurance-rate">Insurance covers</label>
      <span>{{ insurance }}%</span>
      <input id="insurance-rate" v-model.number="insurance" type="range" min="0" max="100" step="5" :aria-valuetext="insurance + '%'" />
    </div>

    <div class="fees__membership">
      <div>
        <p id="membership-label">Morrowline membership</p>
        <p class="fees__fine-print">{{ practice.memberDiscount }}% off treatment fees</p>
      </div>
      <button
        type="button"
        role="switch"
        :aria-checked="member"
        aria-labelledby="membership-label"
        class="fees__switch"
        @click="member = !member"
      >
        <span ref="switchTrack" class="fees__switch-track" aria-hidden="true">
          <span class="fees__switch-thumb"></span>
        </span>
      </button>
    </div>
    <p class="fees__fine-print">Illustrative prices. Your treatment plan includes a written quote.</p>
  </div>
</template>

<script setup>
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import gsap from 'gsap'
import { practice, treatments, priceRange } from '../dentalContent.js'
import { insurance, member } from '../feeSettings.js'
import { useSelectionMotion } from '../composables/useSelectionMotion.js'

const props = defineProps({ treatment: { type: Object, required: true } })
const amount = ref(null)
const description = ref(null)
const switchTrack = ref(null)
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
let reveal

const estimate = computed(() => {
  // Multiply whole percentages before dividing so half-dollar estimates round consistently.
  const patientPercent = 100 - insurance.value
  const feePercent = member.value ? 100 - practice.memberDiscount : 100
  return props.treatment.fee.map(value => Math.round(value * feePercent * patientPercent / 10_000))
})

useSelectionMotion(member, switchTrack, '.fees__switch-thumb')

watch([() => props.treatment, member], ([treatment], [previous]) => {
  reveal?.revert()
  if (reducedMotion.matches) return

  const changedTreatment = treatment !== previous
  const direction = treatments.indexOf(treatment) < treatments.indexOf(previous) ? -1 : 1
  reveal = gsap.from(changedTreatment ? [amount.value, description.value] : amount.value, {
    yPercent: 36 * direction,
    opacity: 0,
    duration: .32,
    stagger: .045,
    ease: 'power3.out',
    clearProps: 'transform,opacity'
  })
}, { flush: 'post' })

watch(insurance, () => reveal?.progress(1))
onBeforeUnmount(() => reveal?.kill())
</script>

<style scoped>
.fees__receipt {
  --receipt-rule: color-mix(in srgb, var(--on-brand) 34%, transparent);
  --receipt-track: var(--brand-deep);
  --coverage-fill: linear-gradient(90deg, var(--brand-accent) var(--coverage), var(--receipt-track) var(--coverage));

  min-width: 0;
  container-type: inline-size;
  padding: clamp(1rem, 2.65vw, 2.25rem);
  border-radius: .85rem;
  background: var(--brand);
}

.fees__receipt-label {
  color: var(--on-brand-muted);
  font-size: .875rem;
  font-weight: 600;
}

.fees__total {
  display: block;
  margin-block: .5rem;
  font-size: clamp(1.75rem, 11.6cqi, 4.5rem);
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  letter-spacing: -.05em;
  line-height: 1.03;
}

.fees__total, .fees__description {
  contain: layout paint;
}

.fees__total span, .fees__description span {
  display: block;
  will-change: transform, opacity;
}

.fees__description {
  min-height: 2lh;
}

@container (min-width: 24rem) {
  .fees__description {
    min-height: 1lh;
  }
}

.fees__fine-print, .fees__split {
  color: var(--on-brand-muted);
  font-size: .875rem;
}

.fees__split {
  margin-block: 1.4rem 1.1rem;
}

.fees__bar {
  height: .5rem;
  border: 1px solid var(--brand-accent);
  border-radius: 1rem;
  background: var(--coverage-fill);
}

.fees__split > div:last-child, .fees__membership {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: .75rem;
}

.fees__split > div:last-child {
  margin-block-start: .45rem;
}

.fees__split > div:last-child span:last-child, .fees__coverage > span {
  color: var(--on-brand);
  font-weight: 600;
}

.fees__coverage {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  font-size: .875rem;
  font-variant-numeric: tabular-nums;
}

.fees__coverage input {
  --track-height: .375rem;
  --thumb-size: 1.125rem;

  width: 100%;
  height: 2.75rem;
  grid-column: 1 / -1;
  appearance: none;
  background: transparent;
}

.fees__coverage input::-webkit-slider-runnable-track {
  height: var(--track-height);
  border-radius: 1rem;
  background: var(--coverage-fill);
  box-shadow: inset 0 0 0 1px var(--brand-accent);
}

.fees__coverage input::-moz-range-track {
  height: var(--track-height);
  border-radius: 1rem;
  background: var(--coverage-fill);
  box-shadow: inset 0 0 0 1px var(--brand-accent);
}

.fees__coverage input::-webkit-slider-thumb {
  width: var(--thumb-size);
  height: var(--thumb-size);
  margin-block-start: calc((var(--track-height) - var(--thumb-size)) / 2);
  appearance: none;
  border: 2px solid var(--brand-deep);
  border-radius: 50%;
  background: var(--on-brand);
}

.fees__coverage input::-moz-range-thumb {
  box-sizing: border-box;
  width: var(--thumb-size);
  height: var(--thumb-size);
  border: 2px solid var(--brand-deep);
  border-radius: 50%;
  background: var(--on-brand);
}

.fees__membership {
  margin-block: .35rem .85rem;
  padding-block: .65rem;
  border-block: 1px solid var(--receipt-rule);
}

.fees__membership p:first-child {
  font-weight: 600;
}

.fees__switch {
  display: grid;
  min-width: 3rem;
  height: 2.75rem;
  flex: none;
  align-items: center;
}

.fees__switch-track {
  display: flex;
  width: 3rem;
  height: 1.6rem;
  align-items: center;
  padding: .22rem;
  border: 1px solid var(--brand-accent);
  border-radius: 3rem;
  background: var(--receipt-track);
}

.fees__switch-thumb {
  width: 1.15rem;
  height: 1.15rem;
  border-radius: 50%;
  background: var(--on-brand);
}

.fees__switch[aria-checked="true"] .fees__switch-track {
  justify-content: end;
  background: var(--brand-accent);
}

.fees__switch[aria-checked="true"] .fees__switch-thumb {
  background: var(--brand-deep);
}
</style>
