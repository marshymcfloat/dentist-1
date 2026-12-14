<template>
  <section id="treatment-guide" class="section guide" aria-labelledby="guide-title" tabindex="-1">
    <div class="container">
      <header class="section-heading" data-reveal>
        <div>
          <p class="eyebrow">Treatment guide</p>
          <h2 id="guide-title" class="display">What brings <em>you in?</em></h2>
        </div>
        <FormSelect
          id="concern-picker"
          class="guide__picker"
          :model-value="concern"
          label="Find a treatment by concern"
          placeholder="Choose a concern"
          :options="options"
          @update:model-value="findTreatment"
        />
      </header>

      <div class="guide__directory">
        <div v-if="wide" class="guide__preview">
          <div class="guide__frame" data-reveal>
            <Transition :css="false" @enter="showPhoto" @leave="hidePhoto">
              <TreatmentPhoto :key="pictured.id" :treatment="pictured" />
            </Transition>
          </div>
        </div>

        <div class="guide__list">
          <article
            v-for="item in treatments"
            :id="'care-' + item.id"
            :key="item.id"
            class="guide__row"
            data-reveal
          >
            <h3>
              <button
                :id="'trigger-' + item.id"
                :aria-controls="'details-' + item.id"
                :aria-expanded="active === item.id"
                class="guide__trigger"
                type="button"
                @click="toggle(item.id)"
              >
                <SiteIcon class="guide__symbol" :name="item.icon" />
                <span class="guide__title">{{ item.title }}</span>
                <span class="guide__meta">
                  <span>{{ formatFee(item.fee[0]) }} – {{ formatFee(item.fee[1]) }}</span>
                  <span><SiteIcon name="clock" />{{ item.duration }}</span>
                </span>
                <span class="guide__toggle"><SiteIcon :name="active === item.id ? 'minus' : 'plus'" /></span>
              </button>
            </h3>
            <AccordionPanel
              :id="'details-' + item.id"
              :expanded="active === item.id"
              :aria-labelledby="'trigger-' + item.id"
              role="region"
              @opened="revealSelection(item.id)"
            >
              <div class="guide__details">
                <TreatmentPhoto v-if="!wide" :treatment="item" />
                <p>{{ item.detail }}</p>
                <div class="guide__actions">
                  <RouterLink :to="'/treatments/' + item.slug" :aria-label="'View details for ' + item.title">
                    View details <SiteIcon name="arrow-right" />
                  </RouterLink>
                  <TreatmentAction :treatment="item" />
                </div>
              </div>
            </AccordionPanel>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import gsap from 'gsap'
import { formatFee, treatments } from '../../dentalContent.js'
import AccordionPanel from '../AccordionPanel.vue'
import FormSelect from '../forms/FormSelect.vue'
import SiteIcon from '../SiteIcon.vue'
import TreatmentPhoto from '../TreatmentPhoto.vue'
import TreatmentAction from '../TreatmentAction.vue'


const options = treatments.map(item => ({ value: item.id, label: item.concern, icon: item.icon }))
const desktop = window.matchMedia('(min-width: 52rem)')
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
const wide = ref(desktop.matches)
const concern = ref('')
const fromHash = () => treatments.find(item => location.hash === '#care-' + item.id)
const pictured = ref(fromHash() ?? treatments[0])
const active = ref(pictured.value.id)
const photos = new Map()
let pendingFocus = ''

function select(id) {
  active.value = id
  pictured.value = treatments.find(item => item.id === id)
}

function toggle(id) {
  pendingFocus = ''
  concern.value = ''
  if (active.value === id) active.value = null
  else select(id)
}

function findTreatment(id) {
  concern.value = id
  pendingFocus = id
  if (active.value === id) nextTick(() => revealSelection(id))
  else select(id)
}

function revealSelection(id) {
  if (active.value !== id) return
  const button = document.getElementById('trigger-' + id)
  const top = button.getBoundingClientRect().top
  const header = document.querySelector('.site-navbar').getBoundingClientRect().bottom
  if (pendingFocus === id) {
    pendingFocus = ''
    button.focus({ preventScroll: true })
    button.closest('article').scrollIntoView({ block: 'nearest' })
  } else if (top < header || top > window.innerHeight - 160) {
    button.scrollIntoView({ block: 'start' })
  }
}

function hashChanged() {
  const item = fromHash()
  if (item) findTreatment(item.id)
}

function resize() {
  wide.value = desktop.matches
}

function fade(el, entering, done) {
  photos.get(el)?.kill()
  if (reduced.matches) {
    photos.delete(el)
    el.style.removeProperty('opacity')
    done()
    return
  }
  photos.set(el, gsap.to(el, {
    opacity: entering ? 1 : 0,
    duration: entering ? .42 : .36,
    ease: entering ? 'power2.out' : 'power2.in',
    onComplete() {
      photos.delete(el)
      done()
    }
  }))
}

