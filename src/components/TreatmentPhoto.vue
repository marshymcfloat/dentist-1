<template>
  <figure class="treatment-photo">
    <img
      :src="treatment.image"
      width="640"
      height="960"
      alt=""
      decoding="async"
      loading="lazy"
      class="treatment-photo__scene"
      :class="'scene-' + treatment.id"
    />
    <p>{{ treatment.category }}</p>
    <figcaption>
      <img :src="person.image" alt="" width="52" height="52" loading="lazy" />
      <span><strong>{{ person.name }}</strong>{{ person.role }}</span>
    </figcaption>
  </figure>
</template>

<script setup>
import { computed } from 'vue'
import { team } from '../dentalContent.js'

const props = defineProps({ treatment: { type: Object, required: true } })
const person = computed(() => team.find(member => member.id === props.treatment.clinician))
</script>

<style scoped>
.treatment-photo {
  position: relative;
  isolation: isolate;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 4rem;
  padding: clamp(.75rem, 2vw, 1.65rem);
  overflow: hidden;
  background: var(--brand-panel);
  color: var(--on-brand);
  font-size: .875rem;
  line-height: 1.35;
  border-radius: clamp(.875rem, 1.5vw, 1.5rem);
}

.treatment-photo__scene, .treatment-photo::after {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  z-index: -1;
  object-fit: cover;
  object-position: center 30%;
}

.treatment-photo::after {
  content: '';
  background: linear-gradient(transparent 54%, rgb(10 36 67 / 35%) 70%, rgb(10 36 67 / 95%));
}

.scene-fillings { object-position: center 51%; }
.scene-aligners, .scene-implants { object-position: center 17%; }
.scene-urgent { object-position: center 25%; }

.treatment-photo p {
  width: fit-content;
  padding: .32rem .55rem;
  border-radius: .25rem;
  background: var(--brand-deep);
}

.treatment-photo figcaption {
  display: flex;
  align-items: center;
  gap: .75rem;
}

.treatment-photo figcaption img {
  flex: none;
  width: 3.25rem;
  aspect-ratio: 1;
  object-fit: cover;
  object-position: center 20%;
  border-radius: 50%;
  border: 2px solid var(--on-brand);
}

.treatment-photo strong {
  display: block;
  margin-bottom: .14rem;
  font-size: 1.125rem;
  letter-spacing: -.02em;
}

@media (max-width: 51.99rem) {
  .treatment-photo {
    aspect-ratio: 1.35;
    max-height: 21rem;
    min-height: 13.5rem;
    width: 100%;
    margin-block: .15rem 1rem;
  }

  .treatment-photo figcaption img {
    width: 2.6rem;
  }

  .treatment-photo strong {
    font-size: 1rem;
  }
}
</style>
