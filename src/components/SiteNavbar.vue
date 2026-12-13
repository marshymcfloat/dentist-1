<template>
  <header ref="navbar" class="site-navbar">
    <div ref="navbarSurface" class="site-navbar__surface" aria-hidden="true"></div>
    <nav ref="navbarContent" class="container site-navbar__inner" aria-label="Primary navigation">
      <DentalBrand />
      <div class="site-navbar__links">
        <a v-for="link in navigation" :key="link.id" :href="link.href">{{ link.label }}</a>
      </div>
      <div class="site-navbar__actions">
        <a class="site-navbar__phone" :href="practice.phoneHref">{{ practice.phone }}</a>
        <button
          type="button"
          class="icon-button"
          aria-label="Dark color theme"
          :aria-pressed="dark"
          @click="$emit('toggle-theme')"
        >
          <SiteIcon :name="dark ? 'sun' : 'moon'" />
        </button>
        <a class="button button--primary site-navbar__book" href="#">
          Book a visit <SiteIcon name="arrow-up-right" />
        </a>
        <button
          ref="menuButton"
          type="button"
          class="icon-button site-navbar__toggle"
          aria-label="Open navigation"
          :aria-expanded="open"
          :aria-controls="open ? 'mobile-navigation' : undefined"
          @click="openMenu"
        >
          <SiteIcon name="menu" />
        </button>
      </div>
    </nav>
  </header>

  <Teleport to="body">
    <Transition :css="false" @enter="enterMenu" @leave="leaveMenu" @after-leave="finishClosing">
      <div
        v-if="open"
        id="mobile-navigation"
        class="nav-sheet"
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
        data-lenis-prevent
        @keydown="handleKeydown"
      >
        <div class="nav-sheet__header">
          <DentalBrand @click="closeMenu" />
          <button type="button" class="icon-button" aria-label="Close navigation" data-close @click="closeMenu">
            <SiteIcon name="close" />
          </button>
        </div>
        <nav class="nav-sheet__links" aria-label="Mobile navigation">
          <a v-for="link in navigation" :key="link.id" :href="link.href" @click="closeMenu">
            {{ link.label }} <SiteIcon name="arrow-up-right" />
          </a>
          <a href="#" class="nav-sheet__book" @click="closeMenu">
            Book a visit <SiteIcon name="arrow-up-right" />
          </a>
        </nav>
        <address class="nav-sheet__footer">
          <a :href="practice.phoneHref">{{ practice.phone }}</a>
          <a :href="'mailto:' + practice.email">{{ practice.email }}</a>
        </address>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import gsap from 'gsap'
import DentalBrand from './DentalBrand.vue'
import SiteIcon from './SiteIcon.vue'
import { navigation, practice } from '../dentalContent.js'
import { useLockScroll } from '../composables/useLockScroll.ts'

defineProps({ dark: Boolean })
defineEmits(['toggle-theme'])

const open = ref(false)
const menuButton = ref(null)
const navbar = ref(null)
const navbarContent = ref(null)
const navbarSurface = ref(null)
const { lockScroll, unlockScroll } = useLockScroll()
const desktop = window.matchMedia('(min-width: 60rem)')
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
let animation
let navbarTransition
let scrolled

function openMenu() {
  lockScroll()
  open.value = true
}

function closeMenu() {
  open.value = false
}

function enterMenu(sheet, done) {
  sheet.querySelector('[data-close]').focus({ preventScroll: true })
  if (reducedMotion.matches) {
    done()
    return
  }

  animation?.kill()
  animation = gsap.fromTo(sheet, { opacity: 0, y: -14 }, {
    opacity: 1, y: 0, duration: .28, ease: 'power2.out', onComplete: done
  })
}

function leaveMenu(sheet, done) {
  animation?.kill()
  if (reducedMotion.matches) {
    done()
    return
  }

  animation = gsap.to(sheet, { opacity: 0, y: -14, duration: .22, ease: 'power2.in', onComplete: done })
}

function finishClosing() {
  unlockScroll()
  if (!desktop.matches) menuButton.value?.focus({ preventScroll: true })
}

function handleKeydown(event) {
  if (event.key === 'Escape') {
    event.preventDefault()
    closeMenu()
    return
  }

  if (event.key !== 'Tab') return
  const focusable = Array.from(event.currentTarget.querySelectorAll('a[href], button'))
  const first = focusable[0]
  const last = focusable.at(-1)

  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault()
    last.focus()
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault()
    first.focus()
  }
}

function handleDesktop(event) {
  if (event.matches && open.value) closeMenu()
}

function updateScrollState() {
  const nextScrolled = window.scrollY > 0
  if (nextScrolled === scrolled) return
  scrolled = nextScrolled

  if (reducedMotion.matches) {
    navbarTransition.pause().progress(scrolled ? 1 : 0)
  } else if (scrolled) {
    navbarTransition.play()
  } else {
    navbarTransition.reverse()
  }
}

