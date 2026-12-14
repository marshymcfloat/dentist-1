<template>
  <TreatmentHeader class="visit-header" :class="'visit-header--' + photo" :overview="overview">
    <template v-if="$slots.actions" #actions><slot name="actions" /></template>
  </TreatmentHeader>
</template>

<script setup>
import { computed } from 'vue'
import TreatmentHeader from './TreatmentHeader.vue'

const props = defineProps({
  photo: { type: String, required: true },
  label: { type: String, required: true },
  heading: { type: Array, required: true },
  description: { type: String, required: true },
  target: String,
  action: String
})

const overview = computed(() => ({
  ...props, image: '/images/visit/' + props.photo + '.jpg', width: 2172, height: 724
}))
</script>

<style scoped>
.visit-header {
  --header-focus: 76% 36%;
  --header-shade: 37%;
  --mobile-focus: 89%;
  --inset: 3.5rem;
}

.visit-header--first-visit {
  --header-focus: 73% 24%;
  --mobile-focus: 79%;
  --header-shade: 32%;
}

.visit-header--contact {
  --header-focus: 81% 0%;
  --mobile-focus: 85%;
  --inset: 5.2rem;
}

.visit-header--booking {
  --mobile-focus: 84%;
  --header-focus: 76% 64%;
  --inset: 3.5rem;
}

.visit-header :deep(.photo-edge img) {
  margin-top: var(--inset);
  mask-image: linear-gradient(transparent, black var(--inset));
}

@media (max-width: 47.99rem) and (orientation: portrait) {
  .visit-header {
    --image-height: clamp(16.5rem, 77vw, 23rem);
    --inset: 4.5rem;
    min-height: 0;
  }

  .visit-header :deep(.photo-edge img) {
    object-position: var(--mobile-focus) center;
    height: var(--image-height);
  }

  .visit-header :deep(.photo-edge::after) {
    top: var(--inset);
    height: calc(var(--image-height) + 1px);
    background: linear-gradient(transparent 36%, rgb(10 36 67 / 54%) 66%, var(--brand-deep) 98%);
  }

  .visit-header :deep(.care-header__body) {
    padding-top: calc(var(--inset) + var(--image-height) * .66);
  }

  .visit-header--contact {
    --inset: 5.5rem;
  }

  .visit-header--contact :deep(.photo-edge img) {
    mask-image: linear-gradient(transparent, black 2rem);
  }

  .visit-header--booking {
    --image-height: clamp(14rem, 60vw, 19rem);
    --inset: 4rem;
  }

  .visit-header--booking :deep(.care-header__body) {
    padding-top: calc(var(--inset) + var(--image-height) * .72);
  }
}

@media (min-width: 48rem), (orientation: landscape) {
  .visit-header--booking {
    min-height: clamp(23rem, 45dvh, 32rem);
  }

  .visit-header--booking :deep(.photo-edge img) {
    height: calc(100% - var(--inset));
  }

  .visit-header :deep(.care-header__copy) {
    width: min(45%, 36ch);
  }

  .visit-header :deep(h1) {
    font-size: clamp(2.125rem, 5.25vw, 5.25rem);
  }

  .visit-header--contact :deep(.photo-edge img) {
    height: calc(100% - var(--inset));
    mask-image: linear-gradient(transparent, black 2.5rem);
  }
}

@media (min-width: 48rem) and (max-width: 74rem), (orientation: landscape) and (max-width: 48rem) {
  .visit-header {
    min-height: clamp(24rem, 40vw, 30rem);
  }

  .visit-header :deep(.care-header__copy) {
    width: 43%;
  }

  .visit-header--first-visit :deep(.photo-edge img) {
    max-height: 49vw;
    mask-image: linear-gradient(transparent, black 3rem, black 75%, transparent);
  }
}

@media (min-width: 125rem) {
  .visit-header :deep(.photo-edge img) {
    width: 125rem;
    margin-inline: auto;
    mask-image: linear-gradient(transparent, black var(--inset)), linear-gradient(90deg, transparent, black 12%, black 90%, transparent);
    mask-composite: intersect;
  }
}
</style>
