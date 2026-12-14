<template>
  <footer class="site-footer">
    <div class="site-footer__content">
      <div class="site-footer__grid">
        <div class="site-footer__intro" data-reveal>
          <p class="site-footer__tagline">Independent dental care <span>in {{ practice.neighborhood }}.</span></p>
          <RouterLink v-if="isHome" to="/book" class="button button--accent">Book a visit <SiteIcon name="arrow-up-right" /></RouterLink>
          <PracticeStatus v-else :status="status" />
        </div>

        <nav v-for="group in linkGroups" :key="group.title" :aria-label="group.title" class="site-footer__links" data-reveal>
          <p>{{ group.title }}</p>
          <RouterLink v-for="link in group.links" :key="link.id" v-slot="{ navigate }" :to="link.href" custom>
            <a :href="link.href" @click="navigate">{{ link.label }}</a>
          </RouterLink>
        </nav>
        <address class="site-footer__links site-footer__contact" data-reveal>
          <p>Get in touch</p>
          <a :href="practice.phoneHref"><SiteIcon name="phone" /> {{ practice.phone }}</a>
          <a :href="'mailto:' + practice.email"><SiteIcon name="mail" /> {{ practice.email }}</a>
        </address>
      </div>

      <DentalBrand class="site-footer__wordmark" data-reveal />
      <div class="site-footer__bottom" data-reveal>
        <div class="site-footer__credits">
          <p>&copy;&#xFE0E; {{ year }} {{ practice.name }}</p>
          <p>Fictional practice demo</p>
        </div>
        <a href="#" class="site-footer__top" aria-label="Back to top">
          <span>Back to top</span>
          <SiteIcon name="arrow-up" />
        </a>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import DentalBrand from './DentalBrand.vue'
import PracticeStatus from './PracticeStatus.vue'
import SiteIcon from './SiteIcon.vue'
import { practice } from '../dentalContent.js'

const props = defineProps({
  links: { type: Array, required: true },
  status: { type: Object, required: true }
})
const route = useRoute()
const isHome = computed(() => route.name === 'home')
const year = new Date().getFullYear()
const planLinks = ['first-visit', 'contact', 'questions']
const linkGroups = computed(() => [
  { title: 'Explore', links: props.links.filter(link => !planLinks.includes(link.id)) },
  {
    title: 'Plan a visit',
    links: [
      { id: 'first-visit', label: 'Your first visit', href: '/first-visit' },
      { id: 'care-urgent', label: 'Urgent care', href: '/treatments/urgent-dental-care' },
      { id: 'contact', label: 'Hours & location', href: '/contact' },
      ...props.links.filter(link => link.id === 'questions')
    ]
  }
])
</script>

<style scoped>
.site-footer {
  --accent: var(--brand-accent);
  --edge: color-mix(in srgb, var(--on-brand-edge) 40%, transparent);
  min-width: 0;
  padding-block-start: clamp(2rem, 4.5vw, 4.5rem);
  border-block-start: 1px solid var(--edge);
}

.site-footer__content {
  container-type: inline-size;
}

.site-footer__grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  align-items: start;
  gap: 1.75rem 1rem;
}

.site-footer__intro, .site-footer__contact {
  grid-column: 1 / -1;
}

.site-footer__intro {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 1.35rem;
}

.site-footer__tagline {
  font-size: clamp(1.5rem, 4.5cqw, 2rem);
  letter-spacing: -.04em;
  line-height: 1.12;
  text-wrap: balance;
}

.site-footer__intro span {
  display: block;
  color: var(--accent);
}

.site-footer__links {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  font-size: clamp(.9375rem, 1.4cqw, 1rem);
  font-style: normal;
  line-height: 1.35;
}

.site-footer__links p {
  margin-block-end: .55rem;
  color: var(--accent);
  font-size: .875rem;
  font-weight: 600;
}

.site-footer__links a, .site-footer__top {
  display: flex;
  align-items: center;
  gap: .65rem;
  width: fit-content;
  min-width: 2.75rem;
  min-height: 2.75rem;
  overflow-wrap: anywhere;
}

.site-footer__contact {
  padding-block-start: 1.5rem;
  border-block-start: 1px solid var(--edge);
}

.site-footer__contact .site-icon {
  color: var(--accent);
}

.site-footer__links a:hover {
  color: var(--accent);
  text-decoration: underline;
  text-underline-offset: .2em;
}

.site-footer .site-footer__wordmark {
  display: flex;
  width: 100%;
  margin-block: clamp(2rem, 5cqw, 4rem) clamp(1.5rem, 4cqw, 3.25rem);
}

.site-footer__bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding-block-start: 1.25rem;
  border-top: 1px solid var(--edge);
  color: var(--on-brand-muted);
  font-size: .875rem;
}

.site-footer__credits {
  display: grid;
  gap: .125rem;
}

.site-footer__credits p:first-child, .site-footer__top {
  color: var(--on-brand);
}

.site-footer__top span {
  display: none;
}

.site-footer__top .site-icon {
  width: 2.75rem;
  height: 2.75rem;
  padding: .65rem;
  border: 1px solid var(--on-brand-edge);
  border-radius: 50%;
}

.site-footer__top:hover .site-icon {
  border-color: var(--accent);
  background: var(--accent);
  color: var(--brand-deep);
}

@media (max-width: 22rem) {
  .site-footer {
    padding: 1.75rem .65rem .65rem;
  }
}

@container (width < 36rem) {
  .site-footer__grid {
    gap: 1.5rem 0;
    text-align: center;
  }

  .site-footer__intro {
    align-items: center;
    gap: 1.125rem;
  }

  .site-footer__tagline {
    font-size: clamp(1.375rem, 7.4cqw, 2rem);
  }

  .site-footer__intro .button {
    width: 100%;
    border-radius: .625rem;
  }

  .site-footer__grid nav + nav {
    border-inline-start: 1px solid var(--edge);
  }

  .site-footer__grid nav a {
    justify-content: center;
    width: 100%;
    padding-inline: .25rem;
    text-wrap: balance;
  }

  .site-footer__contact {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    column-gap: 1.5rem;
    padding-block-start: 1.25rem;
  }

  .site-footer__contact p {
    width: 100%;
    margin-block-end: .25rem;
  }

  .site-footer__contact a {
    gap: .5rem;
  }

  .site-footer .site-footer__wordmark {
    margin-block: 1.5rem;
  }

  .site-footer__bottom {
    gap: .75rem;
    padding-block-start: 1rem;
  }
}

@container (min-width: 36rem) {
  .site-footer__grid {
    grid-template-columns: .8fr 1fr minmax(14.5rem, 1.3fr);
    gap: 2.5rem 4cqw;
  }

  .site-footer__intro {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
  }

  .site-footer__contact {
    grid-column: auto;
    padding-block-start: 0;
    border: 0;
  }

  .site-footer__credits {
    display: flex;
    align-items: center;
    gap: 1rem;
  }

  .site-footer__credits p + p {
    padding-inline-start: 1rem;
    border-inline-start: 1px solid var(--edge);
  }

  .site-footer__top span {
    display: inline;
  }
}

@container (min-width: 54rem) {
  .site-footer__grid {
    grid-template-columns: 2.1fr minmax(7rem, .8fr) minmax(8.25rem, .9fr) minmax(14.5rem, 1.15fr);
  }

  .site-footer__intro {
    grid-column: auto;
    flex-direction: column;
    align-items: flex-start;
    gap: 1.75rem;
  }

  .site-footer__tagline {
    font-size: clamp(1.5rem, 2.8cqw, 2.25rem);
  }
}
</style>
