<template>
  <div class="questions__list">
    <article
      v-for="(item, index) in items"
      v-show="!matches || matches.includes(item)"
      :key="item.question"
      :data-reveal="matches ? undefined : ''"
    >
      <h3>
        <button
          :id="'question-' + index"
          type="button"
          :aria-expanded="active === index"
          :aria-controls="'answer-' + index"
          @click="active = active === index ? -1 : index"
        >
          {{ item.question }}
          <span aria-hidden="true"><SiteIcon :name="active === index ? 'minus' : 'plus'" /></span>
        </button>
      </h3>
      <AccordionPanel
        :id="'answer-' + index"
        :expanded="active === index"
        class="questions__answer"
        role="region"
        :aria-labelledby="'question-' + index"
      >
        <p>{{ item.answer }}</p>
        <RouterLink v-if="item.to" :to="item.to">
          {{ item.link }} <SiteIcon name="arrow-right" />
        </RouterLink>
      </AccordionPanel>
    </article>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'
import AccordionPanel from './AccordionPanel.vue'
import SiteIcon from './SiteIcon.vue'

// Filtering keeps each accordion mounted and its accessible IDs stable.
const props = defineProps({ items: { type: Array, required: true }, matches: Array })
const active = ref(-1)
watch(() => props.matches ?? props.items, () => { active.value = -1 })
</script>

<style scoped>
.questions__list article {
  border-top: 1px solid var(--edge);
}

.questions__list {
  border-bottom: 1px solid var(--edge);
}

.questions__list button {
  display: flex;
  width: 100%;
  min-height: clamp(3.65rem, 4.25vw, 5.125rem);
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: .6rem .125rem;
  font-size: clamp(1rem, 1.7vw, 1.375rem);
  font-weight: 500;
  letter-spacing: -.02em;
  line-height: 1.3;
  text-align: left;
}

.questions__list button:hover {
  color: var(--accent);
}

.questions__list button span {
  display: grid;
  width: 2.15rem;
  height: 2.15rem;
  flex: none;
  place-items: center;
  border: 1px solid var(--edge);
  border-radius: 50%;
}

.questions__list button[aria-expanded="true"] span {
  border-color: var(--control);
  background: var(--control);
  color: var(--control-text);
}

.questions__list .site-icon {
  width: 1rem;
  height: 1rem;
}

.questions__answer p {
  max-width: 62ch;
  padding-block-end: 1.1rem;
  padding-inline: .125rem 2.5rem;
  color: var(--muted);
}

.questions__answer a {
  display: inline-flex;
  align-items: center;
  gap: .5rem;
  min-height: 2.75rem;
  margin: -.75rem .125rem .75rem;
  color: var(--accent);
}

.questions__answer a:hover {
  text-decoration: underline;
  text-underline-offset: .2em;
}
</style>
