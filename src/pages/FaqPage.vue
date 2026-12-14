<template>
  <main id="main-content" tabindex="-1">
    <VisitHeader
      photo="faqs"
      label="FAQs"
      :heading="['Patient', 'FAQs']"
      description="Find answers about appointments, treatment costs and what to expect at the practice."
      action="Browse questions"
      target="#answers"
    />

    <section id="answers" class="container section answers" aria-labelledby="answers-title" tabindex="-1">
      <header class="section-heading" data-reveal>
        <div>
          <p class="eyebrow">Questions &amp; answers</p>
          <h2 id="answers-title" class="display">How can <em>we help?</em></h2>
        </div>
        <div class="answers__search" role="search">
          <SiteIcon name="search" />
          <input ref="search" v-model="query" type="search" placeholder="Search all questions" aria-label="Search all questions" @keydown.esc.prevent="clearSearch" />
          <button v-if="query" type="button" aria-label="Clear search" @click="clearSearch">
            <SiteIcon name="close" />
          </button>
        </div>
      </header>

      <div class="answers__layout">
        <div class="answers__topics" role="group" aria-label="Browse by topic" data-reveal>
          <button
            v-for="(topic, index) in topics"
            :key="topic.title"
            type="button"
            :aria-pressed="!searching && active === index"
            aria-controls="answer-list"
            @click="chooseTopic(index, $event.currentTarget)"
          >
            <SiteIcon :name="topic.icon" /> {{ topic.title }}
            <SiteIcon name="arrow-right" />
          </button>
        </div>
        <div id="answer-list" data-reveal>
          <p class="answers__status" :class="{ 'sr-only': !searching }" role="status">
            {{ searching ? matches.length + (matches.length === 1 ? ' match' : ' matches') + ' across all topics' : topics[active].title }}
          </p>
          <div ref="results">
            <QuestionList v-show="matches.length" :items="allQuestions" :matches="matches" />
            <div v-if="!matches.length" class="answers__empty">
              <h3>Try another search.</h3>
              <p>Try “cleaning”, “insurance” or “Saturday”. You can also ask the front desk.</p>
              <button type="button" class="button button--outline" @click="clearSearch">Clear search</button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section" aria-labelledby="help-title">
      <div class="wide-panel on-brand answers__help" data-reveal>
        <div>
          <p class="eyebrow">Ask the front desk</p>
          <h2 id="help-title" class="display">Still have <em>a question?</em></h2>
        </div>
        <div>
          <a class="button button--accent" :href="practice.phoneHref"><SiteIcon name="phone" /> {{ practice.phone }}</a>
          <RouterLink class="button button--outline" to="/contact">Contact us <SiteIcon name="arrow-up-right" /></RouterLink>
        </div>
      </div>
    </section>
  </main>
</template>

<script setup>
import { computed, nextTick, onBeforeUnmount, ref } from 'vue'
import gsap from 'gsap'
import VisitHeader from '../components/VisitHeader.vue'
import SiteIcon from '../components/SiteIcon.vue'
import QuestionList from '../components/QuestionList.vue'
import { usePageIntro } from '../composables/usePageIntro.js'
import { usePageMeta } from '../composables/usePageMeta.js'
import { practice } from '../dentalContent.js'
import { questionGroups } from '../patientQuestions.js'

usePageIntro('questions')
usePageMeta(
  'Patient FAQs | Morrowline Dental in Ballard, Seattle',
  'Search Morrowline Dental’s answers about your first visit, booking, fees, insurance and dental treatments in Ballard.'
)

const allQuestions = questionGroups.flatMap(group => group.items)
const topics = [
  { title: 'Most asked', icon: 'message', items: questionGroups.map(group => group.items[0]) },
  ...questionGroups
]
const search = ref(null)
const results = ref(null)
const active = ref(0)
const query = ref('')
const searching = computed(() => Boolean(query.value.trim()))
const matches = computed(() => {
  if (!searching.value) return topics[active.value].items
  const terms = query.value.toLowerCase().trim().split(/\s+/)
  return allQuestions.filter(item => {
    const copy = (item.question + ' ' + item.answer).toLowerCase()
    return terms.every(term => copy.includes(term))
  })
})

let reveal
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')

function playReveal() {
  gsap.ticker.remove(playReveal)
  reveal.play()
}

async function chooseTopic(index, button) {
  if (index === active.value && !searching.value) return
  if (button.parentElement.scrollWidth > button.parentElement.clientWidth) {
    button.scrollIntoView({ block: 'nearest', inline: 'nearest' })
  }
  query.value = ''
  active.value = index
  await nextTick()
  gsap.ticker.remove(playReveal)
  reveal?.revert()
  if (reduced.matches || !results.value) return
  // Start the fade after the new set of question rows has been laid out.
  reveal = gsap.fromTo(results.value, { opacity: .45 }, {
    opacity: 1, duration: .22, ease: 'power2.out', clearProps: 'opacity', paused: true, lazy: false
  })
  gsap.ticker.add(playReveal)
}