function showPhoto(el, done) {
  if (!reduced.matches) gsap.set(el, { opacity: 0 })
  fade(el, true, done)
}
function hidePhoto(el, done) { fade(el, false, done) }

onMounted(() => {
  desktop.addEventListener('change', resize)
  window.addEventListener('hashchange', hashChanged)
})

onBeforeUnmount(() => {
  desktop.removeEventListener('change', resize)
  window.removeEventListener('hashchange', hashChanged)
  photos.forEach(tween => tween.kill())
})
</script>

<style scoped>
.guide {
  padding-block-start: clamp(3rem, 5.25vw, 5.5rem);
}

.guide .section-heading {
  position: relative;
  z-index: 2;
  grid-template-columns: minmax(0, 1fr);
  justify-items: center;
  gap: 1.5rem;
  text-align: center;
}

.guide .eyebrow {
  justify-content: center;
}

.guide__picker {
  width: min(100%, 27rem);
  text-align: start;
}

.guide__row {
  border-top: 1px solid var(--edge);
}

.guide__row:last-child {
  border-bottom: 1px solid var(--edge);
}

.guide__trigger {
  --toggle-size: clamp(2.1rem, 3.2vw, 2.75rem);
  display: grid;
  width: 100%;
  grid-template-columns: 1.625rem minmax(0, 1fr) var(--toggle-size);
  grid-template-areas: "icon name toggle" ". meta toggle";
  gap: .45rem clamp(.65rem, 1.2vw, 1.25rem);
  align-items: center;
  padding: clamp(1.05rem, 1.38vw, 1.375rem) .125rem;
  text-align: start;
  line-height: 1.2;
}

.guide__symbol {
  grid-area: icon;
  color: var(--accent);
  width: 1.625rem;
  height: 1.625rem;
}

.guide__title {
  grid-area: name;
  letter-spacing: -.035em;
  font-size: clamp(1.25rem, 1.9vw, 1.875rem);
  text-wrap: balance;
}

.guide__meta {
  grid-area: meta;
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: .5rem 1rem;
  color: var(--muted);
  font-size: .875rem;
  line-height: 1.4;
  font-variant-numeric: tabular-nums;
}

.guide__meta span {
  display: inline-flex;
  align-items: center;
  gap: .35rem;
}

.guide__meta .site-icon {
  width: 1rem;
  height: 1rem;
}

.guide__toggle {
  grid-area: toggle;
  display: grid;
  place-items: center;
  width: var(--toggle-size);
  height: var(--toggle-size);
  border: 1px solid var(--edge);
  border-radius: 50%;
}

.guide__trigger[aria-expanded=true] .guide__title {
  color: var(--accent);
}

.guide__trigger[aria-expanded=true] .guide__toggle {
  background: var(--control);
  color: var(--control-text);
  border-color: var(--control);
}

@media (hover: hover) {
  .guide__trigger:hover .guide__title { color: var(--accent); }
  .guide__trigger:hover .guide__toggle { border-color: var(--accent); }
}

.guide__details {
  padding-bottom: .875rem;
}

.guide__details p {
  color: var(--muted);
  max-width: 54ch;
  font-size: clamp(.9375rem, 1.18vw, 1.0625rem);
  line-height: 1.55;
  text-wrap: pretty;
}

.guide__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0 clamp(1rem, 2vw, 2rem);
  margin-top: .45rem;
}

.guide__details a {
  display: inline-flex;
  align-items: center;
  min-height: 2.75rem;
  gap: .5rem;
  color: var(--accent);
  font-weight: 600;
  font-size: .9375rem;
}

.guide__details a:focus-visible {
  outline-offset: -2px;
}

.guide__details a:hover {
  text-decoration: underline;
  text-underline-offset: .3em;
}

@media (max-width: 25rem) {
  .guide__trigger {
    grid-template-areas: "icon name toggle" "meta meta meta";
  }

  .guide__meta {
    justify-content: space-between;
  }
}

@media (min-width: 52rem) {
  .guide .section-heading {
    grid-template-columns: minmax(0, 1fr) minmax(18rem, 30%);
    justify-items: start;
    text-align: start;
  }

  .guide .eyebrow {
    justify-content: start;
  }

  .guide__directory {
    display: grid;
    grid-template-columns: minmax(0, .86fr) minmax(0, 1fr);
    gap: clamp(2rem, 5.3vw, 5.5rem);
  }

  .guide__preview {
    position: sticky;
    align-self: start;
    top: calc(var(--header-height) + 1.5rem);
    height: clamp(25rem, min(54vw, 100dvh - var(--header-height) - 3rem), 46rem);
  }

  .guide__frame {
    height: 100%;
    position: relative;
    isolation: isolate;
  }

  .guide__frame .treatment-photo {
    position: absolute;
    inset: 0;
  }

  .guide__details {
    padding-inline-start: calc(1.75rem + clamp(.65rem, 1.2vw, 1.25rem));
    padding-inline-end: 2.8rem;
  }
}
</style>
