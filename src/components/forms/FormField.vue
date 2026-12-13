<template>
  <label class="form-field">
    <span :id="labelId" class="form-field__label">{{ label }}<span v-if="optional"> (optional)</span></span>
    <span class="form-field__control">
      <SiteIcon class="form-field__icon" :name="icon" />
      <slot />
    </span>
  </label>
</template>

<script setup>
import SiteIcon from '../SiteIcon.vue'

defineProps({
  label: { type: String, required: true },
  labelId: String,
  icon: { type: String, required: true },
  optional: Boolean
})
</script>

<style scoped>
.form-field {
  display: grid;
  min-width: 0;
  grid-template-columns: minmax(0, 1fr);
  gap: .375rem;
}

.form-field__label {
  color: var(--ink);
  font-size: .875rem;
  font-weight: 600;
}

.form-field__label span {
  color: var(--muted);
  font-weight: 500;
}

.form-field__control {
  position: relative;
}

.form-field__icon {
  position: absolute;
  inset: 0 auto 0 .8rem;
  width: 1.125rem;
  height: 1.125rem;
  margin-block: auto;
  color: var(--muted);
  pointer-events: none;
}

.form-field__control:has(textarea) .form-field__icon {
  inset-block: .875rem auto;
}

.form-field__control:focus-within .form-field__icon {
  color: var(--accent);
}

:slotted(input), :slotted(textarea), :slotted(button) {
  display: block;
  width: 100%;
  min-width: 0;
  min-height: 2.875rem;
  appearance: none;
  padding: .675rem .75rem .675rem 2.5rem;
  border: 1px solid color-mix(in srgb, var(--control-border) 55%, var(--edge));
  border-radius: .625rem;
  background: var(--page);
  color: var(--ink);
  font-size: 1rem;
  font-weight: 500;
  line-height: 1.35;
  caret-color: var(--accent);
}

:slotted(textarea) {
  resize: vertical;
}

:slotted(input::placeholder), :slotted(textarea::placeholder) {
  color: var(--muted);
  opacity: 1;
}

:slotted(:hover) {
  border-color: var(--control-border);
}

:slotted(:focus), :slotted([aria-expanded="true"]) {
  border-color: var(--accent);
  outline: 2px solid color-mix(in srgb, var(--accent) 28%, transparent);
  outline-offset: 1px;
  background: var(--paper);
}
</style>