function clearSearch() {
  query.value = ''
  search.value.focus({ preventScroll: true })
}

onBeforeUnmount(() => {
  gsap.ticker.remove(playReveal)
  reveal?.kill()
})
</script>

<style scoped>
.answers {
  padding-top: clamp(3rem, 5.4vw, 5.5rem);
}

.answers .section-heading, .answers__layout {
  grid-template-columns: minmax(0, 1fr);
}

.answers__search {
  display: flex;
  align-items: center;
  width: 100%;
  gap: .75rem;
  padding-inline: 1rem .35rem;
  background: var(--paper);
  border: 1px solid var(--control-border);
  border-radius: .75rem;
  color: var(--muted);
}

.answers__search:focus-within {
  outline: 2px solid var(--focus-ring);
  outline-offset: 2px;
}

.answers__search input {
  width: 100%;
  min-width: 0;
  outline: none;
  height: 3.25rem;
  color: var(--ink);
}

.answers__search input::placeholder {
  color: var(--muted);
}

.answers__search input::-webkit-search-cancel-button {
  display: none;
}

.answers__search button {
  display: grid;
  flex: none;
  place-items: center;
  width: 2.75rem;
  height: 2.75rem;
}

.answers__layout {
  display: grid;
  align-items: start;
  gap: 1.5rem;
}

.answers__topics {
  display: flex;
  gap: .5rem;
}

.answers__topics button {
  display: flex;
  align-items: center;
  gap: .7rem;
  flex: none;
  min-height: 3rem;
  padding: .75rem 1rem;
  border: 1px solid var(--edge);
  border-radius: .65rem;
  color: var(--muted);
  text-align: left;
}

.answers__topics button:hover {
  border-color: var(--accent);
  color: var(--accent);
}

.answers__topics button[aria-pressed="true"] {
  background: var(--control);
  border-color: var(--control);
  color: var(--control-text);
}

.answers__topics .site-icon:last-child {
  margin-left: auto;
  visibility: hidden;
}

.answers__topics button[aria-pressed="true"] .site-icon:last-child {
  visibility: visible;
}

.answers__status:not(.sr-only) {
  margin-bottom: 1rem;
  color: var(--muted);
}

.answers__empty {
  border-block: 1px solid var(--edge);
  padding-block: 2rem;
}

.answers__empty h3 {
  font-size: 1.5rem;
  letter-spacing: -.035em;
}

.answers__empty p {
  color: var(--muted);
  margin-block: .5rem 1.5rem;
}

.answers__help {
  display: grid;
  align-items: center;
  gap: 1.5rem;
  background: var(--brand);
}

.answers__help .eyebrow {
  margin-bottom: .75rem;
  color: var(--on-brand-muted);
}

.answers__help > div:last-child {
  display: flex;
  flex-wrap: wrap;
  gap: .75rem;
  justify-content: center;
}

@media (max-width: 47.99rem) {
  .answers .section-heading, .answers__help {
    text-align: center;
    text-wrap: balance;
  }

  .answers .eyebrow, .answers__help .eyebrow {
    justify-content: center;
  }

  .answers .section-heading {
    margin-bottom: 1rem;
    gap: 1.65rem;
  }

  .answers__topics {
    margin-inline: calc(-1 * var(--gutter));
    padding: .4rem var(--gutter);
    overflow-x: auto;
    scroll-padding-inline: var(--gutter);
    overscroll-behavior-inline: contain;
    scrollbar-width: none;
  }

  .answers__topics::-webkit-scrollbar, .answers__topics .site-icon:last-child {
    display: none;
  }

  .answers__topics button {
    font-size: .9375rem;
  }

  .answers__help .button {
    width: min(100%, 26rem);
  }
}

@media (min-width: 48rem) {
  .answers .section-heading {
    grid-template-columns: 1fr minmax(18rem, 38%);
  }

  .answers__layout {
    grid-template-columns: minmax(14.25rem, 26%) minmax(0, 1fr);
    gap: clamp(2rem, 6vw, 6rem);
  }

  .answers__topics {
    flex-direction: column;
    gap: .1rem;
  }

  .answers__topics button {
    min-height: 3.5rem;
    border-color: transparent;
    font-size: clamp(1rem, 1.25vw, 1.125rem);
  }

  .answers__help {
    grid-template-columns: 1fr auto;
  }

  .answers__help > div:last-child {
    flex-direction: column;
  }
}

@media (min-width: 68rem) {
  .answers__help > div:last-child {
    flex-direction: row;
  }
}
</style>
