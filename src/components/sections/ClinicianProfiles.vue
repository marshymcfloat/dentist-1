<template>
  <section id="clinicians" class="section container clinicians" aria-labelledby="clinicians-title" tabindex="-1">
    <header class="section-heading" data-reveal>
      <div>
        <p class="eyebrow">Our clinicians</p>
        <h2 id="clinicians-title" class="display">Who you’ll <em>see.</em></h2>
      </div>
      <p>Choose a familiar face or tell us what brings you in. We’ll help you find the right person for your visit.</p>
    </header>

    <div ref="tabs" class="clinicians__tabs" role="tablist" aria-label="Clinicians" data-reveal>
      <button
        v-for="(person, index) in team"
        :id="person.id"
        :key="person.id"
        type="button"
        role="tab"
        :aria-label="person.name"
        :aria-controls="'profile-' + person.id"
        :aria-selected="index === active"
        :tabindex="index === active ? 0 : -1"
        @click="select(index)"
        @keydown="navigate($event, index)"
      >
        <img :src="person.image" alt="" width="64" height="64" />
        <span class="clinicians__first">{{ profiles[person.id].first }}</span>
        <span class="clinicians__full">{{ person.name }}<small>{{ person.role }}</small></span>
      </button>
      <span ref="indicator" class="clinicians__line" aria-hidden="true"></span>
    </div>

    <div ref="panels" class="clinicians__panels" data-reveal>
      <article
        v-for="(person, index) in team"
        :id="'profile-' + person.id"
        :key="person.id"
        role="tabpanel"
        :aria-labelledby="person.id"
        :aria-hidden="index !== active"
        :inert="index !== active"
        class="profile"
      >
        <div class="profile__photo">
          <img :src="person.image" :alt="person.name" width="800" height="1000" decoding="async" />
        </div>
        <div class="profile__text">
          <p class="eyebrow">{{ person.role }}</p>
          <h3>{{ person.name }} <span>{{ person.credentials }}</span></h3>
          <p class="profile__bio">{{ profiles[person.id].background }}</p>
          <p class="profile__bio">{{ profiles[person.id].approach }}</p>
          <ul :aria-label="'Treatments with ' + person.name">
            <li v-for="item in services[person.id]" :key="item.id">
              <RouterLink :to="'/treatments/' + item.slug">
                <SiteIcon :name="item.icon" />{{ item.title }}<SiteIcon name="arrow-up-right" />
              </RouterLink>
            </li>
          </ul>
          <RouterLink
            class="button button--primary"
            :to="{ name: 'book', query: { clinician: person.id, treatment: services[person.id].length === 1 ? services[person.id][0].id : undefined } }"
          >
            Request a visit with {{ profiles[person.id].first }} <SiteIcon name="arrow-up-right" />
          </RouterLink>
        </div>
      </article>
    </div>
  </section>
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import gsap from 'gsap'
import SiteIcon from '../SiteIcon.vue'
import { team, treatments } from '../../dentalContent.js'


const profiles = {
  nina: {
    first: 'Nina',
    background: 'Nina started in family dentistry, seeing children and their parents on the same afternoon. Today she splits her time between first visits, children’s care and cosmetic dentistry.',
    approach: 'If you’re thinking about whitening, bring a photo of a smile you like. Nina will ask what caught your eye and what you’d like to keep about your own smile.'
  },
  elias: {
    first: 'Elias',
    background: 'Elias learned to match the color and shape of teeth while working alongside dental lab technicians. At Morrowline, he cares for people with chipped, worn or missing teeth.',
    approach: 'He likes to pull up a close-up photo and walk you through it. You’ll see the area he’s talking about as you compare a repair with the other options.'
  },
  amara: {
    first: 'Amara',
    background: 'After dental school, Amara completed specialty training in orthodontics. She plans clear aligner treatment for teens and adults, from the first scan through the final check-in.',
    approach: 'Before planning your trays, she asks about school, work and travel. Then she shows you the proposed changes on screen and maps out a schedule with you.'
  },
  rowan: {
    first: 'Rowan',
    background: 'Rowan began in community dental care, teaching families how to look after their teeth between visits. She now leads preventive care and cleanings at Morrowline.',
    approach: 'Tell her if there’s a sensitive spot or a part of the cleaning you’d rather talk through first. She’ll agree on a pause signal with you before she starts.'
  }
}

const route = useRoute()
const router = useRouter()
const services = Object.fromEntries(team.map(person => [
  person.id, treatments.filter(treatment => treatment.clinician === person.id)
]))
const indexForHash = hash => team.findIndex(person => '#' + person.id === hash)
const active = ref(Math.max(0, indexForHash(route.hash)))
const tabs = ref(null)
const indicator = ref(null)
const panels = ref(null)
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
let swap

// Every tab has the same width. Percentages keep the line aligned through a resize.
onMounted(() => gsap.set(indicator.value, { xPercent: active.value * 100 }))

function select(index) {
  const button = tabs.value.children[index]
  if (document.activeElement !== button) button.focus({ preventScroll: true })
  if (index === active.value) return
  active.value = index
  router.replace({ hash: '#' + team[index].id })
}

function navigate(event, index) {
  const keys = {
    ArrowLeft: (index + team.length - 1) % team.length,
    ArrowRight: (index + 1) % team.length,
    Home: 0,
    End: team.length - 1
  }
  if (event.altKey || event.ctrlKey || event.metaKey || !Object.hasOwn(keys, event.key)) return
  event.preventDefault()
  select(keys[event.key])
}

watch(() => route.hash, hash => {
  const index = indexForHash(hash)
  if (index !== -1) active.value = index
})

