<template>
  <section id="fees" class="section fees" aria-labelledby="fees-title" tabindex="-1">
    <div class="container">
      <header class="section-heading" data-reveal>
        <div>
          <p class="eyebrow">Fees & insurance</p>
          <h2 id="fees-title" class="display">Make room<br /><em>in your budget.</em></h2>
        </div>
        <p>Choose a treatment and set the percentage your insurance would cover. Adjust your coverage or membership to see how your share changes.</p>
      </header>

      <div class="fees__estimator" data-reveal>
        <FormSelect
          id="fee-treatment-picker"
          v-model="selectedId"
          class="fees__picker"
          label="Choose a treatment"
          :options="treatmentOptions"
        />

        <fieldset ref="choices" class="fees__choices">
          <legend>Choose a treatment</legend>
          <label
            v-for="treatment in treatments"
            :key="treatment.id"
            class="fees__choice"
            :class="{ 'fees__choice--selected': selectedId === treatment.id }"
          >
            <input v-model="selectedId" type="radio" name="estimate-treatment" class="sr-only" :value="treatment.id" />
            <span v-if="selectedId === treatment.id" class="fees__highlight" aria-hidden="true"></span>
            <span>{{ treatment.title }}</span>
            <span>{{ priceRange(treatment.fee) }}</span>
          </label>
        </fieldset>

        <div class="fees__receipt on-brand" :style="{ '--coverage': insurance + '%' }">
          <p id="estimate-label" class="fees__receipt-label">Estimated patient share</p>
          <output aria-labelledby="estimate-label" class="fees__total" aria-live="polite">
            <span ref="amount">{{ priceRange(estimate) }}</span>
          </output>
          <p class="fees__fine-print fees__description">
            <span ref="description">{{ priceRange(selected.fee) }} typical fee for {{ selected.title.toLowerCase() }}</span>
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
              <p class="fees__fine-print">{{ practice.memberDiscount }}% off sample treatment fees</p>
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
      </div>

      <ul class="fees__notes">
        <li v-for="note in notes" :key="note.title" data-reveal>
          <span class="fees__note-icon" aria-hidden="true"><SiteIcon :name="note.icon" /></span>
          <div><h3>{{ note.title }}</h3><p>{{ note.copy }}</p></div>
        </li>
      </ul>
    </div>
  </section>
</template>

<script setup>
import { computed, nextTick, onBeforeUnmount, ref, watch } from 'vue'
import gsap from 'gsap'
import { formatFee, practice, treatments } from '../../dentalContent.js'
import SiteIcon from '../SiteIcon.vue'
import FormSelect from '../forms/FormSelect.vue'

const treatmentOptions = treatments.map(({ id, title, icon, fee }) => ({
  value: id, label: title, icon, detail: priceRange(fee)
}))
const selectedId = ref('fillings')
const insurance = ref(60)
const member = ref(false)
const selected = computed(() => treatments.find(({ id }) => id === selectedId.value))
const choices = ref(null)
const amount = ref(null)
const description = ref(null)
const switchTrack = ref(null)
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
let reveal

const estimate = computed(() => {
  const patientShare = 1 - insurance.value / 100
  const discount = member.value ? 1 - practice.memberDiscount / 100 : 1
  return selected.value.fee.map((value) => Math.round(value * discount * patientShare))
})

function priceRange([low, high]) {
  if (low === high) return formatFee(low)
  return formatFee(low) + ' – ' + formatFee(high)
}

// Start each move at the visible position, including partway through a previous move.
function followSelection(source, container, selector) {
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

followSelection(selectedId, choices, '.fees__highlight')
followSelection(member, switchTrack, '.fees__switch-thumb')

watch([selected, member], ([treatment], [previous]) => {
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

const notes = [
  { icon: 'shield', title: 'Help with coverage', copy: 'Have your plan details handy and we’ll walk through the questions to ask your insurer.' },
  { icon: 'wallet', title: 'A practice membership', copy: 'A monthly option for routine visits and a discount on treatment if you pay out of pocket.' },
  { icon: 'calendar', title: 'Flexible payment timing', copy: 'Ask about splitting larger treatment fees across appointments.' }
]
</script>

<style scoped>
.fees {
  padding-block-start: calc(var(--section-gap) + clamp(.3rem, 1.95vw, 2.3rem));
}

.fees .section-heading {
  grid-template-columns: minmax(0, 1fr);
  justify-items: center;
  text-align: center;
}

.fees .section-heading p {
  justify-content: center;
  max-width: 42ch;
}

.fees__estimator {
  display: grid;
  gap: .65rem;
  padding: clamp(.55rem, 1.45vw, 1rem);
  border: 1px solid var(--edge);
  border-radius: clamp(.9rem, 1.6vw, 1.6rem);
  background: var(--paper);
  box-shadow: 0 .75rem 2rem color-mix(in srgb, var(--brand-deep) 7%, transparent);
}

.fees__picker {
  margin: .5rem .5rem .25rem;
}

.fees__choices {
  display: none;
  isolation: isolate;
  min-width: 0;
  align-content: start;
  gap: .325rem;
  padding: .65rem .75rem .75rem;
}

.fees__choices legend {
  margin-block-end: .65rem;
  font-size: .9375rem;
  font-weight: 600;
}

.fees__choice {
  position: relative;
  display: flex;
  min-height: 2.875rem;
  align-items: center;
  justify-content: space-between;
  gap: .35rem .8rem;
  padding: .55rem .85rem;
  border: 1px solid transparent;
  border-radius: .5rem;
  font-size: clamp(1rem, 1.25vw, 1.25rem);
  letter-spacing: -.025em;
  line-height: 1.3;
  cursor: pointer;
}

.fees__choice:has(input:focus-visible) {
  outline: 2px solid var(--focus-ring);
  outline-offset: 2px;
}

.fees__choice:not(.fees__choice--selected):hover {
  border-color: var(--edge);
}

.fees__choice--selected {
  color: var(--accent);
  font-weight: 600;
}

.fees__highlight {
  position: absolute;
  z-index: -1;
  inset: -1px;
  border-radius: inherit;
  background: var(--soft);
  box-shadow: inset 3px 0 0 var(--accent);
  pointer-events: none;
}

.fees__choice span:last-child {
  flex: none;
  color: var(--muted);
  font-size: .875rem;
  font-variant-numeric: tabular-nums;
  letter-spacing: -.01em;
}

.fees__choice--selected span:last-child {
  color: inherit;
}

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

.fees__notes {
  display: grid;
  gap: 1.1rem 1.75rem;
  margin-block-start: clamp(1.65rem, 4vw, 3rem);
}

.fees__notes li {
  display: grid;
  justify-items: center;
  align-content: start;
  gap: .75rem;
  padding-block-start: 1.35rem;
  border-top: 1px solid var(--edge);
  text-align: center;
}

.fees__note-icon {
  display: grid;
  width: 2.5rem;
  height: 2.5rem;
  place-items: center;
  border: 1px solid var(--edge);
  border-radius: 50%;
  color: var(--accent);
}

.fees__notes h3 {
  margin-block-end: .25rem;
  font-weight: 600;
}

.fees__notes p {
  max-width: 40ch;
  margin-inline: auto;
  color: var(--muted);
  font-size: .9375rem;
  text-wrap: balance;
}

@media (min-width: 48rem) {
  .fees__estimator {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    gap: .65rem;
  }

  .fees__picker {
    display: none;
  }

  .fees__choices {
    display: grid;
  }

  .fees__notes {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}
</style>
