<template>
  <section id="treatments" class="section" aria-labelledby="treatment-title" tabindex="-1">
    <div class="container">
      <header class="section-heading" data-reveal>
        <div>
          <p class="eyebrow">Treatments</p>
          <h2 id="treatment-title" class="display">Care for the smile<br /><em>you have.</em></h2>
        </div>
        <p>From your twice-yearly clean to a treatment you’ve been considering for a while.</p>
      </header>

      <ul class="featured" aria-label="Featured treatments">
        <li v-for="treatment in featured" :key="treatment.id" data-reveal>
          <RouterLink class="featured-card" :to="'/treatments/' + treatment.slug">
            <div class="featured-card__image media-placeholder" aria-hidden="true">
              <img
                v-if="treatment.image"
                :src="treatment.image"
                width="640"
                height="960"
                alt=""
                loading="lazy"
                decoding="async"
              />
            </div>
            <p class="featured-card__category">{{ treatment.category }}</p>
            <div class="featured-card__body">
              <h3>{{ treatment.title }}</h3>
              <p>
                <span>From {{ formatFee(treatment.fee[0]) }}</span>
                <span class="featured-card__separator"> · </span>
                <span>{{ treatment.duration }}</span>
              </p>
              <span class="featured-card__arrow" aria-hidden="true"><SiteIcon name="arrow-up-right" /></span>
            </div>
          </RouterLink>
        </li>
      </ul>

      <div class="treatment-list">
        <header data-reveal>
          <h3 id="all-treatments-title">All treatments</h3>
          <p>Starting fees and typical appointment times.</p>
        </header>
        <ul ref="rows" aria-labelledby="all-treatments-title" role="list">
          <li v-for="treatment in treatments" :key="treatment.id" data-reveal>
            <RouterLink :id="'care-' + treatment.id" class="treatment-row" :to="'/treatments/' + treatment.slug">
              <span class="treatment-row__highlight" aria-hidden="true"></span>
              <span class="treatment-row__icon" aria-hidden="true"><SiteIcon :name="treatment.icon" /></span>
              <h4>{{ treatment.title }}</h4>
              <p class="treatment-row__description">{{ treatment.description }}</p>
              <p class="treatment-row__meta">
                <strong>From {{ formatFee(treatment.fee[0]) }}</strong>
                <span class="treatment-row__duration"><SiteIcon name="clock" />{{ treatment.duration }}</span>
              </p>
            </RouterLink>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import gsap from 'gsap'
import { formatFee, treatments } from '../../dentalContent.js'
import SiteIcon from '../SiteIcon.vue'

const featured = treatments.filter(({ featured }) => featured)
const rows = ref(null)
const hoverMotion = gsap.matchMedia()

onMounted(() => {
  hoverMotion.add('(hover: hover) and (prefers-reduced-motion: no-preference)', () => {
    const listeners = new AbortController()
    const options = { signal: listeners.signal }

    for (const row of rows.value.children) {
      const hover = gsap.timeline({ paused: true, defaults: { duration: .24, ease: 'power2.out' } })
        .to(row.querySelector('.treatment-row__highlight'), { opacity: 1 }, 0)
        .to(row.querySelector('.treatment-row__icon'), { y: -2, scale: 1.06 }, 0)

      row.addEventListener('pointerenter', (event) => {
        if (event.pointerType !== 'touch') hover.play()
      }, options)
      row.addEventListener('pointerleave', () => hover.reverse(), options)
    }

    return () => listeners.abort()
  })
})

onBeforeUnmount(() => hoverMotion.revert())
</script>

<style scoped>
@media (max-width: 47.99rem) {
  .section-heading {
    justify-items: center;
    text-align: center;
    text-wrap: balance;
  }

  .section-heading .eyebrow {
    justify-content: center;
  }
}

.featured {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: clamp(.5rem, 2.5vw, .75rem);
}

.featured li {
  min-width: 0;
}

