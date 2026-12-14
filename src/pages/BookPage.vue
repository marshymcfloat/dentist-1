<template>
  <main id="main-content" tabindex="-1">
    <VisitHeader
      photo="booking"
      label="Book a visit"
      :heading="['Book a', 'visit']"
      description="Choose a visit and a time that works for you. You can review your request before you finish."
      action="Start your request"
      target="#visit-request"
    />

    <div class="container section booking">
      <ConsultForm
        id="visit-request"
        :key="formKey"
        class="booking__form"
        tabindex="-1"
        heading-tag="h2"
        :days="status.bookingDays"
        :initial-treatment="initialTreatment"
        :preferred-clinician="clinician?.name"
        data-reveal
      >
        <template #estimate="{ treatment }">
          <div v-if="estimates[treatment]" class="booking__estimate" role="status">
            <span><SiteIcon name="receipt" /> {{ estimates[treatment].price }}</span>
            <span><SiteIcon name="clock" /> {{ estimates[treatment].time }}</span>
          </div>
          <a v-if="treatment === urgent.title" :href="practice.phoneHref" class="booking__urgent">
            <SiteIcon name="phone" /> For urgent visits, call {{ practice.phone }}
          </a>
        </template>
      </ConsultForm>

      <aside class="booking__guide" aria-labelledby="guide-title" data-reveal>
        <p class="eyebrow">Before you book</p>
        <h2 id="guide-title" class="display">Planning <em>your visit.</em></h2>
        <p class="section-copy">The times you choose are preferences. Our front desk checks the schedule before confirming an appointment.</p>

        <RouterLink v-if="clinician" class="booking__person" :to="'/team#' + clinician.id">
          <img :src="clinician.image" alt="" width="800" height="1000" />
          <div>Preferred clinician<strong>{{ clinician.name }}</strong></div>
          <SiteIcon name="arrow-up-right" />
        </RouterLink>

        <ul>
          <li>
            <SiteIcon name="message" />
            <div>
              <h3>New to Morrowline?</h3>
              <p>A first consultation is {{ formatFee(practice.consultFee) }} for an hour. If you want a routine cleaning, choose “Exam &amp; cleaning” instead.</p>
              <RouterLink to="/first-visit">What to expect <SiteIcon name="arrow-right" /></RouterLink>
            </div>
          </li>
          <li>
            <SiteIcon name="clock" />
            <div>
              <h3>Seattle office hours</h3>
              <p v-for="hours in practice.hours" :key="hours.label">{{ hours.label }} · {{ hours.display }}</p>
              <RouterLink to="/contact">Hours &amp; location <SiteIcon name="arrow-right" /></RouterLink>
            </div>
          </li>
          <li>
            <SiteIcon name="phone" />
            <div>
              <h3>Need an urgent visit?</h3>
              <p>Call the front desk to check the next opening.</p>
              <a :href="practice.phoneHref">{{ practice.phone }} <SiteIcon name="arrow-up-right" /></a>
            </div>
          </li>
        </ul>
      </aside>
    </div>
  </main>
</template>

<script setup>
import { computed, inject } from 'vue'
import { useRoute } from 'vue-router'
import ConsultForm from '../components/forms/ConsultForm.vue'
import VisitHeader from '../components/VisitHeader.vue'
import SiteIcon from '../components/SiteIcon.vue'
import { formatFee, practice, priceRange, team, treatments } from '../dentalContent.js'
import { usePageIntro } from '../composables/usePageIntro.js'
import { usePageMeta } from '../composables/usePageMeta.js'

usePageIntro('book')
usePageMeta(
  'Book a Visit | Morrowline Dental in Ballard, Seattle',
  'Choose a dental treatment, review its typical fee and preview a visit request for our Ballard practice.'
)

const route = useRoute()
const status = inject('practiceStatus')
const clinician = computed(() => team.find(member => member.id === route.query.clinician))
const initialTreatment = computed(() => {
  if (route.query.treatment === 'consultation') return 'First consultation'
  return treatments.find(item => item.id === route.query.treatment)?.title ?? ''
})
const formKey = computed(() => [clinician.value?.id, initialTreatment.value].join('-'))
const urgent = treatments.find(item => item.id === 'urgent')
const estimates = Object.fromEntries(treatments.map(item => [
  item.title, { price: priceRange(item.fee), time: item.duration }
]))
estimates['First consultation'] = { price: formatFee(practice.consultFee), time: '60 min' }
</script>

<style scoped>
.booking {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  align-items: start;
  gap: var(--section-gap);
  padding-top: clamp(2rem, 5vw, 5rem);
}

.booking__form {
  padding: clamp(1rem, 4vw, 3.25rem);
  border-radius: clamp(1rem, 2vw, 1.65rem);
  box-shadow: 0 .8rem 2.6rem rgb(10 36 67 / 6%);
}

.booking__estimate, .booking__urgent {
  display: flex;
  gap: .55rem 1rem;
  flex-wrap: wrap;
  align-items: center;
  color: var(--accent);
  font-size: .9375rem;
}

.booking__estimate {
  justify-content: space-between;
  background: var(--soft);
  padding: .7rem .85rem;
  border-radius: .6rem;
}

.booking__estimate span {
  display: inline-flex;
  align-items: center;
  gap: .5rem;
}

.booking__urgent {
  min-height: 2.75rem;
}

.booking__guide .display {
  margin-block: .8rem 1rem;
  text-wrap: balance;
}

.booking__guide .section-copy {
  max-width: 42ch;
}

.booking__person, .booking__guide li {
  display: flex;
  gap: 1rem;
  padding-block: 1.35rem;
}

.booking__person {
  align-items: center;
  font-size: .9375rem;
  color: var(--muted);
}

.booking__person img {
  width: 3.5rem;
  height: 3.5rem;
  border-radius: 50%;
  object-fit: cover;
  object-position: center 28%;
}

.booking__person > .site-icon {
  margin-left: auto;
  color: var(--accent);
}

.booking__guide h3, .booking__person strong {
  display: block;
  color: var(--ink);
  font-size: clamp(1.125rem, 1.65vw, 1.375rem);
  font-weight: 500;
  line-height: 1.2;
  letter-spacing: -.03em;
}

.booking__guide .section-copy + ul {
  margin-top: 2rem;
}

.booking__guide li {
  border-top: 1px solid var(--edge);
  color: var(--muted);
  padding-bottom: .8rem;
}

.booking__guide h3 {
  margin-bottom: .5rem;
}

.booking__guide li > .site-icon {
  color: var(--accent);
  width: 1.55rem;
  height: 1.55rem;
}

.booking__guide li a {
  min-height: 2.75rem;
  display: inline-flex;
  align-items: center;
  gap: .5rem;
  color: var(--accent);
}

.booking a:hover {
  text-decoration: underline;
  text-underline-offset: .25em;
}

@media (max-width: 55.99rem) {
  .booking {
    max-width: 42rem;
  }

  .booking__guide > .eyebrow {
    justify-content: center;
  }

  .booking__guide > .display, .booking__guide > .section-copy {
    text-align: center;
    margin-inline: auto;
    text-wrap: balance;
  }
}

@media (min-width: 56rem) {
  .booking {
    grid-template-columns: minmax(0, 1.13fr) minmax(0, .87fr);
    gap: clamp(3rem, 7vw, 7rem);
  }

  .booking__guide {
    padding-top: 1.5rem;
  }
}
</style>
