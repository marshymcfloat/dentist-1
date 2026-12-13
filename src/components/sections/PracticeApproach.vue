<template>
  <section class="section approach" aria-labelledby="approach-title">
    <div class="container">
      <div class="approach__intro">
        <p class="eyebrow" data-reveal>Our approach</p>
        <h2 id="approach-title" ref="heading" class="display">
          Dental visits feel easier when you <em>know what’s ahead.</em>
          We explain the options, timing, and cost before you decide.
        </h2>
      </div>

      <dl class="approach__facts">
        <div v-for="fact in facts" :key="fact.label" data-reveal>
          <dt>{{ fact.label }}</dt>
          <dd>
            <SiteIcon :name="fact.icon" class="approach__fact-icon" />
            <span class="approach__value">
              {{ fact.value }} <span v-if="fact.unit" class="approach__unit">{{ fact.unit }}</span>
            </span>
          </dd>
        </div>
      </dl>
    </div>
  </section>
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import { formatFee, practice } from '../../dentalContent.js'
import SiteIcon from '../SiteIcon.vue'

gsap.registerPlugin(ScrollTrigger, SplitText)

const heading = ref(null)
const motion = gsap.matchMedia()

const facts = [
  { label: 'First consultation', icon: 'clock', value: '60', unit: 'min' },
  { label: 'Consultation fee', icon: 'receipt', value: formatFee(practice.consultFee) },
  { label: 'Clinicians on staff', icon: 'people', value: '4' },
  { label: 'Open Mon–Sat', icon: 'calendar-check', value: '6', unit: 'days' }
]

onMounted(() => {
  motion.add('(prefers-reduced-motion: no-preference)', () => {
    const split = SplitText.create(heading.value, { type: 'words', tag: 'span', wordsClass: 'approach__word' })

    gsap.fromTo(split.words, { opacity: .72, yPercent: 12 }, {
      opacity: 1,
      yPercent: 0,
      duration: .35,
      stagger: .06,
      ease: 'none',
      scrollTrigger: {
        trigger: heading.value,
        start: 'top 88%',
        end: 'center 48%',
        scrub: .35
      }
    })

    return () => split.revert()
  })
})

onBeforeUnmount(() => motion.revert())
</script>

<style scoped>
.approach__intro {
  display: grid;
  justify-items: center;
  gap: 1rem;
  text-align: center;
}

.approach__intro .display {
  max-width: 50rem;
  font-size: clamp(2rem, 4.15vw, 3.5rem);
  line-height: 1.045;
}

.approach__facts {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1rem;
  max-width: 68rem;
  margin-inline: auto;
  margin-block-start: clamp(2.5rem, 6.1vw, 7rem);
  text-align: center;
}

.approach__facts > div {
  display: flex;
  flex-direction: column-reverse;
  justify-content: start;
  align-items: center;
  gap: .6rem;
  padding-block-start: 1.1rem;
  border-top: 1px solid var(--edge);
}

.approach__facts dt {
  color: var(--muted);
  font-size: .875rem;
}

.approach__facts dd {
  display: grid;
  justify-items: center;
  gap: .75rem;
}

.approach__fact-icon {
  width: 1.75rem;
  height: 1.75rem;
  color: var(--accent);
}

.approach__value {
  font-size: clamp(2.75rem, 4.75vw, 4.5rem);
  letter-spacing: -.05em;
  line-height: .95;
  white-space: nowrap;
}

.approach__unit {
  color: var(--muted);
  font-size: clamp(1rem, 1.6vw, 1.75rem);
  letter-spacing: 0;
}

@media (min-width: 48rem) {
  .approach__facts {
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 1.5rem;
    border-top: 1px solid var(--edge);
  }

  .approach__facts > div {
    border-top: 0;
  }
}
</style>
