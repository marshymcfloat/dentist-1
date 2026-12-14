<template>
  <Teleport to="body">
    <dialog
      ref="dialog"
      class="case-viewer"
      data-lenis-prevent
      aria-labelledby="case-title"
      @cancel.prevent="close()"
      @click.self="close()"
      @keydown="navigateByKey"
    >
      <div ref="panel" class="case-viewer__panel">
        <header>
          <p class="eyebrow" aria-live="polite">Simulated case {{ index + 1 }} of {{ smileCases.length }}</p>
          <button type="button" class="icon-button" aria-label="Close comparison" autofocus @click="close()">
            <SiteIcon name="close" />
          </button>
        </header>

        <div ref="content" class="case-viewer__content">
          <h2 id="case-title" aria-live="polite">{{ item.title }}</h2>
          <SmileComparison v-model="position" :item="item" @interact="stopSlide" />
          <div class="case-viewer__modes" role="group" aria-label="Comparison view">
            <button
              v-for="mode in modes"
              :key="mode.label"
              type="button"
              :aria-pressed="mode.value === activeMode"
              @click="setView(mode.value)"
            >{{ mode.label }}</button>
          </div>
          <p class="case-viewer__description">{{ item.description }}</p>
          <ul class="case-viewer__facts">
            <li><SiteIcon name="calendar-check" />{{ item.duration }}</li>
            <li><SiteIcon name="receipt" />{{ formatFee(item.fee) }}</li>
            <li><SiteIcon name="stethoscope" />{{ item.clinician }}</li>
          </ul>
        </div>

        <footer>
          <button class="icon-button" type="button" aria-label="Previous case" @click="change(-1)">
            <SiteIcon name="arrow-left" />
          </button>
          <a class="button button--primary" :href="servicePath" @click="visitService">
            View treatment <SiteIcon name="arrow-up-right" />
          </a>
          <button class="icon-button" type="button" aria-label="Next case" @click="change(1)">
            <SiteIcon name="arrow-right" />
          </button>
        </footer>
      </div>
    </dialog>
  </Teleport>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import gsap from 'gsap'
import { useLightbox } from '../composables/useLightbox.js'
import { formatFee } from '../dentalContent.js'
import { smileCases } from '../smileCases.js'
import SiteIcon from './SiteIcon.vue'
import SmileComparison from './SmileComparison.vue'

const router = useRouter()
const { dialog, panel, content, open: show, close, animateChange, isClosing, reduced } = useLightbox(stopSlide)
// The closed native dialog keeps the controls ready without loading off-screen photos.
const index = ref(0)
const item = computed(() => smileCases[index.value])
const servicePath = computed(() => '/treatments/' + item.value.service.slug)
const position = ref(50)
const modes = [
  { label: 'Before', value: 100 },
  { label: 'Compare', value: 50 },
  { label: 'After', value: 0 }
]
const activeMode = computed(() => [0, 100].includes(position.value) ? position.value : 50)
let slide

function open(caseIndex, source, split = smileCases[caseIndex].split) {
  if (dialog.value.open) return
  index.value = caseIndex
  position.value = split
  show(source)
}

function visitService(event) {
  if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
  event.preventDefault()
  close(() => router.push(servicePath.value))
}

function stopSlide() {
  slide?.kill()
}

function setView(value) {
  if (isClosing()) return
  stopSlide()
  if (reduced.matches) {
    position.value = value
    return
  }
  const state = { split: position.value }
  slide = gsap.to(state, {
    split: value, duration: .36, ease: 'power2.inOut',
    onUpdate: () => { position.value = Math.round(state.split) }
  })
}

function change(step) {
  if (isClosing()) return
  stopSlide()
  index.value = (index.value + step + smileCases.length) % smileCases.length
  position.value = item.value.split
  animateChange(step)
}

function navigateByKey(event) {
  if (event.target.matches('input') || event.altKey || event.metaKey || event.ctrlKey) return
  if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
  event.preventDefault()
  change(event.key === 'ArrowLeft' ? -1 : 1)
}

defineExpose({ open })
</script>

<style scoped>
.case-viewer {
  position: fixed;
  z-index: 2147483647;
  inset: 0;
  width: 100%;
  height: 100dvh;
  max-width: none;
  max-height: none;
  padding: max(.8rem, env(safe-area-inset-top)) .65rem max(.8rem, env(safe-area-inset-bottom));
  background: color-mix(in srgb, var(--brand-deep) 85%, transparent);
  color: var(--ink);
  overscroll-behavior: contain;
  contain: layout paint;
  overflow-y: auto;
}

.case-viewer[open] {
  display: flex;
}

.case-viewer::backdrop {
  background: transparent;
}

.case-viewer__panel {
  --handle-top: 76%;
  --comparison-ratio: 1.38;
  width: min(100%, 66rem, max(38rem, 100dvh));
  min-width: 0;
  margin: auto;
  padding: .85rem clamp(.8rem, 2.6vw, 2.25rem) clamp(1rem, 2vw, 1.5rem);
  border-radius: clamp(1rem, 2vw, 1.8rem);
  background: var(--page);
}

.case-viewer__panel :is(header, footer),
.case-viewer__modes, .case-viewer__facts, .case-viewer__facts li {
  display: flex;
  align-items: center;
  gap: .5rem;
}

.case-viewer__panel :is(header, footer) {
  justify-content: space-between;
}

.case-viewer__panel h2 {
  margin-block: .5rem .95rem;
  font-size: clamp(1.45rem, 3.2vw, 2.3rem);
  letter-spacing: -.035em;
  line-height: 1.1;
}

.case-viewer__modes {
  justify-content: center;
  margin-block: .8rem;
  gap: .15rem;
}

.case-viewer__modes button {
  flex: 1 1 0;
  max-width: 7rem;
  min-height: 2.75rem;
  font-size: .875rem;
  border: 1px solid var(--edge);
  border-radius: .25rem;
}

.case-viewer__modes button:hover {
  border-color: var(--accent);
}

.case-viewer__modes button[aria-pressed="true"] {
  background: var(--control);
  border-color: var(--control);
  color: var(--control-text);
}

.case-viewer__description {
  color: var(--muted);
  line-height: 1.5;
}

.case-viewer__facts {
  flex-wrap: wrap;
  column-gap: 1.15rem;
  padding-block: .8rem 1rem;
  font-size: .875rem;
}

.case-viewer__facts .site-icon {
  color: var(--accent);
}

.case-viewer__panel footer {
  padding-top: 1rem;
  border-top: 1px solid var(--edge);
}

.case-viewer__panel .button {
  font-size: .875rem;
  padding-inline: clamp(.5rem, 2vw, 1rem);
}

@media (min-width: 36rem) {
  .case-viewer__panel {
    --comparison-ratio: 2;
  }
}

@media (max-height: 36rem) {
  .case-viewer__panel {
    --comparison-ratio: 2.25;
  }
}
</style>