.featured li:nth-child(2) { --placeholder-color: var(--placeholder-frost); }
.featured li:nth-child(3) { --placeholder-color: var(--placeholder-sky); }
.featured li:nth-child(4) { --placeholder-color: var(--placeholder-periwinkle); }

.featured-card {
  position: relative;
  display: flex;
  aspect-ratio: 2 / 3;
  align-items: end;
  overflow: hidden;
  border-radius: .85rem;
  background: var(--brand-panel);
  color: var(--on-brand);
  isolation: isolate;
}

.featured-card:focus-visible {
  outline-offset: -4px;
}

.featured-card:hover .featured-card__arrow {
  background: var(--brand-accent);
  color: var(--brand-deep);
}

.featured-card__image {
  position: absolute;
  z-index: -1;
  inset: 0;
}

.featured-card__image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.featured-card__image::after {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    180deg,
    color-mix(in srgb, var(--brand-deep) 9%, transparent),
    transparent 28%,
    color-mix(in srgb, var(--brand-deep) 28%, transparent) 50%,
    color-mix(in srgb, var(--brand-deep) 78%, transparent) 76%,
    var(--brand-deep)
  );
  content: '';
}

.featured-card__category {
  position: absolute;
  top: .9rem;
  left: .9rem;
  padding: .25rem .5rem;
  border-radius: .2rem;
  background: var(--brand-deep);
  font-size: .875rem;
}

.featured-card__body {
  position: relative;
  display: grid;
  width: 100%;
  align-content: start;
  gap: .35rem;
  padding: 1rem 3.15rem 1.2rem 1rem;
}

.featured-card__body h3 {
  font-size: var(--card-title-size);
  letter-spacing: -.035em;
  line-height: 1.08;
}

.featured-card__body p {
  color: var(--on-brand-muted);
  font-size: .875rem;
}

.featured-card__arrow {
  position: absolute;
  right: .9rem;
  bottom: 1rem;
  display: grid;
  width: 2.3rem;
  height: 2.3rem;
  place-items: center;
  border: 1px solid var(--on-brand-edge);
  border-radius: 50%;
}

.featured-card__arrow .site-icon {
  width: 1rem;
  height: 1rem;
}

@media (max-width: 47.99rem) {
  .featured-card {
    --card-inset: clamp(.5rem, 2.75vw, 1rem);
    width: 100%;
    min-height: 14rem;
  }

  .featured-card__category {
    top: var(--card-inset);
    left: var(--card-inset);
    max-width: calc(100% - 2 * var(--card-inset));
    padding: .25rem .375rem;
    line-height: 1.25;
  }

  .featured-card__body {
    grid-template-columns: minmax(0, 1fr) auto;
    align-items: center;
    gap: .375rem;
    padding: var(--card-inset);
  }

  .featured-card__body h3 {
    grid-column: 1 / -1;
    font-size: clamp(1.125rem, 4.7vw, 1.625rem);
    text-wrap: balance;
    text-shadow: 0 1px 4px var(--brand-deep);
  }

  .featured-card__body p {
    display: grid;
    line-height: 1.35;
  }

  .featured-card__separator {
    display: none;
  }

  .featured-card__arrow {
    position: static;
    width: 1.875rem;
    height: 1.875rem;
  }
}

@media (max-width: 22rem) {
  .featured-card__arrow {
    display: none;
  }
}

.treatment-list {
  margin-block-start: clamp(2.75rem, 6vw, 5.5rem);
}

.treatment-list > header {
  display: grid;
  gap: .35rem;
  margin-block-end: 1.5rem;
  text-align: center;
  text-wrap: balance;
}

.treatment-list h3 {
  font-size: clamp(1.625rem, 6.75vw, 2rem);
  font-weight: 600;
  letter-spacing: -.045em;
  line-height: 1.15;
}

.treatment-list > header p,
.treatment-row__description {
  color: var(--muted);
  font-size: .9375rem;
  line-height: 1.5;
}

