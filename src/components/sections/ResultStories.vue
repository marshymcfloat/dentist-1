<template>
  <section class="section" aria-labelledby="stories-title">
    <div class="wide-panel stories on-brand" data-reveal>
      <div class="stories__intro">
        <p class="eyebrow">Fictional patient stories</p>
        <h2 id="stories-title" class="display">In their<br /> <em>own words.</em></h2>
      </div>
      <div ref="quotes" class="stories__quotes" aria-live="polite" aria-atomic="true">
        <figure v-for="(item, i) in smileCases" :key="item.id" :aria-hidden="i !== active">
          <SiteIcon class="stories__mark" name="quote" />
          <blockquote>{{ item.story }}</blockquote>
          <figcaption>
            <strong><SiteIcon name="user" />{{ item.name }}</strong>
            <span>{{ item.title }}</span>
          </figcaption>
        </figure>
      </div>
      <div class="stories__controls">
        <button type="button" class="icon-button" aria-label="Previous story" @click="move(-1)">
          <SiteIcon name="arrow-left" />
        </button>
        <span>{{ active + 1 }} / {{ smileCases.length }}</span>
        <button type="button" class="icon-button" aria-label="Next story" @click="move(1)">
          <SiteIcon name="arrow-right" />
        </button>
      </div>
    </div>
  </section>
</template>

<script setup>
import { onBeforeUnmount, ref } from 'vue'
import gsap from 'gsap'
import { smileCases } from '../../smileCases.js'
import SiteIcon from '../SiteIcon.vue'

const active = ref(0)
const quotes = ref(null)
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
let swap

function move(direction) {
  const before = quotes.value.children[active.value]
  active.value = (active.value + direction + smileCases.length) % smileCases.length
  const after = quotes.value.children[active.value]
  swap?.revert()
  if (reduced.matches) return

  swap = gsap.timeline({ defaults: { ease: 'power2.out' } })
    .fromTo(before, { opacity: 1 }, { opacity: 0, x: -10 * direction, duration: .15, clearProps: 'opacity,transform' })
    .fromTo(after, { opacity: 0, x: 14 * direction }, {
      opacity: 1, x: 0, duration: .32, clearProps: 'opacity,transform'
    }, .1)
}

onBeforeUnmount(() => swap?.kill())
</script>

<style scoped>
.stories {
  display: grid;
  gap: 1.75rem;
  padding-block: clamp(2rem, 5vw, 5rem);
  background: var(--brand);
}

.stories__intro {
  text-align: center;
}

.stories .eyebrow {
  color: var(--on-brand-muted);
  justify-content: center;
}

.stories .display {
  margin-top: .85rem;
}

.stories .display em {
  color: var(--on-brand-muted);
}

.stories__intro br {
  display: none;
}

.stories__quotes {
  display: grid;
  align-items: center;
  min-width: 0;
}

.stories__quotes figure {
  grid-area: 1 / 1;
  min-width: 0;
}

.stories__quotes figure[aria-hidden="true"] {
  opacity: 0;
  pointer-events: none;
  user-select: none;
}

.stories__mark {
  display: block;
  width: 2rem;
  height: 2rem;
  margin-bottom: .75rem;
  fill: currentColor;
  stroke: none;
  color: var(--brand-accent);
}

.stories blockquote {
  font-size: clamp(1.375rem, 2.4vw, 2rem);
  line-height: 1.32;
  letter-spacing: -.03em;
  text-wrap: pretty;
}

.stories figcaption, .stories figcaption strong, .stories__controls {
  display: flex;
  align-items: center;
  gap: .5rem;
}

.stories figcaption {
  justify-content: space-between;
  flex-wrap: wrap;
  padding-top: 1rem;
  margin-top: 1.5rem;
  border-top: 1px solid var(--on-brand-edge);
  font-size: .875rem;
}

.stories figcaption span {
  color: var(--on-brand-muted);
}

.stories__controls {
  justify-content: center;
  gap: 1rem;
  font-size: .875rem;
  font-variant-numeric: tabular-nums;
}

.stories__controls button {
  border-color: var(--on-brand-edge);
}

.stories__controls button:hover {
  background: var(--on-brand);
  color: var(--brand);
}

@media (min-width: 48rem) {
  .stories {
    grid-template-columns: .78fr 1.22fr;
    align-items: center;
    column-gap: clamp(2rem, 6vw, 6rem);
  }

  .stories__intro {
    text-align: left;
    align-self: end;
  }

  .stories__intro br {
    display: inline;
  }

  .stories__quotes {
    grid-area: 1 / 2 / 3 / 3;
  }

  .stories__controls, .stories .eyebrow {
    justify-content: start;
    align-self: start;
  }
}
</style>
