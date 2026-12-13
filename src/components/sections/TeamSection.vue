<template>
  <section id="team" class="section" aria-labelledby="team-title" tabindex="-1">
    <div class="container">
      <header class="section-heading" data-reveal>
        <div>
          <p class="eyebrow">Our team</p>
          <h2 id="team-title" class="display">Familiar faces. <em>Care you know.</em></h2>
        </div>
        <p>Four clinicians, one practice. We plan your care together so your next visit can pick up where you left off.</p>
      </header>

      <ul class="team-grid">
        <li v-for="person in team" :key="person.name" data-reveal>
          <div class="team-grid__frame media-placeholder">
            <img
              class="team-grid__photo"
              :src="person.image"
              alt=""
              width="800"
              height="1000"
              loading="lazy"
              decoding="async"
            />
            <p>{{ person.focus }}</p>
          </div>
          <h3>{{ person.name }}</h3>
          <p>{{ person.role }}</p>
          <p>{{ person.credentials }}</p>
        </li>
      </ul>
    </div>
  </section>

  <section class="section stories" aria-labelledby="stories-title">
    <div class="container">
      <header class="section-heading" data-reveal>
        <div>
          <p class="eyebrow">Sample patient stories</p>
          <h2 id="stories-title" class="display">How a visit<br /><em>can feel.</em></h2>
        </div>
      </header>

      <div ref="storyGrid" class="stories__grid">
        <div v-for="story in stories" :key="story.name" class="stories__item" data-reveal>
          <span class="stories__shadow" aria-hidden="true"></span>
          <figure>
            <blockquote>
              <SiteIcon class="stories__quote-mark" name="quote" />
              {{ story.quote }}
            </blockquote>
            <figcaption>
              <strong>
                <SiteIcon name="user" class="stories__author-icon" />
                {{ story.name }}
              </strong>
              <span>{{ story.visit }}</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import gsap from 'gsap'
import SiteIcon from '../SiteIcon.vue'

const team = [
  {
    name: 'Dr. Nina Moreno',
    image: '/images/team/nina-moreno.jpg',
    role: 'General & cosmetic dentist',
    focus: 'First visits and smile planning',
    credentials: 'DDS'
  },
  {
    name: 'Dr. Elias Park',
    image: '/images/team/elias-park.jpg',
    role: 'Restorative dentist',
    focus: 'Implants and tooth repair',
    credentials: 'DMD'
  },
  {
    name: 'Dr. Amara Ellison',
    image: '/images/team/amara-ellison.jpg',
    role: 'Orthodontist',
    focus: 'Clear aligners for teens and adults',
    credentials: 'DDS, MS'
  },
  {
    name: 'Rowan Bell',
    image: '/images/team/rowan-bell.jpg',
    role: 'Dental hygienist',
    focus: 'Preventive care and gentle cleanings',
    credentials: 'RDH'
  }
]

const stories = [
  { name: 'Jamie R.', visit: 'First consultation', quote: 'It had been a long time since my last exam. Nina explained what she was looking at without making me feel behind. I asked for a pause partway through, and we picked up again when I was ready.' },
  { name: 'Sam K.', visit: 'Tooth repair', quote: 'They explained which tooth needed work now and which one we could check again next time. That helped me budget for it.' },
  { name: 'Avery L.', visit: 'Children’s visit', quote: 'They let my son try the suction on his hand. By the time he sat down, he wanted to see every tool.' },
  { name: 'Jules M.', visit: 'Clear aligners', quote: 'I travel for work, so we talked through how I’d manage the trays on the road. I knew what I was signing up for.' },
  { name: 'Casey P.', visit: 'Urgent visit', quote: 'I chipped a tooth at breakfast and had no idea what to do. The front desk told me what the visit would cost before I came in. Having one less thing to figure out made a difference.' }
]

const storyGrid = ref(null)
const hoverMotion = gsap.matchMedia()

onMounted(() => {
  hoverMotion.add('(hover: hover) and (prefers-reduced-motion: no-preference)', () => {
    const listeners = new AbortController()
    const options = { signal: listeners.signal }

    // Keep the pointer target stationary as the card lifts.
    for (const item of storyGrid.value.children) {
      const hover = gsap.timeline({ paused: true, defaults: { duration: .28, ease: 'power2.out' } })
        .to(item.querySelector('figure'), { y: -4 }, 0)
        .to(item.querySelector('.stories__shadow'), { opacity: 1 }, 0)

      item.addEventListener('pointerenter', (event) => {
        if (event.pointerType !== 'touch') hover.play()
      }, options)
      item.addEventListener('pointerleave', () => hover.reverse(), options)
    }

    return () => listeners.abort()
  })
})

onBeforeUnmount(() => hoverMotion.revert())
</script>

<style scoped>
.team-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1.55rem .85rem;
}

