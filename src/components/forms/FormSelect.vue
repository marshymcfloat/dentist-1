<template>
  <div ref="root" class="form-select">
    <FormField :label="label" :label-id="id + '-label'" :icon="selected?.icon ?? 'tooth'">
      <button
        :id="id"
        ref="trigger"
        type="button"
        class="form-select__trigger"
        role="combobox"
        aria-haspopup="listbox"
        :aria-labelledby="id + '-label'"
        :aria-controls="id + '-options'"
        :aria-expanded="open"
        :aria-activedescendant="open ? id + '-option-' + active : undefined"
        :aria-required="required"
        :aria-invalid="invalid || undefined"
        :aria-describedby="invalid ? id + '-error' : undefined"
        @click="open ? close() : show()"
        @keydown="onKeydown"
      >
        <span class="form-select__value" :class="{ 'form-select__placeholder': !selected }">
          {{ selected?.label ?? placeholder }}
          <span v-if="selected?.detail" class="form-select__detail">{{ selected.detail }}</span>
        </span>
        <SiteIcon :name="open ? 'chevron-up' : 'chevron-down'" />
      </button>
    </FormField>
    <input v-if="name" type="hidden" :name="name" :value="model" />
    <p v-if="invalid" :id="id + '-error'" class="form-select__error" role="alert">{{ requiredMessage }}</p>

    <ul
      v-show="open"
      :id="id + '-options'"
      ref="list"
      role="listbox"
      :aria-labelledby="id + '-label'"
      class="form-select__menu"
      :class="{ 'form-select__menu--above': above }"
      data-lenis-prevent
      @mousedown.prevent
    >
      <li
        v-for="(option, index) in options"
        :id="id + '-option-' + index"
        :key="option.value"
        role="option"
        :aria-selected="option.value === model"
        :class="{ 'is-active': index === active }"
        @pointermove="$event.pointerType === 'mouse' && (active = index)"
        @click="choose(index)"
      >
        <SiteIcon :name="option.icon" />
        <span class="form-select__value">
          {{ option.label }}
          <span v-if="option.detail" class="form-select__detail">{{ option.detail }}</span>
        </span>
        <SiteIcon v-if="option.value === model" name="check" />
      </li>
    </ul>
  </div>
</template>

<script setup>
import { computed, nextTick, ref, watch } from 'vue'
import FormField from './FormField.vue'
import SiteIcon from '../SiteIcon.vue'

const props = defineProps({
  id: { type: String, required: true },
  label: { type: String, required: true },
  options: { type: Array, required: true },
  name: String,
  placeholder: String,
  required: Boolean,
  requiredMessage: { type: String, default: 'Choose an option to continue.' }
})
const model = defineModel({ type: String, required: true })
const root = ref(null)
const trigger = ref(null)
const list = ref(null)
const open = ref(false)
const above = ref(false)
const active = ref(0)
const attempted = ref(false)
const invalid = computed(() => props.required && attempted.value && !model.value)
const selected = computed(() => props.options.find(option => option.value === model.value))
let search = ''
let lastKeyTime = 0

function reportValidity() {
  attempted.value = true
  if (invalid.value) trigger.value.focus()
  return !invalid.value
}

defineExpose({ reportValidity })

function positionMenu() {
  const { top, bottom, width } = root.value.getBoundingClientRect()
  if (!width) return close()
  const header = document.querySelector('.site-navbar')?.getBoundingClientRect().bottom ?? 0
  const roomAbove = top - header - 12
  const roomBelow = window.innerHeight - bottom - 12
  above.value = roomBelow < 288 && roomAbove > roomBelow
  list.value.style.setProperty('--menu-room', Math.max(88, above.value ? roomAbove : roomBelow) + 'px')
}

// Keep keyboard focus on the trigger and scroll only the menu.
async function highlight(index) {
  active.value = index
  await nextTick()
  const menu = list.value
  const row = menu?.children[index]
  if (!row || !open.value) return
  const bottom = row.offsetTop + row.offsetHeight
  if (row.offsetTop < menu.scrollTop) menu.scrollTop = row.offsetTop
  else if (bottom > menu.scrollTop + menu.clientHeight) menu.scrollTop = bottom - menu.clientHeight
}

