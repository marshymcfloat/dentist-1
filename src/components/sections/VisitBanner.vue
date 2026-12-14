<template>
  <section id="visit" class="visit-banner" aria-labelledby="visit-title" tabindex="-1">
    <div class="visit-banner__photo">
      <img
        src="/images/morrowline-reception.jpg"
        width="2041"
        height="770"
        loading="lazy"
        decoding="async"
        alt=""
      />
    </div>
    <div class="container">
      <div class="visit-banner__content">
        <p class="eyebrow" data-reveal>{{ home ? practice.neighborhood : booking ? 'Front desk' : 'Appointments' }}</p>
        <h2 v-if="booking" id="visit-title" class="display" data-reveal>Prefer to <em>talk?</em></h2>
        <h2 v-else id="visit-title" class="display" data-reveal>Let’s plan <em>your visit.</em></h2>
        <p class="section-copy" data-reveal>{{ description }}</p>
        <div class="visit-banner__actions" data-reveal>
          <RouterLink v-if="home" to="/contact" class="button button--accent">
            Contact us <SiteIcon name="arrow-up-right" />
          </RouterLink>
          <a v-else-if="booking" :href="practice.phoneHref" class="button button--accent">
            <SiteIcon name="phone" /> {{ practice.phone }}
          </a>
          <TreatmentAction
            v-else-if="$route.meta.treatment"
            :treatment="$route.meta.treatment"
            class="button button--accent"
          />
          <RouterLink v-else :to="$route.name === 'first-visit' ? '/book?treatment=consultation' : '/book'" class="button button--accent">
            Request a visit <SiteIcon name="arrow-up-right" />
          </RouterLink>
          <RouterLink to="/contact#hours" class="button button--outline">
            <SiteIcon name="map-pin" /> Hours &amp; location
          </RouterLink>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { practice } from '../../dentalContent.js'
import SiteIcon from '../SiteIcon.vue'
import TreatmentAction from '../TreatmentAction.vue'

const route = useRoute()
const home = computed(() => route.name === 'home')
const booking = computed(() => route.name === 'book')
const description = computed(() => {
  if (home.value) return 'Find our Ballard office, ask the front desk a question or request a time to come in.'
  if (booking.value) return 'Call the front desk if you’re unsure which visit to choose or need to change an appointment.'
  return 'Tell us what’s on your mind and when you’re free. We’ll help you find the right appointment.'
})
</script>

<style scoped>
.visit-banner {
  --photo-height: clamp(16rem, 78vw, 25rem);
  position: relative;
  isolation: isolate;
  padding-block: calc(var(--photo-height) * .72) clamp(2.5rem, 6vw, 4rem);
}

.visit-banner__photo {
  position: absolute;
  inset: 0 0 auto;
  z-index: -1;
  height: var(--photo-height);
}

.visit-banner__photo img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: 92% 20%;
}

.visit-banner__photo::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(transparent 36%, rgb(10 36 67 / 76%) 70%, var(--brand-deep) 99%);
}

.visit-banner__content {
  display: grid;
  justify-items: center;
  gap: 1rem;
  text-align: center;
  text-wrap: balance;
}

.visit-banner__content .section-copy {
  max-width: 42ch;
}

.visit-banner__actions {
  display: grid;
  gap: .75rem;
  width: min(100%, 26rem);
  margin-block-start: .6rem;
}

.visit-banner__actions .button {
  width: 100%;
}

@media (min-width: 32rem) {
  .visit-banner__actions {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (min-width: 48rem) {
  .visit-banner {
    display: grid;
    align-items: center;
    min-height: clamp(25rem, 35vw, 40rem);
    padding-block: 4rem;
  }

  .visit-banner__photo {
    height: 100%;
  }

  .visit-banner__photo img {
    object-position: 75% 10%;
  }

  .visit-banner__photo::after {
    background:
      linear-gradient(0deg, var(--brand-deep) 2%, transparent 35%),
      linear-gradient(90deg, rgb(10 36 67 / 94%), rgb(10 36 67 / 77%) 40%, transparent 69%);
  }

  .visit-banner__content {
    justify-items: start;
    text-align: start;
    width: 55%;
    gap: 1.25rem;
  }

  .visit-banner__actions {
    display: flex;
    flex-wrap: wrap;
    width: 100%;
  }

  .visit-banner__actions .button {
    width: fit-content;
  }
}
</style>
