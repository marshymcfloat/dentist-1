<template>
  <main id="main-content" tabindex="-1">
    <VisitHeader
      photo="contact"
      label="Error 404"
      :heading="['Page', 'not found']"
      description="We couldn’t find that page. Head back home or browse our treatment guide."
    >
      <template #actions>
        <RouterLink to="/" class="button button--accent">Back home <SiteIcon name="arrow-right" /></RouterLink>
        <RouterLink to="/treatments" class="button button--outline">Explore treatments</RouterLink>
      </template>
    </VisitHeader>
  </main>
</template>

<script setup>
import VisitHeader from '../components/VisitHeader.vue'
import SiteIcon from '../components/SiteIcon.vue'
import { usePageIntro } from '../composables/usePageIntro.js'
import { usePageMeta } from '../composables/usePageMeta.js'

usePageIntro('not-found')
usePageMeta('Page Not Found | Morrowline Dental', 'Return to the Morrowline Dental homepage or find a treatment.')
</script>

<style scoped>
@media (max-width: 47.99rem) and (orientation: portrait) {
  .button {
    width: 100%;
  }
}
</style>
