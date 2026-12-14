<template>
  <main id="main-content" tabindex="-1">
    <VisitHeader
      photo="contact"
      label="Contact"
      :heading="['Visit us', 'in Ballard']"
      description="Find our front door, check today’s hours or get in touch with the team in Seattle."
    >
      <template #actions>
        <a href="#visit-request" class="button button--accent">Request a visit <SiteIcon name="arrow-down" /></a>
        <a href="#hours" class="button button--outline"><SiteIcon name="map-pin" /> Hours &amp; location</a>
      </template>
    </VisitHeader>

    <section id="hours" class="container section contact" aria-labelledby="arrival-title" tabindex="-1">
      <div class="arrival" data-reveal>
        <p class="eyebrow">Arriving at the office</p>
        <h2 id="arrival-title" class="display">Look for <em>the blue sign.</em></h2>
        <address>
          <p ref="address">{{ practice.address }}, {{ practice.city }}</p>
          <button type="button" class="contact__copy" @click="copyAddress">
            <SiteIcon :name="copied ? 'check' : 'copy'" />{{ copied ? 'Address copied' : 'Copy address' }}
          </button>
          <p role="status" class="contact__feedback" :class="{ 'sr-only': copied }">{{ feedback }}</p>
        </address>
        <img src="/images/team/lobby.jpg" alt="The curved oak front desk and blue seats in the waiting area" width="1448" height="1086" loading="lazy" />
        <p class="section-copy">Step through the wood-framed door and check in at the curved oak desk. Your clinician will meet you by the window.</p>
        <RouterLink to="/first-visit" class="button button--outline">Plan your first visit <SiteIcon name="arrow-right" /></RouterLink>
      </div>

      <section class="hours on-brand" aria-labelledby="hours-title" data-reveal>
        <header>
          <h2 id="hours-title">Office hours</h2>
          <PracticeStatus :status="status" />
        </header>
        <dl>
          <div v-for="day in week" :key="day.name" :aria-current="day.index === status.weekday ? 'date' : undefined">
            <dt>{{ day.name }}<span v-if="day.index === status.weekday">Today</span></dt>
            <dd>{{ day.display }}</dd>
          </div>
        </dl>
        <p><SiteIcon name="clock" /> All times are local to Seattle.</p>
      </section>
    </section>

    <QuestionsSection :items="questions">
      <template #title>Planning <em>your visit.</em></template>
    </QuestionsSection>
  </main>
</template>

<script setup>
import { inject, onBeforeUnmount, ref } from 'vue'
import VisitHeader from '../components/VisitHeader.vue'
import QuestionsSection from '../components/sections/QuestionsSection.vue'
import SiteIcon from '../components/SiteIcon.vue'
import PracticeStatus from '../components/PracticeStatus.vue'
import { practice } from '../dentalContent.js'
import { usePageIntro } from '../composables/usePageIntro.js'
import { usePageMeta } from '../composables/usePageMeta.js'

usePageIntro('contact')
usePageMeta(
  'Contact, Hours & Location | Morrowline Dental',
  'Visit Morrowline Dental in Ballard, Seattle. Check opening hours, find our office and reach the front desk by phone or email.'
)

const status = inject('practiceStatus')
const week = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map((name, i) => {
  const index = (i + 1) % 7
  const hours = practice.hours.find(item => item.days.includes(index))
  return { name, index, display: hours?.display ?? 'Closed' }
})

const address = ref(null)
const copied = ref(false)
const feedback = ref('')
let timer
async function copyAddress() {
  clearTimeout(timer)
  try {
    await navigator.clipboard.writeText(practice.address + ', ' + practice.city)
    if (!address.value) return
    copied.value = true
    feedback.value = 'Address copied to clipboard.'
  } catch {
    if (!address.value) return
    window.getSelection()?.selectAllChildren(address.value)
    feedback.value = 'The address is selected. Use Copy on your device.'
  }
  timer = setTimeout(() => {
    copied.value = false
    feedback.value = ''
  }, 3500)
}

onBeforeUnmount(() => clearTimeout(timer))

