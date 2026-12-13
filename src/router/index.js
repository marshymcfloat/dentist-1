import { nextTick } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'

import MarketingShell from '../layouts/MarketingShell.vue'
import HomePage from '../pages/HomePage.vue'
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
      children: [{ path: '', name: 'home', component: HomePage }]
    },
    { path: '/login', beforeEnter: redirectToCentralAdminRoute },
    { path: '/admin/:pathMatch(.*)*', beforeEnter: redirectToCentralAdminRoute }
  ],
  // Scroll restoration is coordinated with Lenis below to prevent competing animations.
  scrollBehavior: () => false
})

router.beforeEach(() => {
  // Cancel active momentum before the route component changes.
  setSmoothScrollPaused(true)
})

router.afterEach(async (to, from) => {
  await nextTick()

  requestAnimationFrame(() => {
    if (to.hash) {
      setSmoothScrollPaused(false)
      document.getElementById(to.hash.slice(1))?.scrollIntoView()
      return
    }

    scrollToPageTop({ smooth: to.fullPath === from.fullPath })
  })
})

export default router