function playSwap() {
  gsap.ticker.remove(playSwap)
  swap.play()
}

watch(active, (index, previous) => {
  gsap.ticker.remove(playSwap)
  swap?.kill()
  const xPercent = index * 100
  if (reduced.matches) {
    gsap.set(indicator.value, { xPercent })
    gsap.set(panels.value.children, { clearProps: 'opacity' })
    return
  }

  // Hold the current crossfade while Vue updates the URL, focus and tab state.
  const from = panels.value.children[previous]
  const to = panels.value.children[index]
  gsap.set(from, { opacity: from.style.opacity || 1 })
  gsap.set(to, { opacity: to.style.opacity || 0 })
  const outgoing = [...panels.value.children].filter(panel => panel !== to && panel.style.opacity)
  swap = gsap.timeline({ paused: true, defaults: { ease: 'power2.out', lazy: false } })
    .to(indicator.value, { xPercent, duration: .32 }, 0)
    .to(outgoing, { opacity: 0, duration: .16, clearProps: 'opacity' }, 0)
    .to(to, { opacity: 1, duration: .27, clearProps: 'opacity' }, .07)
  gsap.ticker.add(playSwap)
}, { flush: 'post' })

onBeforeUnmount(() => {
  gsap.ticker.remove(playSwap)
  swap?.kill()
})
</script>

<style scoped>
.clinicians {
  padding-top: clamp(3rem, 5.25vw, 5.5rem);
}

.clinicians__tabs {
  position: relative;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  border-bottom: 1px solid var(--edge);
}

.clinicians__tabs button {
  display: flex;
  flex-direction: column;
  gap: .5rem;
  align-items: center;
  justify-content: center;
  min-height: 2.75rem;
  padding: .35rem 0 1rem;
  text-align: left;
  line-height: 1.25;
}

.clinicians__tabs button:focus-visible {
  outline-offset: -2px;
}

.clinicians__tabs img {
  width: clamp(3rem, 13vw, 4.25rem);
  height: auto;
  aspect-ratio: 1;
  border-radius: 50%;
  object-fit: cover;
  object-position: center 30%;
}

.clinicians__tabs button:is(:hover, [aria-selected="true"]) {
  color: var(--accent);
}

.clinicians__line {
  position: absolute;
  inset: auto auto -1px 0;
  width: 25%;
  height: 3px;
  background: var(--accent);
  pointer-events: none;
}

.clinicians__first {
  font-size: .9375rem;
}

.clinicians__full {
  display: none;
}

.clinicians__panels {
  display: grid;
  margin-top: clamp(1.5rem, 3vw, 3rem);
}

.profile {
  grid-area: 1 / 1;
  display: grid;
  align-self: start;
  gap: 1.65rem;
  min-width: 0;
}

.profile[aria-hidden="true"] {
  opacity: 0;
  pointer-events: none;
}

.profile__photo {
  overflow: hidden;
  aspect-ratio: 1.2;
  border-radius: clamp(.9rem, 1.6vw, 1.55rem);
}

.profile__photo img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 15%;
}

.profile h3 {
  margin: .7rem 0 1.1rem;
  font-size: clamp(1.75rem, 3.5vw, 3.125rem);
  letter-spacing: -.043em;
  line-height: 1.09;
}

.profile h3 span {
  display: inline-block;
  color: var(--muted);
  font-size: clamp(1rem, 1.5vw, 1.25rem);
  letter-spacing: -.02em;
}

.profile__bio {
  color: var(--muted);
  font-size: clamp(1rem, 1.25vw, 1.125rem);
  text-wrap: pretty;
  margin-top: .75rem;
}

.profile ul {
  margin-block: 1.2rem 1.6rem;
  border-bottom: 1px solid var(--edge);
}

.profile li a {
  min-height: 3.15rem;
  display: flex;
  align-items: center;
  gap: .75rem;
  padding: .5rem 0;
  border-top: 1px solid var(--edge);
}

.profile li a:hover, .profile li .site-icon {
  color: var(--accent);
}

.profile li .site-icon:last-child {
  margin-left: auto;
  width: 1.125rem;
  height: 1.125rem;
}

@media (max-width: 47.99rem) {
  .clinicians .section-heading, .profile h3, .profile .eyebrow {
    text-align: center;
    justify-items: center;
    text-wrap: balance;
  }

  .clinicians .eyebrow {
    justify-content: center;
  }

  .profile {
    width: min(100%, 32rem);
    justify-self: center;
  }

  .profile .button {
    width: 100%;
  }
}

@media (min-width: 60rem) {
  .clinicians__tabs button {
    flex-direction: row;
    justify-content: flex-start;
    padding: .45rem .4rem 1.35rem;
    gap: clamp(.65rem, 1.25vw, 1.1rem);
  }

  .clinicians__tabs img {
    width: clamp(2.75rem, 5vw, 4rem);
  }

  .clinicians__first {
    display: none;
  }

  .clinicians__full {
    display: block;
    font-size: clamp(1rem, 1.5vw, 1.25rem);
    letter-spacing: -.025em;
  }

  .clinicians__full small {
    display: block;
    color: var(--muted);
    font-size: .875rem;
    letter-spacing: -.01em;
    margin-top: .3rem;
  }
}

@media (min-width: 48rem) {
  .profile {
    grid-template-columns: minmax(0, .86fr) minmax(0, 1.14fr);
    align-items: center;
    gap: clamp(2rem, 6vw, 6rem);
    align-self: stretch;
  }

  .profile__photo {
    aspect-ratio: auto;
    height: clamp(25rem, 38vw, 34rem);
  }

  .profile__photo img {
    object-position: center 28%;
  }
}
</style>
