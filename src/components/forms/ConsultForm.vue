<template>
  <div class="consult-card">
    <div v-if="summary" class="consult-card__confirmation">
      <span class="icon-button" aria-hidden="true"><SiteIcon name="check" /></span>
      <component :is="headingTag" ref="confirmation" class="consult-card__title" tabindex="-1">Your request preview.</component>
      <p>{{ summary }}</p>
      <dl class="consult-card__review">
        <div><dt>Name</dt><dd>{{ details.name }}</dd></div>
        <div><dt>Email</dt><dd>{{ details.email }}</dd></div>
        <div v-if="details.phone"><dt>Phone</dt><dd>{{ details.phone }}</dd></div>
        <div v-if="details.notes"><dt>Notes</dt><dd>{{ details.notes }}</dd></div>
      </dl>
      <p>This demo keeps your details on this page. No appointment has been booked.</p>
      <button type="button" class="button button--outline" @click="editRequest">Edit request</button>
    </div>

    <template v-else>
      <component :is="headingTag" class="consult-card__title">Request a visit</component>
      <p class="consult-card__copy">Choose what you’d like to discuss and when you’d prefer to come in.</p>

      <form class="consult-form" aria-label="Demo appointment request" @submit.prevent="submit">
        <FormField label="Name" icon="user">
          <input ref="nameInput" v-model.trim="details.name" name="name" autocomplete="name" maxlength="100" placeholder="Your full name" required />
        </FormField>

        <div class="consult-form__contact">
          <FormField label="Email" icon="mail">
            <input v-model.trim="details.email" type="email" name="email" autocomplete="email" maxlength="160" placeholder="you@email.com" required />
          </FormField>
          <FormField label="Phone" icon="phone" optional>
            <input v-model.trim="details.phone" type="tel" name="phone" autocomplete="tel" maxlength="40" placeholder="(206) 555-0123" />
          </FormField>
        </div>

        <FormSelect
          id="visit-treatment"
          ref="treatmentPicker"
          v-model="details.treatment"
          name="treatment"
          label="How can we help?"
          placeholder="Choose a treatment"
          :options="treatmentOptions"
          required
          required-message="Choose a treatment to preview your request."
        />
        <slot name="estimate" :treatment="details.treatment" />

        <fieldset class="consult-form__preferences">
          <legend>Preferred day <span>(optional)</span></legend>
          <div class="consult-form__days">
            <button
              v-for="day in days"
              :key="day.value"
              type="button"
              :aria-label="day.label"
              :aria-pressed="details.day === day.value"
              @click="chooseDay(day)"
            >
              <span>{{ day.day }}</span><strong>{{ day.number }}</strong>
            </button>
          </div>
        </fieldset>

        <fieldset class="consult-form__preferences">
          <legend>Preferred time <span>(optional)</span></legend>
          <div class="consult-form__times">
            <button
              v-for="time in times"
              :key="time.label"
              type="button"
              :aria-pressed="details.time === time.label"
              @click="details.time = details.time === time.label ? '' : time.label"
            >
              {{ time.label }}
            </button>
          </div>
        </fieldset>

        <FormField label="Anything else?" icon="message" optional>
          <textarea v-model.trim="details.notes" name="notes" rows="2" maxlength="400" placeholder="Questions or preferences for your visit"></textarea>
        </FormField>

        <button type="submit" class="button button--primary consult-form__submit">
          Preview request <SiteIcon name="arrow-up-right" />
        </button>
        <p class="consult-form__note">Demo form. Entries stay on this page.</p>
      </form>
    </template>
  </div>
</template>

<script setup>
import { computed, nextTick, reactive, ref } from 'vue'
import { appointmentTimes, treatments } from '../../dentalContent.js'
import SiteIcon from '../SiteIcon.vue'
import FormField from './FormField.vue'
import FormSelect from './FormSelect.vue'

const props = defineProps({
  days: { type: Array, required: true },
  headingTag: { type: String, default: 'h3' },
  initialTreatment: { type: String, default: '' },
  preferredClinician: String
})

