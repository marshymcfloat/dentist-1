<template>
  <a v-if="treatment.id === 'urgent'" :href="practice.phoneHref">
    <SiteIcon name="phone" /> Call {{ practice.phone }}
  </a>
  <RouterLink v-else :to="{ name: 'book', query: { treatment: treatment.id } }">
    Request a visit <SiteIcon name="arrow-up-right" />
  </RouterLink>
</template>

<script setup>
import SiteIcon from './SiteIcon.vue'
import { practice } from '../dentalContent.js'

defineProps({ treatment: { type: Object, required: true } })
</script>