.team-grid li:nth-child(2) { --placeholder-color: var(--placeholder-periwinkle); }
.team-grid li:nth-child(3) { --placeholder-color: var(--placeholder-sky); }
.team-grid li:nth-child(4) { --placeholder-color: var(--placeholder-frost); }

.team-grid__frame {
  position: relative;
  container-type: inline-size;
  aspect-ratio: 4 / 5;
  margin-block-end: .85rem;
  overflow: hidden;
  border-radius: .85rem;
}

.team-grid__photo {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.team-grid__frame p {
  position: absolute;
  inset: auto .65rem .65rem;
  width: fit-content;
  padding: .25rem .55rem;
  border-radius: .3rem;
  background: var(--brand-deep);
  color: var(--on-brand);
  font-size: .875rem;
  line-height: 1.3;
}

@container (max-width: 12rem) {
  .team-grid__frame p {
    inset: auto 0 0;
    width: auto;
    padding-inline: .4rem;
    border-radius: 0;
  }
}

.team-grid h3 {
  margin-block-end: .35rem;
  font-size: clamp(1.125rem, 1.6vw, 1.375rem);
  letter-spacing: -.03em;
  line-height: 1.1;
}

.team-grid li > p {
  color: var(--muted);
  font-size: .875rem;
}

.stories .section-heading {
  grid-template-columns: minmax(0, 1fr);
  justify-items: center;
  text-align: center;
}

.stories .eyebrow {
  justify-content: center;
}

.stories__grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: clamp(.875rem, 1.5vw, 1.25rem);
}

.stories__item {
  position: relative;
  display: grid;
  isolation: isolate;
  border-radius: 1rem;
}

.stories__shadow {
  position: absolute;
  z-index: -1;
  inset: 0;
  border-radius: inherit;
  box-shadow: 0 .65rem 1.5rem color-mix(in srgb, var(--brand-deep) 12%, transparent);
  opacity: 0;
  pointer-events: none;
}

.stories__item figure {
  display: grid;
  grid-template-rows: 1fr auto;
  gap: clamp(1.25rem, 2vw, 1.75rem);
  padding: clamp(1.25rem, 2.1vw, 1.875rem);
  border: 1px solid color-mix(in srgb, var(--edge) 75%, transparent);
  border-radius: inherit;
  background: var(--paper);
  box-shadow: 0 .35rem 1.25rem color-mix(in srgb, var(--brand-deep) 5%, transparent);
}

.stories__item:first-child figure {
  background: var(--soft);
}

.stories__item:last-child figure {
  --accent: var(--on-brand);
  --muted: var(--on-brand);
  --edge: var(--on-brand-edge);
  border-color: var(--brand);
  background: var(--brand);
  color: var(--on-brand);
}

.stories__quote-mark {
  display: block;
  width: 1.875rem;
  height: 1.875rem;
  margin-block-end: .75rem;
  color: var(--accent);
  fill: currentColor;
  stroke: none;
}

.stories__grid blockquote {
  font-size: clamp(1.0625rem, 1.4vw, 1.25rem);
  letter-spacing: -.02em;
  line-height: 1.45;
  text-wrap: pretty;
}

.stories__grid figcaption {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: .25rem .75rem;
  padding-block-start: 1rem;
  border-block-start: 1px solid var(--edge);
  font-size: .875rem;
}

.stories__grid figcaption strong {
  display: inline-flex;
  align-items: center;
  gap: .45rem;
  font-size: 1rem;
  line-height: 1.25;
}

.stories__author-icon {
  display: block;
  width: 1.25rem;
  height: 1.25rem;
  color: var(--accent);
}

.stories__grid figcaption span {
  color: var(--muted);
}

@media (min-width: 40rem) {
  .stories__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    grid-template-rows: auto clamp(1.75rem, 3.5vw, 3.5rem) auto;
  }

  .stories__item:first-child {
    grid-row: span 2;
  }

  .stories__item:first-child blockquote {
    font-size: clamp(1.1875rem, 1.6vw, 1.4375rem);
    line-height: 1.4;
  }
}

@media (40rem <= width < 64rem) {
  .stories__item:nth-child(3) {
    grid-row: span 2;
  }

  .stories__item:last-child {
    grid-column: 1 / -1;
  }
}

@media (min-width: 48rem) {
  .team-grid {
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 1rem;
  }
}

@media (min-width: 64rem) {
  .stories__grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    grid-auto-flow: column;
  }

  .stories__item:nth-child(4) {
    grid-row: span 2;
  }

  .stories__item:last-child {
    grid-column: 3;
    grid-row: 1 / -1;
  }

  .stories__item:last-child blockquote {
    align-self: center;
    font-size: clamp(1.625rem, 2.2vw, 2rem);
    letter-spacing: -.035em;
    line-height: 1.3;
  }
}
</style>
