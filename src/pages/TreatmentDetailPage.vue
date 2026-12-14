<template>
  <main id="main-content" tabindex="-1">
    <TreatmentHeader :treatment="service" />

    <div class="container">
      <TreatmentFacts :details="facts" :aria-label="treatment.title + ' at a glance'" />
    </div>

    <section class="section container care-steps" aria-labelledby="steps-title">
      <header data-reveal>
        <p class="eyebrow">{{ service.id === 'urgent' ? 'An urgent visit' : 'Your care plan' }}</p>
        <h2 id="steps-title" class="display">What to <em>expect.</em></h2>
      </header>
      <RouterLink class="clinician" :to="'/team#' + person.id" :aria-label="'View profile for ' + person.name" data-reveal>
        <img :src="person.image" width="800" height="1000" alt="" loading="lazy" decoding="async" />
        <div>
          <strong>{{ person.name }} <SiteIcon name="arrow-up-right" /></strong>
          <span>{{ person.role }} · {{ person.credentials }}</span>
        </div>
      </RouterLink>
      <ol role="list">
        <li v-for="(step, index) in service.steps" :key="step.title" data-reveal>
          <span aria-hidden="true">{{ String(index + 1).padStart(2, '0') }}</span>
          <div>
            <h3>{{ step.title }}</h3>
            <p>{{ step.copy }}</p>
          </div>
        </li>
      </ol>
    </section>

    <ResultsSection v-if="service.id === 'whitening'" />

    <section id="fees" class="section" aria-labelledby="fees-title" tabindex="-1">
      <div class="wide-panel treatment-fees on-light">
        <header data-reveal>
          <p class="eyebrow">Fees &amp; insurance</p>
          <h2 id="fees-title" class="display">Estimate <em>your share.</em></h2>
          <p class="section-copy">{{ service.feeNote }}</p>
          <p class="treatment-fees__hint">Set your coverage to see what you might pay. If you’re paying out of pocket, move the slider to 0%.</p>
        </header>
        <FeeEstimate :treatment="treatment" data-reveal />
      </div>
    </section>

    <QuestionsSection :items="service.questions">
      <template #title>Before <em>you {{ service.id === 'urgent' ? 'call' : 'book' }}.</em></template>
    </QuestionsSection>

    <section class="section container related" aria-labelledby="related-title">
      <header class="section-heading" data-reveal>
        <div>
          <p class="eyebrow">Related treatments</p>
          <h2 id="related-title" class="display">Explore <em>other care.</em></h2>
        </div>
        <RouterLink to="/treatments" class="button button--outline">All treatments <SiteIcon name="arrow-right" /></RouterLink>
      </header>
      <ul>
        <li v-for="item in related" :key="item.id" data-reveal>
          <RouterLink :to="'/treatments/' + item.slug" class="related__link">
            <img :src="item.image" alt="" width="100" height="100" loading="lazy" decoding="async" />
            <div>
              <h3>{{ item.title }}</h3>
              <p>From {{ formatFee(item.fee[0]) }} · {{ item.duration }}</p>
            </div>
            <span><SiteIcon name="arrow-up-right" /></span>
          </RouterLink>
        </li>
      </ul>
    </section>
  </main>
</template>

<script setup>
import TreatmentHeader from '../components/TreatmentHeader.vue'
import TreatmentFacts from '../components/TreatmentFacts.vue'
import FeeEstimate from '../components/FeeEstimate.vue'
import SiteIcon from '../components/SiteIcon.vue'
import QuestionsSection from '../components/sections/QuestionsSection.vue'
import ResultsSection from '../components/sections/ResultsSection.vue'
import { formatFee, priceRange, team, treatments } from '../dentalContent.js'
import { treatmentDetails } from '../treatmentDetails.js'
import { usePageIntro } from '../composables/usePageIntro.js'
import { usePageMeta } from '../composables/usePageMeta.js'

const props = defineProps({ treatment: { type: Object, required: true } })

const service = { ...props.treatment, ...treatmentDetails[props.treatment.id] }
const person = team.find(member => member.id === service.clinician)
const related = service.related.map(id => treatments.find(item => item.id === id))
const facts = [
  { icon: service.icon, label: 'Type of care', value: service.category },
  { icon: 'receipt', label: 'Typical fee', value: priceRange(service.fee) },
  { icon: 'clock', label: service.duration.includes('months') ? 'Treatment time' : 'Visit length', value: service.duration },
  { icon: 'stethoscope', label: 'Your clinician', value: person.name }
]

usePageMeta(service.heading.join(' ') + ' in Ballard, Seattle | Morrowline Dental', service.description)
usePageIntro('treatment-' + service.id)
</script>

<style scoped>
.care-steps {
  display: grid;
  gap: 1.6rem;
  padding-block-start: clamp(3.25rem, 6vw, 7rem);
}

.care-steps .display,
.treatment-fees .display {
  margin-top: .8rem;
}

.clinician {
  display: flex;
  align-items: center;
  gap: 1rem;
  min-width: 0;
}