function show(index = Math.max(0, props.options.indexOf(selected.value))) {
  trigger.value.focus({ preventScroll: true })
  positionMenu()
  open.value = true
  highlight(index)
}

function close() {
  open.value = false
  search = ''
}

function choose(index) {
  model.value = props.options[index].value
  close()
  trigger.value.focus({ preventScroll: true })
}

function dismissOutside(event) {
  if (!root.value.contains(event.target)) close()
}

watch(open, (visible, _, onCleanup) => {
  if (!visible) return
  document.addEventListener('pointerdown', dismissOutside, true)
  document.addEventListener('focusin', dismissOutside)
  window.addEventListener('resize', positionMenu)
  onCleanup(() => {
    document.removeEventListener('pointerdown', dismissOutside, true)
    document.removeEventListener('focusin', dismissOutside)
    window.removeEventListener('resize', positionMenu)
  })
})

function onKeydown(event) {
  const { key } = event
  if (event.ctrlKey || event.metaKey || event.isComposing) return
  if (key === 'Tab') return close()
  const last = props.options.length - 1
  if (key === 'Enter' || key === ' ') {
    if (open.value) choose(active.value)
    else show()
  } else if (key === 'ArrowDown' || key === 'ArrowUp') {
    const step = key === 'ArrowDown' ? 1 : -1
    if (open.value) highlight(Math.max(0, Math.min(last, active.value + step)))
    else show(key === 'ArrowUp' && !selected.value ? last : undefined)
  } else if (key === 'Home' || key === 'End') {
    const index = key === 'Home' ? 0 : last
    if (open.value) highlight(index)
    else show(index)
  } else if (key === 'Escape' && open.value) {
    close()
  } else if (key.length === 1 && !event.altKey) {
    const now = Date.now()
    search = (now - lastKeyTime < 600 ? search : '') + key.toLowerCase()
    lastKeyTime = now
    const index = props.options.findIndex(option => option.label.toLowerCase().startsWith(search))
    if (index !== -1) {
      if (open.value) highlight(index)
      else show(index)
    }
  } else return
  event.preventDefault()
}
</script>

<style scoped>
.form-select {
  position: relative;
  min-width: 0;
}

.form-select__trigger, .form-select__menu li {
  display: flex;
  align-items: center;
  gap: .625rem;
  text-align: start;
}

.form-select__trigger[aria-expanded="true"] .site-icon,
.form-select__menu .site-icon {
  color: var(--accent);
}

.form-select__value {
  flex: 1;
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: .125rem .625rem;
  overflow-wrap: anywhere;
}

.form-select__placeholder, .form-select__detail {
  color: var(--muted);
}

.form-select__detail {
  font-size: .875rem;
  font-variant-numeric: tabular-nums;
}

.form-select__error {
  margin-block-start: .375rem;
  color: var(--accent);
  font-size: .875rem;
  font-weight: 600;
}

.form-select__menu {
  position: absolute;
  z-index: 10;
  inset: calc(100% + .375rem) 0 auto;
  max-height: min(27rem, var(--menu-room));
  overflow-y: auto;
  overscroll-behavior: contain;
  scrollbar-width: thin;
  padding: .3125rem;
  border: 1px solid var(--edge);
  border-radius: .875rem;
  background: var(--paper);
  color: var(--ink);
  box-shadow: 0 .75rem 2rem color-mix(in srgb, var(--brand-deep) 20%, transparent);
}

.form-select__menu--above {
  inset-block: auto calc(100% + .375rem);
}

.form-select__menu li {
  min-height: 2.875rem;
  padding: .5rem .625rem;
  border-radius: .5rem;
  font-size: .9375rem;
  line-height: 1.35;
  cursor: pointer;
}

.form-select__menu li[aria-selected="true"] {
  color: var(--accent);
  font-weight: 600;
}

.form-select__menu li.is-active {
  background: var(--soft);
}
</style>