const treatmentOptions = [
  { value: 'First consultation', label: 'First consultation', icon: 'stethoscope' },
  ...treatments.map(({ title, icon }) => ({ value: title, label: title, icon })),
  { value: 'Something else', label: 'Something else', icon: 'message' }
]
const details = reactive({
  name: '', email: '', phone: '', treatment: props.initialTreatment, day: '', time: '',
  notes: props.preferredClinician ? 'I’d prefer to see ' + props.preferredClinician + ' if available.' : ''
})
const summary = ref('')
const confirmation = ref(null)
const nameInput = ref(null)
const treatmentPicker = ref(null)
const selectedDay = computed(() => props.days.find(({ value }) => value === details.day))
const times = computed(() => selectedDay.value?.times ?? appointmentTimes)

function chooseDay(day) {
  details.day = details.day === day.value ? '' : day.value
  if (!times.value.some(({ label }) => label === details.time)) details.time = ''
}

async function submit() {
  if (!treatmentPicker.value.reportValidity()) return
  const timing = [selectedDay.value?.label, details.time.toLowerCase()].filter(Boolean).join(', ')
  summary.value = details.treatment + (timing ? ' · ' + timing : '')
  await nextTick()
  confirmation.value?.focus()
}

async function editRequest() {
  summary.value = ''
  await nextTick()
  nameInput.value?.focus()
}
</script>

<style scoped>
.consult-card {
  --focus-ring: var(--accent);
  container-type: inline-size;
  min-width: 0;
  padding: clamp(.95rem, 3vw, 2.25rem);
  border: 1px solid var(--edge);
  border-radius: .9rem;
  background: var(--paper);
  color: var(--ink);
}

.consult-card__title {
  font-size: var(--card-title-size);
  letter-spacing: -.035em;
  line-height: 1.08;
}

.consult-card__copy, .consult-form__note {
  margin-block-start: .55rem;
  color: var(--muted);
  font-size: .875rem;
}

.consult-form {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 1rem;
  margin-block-start: 1.15rem;
}

.consult-form__contact {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 11rem), 1fr));
  gap: 1rem .75rem;
}

.consult-form__preferences {
  min-width: 0;
}

.consult-form__preferences legend {
  margin-block-end: .375rem;
  font-size: .875rem;
  font-weight: 600;
}

.consult-form__preferences legend span {
  color: var(--muted);
  font-weight: 500;
}

.consult-form__days, .consult-form__times {
  display: grid;
  gap: clamp(.25rem, 2cqw, .5rem);
}

.consult-form__days {
  grid-template-columns: repeat(auto-fit, minmax(2.75rem, 1fr));
}

.consult-form__times {
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 4.75rem), 1fr));
}

.consult-form__preferences button {
  display: grid;
  min-height: 2.875rem;
  place-content: center;
  gap: .125rem;
  padding: .45rem .15rem;
  border: 1px solid color-mix(in srgb, var(--control-border) 55%, var(--edge));
  border-radius: .625rem;
  background: var(--page);
  color: var(--ink);
  font-size: .875rem;
  line-height: 1.2;
}

.consult-form__preferences button:hover {
  border-color: var(--accent);
  background: var(--soft);
  color: var(--accent);
}

.consult-form__preferences button[aria-pressed="true"] {
  border-color: var(--control);
  background: var(--control);
  color: var(--control-text);
}

.consult-form__days strong {
  font-size: 1.125rem;
  font-variant-numeric: tabular-nums;
}

.consult-form__submit {
  width: 100%;
  justify-self: center;
  border-radius: .625rem;
}

.consult-form__note {
  margin: -.2rem 0 0;
  text-align: center;
}

.consult-card__confirmation {
  display: grid;
  gap: 1rem;
  overflow-wrap: anywhere;
}

.consult-card__review > div {
  display: grid;
  grid-template-columns: 4rem minmax(0, 1fr);
  gap: .75rem;
  padding-block: .7rem;
  border-top: 1px solid var(--edge);
}

.consult-card__review dt {
  color: var(--muted);
}

.consult-card__review dd {
  white-space: pre-wrap;
}

.consult-card__confirmation .icon-button {
  background: var(--soft);
  color: var(--accent);
}
</style>
