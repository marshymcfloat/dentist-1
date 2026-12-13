<template>
  <section id="questions" class="section" aria-labelledby="questions-title" tabindex="-1">
    <div class="container questions">
      <header data-reveal>
        <p class="eyebrow">Frequently asked</p>
        <h2 id="questions-title" class="display">Before<br /><em>you book.</em></h2>
        <p class="section-copy">You can also call the front desk to talk through an appointment.</p>
        <a class="button button--outline" :href="practice.phoneHref"><SiteIcon name="phone" /> {{ practice.phone }}</a>
      </header>

      <div class="questions__list">
        <article v-for="(item, index) in questions" :key="item.question" data-reveal>
          <h3>
            <button
              :id="'question-' + index"
              type="button"
              :aria-expanded="active === index"
              :aria-controls="'answer-' + index"
              @click="toggle(index)"
            >
              {{ item.question }}
              <span aria-hidden="true"><SiteIcon :name="active === index ? 'minus' : 'plus'" /></span>
            </button>
          </h3>
          <div
            :id="'answer-' + index"
            :ref="(element) => { panels[index] = element }"
            class="questions__answer"
            role="region"
            :aria-labelledby="'question-' + index"
            :inert="active !== index"
            hidden
          >
            <p>{{ item.answer }}</p>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup>
import { onBeforeUnmount, ref } from 'vue'
import gsap from 'gsap'
import { practice } from '../../dentalContent.js'
import SiteIcon from '../SiteIcon.vue'

const questions = [
  { question: 'What if it’s been years since my last visit?', answer: 'You can start with a conversation and an exam. We’ll ask about your dental history, what you hope to change, and whether you’d like breaks or explanations along the way.' },
  { question: 'How do I check my insurance coverage?', answer: 'Bring your plan details to the consultation or have them handy when you call. We can help you identify which services to ask your insurer about before treatment.' },
  { question: 'Can I come in without insurance?', answer: 'Yes. We provide a written price for each option. You can also ask about our practice membership or spreading the cost of a longer course of treatment.' },
  { question: 'Can I take breaks during treatment?', answer: 'Yes. Tell your clinician what would help you feel comfortable. You can agree on a hand signal to pause before you get started.' },
  { question: 'Do you offer urgent appointments?', answer: 'Call the front desk so we can check the schedule and understand what has happened. The practice sets aside time each weekday for urgent appointments.' },
  { question: 'Do I have to decide on my first visit?', answer: 'You can take your written plan home. It lists the available options, the timing, and the cost so you can follow up when you’re ready.' }
]

const active = ref(-1)
const panels = []
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')

function animatePanel(panel, expand) {
  const currentHeight = panel.getBoundingClientRect().height
  gsap.killTweensOf(panel)

  function finish() {
    panel.hidden = !expand
    panel.style.removeProperty('height')
  }

  if (reducedMotion.matches) {
    finish()
    return
  }

  panel.hidden = false
  const destination = expand ? panel.firstElementChild.offsetHeight : 0
  gsap.fromTo(panel, { height: currentHeight }, {
    height: destination,
    duration: .26,
    ease: 'power2.out',
    onComplete: finish
  })
}

function toggle(index) {
  const previous = active.value
  active.value = previous === index ? -1 : index
  if (previous !== -1) animatePanel(panels[previous], false)
  if (active.value !== -1) animatePanel(panels[active.value], true)
}

onBeforeUnmount(() => gsap.killTweensOf(panels))
</script>

<style scoped>
.questions {
  display: grid;
  gap: 1.75rem clamp(1.5rem, 3vw, 3.5rem);
}

@media (max-width: 47.99rem) {
  .questions > header {
    display: grid;
    justify-items: center;
    text-align: center;
    text-wrap: balance;
  }
}

.questions .display {
  margin-block: .8rem 1rem;
}

.questions .button {
  margin-block-start: 1rem;
}

.questions__list article {
  border-top: 1px solid var(--edge);
}

.questions__list article:last-child {
  border-bottom: 1px solid var(--edge);
}

.questions__list button {
  display: flex;
  width: 100%;
  min-height: clamp(3.65rem, 4.25vw, 5.125rem);
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: .6rem .125rem;
  font-size: clamp(1rem, 1.7vw, 1.375rem);
  font-weight: 500;
  letter-spacing: -.02em;
  line-height: 1.3;
  text-align: left;
}

.questions__list button:hover {
  color: var(--accent);
}

.questions__list button span {
  display: grid;
  width: 2.15rem;
  height: 2.15rem;
  flex: none;
  place-items: center;
  border: 1px solid var(--edge);
  border-radius: 50%;
}

.questions__list button[aria-expanded="true"] span {
  border-color: var(--control);
  background: var(--control);
  color: var(--control-text);
}

.questions__list .site-icon {
  width: 1rem;
  height: 1rem;
}

.questions__answer {
  overflow: hidden;
}

.questions__answer p {
  max-width: 62ch;
  padding-block-end: 1.1rem;
  padding-inline: .125rem 2.5rem;
  color: var(--muted);
}

@media (min-width: 48rem) {
  .questions {
    grid-template-columns: minmax(0, .36fr) minmax(0, .64fr);
  }
}
</style>
