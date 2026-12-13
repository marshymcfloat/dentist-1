<template>
  <section id="visit" class="visit" aria-labelledby="visit-title" tabindex="-1">
    <div class="visit__grid">
      <div class="visit__information">
        <p class="eyebrow" data-reveal>Visit the practice</p>
        <h2 id="visit-title" class="display" data-reveal>See you<br /><em>in Ballard.</em></h2>
        <p class="section-copy" data-reveal>Bring your questions, insurance details if you have them, and anything you’d like us to know about your visit.</p>
        <PracticeStatus :status="status" data-reveal />

        <address class="visit__details">
          <div class="visit__address" data-reveal>
            <h3><SiteIcon name="map-pin" />Find us</h3>
            <p>{{ practice.address }}<br />{{ practice.city }}</p>
          </div>
          <div class="visit__hours" data-reveal>
            <h3><SiteIcon name="clock" />Opening hours</h3>
            <p v-for="hours in practice.hours" :key="hours.label">
              <span>{{ hours.label }}</span>
              <span class="visit__separator"> · </span>
              <span>{{ hours.display }}</span>
            </p>
          </div>
          <div class="visit__contact" data-reveal>
            <h3><SiteIcon name="phone" />Call us</h3>
            <a :href="practice.phoneHref">{{ practice.phone }}</a>
          </div>
          <div class="visit__contact" data-reveal>
            <h3><SiteIcon name="mail" />Write to us</h3>
            <a :href="'mailto:' + practice.email">{{ practice.email }}</a>
          </div>
        </address>
      </div>

      <ConsultForm :days="status.bookingDays" data-reveal />
    </div>
  </section>
</template>

<script setup>
import { practice } from '../../dentalContent.js'
import ConsultForm from '../forms/ConsultForm.vue'
import PracticeStatus from '../PracticeStatus.vue'
import SiteIcon from '../SiteIcon.vue'

defineProps({ status: { type: Object, required: true } })
</script>

<style scoped>
.visit {
  scroll-margin-block-start: clamp(1.35rem, 4.2vw, 5rem);
}

.visit__grid, .visit__information {
  display: grid;
  gap: 1.15rem;
  align-content: center;
}

.visit__grid {
  grid-template-columns: minmax(0, 1fr);
  align-items: center;
  gap: 2rem clamp(2rem, 6vw, 6.5rem);
}

.visit__details {
  --detail-rule: color-mix(in srgb, var(--on-brand-edge) 45%, transparent);
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  border-top: 1px solid var(--detail-rule);
  font-style: normal;
}

.visit__details h3 {
  font-size: .875rem;
  font-weight: 600;
}

.visit__details a {
  display: inline-flex;
  min-height: 2.75rem;
  align-items: center;
  overflow-wrap: anywhere;
  text-decoration: underline;
  text-decoration-color: var(--on-brand-edge);
  text-underline-offset: .22em;
}

.visit__details a:hover {
  text-decoration-color: currentColor;
}

@media (max-width: 51.99rem) {
  .visit__information {
    grid-template-columns: minmax(0, 1fr);
    justify-items: center;
    gap: .95rem;
    padding-block-start: 1rem;
    text-align: center;
    text-wrap: balance;
  }

  .visit__information .eyebrow {
    justify-content: center;
  }

  .visit__details {
    width: min(100%, 32rem);
    margin-block-start: .625rem;
    border-bottom: 1px solid var(--detail-rule);
    font-size: .9375rem;
    text-align: start;
    text-wrap: wrap;
  }

  .visit__details > div + div {
    border-top: 1px solid var(--detail-rule);
  }

  .visit__details h3 {
    display: flex;
    align-items: center;
    gap: .55rem;
    color: var(--brand-accent);
  }

  .visit__address, .visit__contact, .visit__hours p {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    column-gap: .75rem;
  }

  .visit__address, .visit__hours {
    padding-block: .95rem;
  }

  .visit__address p {
    text-align: end;
  }

  .visit__hours {
    display: grid;
    gap: .35rem;
    font-variant-numeric: tabular-nums;
  }

  .visit__hours h3 {
    margin-block-end: .2rem;
  }

  .visit__hours p span:first-child {
    color: var(--on-brand-muted);
  }

  .visit__separator {
    display: none;
  }

  .visit__contact {
    padding-block: .375rem;
  }
}

@media (max-width: 23rem) {
  .visit__information {
    padding-inline: .5rem;
  }

  .visit__contact {
    display: block;
    padding-block: .75rem .25rem;
  }

  .visit__contact a {
    margin-inline-start: 1.8rem;
  }
}

@media (min-width: 52rem) {
  .visit__grid {
    grid-template-columns: minmax(0, 1fr) minmax(20rem, .72fr);
  }

  .visit__details {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: .85rem 1rem;
    margin-block-start: 1.15rem;
    padding-block-start: 1.25rem;
    border-color: var(--on-brand-edge);
  }

  .visit__details h3 {
    margin-block-end: .15rem;
    color: var(--on-brand-muted);
  }

  .visit__details .site-icon {
    display: none;
  }
}
</style>
