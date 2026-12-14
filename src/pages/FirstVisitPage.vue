<template>
  <main id="main-content" tabindex="-1">
    <VisitHeader
      photo="first-visit"
      label="Your first visit"
      :heading="['Your first', 'visit']"
      :description="'Spend an hour with us for ' + formatFee(practice.consultFee) + '. Bring your questions and leave with a written plan.'"
      action="See the visit plan"
      target="#first-visit"
    />

    <FirstVisitSection class="plan" eyebrow="The appointment">
      <template #title>How we spend <em>the hour.</em></template>
      Your consultation includes an exam and time to compare your options. We schedule cleanings separately.
    </FirstVisitSection>

    <section id="checklist" class="section container preparation" tabindex="-1" aria-labelledby="checklist-title">
      <header class="section-heading" data-reveal>
        <div>
          <p class="eyebrow">Your checklist</p>
          <h2 id="checklist-title" class="display">Before you <em>come in.</em></h2>
        </div>
        <p>Check off what you have handy. If you’re missing something, we can work through it together.</p>
      </header>
      <div class="preparation__layout">
        <div class="preparation__items" data-reveal>
          <div class="preparation__status">
            <p role="status">{{ ready.length === items.length ? 'All set for your visit' : ready.length + ' of ' + items.length + ' ready' }}</p>
            <button type="button" :disabled="!ready.length" @click="ready = []">Reset checklist</button>
          </div>
          <div class="preparation__track" aria-hidden="true"><div ref="progress"></div></div>
          <ul>
            <li v-for="item in items" :key="item.title">
              <label>
                <input v-model="ready" type="checkbox" :value="item.title" />
                <span class="preparation__box"><SiteIcon name="check" /></span>
                <span><strong>{{ item.title }}</strong>{{ item.copy }}</span>
              </label>
            </li>
          </ul>
        </div>

        <RouterLink class="preparation__person on-brand" to="/team#nina" data-reveal>
          <img :src="nina.image" width="800" height="1000" loading="lazy" decoding="async" alt="" />
          <div>
            <p class="eyebrow">Your first consultation</p>
            <h3>Meet {{ nina.name }}</h3>
          </div>
          <span class="icon-button"><SiteIcon name="arrow-up-right" /></span>
        </RouterLink>
      </div>
    </section>

    <section class="section container location" aria-label="Visit information" data-reveal>
      <div>
        <SiteIcon name="map-pin" />
        <div>
          <h2>{{ practice.address }}</h2>
          <p>{{ practice.neighborhood }}</p>
        </div>
      </div>
      <RouterLink class="button button--outline" to="/contact">Hours &amp; location <SiteIcon name="arrow-right" /></RouterLink>
    </section>

    <QuestionsSection :items="questions">
      <template #title>First visit <em>questions.</em></template>
    </QuestionsSection>
  </main>
</template>

<script setup>
import { onBeforeUnmount, ref, watch } from 'vue'
import gsap from 'gsap'
import VisitHeader from '../components/VisitHeader.vue'
import FirstVisitSection from '../components/sections/FirstVisitSection.vue'
import QuestionsSection from '../components/sections/QuestionsSection.vue'
import SiteIcon from '../components/SiteIcon.vue'
import { usePageIntro } from '../composables/usePageIntro.js'
import { usePageMeta } from '../composables/usePageMeta.js'
import { formatFee, practice, team } from '../dentalContent.js'
import { questionGroups } from '../patientQuestions.js'

usePageIntro('first-visit')
usePageMeta(
  'Your First Visit in Ballard | Morrowline Dental',
  'Plan your first hour at Morrowline Dental in Seattle. See the consultation fee, meet Dr. Nina Moreno and use the checklist to prepare.'
)

const nina = team.find(member => member.id === 'nina')
const items = [
  { title: 'Questions for your dentist', copy: 'Jot down what you’ve noticed or what you’d like to change.' },
  { title: 'Medications and allergies', copy: 'A list on your phone or a photo of the labels works well.' },
  { title: 'Recent dental records', copy: 'Bring any records you already have, or ask us about requesting them.' },
  { title: 'Insurance details, if applicable', copy: 'Your member card or a digital copy is fine.' }
]
const questions = questionGroups.find(group => group.title === 'First visits').items
  .filter(item => item.to !== '/first-visit' && item.to !== '/first-visit#checklist')
  .concat([
    { question: 'Can someone join me at my visit?', answer: 'Of course. Tell the front desk if you’d like a friend, family member or interpreter to sit with you so we can make room.' },
    { question: 'Do I need to book my next appointment right away?', answer: 'You can take the plan home, look through the fees and call when you’re ready. If you have questions, we can go over them with you first.' }
  ])

