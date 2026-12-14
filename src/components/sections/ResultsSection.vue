<template>
  <section id="results" class="section results" aria-labelledby="results-title" tabindex="-1">
    <div class="container">
      <header class="section-heading" data-reveal>
        <div>
          <p class="eyebrow">Results · Simulated case</p>
          <h2 id="results-title" class="display">Small changes,<br /><em>side by side.</em></h2>
        </div>
        <p>Drag the handle or use your arrow keys to explore the two sides of this example.</p>
      </header>

      <figure class="comparison" data-reveal>
        <SmileComparison :item="featuredCase" />
      </figure>

      <TreatmentFacts :details="details" />
      <div class="results__more" data-reveal>
        <RouterLink to="/results" class="button button--outline">
          View all results <SiteIcon name="arrow-right" />
        </RouterLink>
      </div>
    </div>
  </section>
</template>

<script setup>
import { formatFee } from '../../dentalContent.js'
import { featuredCase } from '../../smileCases.js'
import SmileComparison from '../SmileComparison.vue'
import TreatmentFacts from '../TreatmentFacts.vue'
import SiteIcon from '../SiteIcon.vue'

const details = [
  { label: 'Treatment', icon: 'tooth-repair', value: featuredCase.title },
  { label: 'Appointments', icon: 'calendar-check', value: 'Two visits over six weeks' },
  { label: 'Fee', icon: 'receipt', value: formatFee(featuredCase.fee) },
  { label: 'Clinician', icon: 'stethoscope', value: featuredCase.clinician }
]
</script>

<style scoped>
.results__more {
  display: flex;
  justify-content: center;
  margin-block-start: 2rem;
}
</style>
