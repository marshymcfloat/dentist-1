<template>
  <a class="skip-link" href="#main-content">Skip to content</a>
  <SiteNavbar :dark="dark" @toggle-theme="dark = !dark" />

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

  <div class="wide-panel visit-panel on-brand">
    <VisitSection :status="status" />
    <SiteFooter />
  </div>
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import SiteFooter from '../components/SiteFooter.vue'
import SiteNavbar from '../components/SiteNavbar.vue'
import DentalHero from '../components/sections/DentalHero.vue'
import FeesSection from '../components/sections/FeesSection.vue'
import FirstVisitSection from '../components/sections/FirstVisitSection.vue'
import PracticeApproach from '../components/sections/PracticeApproach.vue'
import QuestionsSection from '../components/sections/QuestionsSection.vue'
import ResultsSection from '../components/sections/ResultsSection.vue'
import TeamSection from '../components/sections/TeamSection.vue'
import TreatmentSection from '../components/sections/TreatmentSection.vue'
import VisitSection from '../components/sections/VisitSection.vue'
import { usePageIntro } from '../composables/usePageIntro.js'
import { getPracticeSchedule } from '../dentalContent.js'

usePageIntro()

const dark = ref(false)
const status = ref(getPracticeSchedule())
const themeKey = 'morrowline-theme'
let statusTimer

try {
  dark.value = localStorage.getItem(themeKey) === 'dark'
} catch {
  // The theme still works for this visit if storage is unavailable.
}

watch(dark, (isDark) => {
  const theme = isDark ? 'dark' : 'light'
  document.documentElement.dataset.theme = theme
  try {
    localStorage.setItem(themeKey, theme)
  } catch {
    // The active document already has the selected theme.
  }
}, { immediate: true })

onMounted(() => {
  statusTimer = window.setInterval(() => { status.value = getPracticeSchedule() }, 60_000)
})

onBeforeUnmount(() => {
  window.clearInterval(statusTimer)
  delete document.documentElement.dataset.theme
})
</script>

<style scoped>
.visit-panel {
  --panel-margin: clamp(.375rem, .625vw, .75rem);
  display: grid;
  grid-template-columns: minmax(0, 80rem);
  justify-content: center;
  gap: clamp(2.5rem, 5vw, 5rem);
  width: auto;
  margin: var(--section-gap) var(--panel-margin) var(--panel-margin);
  padding-block-end: clamp(1.25rem, 2.5vw, 2.5rem);
  background: linear-gradient(
    145deg,
    color-mix(in srgb, var(--brand-deep) 77%, var(--placeholder-slate)),
    color-mix(in srgb, var(--brand-deep) 91%, var(--placeholder-slate)) 58%,
    var(--brand-deep)
  );
}

@media (max-width: 22rem) {
  .visit-panel {
    padding: .6rem;
  }
}
</style>