const ready = ref([])
const progress = ref(null)
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
let fill
watch(ready, value => {
  fill?.kill()
  fill = gsap.to(progress.value, {
    scaleX: value.length / items.length, duration: reduced.matches ? 0 : .3, ease: 'power2.out'
  })
})
onBeforeUnmount(() => fill?.kill())
</script>

<style scoped>
.plan {
  padding-top: clamp(3rem, 5.4vw, 5.5rem);
}

.preparation__layout {
  display: grid;
  gap: 2rem;
  align-items: center;
}

.preparation__status, .location, .location > div {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}

.preparation__status {
  font-size: .9375rem;
}

.preparation__status button {
  min-height: 2.75rem;
  color: var(--accent);
  text-decoration: underline;
  text-underline-offset: .25em;
}

.preparation__status button:disabled {
  cursor: default;
  color: var(--muted);
  text-decoration: none;
}

.preparation__track {
  background: var(--edge);
  height: .3rem;
  border-radius: .5rem;
  overflow: hidden;
  margin: .35rem 0 .6rem;
}

.preparation__track div {
  background: var(--accent);
  transform-origin: left;
  transform: scaleX(0);
  height: 100%;
}

.preparation label {
  display: flex;
  position: relative;
  gap: 1rem;
  border-bottom: 1px solid var(--edge);
  padding-block: clamp(1rem, 1.65vw, 1.5rem);
  cursor: pointer;
  color: var(--muted);
  text-wrap: pretty;
}

.preparation input {
  position: absolute;
  opacity: 0;
  left: 0;
  top: .75rem;
  width: 2.75rem;
  height: 2.75rem;
  cursor: pointer;
}

.preparation__box {
  flex: none;
  display: grid;
  place-items: center;
  width: 1.5rem;
  height: 1.5rem;
  border: 1px solid var(--control-border);
  border-radius: .38rem;
  color: transparent;
}

.preparation input:focus-visible + .preparation__box {
  outline: 2px solid var(--focus-ring);
  outline-offset: 3px;
}

.preparation label:hover .preparation__box {
  border-color: var(--accent);
}

.preparation input:checked + .preparation__box {
  background: var(--control);
  border-color: var(--control);
  color: var(--control-text);
}

.preparation strong, .location h2 {
  display: block;
  color: var(--ink);
  font-size: clamp(1.125rem, 1.65vw, 1.375rem);
  font-weight: 500;
  letter-spacing: -.025em;
  line-height: 1.25;
  margin-bottom: .35rem;
}

.preparation__person {
  position: relative;
  isolation: isolate;
  display: flex;
  align-items: end;
  justify-content: space-between;
  gap: 1rem;
  height: clamp(20rem, 90vw, 30rem);
  overflow: hidden;
  padding: clamp(1.25rem, 2.5vw, 2.5rem);
  border-radius: clamp(1rem, 1.6vw, 1.5rem);
  background: var(--brand-deep);
}

.preparation__person img, .preparation__person::before {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 22%;
  z-index: -2;
}

.preparation__person::before {
  content: '';
  z-index: -1;
  background: linear-gradient(transparent 40%, rgb(10 36 67 / 94%));
}

.preparation__person h3 {
  margin-top: .6rem;
  font-size: clamp(1.5rem, 2.5vw, 2.25rem);
  letter-spacing: -.035em;
  line-height: 1.1;
  text-wrap: balance;
}

.preparation__person:hover .icon-button {
  color: var(--brand-deep);
  background: var(--on-brand);
}

.location {
  position: relative;
  padding-block: 1.5rem;
  margin-top: clamp(2rem, 4.5vw, 4rem);
}

.location::before {
  content: '';
  position: absolute;
  inset: 0 var(--gutter);
  border-block: 1px solid var(--edge);
  pointer-events: none;
}

.location > div > .site-icon {
  color: var(--accent);
  width: 2rem;
  height: 2rem;
}

.location p {
  color: var(--muted);
}

@media (max-width: 47.99rem) {
  .preparation .section-heading, .location {
    text-align: center;
    text-wrap: balance;
  }

  .preparation .section-heading {
    justify-items: center;
    margin-bottom: 1rem;
  }

  .preparation .eyebrow {
    justify-content: center;
  }

  .preparation__person .eyebrow {
    justify-content: flex-start;
  }

  .location, .location > div {
    flex-direction: column;
  }

  .location .button {
    width: min(26rem, 100%);
  }
}

@media (min-width: 48rem) {
  .preparation__layout {
    grid-template-columns: 1.1fr .9fr;
    gap: clamp(2rem, 6vw, 6rem);
  }

  .preparation__person {
    height: 100%;
    min-height: clamp(26rem, 36vw, 33rem);
  }
}
</style>