const questions = [
  {
    question: 'How do I reach the team about an urgent visit?',
    answer: 'Call ' + practice.phone + ' during office hours. The front desk can check today’s schedule and talk through the next available time with you.',
    link: 'Urgent appointments', to: '/treatments/urgent-dental-care'
  },
  {
    question: 'What should I put in an email?',
    answer: 'For a general question, include your name and how you’d like us to reach you. Call the front desk to discuss personal health information or arrange to share records.'
  },
  {
    question: 'Can I change my appointment?',
    answer: 'Call with your appointment date and the days that would work better. We’ll look for another time with your clinician.'
  },
  {
    question: 'How can I plan for an accessibility need?',
    answer: 'Tell the team what would help you get to the office or feel comfortable during your visit. We can discuss the entrance, seating and support you’d like before you come in.'
  }
]
</script>

<style scoped>
.contact {
  padding-top: clamp(3rem, 5.4vw, 5.5rem);
  display: grid;
  align-items: center;
  gap: clamp(2rem, 6vw, 7rem);
}

.arrival .display {
  margin-top: .8rem;
}

.arrival address {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0 1rem;
  margin-block: .75rem 1.25rem;
  font-size: 1.125rem;
  font-style: normal;
}

.contact__copy {
  display: inline-flex;
  align-items: center;
  gap: .5rem;
  min-height: 2.75rem;
  color: var(--accent);
  font-size: .875rem;
}

.contact__copy:hover {
  text-decoration: underline;
  text-underline-offset: .25em;
}

.contact__copy .site-icon {
  width: 1rem;
  height: 1rem;
}

.contact__feedback {
  color: var(--muted);
  font-size: .875rem;
}

.arrival img {
  width: 100%;
  aspect-ratio: 2.45;
  border-radius: clamp(1rem, 2vw, 1.8rem);
  object-fit: cover;
  object-position: 66% 56%;
}

.arrival .section-copy {
  margin-block: 1.25rem;
  max-width: 46ch;
}

.hours {
  border-radius: clamp(1rem, 2vw, 1.8rem);
  padding: clamp(1.25rem, 3.5vw, 3.25rem);
  background: var(--brand);
}

.hours header, .hours dl div, .hours dt, .hours > p {
  display: flex;
  align-items: center;
  gap: .5rem;
}

.hours header {
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 1rem;
}

.hours h2 {
  font-size: var(--card-title-size);
  line-height: 1.1;
  letter-spacing: -.035em;
}

.hours dl {
  margin-block: 1.65rem 1.25rem;
  font-variant-numeric: tabular-nums;
  font-size: clamp(.9375rem, 1.3vw, 1.125rem);
  border-bottom: 1px solid rgb(247 251 255 / 30%);
}

.hours dl div {
  justify-content: space-between;
  border-top: 1px solid rgb(247 251 255 / 30%);
  padding-block: .85rem;
}

.hours dt {
  flex-wrap: wrap;
  row-gap: .1rem;
}

.hours dd {
  text-align: right;
  white-space: nowrap;
}

.hours dl [aria-current] {
  font-weight: 650;
}

.hours dt span {
  font-size: .875rem;
  color: var(--brand-deep);
  background: var(--brand-accent);
  padding: .06rem .5rem;
  border-radius: .28rem;
}

.hours > p {
  color: var(--on-brand-muted);
  font-size: .875rem;
}

@media (max-width: 47.99rem) {
  .contact {
    grid-template-columns: minmax(0, 1fr);
  }

  .arrival, .hours header {
    text-align: center;
    text-wrap: balance;
  }

  .hours header, .arrival .eyebrow, .arrival address {
    justify-content: center;
  }

  .arrival img {
    aspect-ratio: 1.85;
    max-height: 19rem;
  }

  .arrival .section-copy {
    margin-inline: auto;
  }

  .arrival .button {
    width: min(100%, 26rem);
  }
}

@media (max-width: 47.99rem) and (orientation: portrait) {
  .visit-header .button {
    width: 100%;
  }
}

@media (min-width: 48rem) {
  .contact {
    grid-template-columns: minmax(0, .94fr) minmax(0, 1.06fr);
  }
}
</style>
