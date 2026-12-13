import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import router from './router'
import {
  redirectToCentralAdmin,
  shouldRedirectToCentralAdmin
} from './utils/centralAdminRedirect.js'
import { installDeployRecovery } from './utils/deployRecovery.js'

if (shouldRedirectToCentralAdmin(window.location.pathname)) {
  redirectToCentralAdmin(window.location.pathname)
} else {
  installDeployRecovery(router)
  createApp(App).use(router).mount('#app')
}
