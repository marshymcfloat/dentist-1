<template>
  <dl class="treatment-facts">
    <div v-for="detail in details" :key="detail.label" data-reveal>
      <dt>
        <SiteIcon :name="detail.icon" class="treatment-facts__icon" />
        {{ detail.label }}
      </dt>
      <dd>{{ detail.value }}</dd>
    </div>
  </dl>
</template>

<script setup>
import SiteIcon from './SiteIcon.vue'

defineProps({ details: { type: Array, required: true } })
</script>

<style scoped>
.treatment-facts {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1.3rem 1rem;
  max-width: 72rem;
  margin-block-start: clamp(1.75rem, 3.5vw, 3.5rem);
  margin-inline: auto;
  text-align: center;
}

.treatment-facts > div {
  display: grid;
  align-content: start;
  gap: .5rem;
  padding-block-start: 1rem;
  border-block-start: 1px solid var(--edge);
}

.treatment-facts dt {
  display: grid;
  justify-items: center;
  gap: .5rem;
  color: var(--muted);
  font-size: .875rem;
}

.treatment-facts__icon {
  width: 1.65rem;
  height: 1.65rem;
  color: var(--accent);
}

.treatment-facts dd {
  font-size: clamp(1rem, 1.4vw, 1.25rem);
  font-weight: 600;
  letter-spacing: -.025em;
  line-height: 1.3;
  text-wrap: balance;
}

@media (min-width: 48rem) {
  .treatment-facts {
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 1.5rem;
  }
}
</style>
