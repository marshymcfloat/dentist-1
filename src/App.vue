<template>
  <router-view />
</template>

<script setup>
import { onBeforeUnmount, onMounted } from 'vue'
import 'lenis/dist/lenis.css'
import { destroySmoothScroll, initSmoothScroll } from './utils/smoothScroll.js'

onMounted(initSmoothScroll)
onBeforeUnmount(destroySmoothScroll)
</script>
