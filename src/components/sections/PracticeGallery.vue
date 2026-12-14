<template>
  <section id="practice" class="section container practice" aria-labelledby="practice-title" tabindex="-1">
    <header class="section-heading" data-reveal>
      <div>
        <p class="eyebrow">Our Ballard office</p>
        <h2 id="practice-title" class="display">Take a <em>look inside.</em></h2>
      </div>
      <p>See where you’ll check in, have your exam and sit down with us to talk through your options.</p>
    </header>

    <div class="practice__photos" data-reveal>
      <button
        v-for="(photo, index) in photos"
        :key="photo.src"
        type="button"
        aria-haspopup="dialog"
        :aria-label="'Enlarge photo of the ' + photo.title.toLowerCase()"
        @click="view(index, $event.currentTarget)"
      >
        <img :src="photo.src" alt="" :width="photo.width" :height="photo.height" loading="lazy" decoding="async" />
        <span>{{ photo.title }}</span>
        <SiteIcon name="expand" />
      </button>
    </div>
  </section>

  <Teleport to="body">
    <dialog
      ref="dialog"
      class="practice-viewer on-brand"
      data-lenis-prevent
      aria-labelledby="practice-caption"
      @cancel.prevent="close()"
      @click.self="close()"
      @keydown.left.exact.prevent="change(-1)"
      @keydown.right.exact.prevent="change(1)"
    >
      <div ref="panel" class="practice-viewer__panel">
        <header>
          <p class="eyebrow">Our Ballard office</p>
          <button type="button" class="icon-button" aria-label="Close gallery" autofocus @click="close()">
            <SiteIcon name="close" />
          </button>
        </header>
        <img
          ref="content"
          :src="current.src"
          :alt="current.alt"
          :width="current.width"
          :height="current.height"
          loading="lazy"
          @touchstart="touchStart = $event.touches[0].clientX"
          @touchend="swipe"
        />
        <footer>
          <button class="icon-button" type="button" aria-label="Previous photo" @click="change(-1)">
            <SiteIcon name="arrow-left" />
          </button>
          <p id="practice-caption" aria-live="polite" aria-atomic="true">
            {{ current.title }}
            <span>{{ active + 1 }} of {{ photos.length }}</span>
          </p>
          <button class="icon-button" type="button" aria-label="Next photo" @click="change(1)">
            <SiteIcon name="arrow-right" />
          </button>
        </footer>
      </div>
    </dialog>
  </Teleport>
</template>

<script setup>
import { computed, ref } from 'vue'
import SiteIcon from '../SiteIcon.vue'
import { useLightbox } from '../../composables/useLightbox.js'

const photos = [
  {
    title: 'Reception',
    src: '/images/team/lobby.jpg',
    alt: 'A curved oak reception desk and waiting area with blue chairs beside the windows.',
    width: 1448, height: 1086
  },
  {
    title: 'Treatment room',
    src: '/images/team/treatment.jpg',
    alt: 'A blue dental chair beside a wide window and oak cabinets.',
    width: 1536, height: 1024
  },
  {
    title: 'Consultation room',
    src: '/images/team/consult.jpg',
    alt: 'Two navy chairs at a round table with a dental model under a pendant light.',
    width: 1536, height: 1024
  }
]

const { dialog, panel, content, open, close, animateChange, isClosing } = useLightbox()
const active = ref(0)
const current = computed(() => photos[active.value])
let touchStart

function view(index, source) {
  active.value = index
  open(source)
}

function change(step) {
  if (isClosing()) return
  active.value = (active.value + step + photos.length) % photos.length
  animateChange(step)
}

function swipe(event) {
  if (event.touches.length) return
  const distance = event.changedTouches[0].clientX - touchStart
  if (Math.abs(distance) > 50) change(distance > 0 ? -1 : 1)
}
</script>

<style scoped>
.practice__photos {
  display: flex;
  gap: clamp(.8rem, 1.25vw, 1.25rem);
  overflow-x: auto;
  overscroll-behavior-x: contain;
  scroll-snap-type: x mandatory;
  scrollbar-width: none;
  scroll-padding-inline: var(--gutter);
  margin-inline: calc(-1 * var(--gutter));
  padding-inline: var(--gutter);
}

