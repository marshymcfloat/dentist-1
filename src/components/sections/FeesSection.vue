<template>
  <section id="fees" class="section fees" aria-labelledby="fees-title" tabindex="-1">
    <div class="container">
      <header class="section-heading" data-reveal>
        <div>
          <p class="eyebrow">Fees & insurance</p>
          <h2 id="fees-title" class="display">Make room<br /><em>in your budget.</em></h2>
        </div>
        <p>Choose a treatment and set the percentage your insurance would cover. Adjust your coverage or membership to see how your share changes.</p>
      </header>

      <FeeCalculator />

      <ul class="fees__notes">
        <li v-for="note in notes" :key="note.title" data-reveal>
          <span class="fees__note-icon" aria-hidden="true"><SiteIcon :name="note.icon" /></span>
          <div><h3>{{ note.title }}</h3><p>{{ note.copy }}</p></div>
        </li>
      </ul>
      <div class="fees__more" data-reveal>
        <RouterLink class="button button--outline" to="/fees">
          Fees &amp; insurance guide <SiteIcon name="arrow-right" />
        </RouterLink>
      </div>
    </div>
  </section>
</template>

<script setup>
import FeeCalculator from '../FeeCalculator.vue'
import SiteIcon from '../SiteIcon.vue'

const notes = [
  { icon: 'shield', title: 'Help with coverage', copy: 'Have your plan details handy and we’ll walk through the questions to ask your insurer.' },
  { icon: 'wallet', title: 'A practice membership', copy: 'A monthly option for routine visits and a discount on treatment if you pay out of pocket.' },
  { icon: 'calendar', title: 'Flexible payment timing', copy: 'Ask about splitting larger treatment fees across appointments.' }
]
</script>

<style scoped>
.fees {
  padding-block-start: calc(var(--section-gap) + clamp(.3rem, 1.95vw, 2.3rem));
}

.fees .section-heading {
  grid-template-columns: minmax(0, 1fr);
  justify-items: center;
  text-align: center;
}

.fees .section-heading p {
  justify-content: center;
  max-width: 42ch;
}

.fees__notes {
  display: grid;
  gap: 1.1rem 1.75rem;
  margin-block-start: clamp(1.65rem, 4vw, 3rem);
}

.fees__notes li {
  display: grid;
  justify-items: center;
  align-content: start;
  gap: .75rem;
  padding-block-start: 1.35rem;
  border-top: 1px solid var(--edge);
  text-align: center;
}

.fees__note-icon {
  display: grid;
  width: 2.5rem;
  height: 2.5rem;
  place-items: center;
  border: 1px solid var(--edge);
  border-radius: 50%;
  color: var(--accent);
}

.fees__notes h3 {
  margin-block-end: .25rem;
  font-weight: 600;
}

.fees__notes p {
  max-width: 40ch;
  margin-inline: auto;
  color: var(--muted);
  font-size: .9375rem;
  text-wrap: balance;
}

.fees__more {
  display: flex;
  justify-content: center;
  margin-block-start: 2rem;
}

@media (min-width: 48rem) {
  .fees__notes {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}
</style>
