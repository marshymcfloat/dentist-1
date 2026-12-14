<template>
  <section id="first-visit" class="section first-visit" aria-labelledby="first-visit-title" tabindex="-1">
    <div class="wide-panel first-visit__panel on-light">
      <header class="section-heading" data-reveal>
        <div>
          <p class="eyebrow">{{ eyebrow }}</p>
          <h2 id="first-visit-title" class="display">
            <slot name="title">An hour to make <br /><em>a plan.</em></slot>
          </h2>
        </div>
        <div class="first-visit__intro">
          <p class="section-copy">
            <slot>Your {{ formatFee(practice.consultFee) }} consultation covers the conversation, exam, and a written plan you can take home.</slot>
          </p>
          <RouterLink to="/book?treatment=consultation" class="button button--primary">
            Request a consultation <SiteIcon name="arrow-up-right" />
          </RouterLink>
          <RouterLink v-if="$route.name !== 'first-visit'" class="first-visit__more" to="/first-visit">
            First visit guide <SiteIcon name="arrow-right" />
          </RouterLink>
        </div>
      </header>

      <ol class="first-visit__steps">
        <li v-for="(step, index) in items ?? steps" :key="step.title" data-reveal>
          <span class="first-visit__number">{{ (index + 1).toString().padStart(2, '0') }}</span>
          <h3>{{ step.title }}</h3>
          <span v-if="step.duration" class="first-visit__duration"><SiteIcon name="clock" />{{ step.duration }}</span>
          <p>{{ step.copy }}</p>
        </li>
      </ol>
    </div>
  </section>
</template>

<script setup>
import { formatFee, practice } from '../../dentalContent.js'
import SiteIcon from '../SiteIcon.vue'

defineProps({
  eyebrow: { type: String, default: 'Your first visit' },
  items: Array
})

const steps = [
  { title: 'Talk it through', duration: '15 min', copy: 'Tell us what you’d like help with and how past visits have felt. We’ll ask what would make today easier.' },
  { title: 'Get a closer look', duration: '25 min', copy: 'We examine your teeth and gums and use photos or a scan where they help explain what we see.' },
  { title: 'Take home your options', duration: '20 min', copy: 'We go over timing and costs, then give you a written plan to look through at your own pace.' }
]
</script>

<style scoped>
.first-visit__panel {
  padding-block: clamp(1.65rem, 5.25vw, 6.3rem);
  background: var(--soft);
  color: var(--ink);
}

@media (max-width: 47.99rem) {
  .first-visit__panel {
    padding-inline: clamp(1rem, 5vw, 1.5rem);
  }

  .first-visit__panel .section-heading {
    justify-items: center;
    text-align: center;
    text-wrap: balance;
  }

  .first-visit__panel .eyebrow {
    justify-content: center;
  }

  .first-visit__panel .display {
    max-width: 13ch;
  }

  .first-visit__panel .display br {
    display: none;
  }

  .first-visit__intro {
    width: min(100%, 26rem);
    justify-items: center;
  }

  .first-visit__intro .button {
    width: 100%;
  }
}

.first-visit__intro {
  display: grid;
  gap: 1rem;
}

.first-visit__more {
  display: inline-flex;
  align-items: center;
  gap: .5rem;
  width: fit-content;
  min-height: 2.75rem;
  margin-top: -.65rem;
  color: var(--accent);
}

.first-visit__more:hover {
  text-decoration: underline;
  text-underline-offset: .25em;
}

.first-visit__steps {
  --step-size: 2rem;
  display: grid;
}

.first-visit__steps li {
  position: relative;
  display: grid;
  grid-template-columns: var(--step-size) minmax(0, 1fr) auto;
  grid-template-areas: "number title duration" ". copy copy";
  align-content: start;
  align-items: start;
  gap: .3rem clamp(.5rem, 2.5vw, .75rem);
}

.first-visit__number {
  grid-area: number;
}

.first-visit__steps h3 {
  grid-area: title;
  letter-spacing: -.035em;
}

.first-visit__steps li:not(:has(.first-visit__duration)) h3 {
  grid-column-end: -1;
}

.first-visit__duration {
  grid-area: duration;
  justify-self: end;
  display: flex;
  align-items: center;
  gap: .3rem;
  color: var(--muted);
  font-size: .875rem;
  white-space: nowrap;
}

.first-visit__duration .site-icon {
  width: 1rem;
  height: 1rem;
}

.first-visit__steps p {
  grid-area: copy;
  color: var(--muted);
}

@media (max-width: 47.99rem) {
  .first-visit__steps {
    width: min(100%, 34rem);
    margin-inline: auto;
  }

  .first-visit__steps li:not(:last-child) {
    padding-block-end: 1.25rem;
  }

  .first-visit__steps li:not(:last-child)::before {
    position: absolute;
    inset-block: calc(var(--step-size) + .25rem) .25rem;
    inset-inline-start: calc(var(--step-size) / 2 - .5px);
    width: 1px;
    background: var(--edge);
    content: '';
  }

  .first-visit__number {
    display: grid;
    place-items: center;
    height: var(--step-size);
    border-radius: 50%;
    background: var(--brand);
    color: var(--on-brand);
    font-size: .875rem;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
  }

  .first-visit__steps h3 {
    display: grid;
    align-items: center;
    min-height: var(--step-size);
    font-size: clamp(1.0625rem, 4.65vw, 1.25rem);
    font-weight: 600;
    line-height: 1.2;
    text-wrap: balance;
  }

  .first-visit__duration {
    min-height: var(--step-size);
    color: var(--accent);
  }

  .first-visit__steps p {
    font-size: .9375rem;
    line-height: 1.5;
    text-wrap: pretty;
  }
}

@media (min-width: 48rem) {
  .first-visit__panel .section-heading {
    grid-template-columns: minmax(0, 1fr) minmax(15rem, 31%);
  }

  .first-visit__steps {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: clamp(1rem, 3vw, 2.5rem);
  }

  .first-visit__steps li {
    grid-template-columns: 1fr auto;
    grid-template-areas: "number duration" "title title" "copy copy";
    gap: 0 1rem;
    padding-block-start: 1.25rem;
    border-top: 1px solid var(--edge);
  }

  .first-visit__number {
    font-size: clamp(3.25rem, 7.25vw, 6.5rem);
    letter-spacing: -.048em;
    line-height: .94;
  }

  .first-visit__duration {
    padding: .2rem .55rem;
    border: 1px solid var(--edge);
    border-radius: 2rem;
  }

  .first-visit__duration .site-icon {
    display: none;
  }

  .first-visit__steps h3 {
    margin-block: 3.2rem .45rem;
    font-size: var(--card-title-size);
    line-height: 1.08;
  }
}
</style>
