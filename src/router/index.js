import { nextTick } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'

import MarketingShell from '../layouts/MarketingShell.vue'
import HomePage from '../pages/HomePage.vue'
import { treatments } from '../dentalContent.js'
import { redirectToCentralAdmin } from '../utils/centralAdminRedirect.js'
import {
  scrollToPageTop,
  setSmoothScrollPaused
} from '../utils/smoothScroll.js'

function redirectToCentralAdminRoute(to) {
  redirectToCentralAdmin(to.path)
  return false
}

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      component: MarketingShell,
      children: [
        { path: '', name: 'home', component: HomePage },
        { path: 'treatments', name: 'treatments', component: () => import('../pages/TreatmentsPage.vue') },
        { path: 'results', name: 'results', component: () => import('../pages/ResultsPage.vue') },
        { path: 'fees', name: 'fees', component: () => import('../pages/FeesPage.vue') },
        { path: 'team', name: 'team', component: () => import('../pages/TeamPage.vue') },
        { path: 'first-visit', name: 'first-visit', component: () => import('../pages/FirstVisitPage.vue') },
        { path: 'faqs', name: 'questions', component: () => import('../pages/FaqPage.vue') },
        { path: 'contact', name: 'contact', component: () => import('../pages/ContactPage.vue') },
        { path: 'book', name: 'book', component: () => import('../pages/BookPage.vue') },
        ...treatments.map(treatment => ({
          path: 'treatments/' + treatment.slug,
          name: 'treatment-' + treatment.id,
          component: () => import('../pages/TreatmentDetailPage.vue'),
          meta: { treatment },
          props: { treatment }
        })),
        { path: 'treatments/:slug', redirect: { name: 'treatments' } },
        { path: ':pathMatch(.*)*', name: 'not-found', component: () => import('../pages/NotFoundPage.vue') }
      ]
    },
    { path: '/login', beforeEnter: redirectToCentralAdminRoute },
    { path: '/admin/:pathMatch(.*)*', beforeEnter: redirectToCentralAdminRoute }
  ],
  // Scroll restoration is coordinated with Lenis below to prevent competing animations.
  scrollBehavior: () => false
})

// Updating a focused tab's shareable URL should leave focus and scrolling alone.
function isTabSwitch(to, from) {
  const focused = document.activeElement
  return to.path === from.path && focused?.matches('[role="tab"]') && to.hash === '#' + focused.id
}

router.beforeEach((to, from) => {
  if (isTabSwitch(to, from)) return
  // Cancel active momentum before the route component changes.
  setSmoothScrollPaused(true)
})

router.afterEach(async (to, from) => {
  if (isTabSwitch(to, from)) return
  await nextTick()

  requestAnimationFrame(() => {
    if (to.hash) {
      setSmoothScrollPaused(false)
      const target = document.getElementById(to.hash.slice(1))
      target?.scrollIntoView()
      if (target?.hasAttribute('tabindex')) target.focus({ preventScroll: true })
      return
    }

    scrollToPageTop({ smooth: to.fullPath === from.fullPath })
  })
})

export default router
