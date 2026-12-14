<template>
  <main id="main-content" tabindex="-1">
    <TreatmentHeader class="team-header" :overview="header" />

    <ClinicianProfiles />

    <section class="section" aria-labelledby="approach-title">
      <div class="wide-panel approach on-brand" data-reveal>
        <header>
          <p class="eyebrow">Our approach</p>
          <h2 id="approach-title" class="display">What would make<br /><em>today easier?</em></h2>
        </header>
        <ul>
          <li>
            <SiteIcon name="message" />
            <div>
              <h3>Before we start</h3>
              <p>Tell us what helped at your last visit, or what you wish had gone differently.</p>
            </div>
          </li>
          <li>
            <SiteIcon name="clock" />
            <div>
              <h3>In the chair</h3>
              <p>We’ll agree on a signal to pause. Raise your hand and we’ll stop to give you a break.</p>
            </div>
          </li>
          <li>
            <SiteIcon name="people" />
            <div>
              <h3>When you come back</h3>
              <p>We write down your preferences so the next person you see knows what works for you.</p>
            </div>
          </li>
        </ul>
      </div>
    </section>

    <PracticeGallery />

    <QuestionsSection :items="questions">
      <template #title>Choosing <em>your clinician.</em></template>
    </QuestionsSection>
  </main>
</template>

<script setup>
import SiteIcon from '../components/SiteIcon.vue'
import TreatmentHeader from '../components/TreatmentHeader.vue'
import ClinicianProfiles from '../components/sections/ClinicianProfiles.vue'
import PracticeGallery from '../components/sections/PracticeGallery.vue'
import QuestionsSection from '../components/sections/QuestionsSection.vue'
import { usePageIntro } from '../composables/usePageIntro.js'
import { usePageMeta } from '../composables/usePageMeta.js'

usePageIntro('team')
usePageMeta(
  'Meet Our Dental Team in Ballard, Seattle | Morrowline Dental',
  'Meet the dentists, orthodontist and hygienist at Morrowline Dental. Explore our Ballard practice and choose who you’d like to see at your next visit.'
)

const header = {
  label: 'Our team',
  heading: ['Our', 'team'],
  description: 'Meet the four people who care for your smile at our practice in Ballard, Seattle.',
  image: '/images/team/header.jpg',
  mobileImage: '/images/team/header-mobile.jpg',
  width: 2172,
  height: 724,
  insetPortrait: true,
  target: '#clinicians',
  action: 'Meet the team'
}

const questions = [
  {
    question: 'Can I request someone by name?',
    answer: 'Yes. Choose a clinician above and use the button below their profile. We’ll add their name to your visit request. The front desk will check availability with you before confirming a time.'
  },
  {
    question: 'Who should I see for a first visit?',
    answer: 'Dr. Nina Moreno leads first consultations. If you already have a specific concern, share it with the front desk and we’ll help you decide who to see first.'
  },
  {
    question: 'Can my child and I see the same dentist?',
    answer: 'Dr. Moreno sees both adults and children. Let the front desk know if you’d like appointments on the same day so we can look for times that work together.'
  },
  {
    question: 'What if my treatment involves two clinicians?',
    answer: 'Your first clinician will explain why a colleague could help and introduce you to them. They share your notes, photos and treatment plan so you can pick up where you left off.'
  },
  {
    question: 'Will I see the same person when I come back?',
    answer: 'We’ll try to schedule follow-ups with the same clinician. If you need an earlier appointment, we’ll let you know who else is available so you can choose.'
  }
]
</script>

<style scoped>
.team-header {
  --header-focus: 72% 15%;
  --header-shade: 27%;
}

@media (max-width: 47.99rem) and (orientation: portrait) {
  .team-header :deep(.photo-edge img) {
    height: min(100%, 127vw);
    mask-image: linear-gradient(transparent, black 4rem, black 78%, transparent);
  }
}

@media (min-width: 48rem), (orientation: landscape) {
  /* Keep the group below the navigation even on short, wide screens. */
  .team-header :deep(.photo-edge img) {
    margin-top: 3rem;
    max-height: 37vw;
    mask-image: linear-gradient(transparent, black 3.5rem);
  }

  .team-header :deep(.care-header__copy) {
    width: min(34%, 33ch);
  }
}

@media (min-width: 48rem) and (max-width: 75rem), (min-width: 75rem) and (max-aspect-ratio: 3/2) {
  .team-header {
    min-height: clamp(25rem, 39vw, 34rem);
  }
}

@media (max-width: 62rem) and (orientation: landscape), (min-width: 48rem) and (max-width: 62rem) {
  .team-header :deep(.photo-edge img) {
    mask-image: linear-gradient(transparent, black 3.5rem, black 74%, transparent);
  }
}

@media (max-width: 35rem) and (orientation: landscape) {
  .team-header :deep(.care-header__copy) {
    width: min(90%, 32ch);
  }
}

@media (min-width: 125rem) {
  .team-header :deep(.photo-edge img) {
    width: 125rem;
    margin-inline: auto;
    mask-image: linear-gradient(transparent, black 3.5rem), linear-gradient(90deg, transparent, black 12%, black 93%, transparent);
    mask-composite: intersect;
  }
}

.approach {
  display: grid;
  align-items: center;
  gap: clamp(2rem, 5vw, 5rem);
  background: var(--brand);
}

.approach header {
  text-align: center;
}

.approach .eyebrow {
  justify-content: center;
  color: var(--on-brand-muted);
}

.approach .display {
  margin-top: 1rem;
}

.approach li {
  display: flex;
  align-items: flex-start;
  gap: 1rem;
  padding-block: 1.25rem;
  border-top: 1px solid color-mix(in srgb, var(--on-brand-edge) 60%, transparent);
}

.approach li:last-child {
  padding-bottom: 0;
}

.approach .site-icon {
  width: 1.6rem;
  height: 1.6rem;
  color: var(--brand-accent);
}

.approach h3 {
  font-size: clamp(1.125rem, 1.65vw, 1.375rem);
  line-height: 1.25;
  letter-spacing: -.025em;
  margin-bottom: .35rem;
}

.approach li p {
  color: var(--on-brand-muted);
  text-wrap: pretty;
}

@media (min-width: 48rem) {
  .approach {
    grid-template-columns: 1fr 1.1fr;
  }

  .approach header {
    text-align: left;
  }

  .approach .eyebrow {
    justify-content: flex-start;
  }

  .approach li:first-child {
    border: 0;
    padding-top: 0;
  }
}
</style>
