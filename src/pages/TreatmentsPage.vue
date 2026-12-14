<template>
  <main id="main-content" tabindex="-1">
    <TreatmentHeader />

    <TreatmentGuide />

    <FirstVisitSection eyebrow="Your care plan" :items="steps">
      <template #title>From first visit<br /> <em>to follow-up.</em></template>
      Your first consultation is {{ formatFee(practice.consultFee) }} for an hour. You’ll leave with a written plan and time to think it over.
    </FirstVisitSection>

    <QuestionsSection :items="questions">
      <template #title>Treatment<br /> <em>questions.</em></template>
    </QuestionsSection>
  </main>
</template>

<script setup>
import TreatmentHeader from '../components/TreatmentHeader.vue'
import { usePageMeta } from '../composables/usePageMeta.js'
import FirstVisitSection from '../components/sections/FirstVisitSection.vue'
import QuestionsSection from '../components/sections/QuestionsSection.vue'
import TreatmentGuide from '../components/sections/TreatmentGuide.vue'
import { formatFee, practice } from '../dentalContent.js'
import { usePageIntro } from '../composables/usePageIntro.js'

usePageIntro('treatments')
usePageMeta(
  'Dental Treatments in Ballard, Seattle | Morrowline Dental',
  'Explore seven treatments at Morrowline Dental in Ballard. Compare typical fees, visit lengths and what to expect at each appointment.'
)

const steps = [
  { title: 'Tell us what’s changed', copy: 'We start with your questions and an exam. If a photo or scan would help, we’ll show you what we see.' },
  { title: 'Choose a plan', copy: 'Compare the options, the visits involved and the cost of each. You decide what to start and what can wait.' },
  { title: 'Check back in', copy: 'After treatment, we talk through care at home and agree on when to see you again.' }
]

const questions = [
  {
    question: 'What should I book if I’m unsure?',
    answer: 'Choose “First consultation” on the request form. Tell us what you’ve noticed or what you’d like to change. We can talk through the options together.'
  },
  {
    question: 'Is the consultation included in the treatment fee?',
    answer: 'The first consultation is a separate ' + formatFee(practice.consultFee) + ' visit. The ranges above are for each treatment. Your written plan lists the fees that apply to you.'
  },
  {
    question: 'Does the time listed mean one appointment?',
    answer: 'Times in minutes describe a typical appointment. For clear aligners and implants, the months shown cover the full course of treatment, including time between visits.'
  },
  {
    question: 'Can I plan more than one treatment at a time?',
    answer: 'Yes. Bring all your questions to your consultation. We’ll explain which appointments can fit together and which need time in between, then put the sequence and fees in writing.'
  },
  {
    question: 'How can I check what my insurance will cover?',
    answer: 'Bring your plan details or have them ready when you call. We can go through the treatment names and fees with you so you know what to ask your insurer.'
  },
  {
    question: 'Who do I contact for an urgent visit?',
    answer: 'Call the front desk at ' + practice.phone + ' so we can check the schedule with you. We set aside time for urgent visits each weekday.'
  }
]
</script>
