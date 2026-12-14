<template>
  <header class="care-header on-brand" :class="{ 'care-header--detail': treatment }">
    <picture v-if="treatment" class="photo-edge" aria-hidden="true">
      <img
        data-intro-photo
        :src="treatment.image"
        :style="{ '--subject': treatment.focus }"
        width="640"
        height="960"
        fetchpriority="high"
        alt=""
      />
    </picture>
    <picture v-else class="photo-edge" :class="{ 'photo-edge--inset': overview.insetPortrait }" aria-hidden="true">
      <source
        v-if="overview.mobileImage"
        media="(max-width: 47.99rem) and (orientation: portrait)"
        :srcset="overview.mobileImage"
        width="1122"
        height="1402"
      />
      <img
        data-intro-photo
        :src="overview.image"
        :width="overview.width"
        :height="overview.height"
        fetchpriority="high"
        alt=""
      />
    </picture>
    <div class="container care-header__body">
      <nav class="care-header__crumbs" aria-label="Breadcrumb">
        <RouterLink to="/">Home</RouterLink>
        <SiteIcon name="chevron-down" />
        <template v-if="treatment">
          <RouterLink to="/treatments">Treatments</RouterLink>
          <SiteIcon name="chevron-down" />
        </template>
        <span aria-current="page">{{ treatment?.title ?? overview.label }}</span>
      </nav>
      <h1 class="display">{{ heading[0] }} <em>{{ heading[1] }}.</em></h1>
      <p class="care-header__copy">
        {{ treatment?.description ?? overview.description }}
      </p>
      <div class="care-header__actions">
        <template v-if="treatment">
          <TreatmentAction
            :treatment="treatment"
            class="button button--accent"
          />
          <a class="button button--outline" href="#fees">Estimate my cost <SiteIcon name="arrow-down" /></a>
        </template>
        <slot v-else name="actions">
          <a class="button button--accent" :href="overview.target">{{ overview.action }} <SiteIcon name="arrow-down" /></a>
        </slot>
      </div>
    </div>
  </header>
</template>

<script setup>
import SiteIcon from './SiteIcon.vue'
import TreatmentAction from './TreatmentAction.vue'

const props = defineProps({
  treatment: Object,
  overview: {
    type: Object,
    default: () => ({
      label: 'Treatments', heading: ['Dental', 'treatments'],
      description: 'See what each visit involves, how long it takes and what you can expect to pay.',
      image: '/images/treatments/overview.jpg', width: 2114, height: 744,
      mobileImage: '/images/treatments/overview-mobile.jpg',
      target: '#treatment-guide', action: 'Help me choose'
    })
  }
})
const heading = props.treatment?.heading ?? props.overview.heading
</script>

<style scoped>
.care-header {
  display: grid;
  position: relative;
  isolation: isolate;
  align-items: end;
  min-height: clamp(31rem, 62dvh, 35rem);
}

.care-header img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: 54% 30%;
}

.care-header .photo-edge::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, transparent 30%, rgb(10 36 67 / 38%) 45%, rgb(10 36 67 / 92%) 68%, var(--brand-deep));
}

.care-header__body {
  display: grid;
  justify-items: center;
  padding-block: calc(var(--header-height) + 7rem) clamp(1.5rem, 3.4vw, 4rem);
  text-align: center;
}

.care-header__crumbs {
  display: flex;
  align-items: center;
  gap: .55rem;
  margin-bottom: .45rem;
  font-size: .875rem;
  text-shadow: 0 1px 4px var(--brand-deep);
}

.care-header__crumbs a {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 2.75rem;
  min-height: 2.75rem;
}

.care-header__crumbs a:hover {
  text-decoration: underline;
  text-underline-offset: .22em;
}

.care-header__crumbs .site-icon {
  width: .95rem;
  height: .95rem;
  transform: rotate(-90deg);
}

.care-header h1 {
  font-size: clamp(2rem, 10vw, 3.6rem);
  letter-spacing: -.048em;
}

.care-header__copy {
  max-width: 40ch;
  margin-top: 1rem;
  color: var(--on-brand);
  font-size: clamp(1rem, 1.35vw, 1.25rem);
  line-height: 1.45;
  text-wrap: balance;
}

.care-header__actions {
  display: flex;
  flex-wrap: wrap;
  gap: .75rem;
  margin-top: 1.35rem;
}

.care-header--detail .care-header__crumbs {
  max-width: 100%;
  text-wrap: balance;
}

@media (max-width: 47.99rem) and (orientation: portrait) {
  .photo-edge--inset img {
    margin-top: 2.75rem;
    object-position: center 14%;
    mask-image: linear-gradient(transparent, black 4.25rem);
  }

  .care-header--detail {
    --photo-height: clamp(21rem, 97vw, 27rem);
  }

  .care-header--detail .care-header__body {
    padding-top: calc(var(--photo-height) * .69);
  }

  .care-header--detail img {
    height: var(--photo-height);
    object-position: center calc(var(--subject) * .75);
  }

  .care-header--detail .photo-edge::after {
    height: calc(var(--photo-height) + 2px);
    background: linear-gradient(transparent 33%, rgb(10 36 67 / 76%) 74%, var(--brand-deep) 97%);
  }

  .care-header--detail .care-header__crumbs > :nth-child(-n + 2) {
    display: none;
  }

  .care-header--detail h1 {
    font-size: clamp(2rem, 9.2vw, 3.6rem);
  }

  .care-header__actions {
    width: min(100%, 26rem);
  }

  .care-header__actions .button {
    width: 100%;
  }
}

@media (min-width: 48rem), (orientation: landscape) {
  .care-header {
    min-height: clamp(27rem, 54dvh, 40rem);
  }

  .care-header img {
    object-position: var(--header-focus, 69% 32%);
  }

  .care-header .photo-edge::after {
    background: linear-gradient(90deg, rgb(10 36 67 / 83%), rgb(10 36 67 / 65%) var(--header-shade, 35%), transparent 72%);
  }

  .care-header__body {
    justify-items: start;
    text-align: left;
    padding-block-start: calc(var(--header-height) + 2.25rem);
  }

  .care-header h1 {
    font-size: clamp(2.5rem, 5.75vw, 5.5rem);
  }

  .care-header__copy {
    width: min(48%, 40ch);
  }

  .care-header--detail {
    align-items: center;
    min-height: clamp(30rem, 39vw, 41rem);
  }

  .care-header--detail .care-header__body {
    padding-block: calc(var(--header-height) + 3rem) clamp(2rem, 4vw, 5rem);
  }

  .care-header--detail img {
    margin-inline-start: auto;
    width: 55%;
    object-position: center var(--subject);
  }

  .care-header--detail .photo-edge::after {
    background: linear-gradient(90deg, var(--brand-deep) 45%, rgb(10 36 67 / 92%) 49%, rgb(10 36 67 / 30%) 60%, transparent 69%);
  }

  .care-header--detail h1 {
    max-width: 53%;
    font-size: clamp(2.25rem, 5.4vw, 5.5rem);
  }

  .care-header--detail .care-header__actions {
    max-width: 55%;
  }
}

@media (max-width: 51.99rem) and (orientation: landscape) {
  .care-header--detail .button--outline {
    display: none;
  }
}

@media (max-height: 34rem) and (orientation: landscape) {
  .care-header, .care-header--detail {
    min-height: 0;
  }

  .care-header__actions {
    width: fit-content;
    margin-top: .85rem;
  }
}
</style>
