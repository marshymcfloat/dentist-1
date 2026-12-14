<template>
  <main id="main-content" tabindex="-1">
    <DentalHero />
    <PracticeApproach />
    <TreatmentSection />
    <FirstVisitSection />
    <ResultsSection />
    <FeesSection />
    <TeamSection />
    <QuestionsSection />
  </main>
</template>

<script setup>
import DentalHero from '../components/sections/DentalHero.vue'
import FeesSection from '../components/sections/FeesSection.vue'
import FirstVisitSection from '../components/sections/FirstVisitSection.vue'
import PracticeApproach from '../components/sections/PracticeApproach.vue'
import QuestionsSection from '../components/sections/QuestionsSection.vue'
import ResultsSection from '../components/sections/ResultsSection.vue'
import TeamSection from '../components/sections/TeamSection.vue'
import TreatmentSection from '../components/sections/TreatmentSection.vue'
import { usePageIntro } from '../composables/usePageIntro.js'

usePageIntro()
</script>
