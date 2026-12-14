<template>
  <a class="skip-link" href="#main-content">Skip to content</a>
  <SiteNavbar
    :links="navigation"
    :booking-href="bookingHref"
    :dark="dark"
    @toggle-theme="dark = !dark"
  />

  <RouterView :key="route.path" />

  <div class="wide-panel visit-panel on-brand" :class="{ 'visit-panel--banner': !isContact }">
    <VisitSection v-if="isContact" :status="status">
      <ConsultForm id="visit-request" tabindex="-1" :days="status.bookingDays" data-reveal />
    </VisitSection>
    <VisitBanner v-else />
    <SiteFooter :links="navigation" :status="status" />
  </div>
</template>

<script setup>
import { computed, onBeforeUnmount, onMounted, provide, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import SiteFooter from '../components/SiteFooter.vue'
import SiteNavbar from '../components/SiteNavbar.vue'
import VisitBanner from '../components/sections/VisitBanner.vue'
import VisitSection from '../components/sections/VisitSection.vue'
import ConsultForm from '../components/forms/ConsultForm.vue'
import { getPracticeSchedule, navigation } from '../dentalContent.js'

const route = useRoute()
const isContact = computed(() => route.name === 'contact')
const bookingHref = computed(() => {
  if (route.name === 'book') return route.fullPath.split('#')[0] + '#visit-request'
  if (route.name === 'first-visit') return '/book?treatment=consultation'
  const service = route.meta.treatment
  return service && service.id !== 'urgent' ? '/book?treatment=' + service.id : '/book'
})

const dark = ref(false)
const status = ref(getPracticeSchedule())
provide('practiceStatus', status)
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

.visit-panel--banner {
  display: block;
  padding: 0 0 clamp(1.25rem, 2.5vw, 2.5rem);
  background: var(--brand-deep);
  overflow: clip;
}

.visit-panel--banner .site-footer {
  width: min(80rem, 100% - 2 * var(--gutter));
  margin-inline: auto;
}
</style>
