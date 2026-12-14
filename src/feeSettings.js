import { ref } from 'vue'

// Keep estimates consistent during navigation, without storing choices after a reload.
export const selectedId = ref('fillings')
export const insurance = ref(60)
export const member = ref(false)
