<template>
  <section id="home" class="hero on-brand" aria-labelledby="hero-title" tabindex="-1">
    <picture class="hero__photo" aria-hidden="true">
      <source
        media="(max-width: 47.99rem) and (orientation: portrait)"
        srcset="/images/morrowline-hero-consultation-mobile.jpg"
        width="941"
        height="1672"
      />
      <img
        src="/images/morrowline-hero-consultation.jpg"
        width="1774"
        height="887"
        alt=""
        fetchpriority="high"
      />
    </picture>
    <div class="hero__grid">
      <div class="hero__lead">
        <p class="hero__location">{{ practice.neighborhood }}</p>
        <h1 id="hero-title" class="display">
          <span class="hero__line"><span>A smile that </span></span>
          <span class="hero__line"><em>feels like you.</em></span>
        </h1>
      </div>

      <div class="hero__aside">
        <p class="section-copy">Everyday dentistry and cosmetic care<span class="hero__copy-detail">, with time to talk through your options before you decide</span>.</p>
        <div class="hero__actions">
          <a href="#visit" class="button button--accent">Book a first visit <SiteIcon name="arrow-up-right" /></a>
          <a href="#fees" class="button button--outline">Explore fees</a>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { practice } from '../../dentalContent.js'
import SiteIcon from '../SiteIcon.vue'
</script>

<style scoped>
.hero {
  --hero-gutter: clamp(1.25rem, 2.15vw, 2.6rem);
  position: relative;
  display: grid;
  height: 98dvh;
  isolation: isolate;
}

.hero__photo {
  --hero-bottom-radius: clamp(1.25rem, 3vw, 3rem);
  position: absolute;
  z-index: -1;
  inset: 0;
  overflow: hidden;
  border-radius: 0 0 var(--hero-bottom-radius) var(--hero-bottom-radius);
  background: var(--brand-deep);
}

@supports (clip-path: shape(from 0 0, curve to 10px 10px with 0 8px from start / 8px 0 from end, close)) {
  .hero__photo {
    --hero-bottom-radius: clamp(2rem, 5vw, 5rem);
    --hero-corner-tangent: calc(var(--hero-bottom-radius) * .91);
    border-radius: 0;
    clip-path: shape(
      from 0 0,
      hline to 100%,
      vline to calc(100% - var(--hero-bottom-radius)),
      curve to calc(100% - var(--hero-bottom-radius)) 100% with
        0 var(--hero-corner-tangent) from start / var(--hero-corner-tangent) 0 from end,
      hline to var(--hero-bottom-radius),
      curve to 0 calc(100% - var(--hero-bottom-radius)) with
        calc(-1 * var(--hero-corner-tangent)) 0 from start / 0 var(--hero-corner-tangent) from end,
      close
    );
  }
}

.hero__photo img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 26%;
}

.hero__photo::after {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    180deg,
    transparent 32%,
    color-mix(in srgb, var(--brand-deep) 65%, transparent) 52%,
    color-mix(in srgb, var(--brand-deep) 93%, transparent) 75%,
    var(--brand-deep)
  );
  content: '';
}

@media (min-width: 48rem), (orientation: landscape) {
  .hero__photo img {
    object-position: center 35%;
  }

  .hero__photo::after {
    background: linear-gradient(
      180deg,
      transparent 40%,
      color-mix(in srgb, var(--brand-deep) 75%, transparent) 77%,
      var(--brand-deep)
    );
  }
}

.hero__grid {
  display: grid;
  align-content: end;
  justify-items: center;
  gap: clamp(.75rem, 2dvh, 1.25rem);
  padding-inline: var(--hero-gutter);
  padding-block-start: calc(var(--header-height) + 1.25rem);
  padding-block-end: max(clamp(1.25rem, 4dvh, 2.5rem), env(safe-area-inset-bottom));
  text-align: center;
}

.hero__location {
  width: fit-content;
  padding: .35rem .7rem;
  border: 1px solid var(--on-brand-edge);
  border-radius: 4rem;
  background: var(--brand);
  color: var(--on-brand);
  font-size: .875rem;
}

.hero__lead {
  display: grid;
  justify-items: center;
  gap: 1rem;
}

.hero .display {
  max-width: 15ch;
  font-size: clamp(2.5rem, min(13.5vw, 7.25dvh), 3.75rem);
  letter-spacing: -.042em;
  line-height: .94;
}

.hero__line, .hero__line > * {
  display: block;
}

.hero__line {
  overflow: clip;
  padding: 0 .06em .16em;
  margin: 0 -.06em -.16em;
}

.hero__aside {
  display: grid;
  justify-items: center;
  width: min(100%, 27rem);
  gap: 1rem;
}

.hero .section-copy {
  max-width: 35ch;
  color: var(--on-brand);
  font-size: 1.0625rem;
  letter-spacing: -.02em;
  line-height: 1.45;
}

.hero__actions {
  display: grid;
  width: 100%;
  gap: .5rem;
}

.hero__actions .button {
  width: 100%;
  white-space: nowrap;
}

@media (max-width: 47.99rem) {
  .hero__lead, .hero__aside {
    gap: clamp(.625rem, 1.8dvh, 1rem);
  }

  .hero .section-copy {
    font-size: clamp(1rem, 4.3vw, 1.0625rem);
    line-height: 1.4;
    text-wrap: balance;
  }
}

@media (min-width: 48rem) {
  .hero__grid {
    grid-template-columns: minmax(0, 1fr) minmax(18.5rem, 19%);
    align-items: end;
    justify-items: start;
    gap: 2rem;
    padding-block: calc(var(--header-height) + 3.5rem) var(--hero-gutter);
    text-align: start;
  }

  .hero__lead,
  .hero__aside {
    justify-items: start;
  }

  .hero .display {
    font-size: clamp(3.5rem, 7.25vw, 6.5rem);
    letter-spacing: -.048em;
  }

  .hero .section-copy {
    font-size: clamp(1.0625rem, 1.4vw, 1.25rem);
  }

  .hero__actions {
    display: flex;
    flex-wrap: wrap;
    gap: .4rem;
  }

  .hero__actions .button {
    width: auto;
    padding-inline: .7rem;
  }
}

@media (min-width: 35rem) and (max-width: 47.99rem) and (max-height: 34rem) {
  .hero__grid {
    grid-template-columns: minmax(0, 1fr) minmax(0, .95fr);
    align-items: center;
    column-gap: 1.3rem;
  }
}

@media (min-width: 60rem) {
  .hero {
    max-height: 1000px;
  }
}

@media (max-height: 34rem) {
  .hero__grid,
  .hero__lead,
  .hero__aside {
    gap: .65rem;
  }

  .hero__copy-detail {
    display: none;
  }

  .hero .display {
    font-size: clamp(2.25rem, 7vw, 3.4rem);
  }
}
</style>