.practice__photos::-webkit-scrollbar {
  display: none;
}

.practice__photos button {
  position: relative;
  isolation: isolate;
  display: flex;
  flex: none;
  align-items: flex-end;
  justify-content: space-between;
  width: min(81vw, 26rem);
  aspect-ratio: 1.12;
  scroll-snap-align: start;
  text-align: left;
  overflow: hidden;
  background: var(--brand-deep);
  color: var(--on-brand);
  padding: clamp(1rem, 2vw, 2rem);
  border-radius: clamp(.9rem, 1.65vw, 1.6rem);
  font-size: clamp(1.125rem, 1.8vw, 1.5rem);
  letter-spacing: -.03em;
  line-height: 1.2;
  cursor: zoom-in;
}

.practice__photos img, .practice__photos button::before {
  position: absolute;
  inset: 0;
  z-index: -2;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.practice__photos button::before {
  content: '';
  z-index: -1;
  background: linear-gradient(transparent 46%, rgb(5 25 51 / 87%));
}

.practice__photos button:focus-visible {
  outline: 3px solid var(--on-brand);
  outline-offset: -6px;
}

.practice__photos .site-icon {
  position: absolute;
  inset: 1rem 1rem auto auto;
  width: 2.75rem;
  height: 2.75rem;
  padding: .65rem;
  background: rgb(10 36 67 / 82%);
  border-radius: 50%;
}

.practice__photos button:is(:hover, :focus-visible) .site-icon {
  color: var(--brand-deep);
  background: var(--on-brand);
}

.practice-viewer {
  position: fixed;
  z-index: 2147483647;
  inset: 0;
  width: 100%;
  height: 100dvh;
  max-height: none;
  max-width: none;
  padding: max(1rem, env(safe-area-inset-top)) max(1rem, env(safe-area-inset-right)) max(1rem, env(safe-area-inset-bottom)) max(1rem, env(safe-area-inset-left));
  background: rgb(5 25 51 / 96%);
  overscroll-behavior: contain;
  contain: layout paint;
  overflow-y: auto;
}

.practice-viewer::backdrop {
  background: transparent;
}

.practice-viewer[open] {
  display: flex;
}

.practice-viewer__panel {
  display: grid;
  gap: 1rem;
  margin: auto;
  width: min(100%, 80rem, (100dvh - 11rem) * 1.5);
  min-width: min(100%, 18rem);
}

.practice-viewer header, .practice-viewer footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: .75rem;
}

.practice-viewer img {
  margin-inline: auto;
  width: auto;
  height: auto;
  max-width: 100%;
  max-height: max(9rem, 100dvh - 11rem);
  border-radius: .9rem;
  touch-action: pan-y pinch-zoom;
}

.practice-viewer footer p {
  text-align: center;
  font-size: clamp(1rem, 1.5vw, 1.25rem);
  line-height: 1.2;
}

.practice-viewer footer span {
  display: block;
  margin-top: .25rem;
  font-size: .875rem;
  color: var(--brand-accent);
}

.practice-viewer .icon-button {
  border-color: var(--on-brand-edge);
}

.practice-viewer .icon-button:hover {
  background: var(--brand-panel);
}

@media (max-width: 47.99rem) {
  .practice .section-heading {
    text-align: center;
    justify-items: center;
    text-wrap: balance;
  }

  .practice .eyebrow {
    justify-content: center;
  }
}

@media (min-width: 48rem) {
  .practice__photos {
    display: grid;
    grid-template-columns: 1.35fr 1fr;
    grid-template-rows: repeat(2, minmax(0, 1fr));
    height: clamp(24rem, 44vw, 38rem);
    margin: 0;
    padding: 0;
    overflow: visible;
  }

  .practice__photos button {
    width: auto;
    aspect-ratio: auto;
  }

  .practice__photos button:first-child {
    grid-row: span 2;
  }
}
</style>
