<template>
  <p class="practice-status" :class="{ 'practice-status--open': status.open }">
    {{ status.message }}
  </p>
</template>

<script setup>
defineProps({ status: { type: Object, required: true } })
</script>

<style scoped>
.practice-status {
  display: inline-flex;
  align-items: center;
  gap: .55rem;
  width: fit-content;
  padding: .38rem .75rem;
  border: 1px solid var(--on-brand-edge);
  border-radius: 5rem;
  color: var(--on-brand-muted);
  font-size: .875rem;
}

.practice-status::before {
  width: .48rem;
  height: .48rem;
  flex: none;
  border-radius: 50%;
  background: var(--status-closed);
  content: '';
}

.practice-status--open::before {
  background: var(--brand-accent);
}
</style>
