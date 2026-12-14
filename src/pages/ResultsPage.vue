<template>
  <main id="main-content" tabindex="-1">
    <TreatmentHeader :overview="header" />

    <section id="gallery" class="container section gallery" aria-labelledby="gallery-title" tabindex="-1">
      <header class="section-heading" data-reveal>
        <div>
          <p class="eyebrow">Simulated cases</p>
          <h2 id="gallery-title" class="display">Take a <em>closer look.</em></h2>
        </div>
        <p>Drag the divider to compare both sides. Open a photo to see the full case.</p>
      </header>

      <div class="gallery__grid">
        <article v-for="(item, index) in smileCases" :key="item.id" data-reveal>
          <SmileComparison
            v-model="positions[index]"
            :item="item"
            expandable
            @open="source => viewer.open(index, source, positions[index])"
          />
          <div class="gallery__caption">
            <div>
              <h3>{{ item.title }}</h3>
              <p>
                <span><SiteIcon name="calendar-check" />{{ item.duration }}</span>
                <span><SiteIcon name="receipt" />{{ formatFee(item.fee) }}</span>
              </p>
            </div>
            <button
              type="button"
              aria-haspopup="dialog"
              :aria-label="'View case details for ' + item.title"
              @click="viewer.open(index, $event.currentTarget, positions[index])"
            >
              <span>View case</span>
              <SiteIcon name="arrow-up-right" />
            </button>
          </div>
        </article>
      </div>
      <SmileLightbox ref="viewer" />
    </section>

    <ResultStories />

    <QuestionsSection :items="questions">
      <template #title>About <em>the results.</em></template>
    </QuestionsSection>
  </main>
</template>

<script setup>
import { ref } from 'vue'
import TreatmentHeader from '../components/TreatmentHeader.vue'
import SmileComparison from '../components/SmileComparison.vue'
import SmileLightbox from '../components/SmileLightbox.vue'
import SiteIcon from '../components/SiteIcon.vue'
import QuestionsSection from '../components/sections/QuestionsSection.vue'
import ResultStories from '../components/sections/ResultStories.vue'
import { formatFee } from '../dentalContent.js'
import { smileCases } from '../smileCases.js'
import { usePageIntro } from '../composables/usePageIntro.js'
import { usePageMeta } from '../composables/usePageMeta.js'

const viewer = ref(null)
const positions = ref(smileCases.map(item => item.split))

const header = {
  label: 'Results',
  heading: ['Before', '& after'],
  description: 'Compare four simulated smiles and see the time and cost for each treatment.',
  image: '/images/results/header.jpg',
  mobileImage: '/images/results/header-mobile.jpg',
  width: 2172,
  height: 724,
  insetPortrait: true,
  target: '#gallery',
  action: 'Compare smiles'
}

const questions = [
  {
    question: 'Are these photos of actual patients?',
    answer: 'These images are AI-generated simulations. The stories, fees and timelines illustrate fictional visits to Morrowline Dental.'
  },
  {
    question: 'How can I compare the two photos?',
    answer: 'Drag the divider left or right, or focus it and use the arrow keys. Open a case and choose Before or After to see one photo at a time.'
  },
  {
    question: 'Will my smile look like the example?',
    answer: 'Your starting point and goals are your own. Bring a photo you like to your consultation and tell us what stands out. We’ll discuss what you want to change and what you’d like to keep.'
  },
  {
    question: 'How do I get a fee for my own treatment?',
    answer: 'Your first consultation includes a written plan with the options, timing and fee for each step. You can take it home and decide when you’re ready.'
  }
]

usePageIntro('results')
usePageMeta(
  'Before & After Smile Gallery | Morrowline Dental',
  'Compare simulated examples of clear aligners, teeth whitening, chip repair and edge bonding, including illustrative timelines and fees.'
)
</script>

<style scoped>
.gallery {
  --comparison-ratio: 1.5;
  --handle-top: 76%;
}

.gallery .section-heading {
  justify-items: center;
  text-align: center;
  text-wrap: balance;
}

.gallery .eyebrow {
  justify-content: center;
}

.gallery__grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: clamp(2rem, 4vw, 3.75rem) clamp(1.5rem, 2.5vw, 2.25rem);
}

.gallery__grid article {
  min-width: 0;
}

.gallery__caption, .gallery__caption p, .gallery__caption p span, .gallery__caption button {
  display: flex;
  align-items: center;
  gap: .5rem;
}

.gallery__caption {
  justify-content: space-between;
  padding-block: clamp(1.05rem, 1.65vw, 1.45rem);
  border-bottom: 1px solid var(--edge);
}

.gallery__caption h3 {
  font-size: clamp(1.25rem, 2vw, 1.875rem);
  letter-spacing: -.035em;
  line-height: 1.2;
}

.gallery__caption p {
  margin-top: .55rem;
  flex-wrap: wrap;
  gap: .45rem 1.25rem;
  color: var(--muted);
  font-size: .875rem;
}

.gallery__caption p .site-icon {
  width: 1.1rem;
  height: 1.1rem;
  color: var(--accent);
}

.gallery__caption button {
  flex: none;
  min-height: 2.75rem;
  min-width: 2.75rem;
  justify-content: center;
  color: var(--accent);
  border: 1px solid var(--edge);
  border-radius: 50%;
  font-size: .9375rem;
}

.gallery__caption button:hover {
  background: var(--control);
  color: var(--control-text);
  border-color: var(--control);
}

.gallery__caption button span {
  display: none;
}

@media (min-width: 36rem) {
  .gallery {
    --comparison-ratio: 1.85;
  }
}

@media (min-width: 48rem) {
  .gallery {
    padding-block-start: clamp(3.5rem, 5.25vw, 5.5rem);
  }

  .gallery .section-heading {
    justify-items: start;
    text-align: left;
    text-wrap: pretty;
    grid-template-columns: minmax(0, 1fr) minmax(15rem, 23rem);
  }

  .gallery .eyebrow {
    justify-content: start;
  }

  .gallery__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (min-width: 64rem) {
  .gallery__caption button {
    padding-inline: .95rem;
    border-radius: .25rem;
  }

  .gallery__caption button span {
    display: inline;
  }
}
</style>