.treatment-list ul {
  border-block-end: 1px solid var(--edge);
}

.treatment-row {
  --highlight-surface: color-mix(in srgb, var(--accent) 6%, transparent);

  position: relative;
  display: grid;
  grid-template-columns: 1.5rem minmax(0, 1fr);
  grid-template-areas:
    "icon title"
    "description description"
    "meta meta";
  align-items: center;
  gap: .5rem .55rem;
  padding-block: 1.125rem;
  padding-inline: clamp(.5rem, 1.2vw, 1rem);
  border-block-start: 1px solid var(--edge);
  isolation: isolate;
}

.treatment-row:target {
  border-block-start-color: var(--accent);
  background: var(--highlight-surface);
}

.treatment-row__highlight {
  position: absolute;
  z-index: -1;
  inset: 0;
  background: var(--highlight-surface);
  opacity: 0;
  pointer-events: none;
}

.treatment-row__icon {
  grid-area: icon;
  display: grid;
  place-items: center;
  color: var(--accent);
}

.treatment-row__icon .site-icon {
  width: 1.5rem;
  height: 1.5rem;
}

.treatment-row h4 {
  grid-area: title;
  font-size: 1.125rem;
  font-weight: 600;
  letter-spacing: -.03em;
  line-height: 1.2;
}

.treatment-row:is(:hover, :focus-visible) h4 {
  color: var(--accent);
}

.treatment-row__description {
  grid-area: description;
  max-width: 56ch;
  text-wrap: pretty;
}

.treatment-row__meta {
  grid-area: meta;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: .3rem .9rem;
  font-size: .875rem;
  font-variant-numeric: tabular-nums;
}

.treatment-row__duration {
  display: inline-flex;
  align-items: center;
  gap: .35rem;
  color: var(--muted);
}

.treatment-row__duration .site-icon {
  width: 1rem;
  height: 1rem;
}

@media (max-width: 47.99rem) {
  .treatment-row__meta strong {
    color: var(--accent);
    font-size: .9375rem;
  }
}

@media (min-width: 36rem) {
  .treatment-row {
    grid-template-columns: 1.5rem minmax(0, 1fr) 7.75rem;
    grid-template-areas: "icon title meta" ". description meta";
  }

  .treatment-row__meta {
    display: grid;
    justify-content: end;
    justify-items: end;
    gap: .3rem;
  }
}

@media (hover: hover) and (prefers-reduced-motion: reduce) {
  .treatment-row:hover .treatment-row__highlight {
    opacity: 1;
  }
}

@media (min-width: 48rem) {
  .featured {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }

  .featured-card__body {
    padding-inline-end: 1rem;
    padding-block-end: 3.35rem;
  }

  .treatment-list > header {
    margin-block-end: clamp(1rem, 2.5vw, 1.75rem);
    text-align: start;
    text-wrap: wrap;
  }

  .treatment-list h3 {
    font-size: clamp(1.5rem, 3vw, 2.25rem);
  }

  .treatment-row {
    grid-template-columns: 1.5rem minmax(9rem, 1fr) minmax(0, 1.5fr) 7.75rem;
    grid-template-areas: "icon title description meta";
    column-gap: clamp(.75rem, 1.45vw, 1.5rem);
    padding-block: 1.2rem;
  }

  .treatment-row__icon .site-icon {
    width: 1.375rem;
    height: 1.375rem;
  }

  .treatment-row h4 {
    font-size: clamp(1.0625rem, 1.35vw, 1.375rem);
  }

  .treatment-row__description {
    text-wrap: wrap;
  }
}

@media (min-width: 64rem) {
  .featured-card__body {
    padding-inline-end: 3.35rem;
    padding-block-end: 1.25rem;
  }

  .treatment-list {
    margin-block-start: clamp(4.5rem, 6vw, 6.15rem);
  }
}
</style>
