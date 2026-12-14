<template>
  <section id="questions" class="section" aria-labelledby="questions-title" tabindex="-1">
    <div class="container questions">
      <header data-reveal>
        <p class="eyebrow">Frequently asked</p>
        <h2 id="questions-title" class="display">
          <slot name="title">Before<br /><em>you book.</em></slot>
        </h2>
        <p class="section-copy">You can also call the front desk to talk through an appointment.</p>
        <a class="button button--outline" :href="practice.phoneHref"><SiteIcon name="phone" /> {{ practice.phone }}</a>
        <RouterLink class="questions__more" to="/faqs">Browse all FAQs <SiteIcon name="arrow-right" /></RouterLink>
      </header>

      <QuestionList :items="items ?? questions" />
    </div>
  </section>
</template>

<script setup>
import QuestionList from '../QuestionList.vue'
import { practice } from '../../dentalContent.js'
import SiteIcon from '../SiteIcon.vue'

defineProps({ items: Array })

const questions = [
  { question: 'What if it’s been years since my last visit?', answer: 'You can start with a conversation and an exam. We’ll ask about your dental history, what you hope to change, and whether you’d like breaks or explanations along the way.' },
  { question: 'How do I check my insurance coverage?', answer: 'Bring your plan details to the consultation or have them handy when you call. We can help you identify which services to ask your insurer about before treatment.' },
  { question: 'Can I come in without insurance?', answer: 'Yes. We provide a written price for each option. You can also ask about our practice membership or spreading the cost of a longer course of treatment.' },
  { question: 'Can I take breaks during treatment?', answer: 'Yes. Tell your clinician what would help you feel comfortable. You can agree on a hand signal to pause before you get started.' },
  { question: 'Do you offer urgent appointments?', answer: 'Call the front desk so we can check the schedule and understand what has happened. The practice sets aside time each weekday for urgent appointments.' },
  { question: 'Do I have to decide on my first visit?', answer: 'You can take your written plan home. It lists the available options, the timing, and the cost so you can follow up when you’re ready.' }
]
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

.questions__more {
  display: flex;
  width: fit-content;
  align-items: center;
  gap: .6rem;
  margin-top: .4rem;
  min-height: 2.75rem;
  color: var(--accent);
}

.questions__more:hover {
  text-decoration: underline;
  text-underline-offset: .2em;
}

.questions .button {
  margin-block-start: 1rem;
}

@media (min-width: 48rem) {
  .questions {
    grid-template-columns: minmax(0, .36fr) minmax(0, .64fr);
  }
}
</style>
