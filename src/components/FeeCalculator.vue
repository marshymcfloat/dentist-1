<template>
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

    <FeeEstimate :treatment="selected" />
    <slot :treatment="selected" />
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { priceRange, treatments } from '../dentalContent.js'
import { selectedId } from '../feeSettings.js'
import { useSelectionMotion } from '../composables/useSelectionMotion.js'
import FeeEstimate from './FeeEstimate.vue'
import FormSelect from './forms/FormSelect.vue'

const treatmentOptions = treatments.map(({ id, title, icon, fee }) => ({
  value: id, label: title, icon, detail: priceRange(fee)
}))
const selected = computed(() => treatments.find(({ id }) => id === selectedId.value))
const choices = ref(null)

useSelectionMotion(selectedId, choices, '.fees__highlight')
</script>

<style scoped>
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

/* Reserve a line for the fee so the amount stays put when the title changes. */
@media (max-width: 27rem) {
  .fees__picker :deep(.form-select__trigger .form-select__value) {
    flex-direction: column;
    align-items: start;
  }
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
}
</style>