.clinician img {
  flex: none;
  width: clamp(4.25rem, 19vw, 5rem);
  aspect-ratio: 1;
  object-fit: cover;
  object-position: center 22%;
  border-radius: 50%;
}

.clinician strong {
  display: block;
  font-size: 1.25rem;
  letter-spacing: -.035em;
  line-height: 1.25;
}

.clinician:is(:hover, :focus-visible) strong {
  text-decoration: underline;
  text-underline-offset: .18em;
}

.clinician span,
.related__link p {
  display: block;
  margin-top: .2rem;
  font-size: .875rem;
  color: var(--muted);
}

.care-steps ol {
  border-bottom: 1px solid var(--edge);
}

.care-steps li {
  display: grid;
  grid-template-columns: 2ch minmax(0, 1fr);
  gap: clamp(.9rem, 1.85vw, 1.75rem);
  padding-block: clamp(1.25rem, 2vw, 2rem);
  border-top: 1px solid var(--edge);
  font-size: clamp(1.3rem, 2vw, 1.875rem);
  line-height: 1.15;
  letter-spacing: -.035em;
}

.care-steps li > span {
  color: var(--accent);
  font-variant-numeric: tabular-nums;
}

.care-steps li p {
  margin-top: .5rem;
  max-width: 57ch;
  font-size: clamp(.9375rem, 1.2vw, 1.125rem);
  line-height: 1.55;
  letter-spacing: -.01em;
  text-wrap: pretty;
  color: var(--muted);
}

.treatment-fees {
  display: grid;
  align-items: center;
  gap: clamp(1.65rem, 4.5vw, 5rem);
  background: var(--soft);
  color: var(--ink);
}

.treatment-fees .section-copy {
  margin-block: 1.25rem .9rem;
  color: var(--ink);
  max-width: 41ch;
}

.treatment-fees__hint {
  color: var(--muted);
  font-size: .9375rem;
  max-width: 44ch;
}

.related ul {
  display: grid;
}

.related__link {
  display: grid;
  align-items: center;
  gap: clamp(.75rem, 1.55vw, 1.5rem);
  grid-template-columns: clamp(4rem, 10vw, 7rem) minmax(0, 1fr) auto;
  padding-block: 1.25rem;
  border-top: 1px solid var(--edge);
}

.related__link img {
  width: 100%;
  aspect-ratio: 1;
  border-radius: .7rem;
  object-fit: cover;
  object-position: center 22%;
}

.related__link h3 {
  font-size: clamp(1.2rem, 2.1vw, 1.875rem);
  letter-spacing: -.035em;
  line-height: 1.12;
}

.related__link span {
  display: grid;
  place-items: center;
  width: clamp(2.125rem, 3.5vw, 2.75rem);
  aspect-ratio: 1;
  border: 1px solid var(--edge);
  color: var(--accent);
  border-radius: 50%;
}

.related__link:is(:hover, :focus-visible) span {
  background: var(--control);
  border-color: var(--control);
  color: var(--control-text);
}

@media (max-width: 47.99rem) {
  .care-steps header,
  .treatment-fees header,
  .related .section-heading {
    display: grid;
    justify-items: center;
    text-align: center;
    text-wrap: balance;
  }

  .clinician {
    justify-self: center;
  }

  .treatment-fees {
    grid-template-columns: minmax(0, 1fr);
    padding: 2rem clamp(.6rem, 3vw, 1.25rem) clamp(.6rem, 3vw, 1.25rem);
  }

  .treatment-fees header {
    padding-inline: .45rem;
  }

  .related .section-heading {
    gap: 1.2rem;
  }
}

@media (min-width: 48rem) {
  .care-steps {
    grid-template-columns: minmax(0, 42%) minmax(0, 1fr);
    grid-template-rows: auto auto;
    column-gap: clamp(2rem, 6vw, 6rem);
    align-content: center;
  }

  .care-steps header {
    align-self: end;
  }

  .clinician {
    grid-area: 1 / 1 / 3 / 2;
    position: relative;
    isolation: isolate;
    align-items: end;
    min-height: min(44vw, 37rem);
    padding: clamp(1.5rem, 2.5vw, 2.5rem);
    border-radius: clamp(.9rem, 1.5vw, 1.55rem);
    overflow: hidden;
    color: var(--on-brand);
    background: var(--brand-panel);
  }

  .clinician img, .clinician::after {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    border-radius: 0;
    z-index: -1;
  }

  .clinician::after {
    content: '';
    background: linear-gradient(transparent 52%, rgb(10 36 67 / 90%));
  }

  .clinician strong {
    font-size: var(--card-title-size);
    font-weight: 500;
  }

  .clinician span {
    color: var(--on-brand);
    font-size: 1rem;
  }

  .treatment-fees {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1.14fr);
  }

  .related .section-heading {
    grid-template-columns: minmax(0, 1fr) auto;
  }

  .related ul {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 3.5vw;
  }

  .related__link {
    border-bottom: 1px solid var(--edge);
  }
}
</style>
