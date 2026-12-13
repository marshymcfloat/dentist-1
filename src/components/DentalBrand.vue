<template>
  <a class="dental-brand" :href="href" aria-label="Morrowline Dental home">
    <span class="dental-brand__wordmark" aria-hidden="true">
      <img src="/images/morrowline-wordmark.png" width="1200" height="169" alt="" />
    </span>
  </a>
</template>

<script setup>
defineProps({ href: { type: String, default: '#' } })
</script>

<style scoped>
.dental-brand {
  display: inline-flex;
  min-width: 0;
  min-height: 2.75rem;
  align-items: center;
  width: min(100%, 15rem);
  color: inherit;
}

.dental-brand__wordmark {
  display: block;
  width: 100%;
}

.dental-brand__wordmark img {
  display: block;
  width: 100%;
  height: auto;
}

@supports (mask-image: url("/images/morrowline-wordmark.png")) {
  .dental-brand__wordmark {
    --emblem-edge: 20.21%;
    background: linear-gradient(
      90deg,
      var(--wordmark-accent, var(--accent)) var(--emblem-edge),
      currentColor var(--emblem-edge)
    );
    mask: url("/images/morrowline-wordmark.png") center / contain no-repeat;
  }

  .dental-brand__wordmark img {
    visibility: hidden;
  }
}
</style>
