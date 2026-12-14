<template>
  <svg
    v-if="paths[name]"
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    width="20"
    height="20"
    fill="none"
    stroke="currentColor"
    stroke-width="1.75"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
    focusable="false"
    class="site-icon"
  >
    <path :d="paths[name]" />
  </svg>
</template>

<script setup>
defineProps({ name: { type: String, required: true } })

const tooth = 'M12 5c-2.1-1.7-5.6-2.1-7.2.2-1.8 2.5-.4 5.2.7 7.4.8 1.5 1 3 1.6 5.7.2 1 1 2 2 1.7 1.2-.4 1.2-2.2 1.6-3.4.4-1.3 2.2-1.3 2.6 0 .4 1.2.4 3 1.6 3.4 1 .3 1.8-.7 2-1.7.6-2.7.8-4.2 1.6-5.7 1.1-2.2 2.5-4.9.7-7.4C17.6 2.9 14.1 3.3 12 5Z'

const paths = {
  search: 'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0Zm-2 5 6 6',
  copy: 'M10 8h9a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-9a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2ZM4 16a2 2 0 0 1-1-1.75V5a2 2 0 0 1 2-2h9.25A2 2 0 0 1 16 4',
  'arrow-up-right': 'M6 18 18 6M6 6h12v12',
  'arrow-up': 'M12 20V4m-7 7 7-7 7 7',
  'arrow-right': 'M4 12h16m-7-7 7 7-7 7',
  'arrow-left': 'M20 12H4m7 7-7-7 7-7',
  'expand': 'M9 4H4v5m11-5h5v5m0 6v5h-5M4 15v5h5',
  'arrow-down': 'M12 4v16m-7-7 7 7 7-7',
  'chevron-down': 'm6 9 6 6 6-6',
  'chevron-up': 'm6 15 6-6 6 6',
  'compare': 'm8 7.5-4.5 4.5L8 16.5m8-9 4.5 4.5-4.5 4.5M12 6v12',
  'quote': 'M10 4C4.5 5.5 2 9.8 2 15a4.5 4.5 0 1 0 5-4.47c.7-2 2.1-3.3 4-4.1L10 4Zm11 0c-5.5 1.5-8 5.8-8 11a4.5 4.5 0 1 0 5-4.47c.7-2 2.1-3.3 4-4.1L21 4Z',
  'close': 'm6 6 12 12M18 6 6 18',
  'menu': 'M4 8h16M4 16h16',
  'plus': 'M12 5v14M5 12h14',
  'minus': 'M5 12h14',
  'phone': 'M8.5 3 11 7.5l-2.3 2.3a13 13 0 0 0 5.5 5.5l2.3-2.3 4.5 2.5v3a2 2 0 0 1-2.1 2A17.5 17.5 0 0 1 3.5 5.1 2 2 0 0 1 5.5 3z',
  'mail': 'M4 5h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2ZM3 6l9 7 9-7',
  'map-pin': 'M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z',
  'message': 'M7 17.5 3 21V6a2.5 2.5 0 0 1 2.5-2.5h13A2.5 2.5 0 0 1 21 6v9a2.5 2.5 0 0 1-2.5 2.5H7ZM7.5 8.5h9m-9 4h5',
  'moon': 'M20.7 14.4A8.7 8.7 0 0 1 9.6 3.3 9 9 0 1 0 20.7 14.4Z',
  'sun': 'M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM12 2v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4m0-14.2-1.4 1.4M6.3 17.7l-1.4 1.4',
  'shield': 'M12 22C5 19 4 15 4 7l8-4 8 4c0 8-1 12-8 15Zm-3-10 2 2 4-4',
  'wallet': 'M20 8V5H5a2 2 0 0 0 0 4h16v11H5a2 2 0 0 1-2-2V7m18 6h-6v3h6',
  'clock': 'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM12 7.5v4.8l3 1.95',
  'receipt': 'M6 3.5h12a1 1 0 0 1 1 1V21l-3.5-2-3.5 2-3.5-2L5 21V4.5a1 1 0 0 1 1-1ZM8.5 8h7m-7 4h7m-7 4H12',
  'user': 'M16 7.5a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM4.5 20.5v-1A5.5 5.5 0 0 1 10 14h4a5.5 5.5 0 0 1 5.5 5.5v1',
  'people': 'M12 8a3 3 0 1 1-6 0 3 3 0 0 1 6 0ZM3 20v-1.5A4.5 4.5 0 0 1 7.5 14h3a4.5 4.5 0 0 1 4.5 4.5V20m.5-14.8a3 3 0 0 1 0 5.6M17 14.2a4.5 4.5 0 0 1 4 4.5V20',
  'calendar': 'M4 6h16v14H4ZM8 3v6m8-6v6M4 12h16',
  tooth,
  'calendar-check': 'M6 5h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2ZM8 3v4m8-4v4M4 10h16m-11 5 2 2 4-4',
  'tooth-check': `${tooth} M8.5 9.5l2 2 4-4`,
  'tooth-repair': `${tooth} M12 7.5l2.75 2.5L12 12.5 9.25 10 12 7.5Z`,
  'aligner': 'M3 15v-3a9 7 0 0 1 18 0v3a4 4 0 0 1-4 4h-1v-4a4 4 0 0 0-8 0v4H7a4 4 0 0 1-4-4ZM3 14h5m8 0h5M7 7.5l2 3m8-3-2 3',
  'dental-implant': 'M9 3.5c-2-.5-4 .9-4 3 0 1.2.7 2.8 1.5 3.5h11c.8-.7 1.5-2.3 1.5-3.5 0-2.1-2-3.5-4-3L12 4l-3-.5Zm0 6.5 1.2 9.2a1.8 1.8 0 0 0 3.6 0L15 10m-5.6 3.7 5.2-1.4m-4.8 4.5 4.3-1.2',
  'smile': 'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM8 13.5a4.5 4.5 0 0 0 8 0M9 9.5v.1m6-.1v.1',
  'first-aid': 'M5 7h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2Zm4 0V4h6v3m-6 6.5h6m-3-3v6',
  'stethoscope': 'M5 4H4a1 1 0 0 0-1 1v3a4 4 0 0 0 8 0V5a1 1 0 0 0-1-1H9M7 12v3a5 5 0 0 0 10 0v-2m2-2a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z',
  'check': 'm5 12 5 5 9-10',
  diamond: 'm12 3 9 9-9 9-9-9Z',
  sparkle: 'm12 2 3 7 7 3-7 3-3 7-3-7-7-3 7-3Z',
  parallelogram: 'M7 5h14l-4 14H3Z',
  command: 'M8 8h8v8H8ZM8 8H5a3 3 0 1 1 3-3v3Zm8 0V5a3 3 0 1 1 3 3h-3Zm0 8h3a3 3 0 1 1-3 3v-3Zm-8 0v3a3 3 0 1 1-3-3h3Z',
  target: 'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z'
}
</script>

<style scoped>
.site-icon {
  display: inline-block;
  flex: none;
  vertical-align: middle;
}
</style>