onMounted(() => {
  const topOffset = parseFloat(getComputedStyle(navbar.value).getPropertyValue('--navbar-top-offset'))
  navbarTransition = gsap.timeline({ paused: true, defaults: { duration: .34, ease: 'power2.inOut' } })
    .fromTo(navbarContent.value, { y: 0, yPercent: topOffset }, { yPercent: 0 }, 0)
    .to(navbarSurface.value, { opacity: 1 }, 0)
    .eventCallback('onUpdate', () => {
      navbar.value.toggleAttribute('data-filled', navbarTransition.progress() >= .5)
    })

  scrolled = window.scrollY > 0
  navbarTransition.progress(scrolled ? 1 : 0)
  window.addEventListener('scroll', updateScrollState, { passive: true })
  desktop.addEventListener('change', handleDesktop)
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', updateScrollState)
  desktop.removeEventListener('change', handleDesktop)
  navbarTransition?.kill()
  animation?.kill()
})
</script>

<style scoped>
.site-navbar {
  --navbar-top-offset: 24%;
  --wordmark-accent: var(--brand-accent);
  --focus-ring: var(--brand-accent);
  --navbar-control-border: var(--on-brand-edge);
  position: fixed;
  z-index: 50;
  inset: 0 0 auto;
  isolation: isolate;
  pointer-events: none;
  color: var(--on-brand);
}

.site-navbar[data-filled] {
  --wordmark-accent: var(--accent);
  --focus-ring: var(--accent);
  --navbar-control-border: var(--control-border);
  color: var(--ink);
}

.site-navbar__surface {
  position: absolute;
  z-index: -1;
  inset: 0;
  background: var(--paper);
  box-shadow: 0 1px 0 var(--edge);
  opacity: 0;
}

.site-navbar__inner, .site-navbar__actions {
  display: flex;
  align-items: center;
}

.site-navbar__inner {
  min-height: var(--header-height);
  justify-content: space-between;
  gap: .5rem;
  transform: translateY(var(--navbar-top-offset));
  pointer-events: auto;
}

.site-navbar__actions {
  flex-shrink: 0;
  gap: .45rem;
}

.site-navbar__links, .site-navbar__book, .site-navbar__phone {
  display: none;
}

.site-navbar:not([data-filled]) :is(.site-navbar__links a, .site-navbar__phone) {
  text-shadow:
    0 1px 2px var(--brand-deep),
    0 0 6px color-mix(in srgb, var(--brand-deep) 80%, transparent);
}

.site-navbar:not([data-filled]) :deep(.dental-brand) {
  filter:
    drop-shadow(0 1px 2px var(--brand-deep))
    drop-shadow(0 0 4px color-mix(in srgb, var(--brand-deep) 75%, transparent));
}

.site-navbar .icon-button:not(:hover) {
  border-color: var(--navbar-control-border);
}

.nav-sheet {
  position: fixed;
  z-index: 2147483647;
  inset: 0;
  display: grid;
  grid-template-rows: auto minmax(0, 1fr) auto;
  height: 100dvh;
  overflow: hidden;
  background: var(--page);
}

.nav-sheet__header, .nav-sheet__footer, .nav-sheet__links {
  padding-inline: var(--gutter);
}

.nav-sheet__header {
  display: flex;
  min-height: var(--header-height);
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid var(--edge);
}

.nav-sheet__links {
  padding-block: 1.5rem;
  overflow-y: auto;
  overscroll-behavior: contain;
}

.nav-sheet__links a {
  display: flex;
  min-height: 3rem;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding-block: .8rem;
  border-bottom: 1px solid var(--edge);
  font-size: 1.625rem;
  letter-spacing: -.03em;
  line-height: 1.08;
}

.nav-sheet__links .nav-sheet__book {
  color: var(--accent);
}

.nav-sheet__footer {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  column-gap: 1.5rem;
  padding-block: .5rem max(.5rem, env(safe-area-inset-bottom));
  border-top: 1px solid var(--edge);
  color: var(--muted);
  font-size: .875rem;
  font-style: normal;
}

.nav-sheet__footer a {
  display: flex;
  min-height: 2.75rem;
  align-items: center;
}

@media (max-width: 22rem) {
  .site-navbar__actions {
    gap: .25rem;
  }

  .site-navbar__inner :deep(.dental-brand) {
    width: min(100%, 11.25rem);
  }
}

@media (min-width: 60rem) {
  .site-navbar__links {
    display: flex;
    align-items: center;
    gap: clamp(.8rem, 1.65vw, 1.65rem);
  }

  .site-navbar__links a {
    display: flex;
    min-height: 2.75rem;
    align-items: center;
    font-size: .875rem;
  }

  .site-navbar__links a:hover, .nav-sheet__footer a:hover {
    color: inherit;
    text-decoration: underline;
    text-underline-offset: .25em;
  }

  .site-navbar__actions {
    gap: .65rem;
  }

  .site-navbar__book {
    display: inline-flex;
  }

  .site-navbar__toggle {
    display: none;
  }
}

@media (min-width: 69rem) {
  .site-navbar__phone {
    display: flex;
    min-height: 2.75rem;
    align-items: center;
    padding-inline: .3rem;
    font-size: .875rem;
  }

  .site-navbar__phone:hover {
    text-decoration: underline;
    text-underline-offset: .2em;
  }
}
</style>
